#include "js_bytes.hpp"
#include "rive/math/bitwise.hpp"
#include "rive/rive_types.hpp"

#ifdef RIVE_WEBGPU_RENDERER

#include "rive/renderer/render_context.hpp"
#include "rive/renderer/rive_render_factory.hpp"
#include "rive/renderer/rive_render_image.hpp"
#include "rive/renderer/rive_render_paint.hpp"
#include "rive/renderer/rive_renderer.hpp"
#include "rive/renderer/webgpu/render_context_webgpu_impl.hpp"
#include "js_alignment.hpp"

#if defined(RIVE_CANVAS) && defined(RIVE_ORE)
#include "rive/renderer/cmd/deferred_host.hpp"
#include "rive/renderer/ore/layer_mask_compositor.hpp"
#include "rive/renderer/ore/ore_context.hpp"
#include "web_xr_host.hpp"
#endif

#ifdef RIVE_CANVAS
#include "rive/renderer/cmd/deferred_canvas_host.hpp"
#include "rive/renderer/render_canvas.hpp"
#endif

#include <emscripten.h>
#include <emscripten/bind.h>
#include <emscripten/val.h>
#include <webgpu/webgpu.h>
#include <webgpu/webgpu_cpp.h>

// Pages that can share memory record on their own thread and replay on a
// worker that owns the canvas's transferred surface and its own device.
#if defined(RIVE_CANVAS) && defined(RIVE_ORE) && defined(__EMSCRIPTEN_PTHREADS__)
#define RIVE_WEBGPU_REPLAY_WORKER
#include "rive/renderer/cmd/deferred_replayer.hpp"
#include "rive/renderer/cmd/web_replay_worker.hpp"
#include "rive/renderer/cmd/web_worker_renderer.hpp"
#include <cstdio>
#include <deque>
#include <functional>
#endif

#include <algorithm>
#include <cassert>
#include <atomic>
#include <map>
#include <memory>
#include <set>
#include <string>
#include <vector>

using namespace emscripten;
using namespace rive;
using namespace rive::gpu;

// webgpu_renderer.js holds the module's load until the device arrives.
EM_JS_DEPS(riveWebGPUDevice, "$addRunDependency,$removeRunDependency");
// Images upload straight from the browser's bitmaps.
EM_JS_DEPS(riveWebGPUImages, "$WebGPU,$Emval");

class WebGPURenderer;

// A surface on the canvas Emscripten finds under selector, or null. WebGPU
// objects belong to the thread that made them, so each thread has its own
// instance.
static wgpu::Surface makeCanvasSurface(const char* selector)
{
    static thread_local wgpu::Instance s_instance = wgpu::CreateInstance(nullptr);
    wgpu::EmscriptenSurfaceSourceCanvasHTMLSelector canvasSource;
    canvasSource.selector = selector;
    wgpu::SurfaceDescriptor surfaceDesc = {.nextInChain = &canvasSource};
    return s_instance.CreateSurface(&surfaceDesc);
}
class WebGPURenderBuffer;

using WebGPUResourceID = uint64_t;

static std::atomic<WebGPUResourceID> s_nextWebGPUBufferID;

// Keys the browser's copies of an image (its encoded blob and decoded bitmap)
// on each thread. Never reused, unlike the image's address, so a decode or
// release that lands late cannot hit a newer image.
static std::atomic<uint32_t> s_nextWebImageID{1};

// This thread's device: the page's, or the replay worker's own. A lost one is
// replaced, and each replacement bumps the generation, so renderers and the
// textures made for them know which device they belong to.
static thread_local wgpu::Device t_device;
static thread_local uint32_t t_deviceGeneration = 0;
#ifdef RIVE_CANVAS
// Followed by every render context made for t_device.
static thread_local std::shared_ptr<ore::DeviceLoss> t_deviceLoss;
#endif
// Whether t_device rejects a viewport that reaches past its target, as
// webgpu_renderer.js probed it.
static thread_local bool t_viewportMustFitTarget = false;

// The options every render context on this thread is made with.
static RenderContextWebGPUImpl::ContextOptions contextOptions()
{
    RenderContextWebGPUImpl::ContextOptions options;
    options.viewportMustFitTarget = t_viewportMustFitTarget;
    return options;
}

#define EXPORT extern "C" EMSCRIPTEN_KEEPALIVE

#ifdef RIVE_WEBGPU_REPLAY_WORKER
using ReplayWorker = cmd::WebReplayWorker;

void cmd::webReplayWorkerListen()
{
    EM_ASM({ Module["riveReplayWorkerListen"](); });
}

// The worker imports its device and finds its canvases through these.
EM_JS_DEPS(riveWebGPUReplayWorker, "$WebGPU,$specialHTMLTargets");

// Set once from JS before anything records for the worker.
static std::atomic<bool> s_replayWorkerEnabled{false};

// Whether this thread is the replay worker. False before it is enabled, so
// asking never starts it.
static bool onReplayWorkerThread()
{
    return s_replayWorkerEnabled.load(std::memory_order_relaxed) &&
           ReplayWorker::Instance().onWorker();
}
#endif

#if defined(RIVE_CANVAS) && defined(RIVE_ORE)
// A deferred recording session JS owns, one per file that opted into deferred.
// Unlike WebGL2, the canvas texture is a real WebGPU texture, so scripts get
// it as their target instead of falling back to an offscreen canvas.
class WebGPUDeferredSession : public cmd::DeferredSession, public WebXRSession
{
public:
    // Scripts load their shader variant at import, before a renderer
    // attaches, and this build only ever replays on WebGPU.
    WebGPUDeferredSession() : cmd::DeferredSession(wgslCaps()) {}
    ~WebGPUDeferredSession();

    void bindRenderer(WebGPURenderer* renderer)
    {
        m_renderer = renderer;
        m_everBound = m_everBound || renderer != nullptr;
        if (renderer != nullptr)
        {
            settleImages(true);
        }
    }
    bool everBound() const { return m_everBound; }
    // A worker renderer hears of our death as an attachment instead.
    void claim()
    {
        m_everBound = true;
        settleImages(false);
    }

    // Decodes through the immediate factory, as WebGL2 does, so a static first
    // frame does not draw before the browser has the image. The worker decodes
    // it too unless a page renderer holds this session.
    rcp<RenderImage> decodeImage(Span<const uint8_t> bytes) override;
    bool decodesLaneImages() const override { return true; }
    cmd::DeferredSession& xrRecorder() override { return *this; }

private:
    // Made by the immediate factory too, so the image holds its pixels until
    // a renderer uploads them (shared with the worker when it is enabled).
    rcp<RenderImage> onMakeImageFromPixels(uint32_t width,
                                           uint32_t height,
                                           Span<const uint8_t> rgbaPremul) override;

    static ore::ReplayCaps wgslCaps()
    {
        ore::ReplayCaps caps;
        caps.shaderTarget = ore::ShaderTarget::wgsl;
        return caps;
    }

    // Tells the images decoded before a renderer attached which thread draws
    // them. Defined below WebGPURenderImage.
    void settleImages(bool onPage);

    WebGPURenderer* m_renderer = nullptr;
    bool m_everBound = false;
    std::vector<rcp<RenderImage>> m_unsettled;
};
#endif

// Context free factory: images and buffers live on the CPU until a renderer
// draws them and makes the GPU copy on its device.
class WebGPUFactory : public RiveRenderFactory
{
public:
    static WebGPUFactory* Instance()
    {
        static WebGPUFactory s_factory;
        return &s_factory;
    }

    void registerRenderer(WebGPURenderer* renderer) { s_renderers.insert(renderer); }
    void unregisterRenderer(WebGPURenderer* renderer)
    {
        s_renderers.erase(renderer);
        if (s_activeRenderer == renderer)
        {
            s_activeRenderer = nullptr;
        }
    }
    // Shared by every renderer, so whoever has a frame open claims it: an
    // artboard caching itself as a bitmap asks mid-draw.
    void bindActiveRenderer(WebGPURenderer* renderer) { s_activeRenderer = renderer; }
#ifdef RIVE_CANVAS
    // Only canvasContentHost: answering deferredCanvasHost() would tell
    // scripts their canvas work is recorded for a replay.
    rive::cmd::DeferredCanvasHost* canvasContentHost() override;
#endif
    void onBufferDeleted(WebGPURenderBuffer*);
    // Any renderer on this thread's current device, which they all share.
    WebGPURenderer* currentRenderer();

    rcp<RenderImage> decodeImage(Span<const uint8_t> encodedBytes) override;
    rcp<RenderBuffer> makeRenderBuffer(RenderBufferType, RenderBufferFlags, size_t) override;
    rcp<RenderPaint> makeRenderPaint() override;

private:
    WebGPUFactory() = default;
    rcp<RenderImage> onMakeImageFromPixels(uint32_t width,
                                           uint32_t height,
                                           Span<const uint8_t> rgbaPremul) override;
    // Each thread draws with its own device (the replay worker requests one),
    // so each tracks its own renderers.
    static thread_local std::set<WebGPURenderer*> s_renderers;
    static thread_local WebGPURenderer* s_activeRenderer;
};

thread_local std::set<WebGPURenderer*> WebGPUFactory::s_renderers;
thread_local WebGPURenderer* WebGPUFactory::s_activeRenderer = nullptr;

// The browser decodes an image from a Blob of its encoded bytes, which the
// thread decoding it keeps in Module["imageBlobs"]. The heap may be a
// SharedArrayBuffer, which a Blob cannot take, so the bytes are copied out.
EM_JS(void, keep_encoded_image, (uint32_t imageID, uintptr_t bytes, int length), {
    var copy = new Uint8Array(length);
    copy.set(new Uint8Array(wasmMemory.buffer, bytes, length));
    var blobs = Module["imageBlobs"];
    if (!blobs)
    {
        blobs = new Map();
        Module["imageBlobs"] = blobs;
    }
    blobs.set(imageID, new Blob([copy]));
});

// Ends decodeImage()'s wait for this image, if it has one: ok once the image
// has its size, which a shared image only gets once every thread that draws
// it has its pixels.
EM_JS(void, finish_image_decode, (uint32_t imageID, bool ok), {
    Module["finishImageDecode"](imageID, ok);
});

// Decodes the kept blob into a premultiplied bitmap, which waits in
// Module["images"] for an upload, and reports its size, or 0x0 when the
// decode failed. An image forgotten meanwhile hears nothing.
EM_JS(void, decode_bitmap, (uintptr_t image, uint32_t imageID), {
    var blobs = Module["imageBlobs"];
    createImageBitmap(blobs.get(imageID), {"premultiplyAlpha" : "premultiply"})
        .then(
            function(bitmap) {
                if (!blobs.has(imageID))
                {
                    bitmap.close();
                    return;
                }
                var images = Module["images"];
                if (!images)
                {
                    images = new Map();
                    Module["images"] = images;
                }
                images.set(imageID, bitmap);
                Module["_riveWebGPUImageDecoded"](image, bitmap.width, bitmap.height);
            },
            function() {
                if (blobs.has(imageID))
                {
                    Module["_riveWebGPUImageDecoded"](image, 0, 0);
                }
            });
});

// Copies a bitmap this thread decoded into mip 0.
EM_JS(void, copy_bitmap_to_texture, (WGPUQueue queue, WGPUTexture texture, uint32_t imageID), {
    var bitmap = Module["images"].get(imageID);
    WebGPU.getJsObject(queue)["copyExternalImageToTexture"](
        {"source" : bitmap},
        {"texture" : WebGPU.getJsObject(texture), "premultipliedAlpha" : true},
        [ bitmap.width, bitmap.height ]);
});

// A bitmap holds its pixels until closed.
EM_JS(void, close_bitmap, (uint32_t imageID), {
    var images = Module["images"];
    var bitmap = images && images.get(imageID);
    if (bitmap)
    {
        bitmap.close();
        images.delete(imageID);
    }
});

// Lets go of everything this thread's browser holds for the image, which also
// silences a decode in flight.
EM_JS(void, forget_image, (uint32_t imageID), {
    var blobs = Module["imageBlobs"];
    if (blobs)
    {
        blobs.delete(imageID);
    }
    var images = Module["images"];
    var bitmap = images && images.get(imageID);
    if (bitmap)
    {
        bitmap.close();
        images.delete(imageID);
    }
});

#ifdef RIVE_WEBGPU_REPLAY_WORKER
// Hands the encoded bytes to the replay worker, which decodes them into a
// bitmap of its own. The heap is a SharedArrayBuffer, which a Blob cannot
// take, so the bytes are copied out first.
EM_JS(void, decode_on_worker, (uintptr_t image, uint32_t imageID, uintptr_t bytes, int length), {
    var copy = new Uint8Array(length);
    copy.set(new Uint8Array(wasmMemory.buffer, bytes, length));
    Module["riveReplayWorkerDecodeImage"](image, imageID, new Blob([copy]));
});
#endif

// An image the browser decodes asynchronously into a premultiplied bitmap, or
// one made from premultiplied RGBA8 pixels. It uploads, with a GPU-generated
// mip chain, as soon as it has a bitmap or pixels and a renderer exists, then
// lets them go, so decoded images never pile up waiting for a first draw. A
// bitmap goes straight into its texture, never through the heap.
//
// A shared image may also draw on the replay worker, which has its own device
// and so its own texture. The worker decodes it from the encoded bytes and
// keeps the bitmap, to upload again after its device is replaced; the page
// decodes its own copy only once a renderer there draws it.
class WebGPURenderImage : public LITE_RTTI_OVERRIDE(RenderImage, WebGPURenderImage)
{
public:
    // From width * height premultiplied RGBA8 pixels (Image.fromPixels). A
    // shared image keeps them, as both threads upload them.
    WebGPURenderImage(uint32_t width,
                      uint32_t height,
                      Span<const uint8_t> rgbaPremul,
                      bool share = false)
#ifdef RIVE_WEBGPU_REPLAY_WORKER
        :
        m_shared(share), m_arrivedOnWorker(true)
#endif
    {
        m_Width = width;
        m_Height = height;
        m_pixels.assign(rgbaPremul.begin(), rgbaPremul.end());
        WebGPURenderer* renderer = WebGPUFactory::Instance()->currentRenderer();
        if (renderer != nullptr && !share)
        {
            prepOnThisThread(renderer);
        }
    }

    explicit WebGPURenderImage(Span<const uint8_t> encodedBytes, bool share = false)
#ifdef RIVE_WEBGPU_REPLAY_WORKER
        :
        m_shared(share)
#endif
    {
        m_Width = 0;
        m_Height = 0;
#ifdef RIVE_WEBGPU_REPLAY_WORKER
        if (share)
        {
            m_encoded.assign(encodedBytes.begin(), encodedBytes.end());
            // Balanced once the worker holds the bitmap.
            ref();
            decode_on_worker(reinterpret_cast<uintptr_t>(this),
                             m_imageID,
                             reinterpret_cast<uintptr_t>(encodedBytes.data()),
                             static_cast<int>(encodedBytes.size()));
            return;
        }
#endif
        decodeOnThisThread(encodedBytes);
    }

    ~WebGPURenderImage();

    uint32_t imageID() const { return m_imageID; }

    // Null until the image has pixels on the renderer's thread. One texture
    // serves every renderer on a thread, since they share its device.
    RenderImage* prep(WebGPURenderer*);

    // Uploads the bitmap or pixels this thread holds, then lets go of them
    // unless the other thread may still need the pixels. An upload is only
    // good for the device that made it, so a new device uploads again, from
    // a fresh decode when the bitmap has gone.
    RenderImage* prepOnThisThread(WebGPURenderer*);

    // Page only: this thread's bitmap is ready, or failed to decode (0x0).
    void decodedOnPage(int width, int height);

#ifdef RIVE_WEBGPU_REPLAY_WORKER
    // The page's size and readiness follow, so the worker never sees a draw
    // of this image before its bitmap.
    void arrivedOnWorker(int width, int height)
    {
        m_workerWidth = width;
        m_workerHeight = height;
        m_arrivedOnWorker.store(true, std::memory_order_release);
    }

    // Page only.
    void sizeKnown(int width, int height)
    {
        // The page's copy gave it its size, so this only finishes the decode.
        if (m_drawnAnywhere && m_decodedOnPage)
        {
            finish_image_decode(m_imageID, true);
        }
        if (!m_workerSizes)
        {
            return;
        }
        m_Width = width;
        m_Height = height;
        decodedAsync();
        if (!m_drawnAnywhere)
        {
            finish_image_decode(m_imageID, true);
        }
    }
    // Without a session any canvas may draw it, so it is decoded once both
    // threads have its pixels.
    void drawnAnywhere() { m_drawnAnywhere = true; }
    // A script takes a size to mean the pixels are there to draw, so a
    // session's image reads none until the thread that draws it has them.
    void holdSize() { m_workerSizes = false; }
    void drawnOnPage(bool onPage)
    {
        m_workerSizes = !onPage;
        if (onPage)
        {
            decodePageCopy();
        }
        else if (m_arrivedOnWorker.load(std::memory_order_acquire))
        {
            sizeKnown(m_workerWidth, m_workerHeight);
        }
    }
#endif

private:
    // A thread's texture, for the device generation that made it. Null with a
    // generation set when the device refused the image.
    struct Upload
    {
        uint32_t generation = 0;
        rcp<RiveRenderImage> renderImage;
    };

    static bool fitsDevice(RenderContext* renderContext, uint32_t width, uint32_t height)
    {
        const uint32_t maxSize = renderContext->platformFeatures().maxTextureSize;
        return width <= maxSize && height <= maxSize;
    }

    // A texture with a full mip chain, of this thread's bitmap or else of the
    // pixels.
    rcp<RiveRenderImage>
    upload(RenderContext*, uint32_t width, uint32_t height, bool fromBitmap) const;

    // Pixels the image was made from, which the worker uploads too. The
    // worker decodes encoded bytes itself.
    bool sharesPixels() const
    {
#ifdef RIVE_WEBGPU_REPLAY_WORKER
        return m_shared && m_encoded.empty();
#else
        return false;
#endif
    }

    // Lets go of what this thread uploads from, once it is in a texture.
    void releaseSource()
    {
        if (m_hasBitmap)
        {
            close_bitmap(m_imageID);
            m_hasBitmap = false;
        }
        else if (!sharesPixels())
        {
            std::vector<uint8_t>().swap(m_pixels);
        }
    }

    void decodeOnThisThread(Span<const uint8_t> encodedBytes)
    {
        keep_encoded_image(m_imageID,
                           reinterpret_cast<uintptr_t>(encodedBytes.data()),
                           static_cast<int>(encodedBytes.size()));
        m_keptEncoded = true;
        decodeKept();
    }

    // Page only: decodes the kept blob, once at a time. The image holds a
    // reference until the decode finishes, so it never outlives the image and
    // decodeImage()'s onDecoded always hears the result.
    void decodeKept()
    {
        if (!m_keptEncoded || m_pageDecoding || m_decodeFailed)
        {
            return;
        }
        m_pageDecoding = true;
        ref();
        decode_bitmap(reinterpret_cast<uintptr_t>(this), m_imageID);
    }

#ifdef RIVE_WEBGPU_REPLAY_WORKER
public:
    // Shared images decode on the page only once something there draws them.
    void decodePageCopy()
    {
        if (!m_keptEncoded && !m_encoded.empty())
        {
            decodeOnThisThread(m_encoded);
        }
    }

private:
    RenderImage* prepOnWorker(WebGPURenderer*);

    const bool m_shared = false;
    // Whether the worker's pixels give a shared image its size. The page's
    // copy always does.
    bool m_workerSizes = true;
    // Page only: the encoded bytes the page's copy decodes from.
    std::vector<uint8_t> m_encoded;
    std::atomic<bool> m_arrivedOnWorker{false};
    bool m_drawnAnywhere = false;
    // The page's bitmap goes once uploaded, so this remembers it decoded.
    bool m_decodedOnPage = false;
    // Written by the worker before it says it arrived.
    int m_workerWidth = 0;
    int m_workerHeight = 0;
    Upload m_worker;
#endif
    const uint32_t m_imageID = s_nextWebImageID++;
    // Page only: the blob the browser decodes from is kept, and whether a
    // decode of it is in flight.
    bool m_keptEncoded = false;
    bool m_pageDecoding = false;
    // The browser could not decode the blob, so it is not asked again.
    bool m_decodeFailed = false;
    // This thread's decoded bitmap waits in Module["images"].
    bool m_hasBitmap = false;
    std::vector<uint8_t> m_pixels;
    // The texture of the thread that made the image, the page unless shared.
    Upload m_page;
};

rcp<RiveRenderImage> WebGPURenderImage::upload(RenderContext* renderContext,
                                               uint32_t width,
                                               uint32_t height,
                                               bool fromBitmap) const
{
    auto* impl = renderContext->static_impl_cast<RenderContextWebGPUImpl>();
    const uint32_t mips = math::msb(width | height);
    rcp<Texture> texture;
    if (fromBitmap)
    {
        // The browser premultiplied the bitmap as it decoded.
        wgpu::TextureDescriptor desc = {
            .usage = wgpu::TextureUsage::TextureBinding | wgpu::TextureUsage::CopyDst |
                     wgpu::TextureUsage::RenderAttachment,
            .size = {width, height},
            .format = wgpu::TextureFormat::RGBA8Unorm,
            .mipLevelCount = mips,
        };
        wgpu::Texture gpuTexture = impl->device().CreateTexture(&desc);
        copy_bitmap_to_texture(impl->queue().Get(), gpuTexture.Get(), m_imageID);
        if (mips > 1)
        {
            impl->generateMipmaps(gpuTexture);
        }
        texture = make_rcp<TextureWebGPUImpl>(width, height, std::move(gpuTexture));
    }
    else
    {
        texture = impl->makeImageTexture(width,
                                         height,
                                         mips,
                                         GPUTextureFormat::rgba32,
                                         m_pixels.data(),
                                         1,
                                         1,
                                         false,
                                         true);
    }
    return texture != nullptr ? make_rcp<RiveRenderImage>(std::move(texture)) : nullptr;
}

void WebGPURenderImage::decodedOnPage(int width, int height)
{
    m_pageDecoding = false;
    if (width > 0 && height > 0)
    {
        m_Width = width;
        m_Height = height;
        m_hasBitmap = true;
        WebGPURenderer* renderer = WebGPUFactory::Instance()->currentRenderer();
        if (renderer != nullptr)
        {
            prepOnThisThread(renderer);
        }
        decodedAsync();
#ifdef RIVE_WEBGPU_REPLAY_WORKER
        m_decodedOnPage = true;
        if (!m_drawnAnywhere || m_arrivedOnWorker.load(std::memory_order_acquire))
#endif
        {
            finish_image_decode(m_imageID, true);
        }
    }
    else
    {
        m_decodeFailed = true;
        finish_image_decode(m_imageID, false);
    }
    // Taken in decodeKept.
    unref();
}

// A decode finishes after the file loaded; instances that stopped drawing
// need to redraw.
static void notifyAssetChange()
{
    EM_ASM({ Module["onAssetChange"] && Module["onAssetChange"](); });
}

// Called back by decode_bitmap. The decode holds a reference, so the image is
// still alive.
EXPORT void riveWebGPUImageDecoded(WebGPURenderImage* image, int width, int height)
{
    image->decodedOnPage(width, height);
    if (width > 0 && height > 0)
    {
        notifyAssetChange();
    }
}

#ifdef RIVE_WEBGPU_REPLAY_WORKER
EXPORT void riveReplayWorkerImageArrived(WebGPURenderImage* image, int width, int height)
{
    if (width <= 0 || height <= 0)
    {
        // The worker could not decode it, so only the reference taken when
        // the image was made is left to drop.
        ReplayWorker::Instance().postToMain([image] {
            finish_image_decode(image->imageID(), false);
            image->unref();
        });
        return;
    }
    image->arrivedOnWorker(width, height);
    ReplayWorker::Instance().postToMain([image, width, height] {
        image->sizeKnown(width, height);
        // Taken when the image was made.
        image->unref();
        notifyAssetChange();
    });
}
#endif

WebGPURenderImage::~WebGPURenderImage()
{
#ifdef RIVE_WEBGPU_REPLAY_WORKER
    if (m_shared)
    {
        // Each thread's copies can only be freed there. A pending page
        // decode holds a reference, so none is in flight.
        ReplayWorker& worker = ReplayWorker::Instance();
        if (worker.onWorker())
        {
            worker.postToMain(
                [imageID = m_imageID, pageImage = std::move(m_page.renderImage)]() mutable {
                    pageImage = nullptr;
                    forget_image(imageID);
                });
            m_worker.renderImage = nullptr;
            forget_image(m_imageID);
        }
        else
        {
            worker.post(
                [imageID = m_imageID, workerImage = std::move(m_worker.renderImage)]() mutable {
                    workerImage = nullptr;
                    forget_image(imageID);
                });
            forget_image(m_imageID);
        }
        return;
    }
#endif
    // Also silences a decode in flight.
    forget_image(m_imageID);
}

// A paint whose image fill may be a WebGPURenderImage, which has no texture
// until a renderer uploads it. The image is held here and handed to the
// RiveRenderPaint when the paint is drawn.
class WebGPURenderPaint : public LITE_RTTI_OVERRIDE(RiveRenderPaint, WebGPURenderPaint)
{
    using Super = RiveRenderPaint;

public:
    void modulatedImage(const RenderImage* image,
                        ImageSampler sampler,
                        const Mat2D& matrix) override
    {
        auto* webgpuImage = lite_rtti_cast<const WebGPURenderImage*>(image);
        if (webgpuImage == nullptr)
        {
            // No image, or one that already is a texture (a canvas's). Applied
            // now, which also clears any image this paint held before.
            m_cachedImage = nullptr;
            Super::modulatedImage(image, sampler, matrix);
            return;
        }
        m_cachedImage = ref_rcp(webgpuImage);
        m_cachedSampler = sampler;
        m_cachedMatrix = matrix;
    }

    // Called before the paint draws. An image still decoding fills nothing.
    void prepModulatedImage(WebGPURenderer* renderer)
    {
        if (m_cachedImage == nullptr)
        {
            return;
        }
        const RenderImage* image =
            const_cast<WebGPURenderImage*>(m_cachedImage.get())->prep(renderer);
        Super::modulatedImage(image, m_cachedSampler, m_cachedMatrix);
    }

private:
    rcp<const WebGPURenderImage> m_cachedImage;
    ImageSampler m_cachedSampler;
    Mat2D m_cachedMatrix;
};

// CPU contents of a render buffer, mirrored into each renderer's GPU buffer.
class WebGPUBufferData : public RefCnt<WebGPUBufferData>
{
public:
    explicit WebGPUBufferData(size_t sizeInBytes) : m_data(new uint8_t[sizeInBytes]) {}

    const uint8_t* contents() const { return m_data.get(); }
    uint8_t* writableAddress()
    {
        ++m_mutationID;
        return m_data.get();
    }
    WebGPUResourceID mutationID() const { return m_mutationID; }

private:
    std::unique_ptr<uint8_t[]> m_data;
    WebGPUResourceID m_mutationID = 1;
};

class WebGPURenderBuffer : public LITE_RTTI_OVERRIDE(RenderBuffer, WebGPURenderBuffer)
{
public:
    WebGPURenderBuffer(RenderBufferType type, RenderBufferFlags flags, size_t sizeInBytes) :
        lite_rtti_override(type, flags, sizeInBytes),
        m_bufferData(make_rcp<WebGPUBufferData>(sizeInBytes))
    {}

    ~WebGPURenderBuffer() { WebGPUFactory::Instance()->onBufferDeleted(this); }

    WebGPUResourceID uniqueID() const { return m_uniqueID; }
    rcp<WebGPUBufferData> bufferData() { return m_bufferData; }

    void* onMap() override { return m_bufferData->writableAddress(); }
    void onUnmap() override {}

private:
    const WebGPUResourceID m_uniqueID = ++s_nextWebGPUBufferID;
    rcp<WebGPUBufferData> m_bufferData;
};

// A renderer's GPU copy of a WebGPURenderBuffer, refreshed when it changes.
class SynchronizedBuffer
{
public:
    SynchronizedBuffer(RenderContext* renderContext, WebGPURenderBuffer* buffer) :
        m_bufferData(buffer->bufferData()),
        m_renderBuffer(
            renderContext->makeRenderBuffer(buffer->type(), buffer->flags(), buffer->sizeInBytes()))
    {}

    rcp<RenderBuffer> get()
    {
        if (m_mutationID != m_bufferData->mutationID())
        {
            void* contents = m_renderBuffer->map();
            memcpy(contents, m_bufferData->contents(), m_renderBuffer->sizeInBytes());
            m_renderBuffer->unmap();
            m_mutationID = m_bufferData->mutationID();
        }
        return m_renderBuffer;
    }

private:
    const rcp<WebGPUBufferData> m_bufferData;
    rcp<RenderBuffer> m_renderBuffer;
    WebGPUResourceID m_mutationID = 0;
};

// A RiveRenderer bound to one canvas: its surface, render target and the
// command encoder a frame records into.
class WebGPURenderer : public RiveRenderer
#ifdef RIVE_CANVAS
    ,
                       public cmd::DeferredCanvasHost
#endif
{
public:
    WebGPURenderer(std::unique_ptr<RenderContext> renderContext,
                   wgpu::Device device,
                   wgpu::Surface surface,
                   wgpu::TextureFormat format,
                   int width,
                   int height) :
        RiveRenderer(renderContext.get()),
        m_renderContext(std::move(renderContext)),
        m_device(std::move(device)),
        m_queue(m_device.GetQueue()),
        m_surface(std::move(surface)),
        m_format(format),
        m_deviceGeneration(t_deviceGeneration)
    {
#ifdef RIVE_CANVAS
        m_renderContext->deviceLoss()->follow(t_deviceLoss);
#endif
        resize(width, height);
        WebGPUFactory::Instance()->registerRenderer(this);
    }

    ~WebGPURenderer()
    {
        WebGPUFactory::Instance()->unregisterRenderer(this);
#if defined(RIVE_CANVAS) && defined(RIVE_ORE)
        detachSession();
#endif
        m_synchronizedBuffers.clear();
#if defined(RIVE_CANVAS) && defined(RIVE_ORE)
        // Its pipelines belong to the context's Ore.
        m_layerMaskCompositor = nullptr;
#endif
        m_renderTarget = nullptr;
        m_renderContext = nullptr;
    }

    RenderContext* gpuRenderContext() const { return m_renderContext.get(); }
    RenderContextWebGPUImpl* impl() const
    {
        return m_renderContext->static_impl_cast<RenderContextWebGPUImpl>();
    }
    RenderTargetWebGPU* renderTarget() const { return m_renderTarget.get(); }
    const wgpu::Device& device() const { return m_device; }
    // Which of this thread's devices the renderer draws with.
    uint32_t deviceGeneration() const { return m_deviceGeneration; }
    bool bgra() const { return m_format == wgpu::TextureFormat::BGRA8Unorm; }

    // Rive may read the target back (preserved frames, blend copies).
    static constexpr wgpu::TextureUsage kTargetUsage =
        wgpu::TextureUsage::RenderAttachment | wgpu::TextureUsage::TextureBinding |
        wgpu::TextureUsage::CopySrc | wgpu::TextureUsage::CopyDst;

    // A size larger than the device's textures is scaled down evenly, so the
    // browser stretches the canvas back without distorting it, as WebGL
    // shrinks a drawing buffer it can't allocate. Configuring the surface
    // resizes the canvas to match. riveFitCanvasSize() in webgpu_renderer.js
    // is the same rule, applied to the canvas before it gets here.
    void resize(int width, int height)
    {
        const double maxSize = m_renderContext->platformFeatures().maxTextureSize;
        const double scale =
            std::min({1.0, maxSize / std::max(width, 1), maxSize / std::max(height, 1)});
        m_width = std::max(1, static_cast<int>(width * scale));
        m_height = std::max(1, static_cast<int>(height * scale));
        wgpu::SurfaceConfiguration config = {
            .device = m_device,
            .format = m_format,
            .usage = kTargetUsage,
            .width = static_cast<uint32_t>(m_width),
            .height = static_cast<uint32_t>(m_height),
            .alphaMode = wgpu::CompositeAlphaMode::Premultiplied,
            .presentMode = wgpu::PresentMode::Fifo,
        };
        m_surface.Configure(&config);
        // Sized for the old surface.
        m_standInTexture = nullptr;
        m_renderTarget = impl()->makeRenderTarget(m_format, m_width, m_height);
    }

    // The canvas texture for this frame, fetched once; the browser presents it
    // when the task that fetched it yields. A frame that is open cannot be
    // abandoned, so when the surface has no texture to give (not configured,
    // device lost) the frame draws into a stand-in of the same size, which
    // nothing presents.
    void acquireTarget()
    {
        if (m_haveTarget)
        {
            return;
        }
        wgpu::SurfaceTexture surfaceTexture;
        m_surface.GetCurrentTexture(&surfaceTexture);
        wgpu::Texture texture;
        if (surfaceTexture.texture != nullptr &&
            (surfaceTexture.status == wgpu::SurfaceGetCurrentTextureStatus::SuccessOptimal ||
             surfaceTexture.status == wgpu::SurfaceGetCurrentTextureStatus::SuccessSuboptimal))
        {
            texture = surfaceTexture.texture;
            // Only held while the surface has nothing.
            m_standInTexture = nullptr;
        }
        else
        {
            if (m_standInTexture == nullptr)
            {
                wgpu::TextureDescriptor desc = {
                    .usage = kTargetUsage,
                    .size = {static_cast<uint32_t>(m_width), static_cast<uint32_t>(m_height)},
                    .format = m_format,
                };
                m_standInTexture = m_device.CreateTexture(&desc);
            }
            texture = m_standInTexture;
        }
        m_renderTarget->setTargetTextureView(texture.CreateView(), texture);
        m_haveTarget = true;
    }

    wgpu::CommandEncoder& encoder()
    {
        if (m_encoder == nullptr)
        {
            m_encoder = m_device.CreateCommandEncoder();
        }
        return m_encoder;
    }

    // Submits what the encoder has recorded so far. The canvas texture stays
    // this frame's, so later flushes keep drawing into it.
    void submitEncoder()
    {
        if (m_encoder != nullptr)
        {
            wgpu::CommandBuffer commands = m_encoder.Finish();
            m_queue.Submit(1, &commands);
            m_encoder = nullptr;
#if defined(RIVE_CANVAS) && defined(RIVE_ORE)
            // Not left to the next Ore frame, which may never come.
            if (ore::Context* ore = m_renderContext->existingOre())
            {
                ore->earlierFramesSubmitted();
            }
#endif
        }
        m_flushesInEncoder = 0;
        m_oreFramesInEncoder = 0;
    }

    // The encoder an Ore frame records into. Ore takes a buffer's older
    // backing as free once a later Ore frame begins, which holds only if the
    // earlier frame's draws were submitted. So an encoder carries one Ore
    // frame at most, and what it holds is submitted before the next opens.
    wgpu::CommandEncoder& encoderForOreFrame()
    {
        if (m_oreFramesInEncoder > 0)
        {
            submitEncoder();
        }
        ++m_oreFramesInEncoder;
        return encoder();
    }

    // Submits whatever the frame recorded and lets go of the canvas texture.
    void submit()
    {
        submitEncoder();
        if (m_haveTarget)
        {
            m_renderTarget->setTargetTextureView(nullptr, nullptr);
            m_haveTarget = false;
        }
    }

    // Flushes the open frame into this frame's encoder. Each flush uploads
    // through the next of the context's kBufferRingSize buffers, and an upload
    // lands at once while the encoder's draws wait for the submit. So before a
    // buffer comes round again, the draws that read it are submitted. No Ore
    // frame is open at a flush, so nothing else holds the encoder.
    void flushTo(gpu::RenderTarget* target)
    {
        if (m_flushesInEncoder == gpu::kBufferRingSize)
        {
            submitEncoder();
        }
        m_renderContext->flush({.renderTarget = target, .externalCommandBuffer = encoder().Get()});
        ++m_flushesInEncoder;
    }

    gpu::RenderTarget* screenRenderTarget()
    {
        acquireTarget();
        return m_renderTarget.get();
    }

    void flushToTarget() { flushTo(screenRenderTarget()); }

    // Frames draw with 4x MSAA, as the WebGL2 build does.
    static constexpr uint32_t kFrameSampleCount = 4;

    // Opt in to inkbleed antialiasing (and shrinkbleed with it) for the frames
    // this renderer opens from now on. The backend makes its own depth and
    // stencil attachments, so unlike WebGL2 there is nothing to refuse.
    bool setInkbleed(bool enabled)
    {
        m_inkbleed = enabled;
        return true;
    }

    // The antialiasing a frame opens with, the same for the screen and for
    // every canvas drawn into it. Inkbleed wins over MSAA.
    void applyFrameMode(RenderContext::FrameDescriptor& frameDescriptor) const
    {
        if (m_inkbleed)
        {
            frameDescriptor.enableInkbleed = true;
        }
        else
        {
            frameDescriptor.msaaSampleCount = kFrameSampleCount;
        }
    }

    // "clear()" opens a frame, as in the WebGL2 bindings.
    void clear()
    {
#if defined(RIVE_CANVAS) && defined(RIVE_ORE)
        if (m_session != nullptr)
        {
            m_host.beginRecord(/*clear=*/true,
                               /*color=*/0,
                               ore::Context::TargetDesc::color8(m_width, m_height, bgra()));
            m_session->beginTargetFrame(m_screenTarget);
            m_target = m_host.screenRenderer();
            return;
        }
#endif
        beginScreenFrame(gpu::LoadAction::clear, 0);
    }

    void beginScreenFrame(gpu::LoadAction loadAction, ColorInt clearColor)
    {
        RenderContext::FrameDescriptor frameDescriptor = {
            .renderTargetWidth = static_cast<uint32_t>(m_width),
            .renderTargetHeight = static_cast<uint32_t>(m_height),
            .loadAction = loadAction,
            .clearColor = clearColor,
        };
        applyFrameMode(frameDescriptor);
#ifdef RIVE_CANVAS
        // Kept so a content canvas can interrupt this frame and resume it.
        m_screenFrame = frameDescriptor;
#endif
        m_renderContext->beginFrame(std::move(frameDescriptor));
        // Claimed until flush: anything drawing in between may need this
        // context.
        WebGPUFactory::Instance()->bindActiveRenderer(this);
    }

    void flush()
    {
#if defined(RIVE_CANVAS) && defined(RIVE_ORE)
        if (m_session != nullptr)
        {
            deferredFlush();
            return;
        }
#endif
        flushToTarget();
        submit();
        WebGPUFactory::Instance()->bindActiveRenderer(nullptr);
#ifdef RIVE_CANVAS
        // The frame is over, so nothing still composites through these.
        m_compositeRenderers.clear();
#endif
    }

#ifdef RIVE_CANVAS
    // A content canvas's frame: cleared to clearColor, sampled like the screen.
    RenderContext::FrameDescriptor canvasFrame(gpu::RenderCanvas* canvas, uint32_t clearColor) const
    {
        RenderContext::FrameDescriptor frameDescriptor = {
            .renderTargetWidth = canvas->width(),
            .renderTargetHeight = canvas->height(),
            .loadAction = gpu::LoadAction::clear,
            .clearColor = clearColor,
        };
        applyFrameMode(frameDescriptor);
        return frameDescriptor;
    }

    // A clean renderer (no inherited transform or clip) that still uploads
    // WebGPU images and buffers, as this one's own draws do.
    std::unique_ptr<RiveRenderer> makeContentRenderer()
    {
        return std::make_unique<ContentRenderer>(this);
    }

    rcp<gpu::RenderCanvas> makeContentCanvas(uint32_t width, uint32_t height) override
    {
        return m_renderContext->makeRenderCanvas(width, height);
    }
    // Immediate: the canvas is drawn as soon as it is made, so an unbound one
    // still needs a real texture.
    rcp<gpu::RenderCanvas> makeUnboundContentCanvas(uint32_t width, uint32_t height) override
    {
        return makeContentCanvas(width, height);
    }

    rcp<RenderImage> contentCanvasImage(gpu::RenderCanvas* canvas) override
    {
        return canvas == nullptr ? nullptr : ref_rcp<RenderImage>(canvas->renderImage());
    }

    // The frame a content canvas or an Ore pass is about to interrupt: the
    // innermost open canvas, or the screen.
    const RenderContext::FrameDescriptor& liveFrame() const
    {
        return m_canvasPasses.empty() ? m_screenFrame : m_canvasPasses.back().frame;
    }
    gpu::RenderTarget* liveTarget()
    {
        return m_canvasPasses.empty() ? screenRenderTarget() : m_canvasPasses.back().target.get();
    }

#ifdef RIVE_ORE
    bool supportsLayerMask() const override
    {
        return !m_layerMaskFailed && m_renderContext->getOreContext() != nullptr;
    }

    // Frames cannot nest, so the live frame flushes before the Ore pass and
    // resumes after it. The pass records into the frame's encoder.
    bool composeLayerMask(gpu::RenderCanvas* content,
                          gpu::RenderCanvas* coverage,
                          gpu::RenderCanvas* result,
                          LayerMaskMode mode) override
    {
        ore::Context* ore = m_renderContext->getOreContext();
        if (ore == nullptr)
        {
            return false;
        }
        if (m_layerMaskCompositor == nullptr)
        {
            m_layerMaskCompositor = std::make_unique<ore::LayerMaskCompositor>();
        }
        RenderContext::FrameDescriptor resumed = liveFrame();
        resumed.loadAction = gpu::LoadAction::preserveRenderTarget;
        flushTo(liveTarget());
        // Ore moves the encoder out of what it is given.
        wgpu::CommandEncoder oreEncoder = encoderForOreFrame();
        ore->beginFrame(
            {.externalCommandBuffer = &oreEncoder, .safeFrameNumber = 0, .currentFrameNumber = 0});
        bool composed = m_layerMaskCompositor->compose(*ore, content, coverage, result, mode);
        ore->endFrame();
        m_renderContext->impl()->scrubStateAfterOre();
        m_renderContext->beginFrame(std::move(resumed));
        // Our canvases are always backed, so a failure is the device's and
        // would repeat every frame.
        m_layerMaskFailed = !composed;
        return composed;
    }
#endif

    // A renderer carried across the interrupt cannot draw the composite after
    // the resume, so composites go through a fresh one that takes the
    // interrupted renderer's clip and colour modulation.
    Renderer* compositeRenderer(Renderer* current) override
    {
        // Kept until the frame flushes: a nested cached artboard composites
        // while the enclosing one is still drawing through its own.
        m_compositeRenderers.push_back(makeContentRenderer());
        RiveRenderer* fresh = m_compositeRenderers.back().get();
        // [current] is always one of ours: this host is only bound while
        // this renderer draws a screen frame.
        const RiveRenderer* from = ownRenderer(current);
        assert(from != nullptr);
        if (from != nullptr)
        {
            from->copyClipTo(fresh);
            from->copyColorModulationTo(fresh);
        }
        return fresh;
    }

    Renderer* beginCanvasContent(gpu::RenderCanvas* canvas, uint32_t clearColor) override
    {
        if (canvas == nullptr || canvas->renderTarget() == nullptr)
        {
            return nullptr; // unbacked; the caller draws the vectors instead
        }
        // Content canvases nest, so this interrupts the enclosing canvas, or
        // the screen at the bottom.
        const RenderContext::FrameDescriptor& outerFrame = liveFrame();
        gpu::RenderTarget* outerTarget = liveTarget();
        // Frames cannot nest; the interrupted target keeps what it drew.
        flushTo(outerTarget);
        RenderContext::FrameDescriptor frame = canvasFrame(canvas, clearColor);
        m_canvasPasses.push_back({
            .frame = frame,
            .target = ref_rcp(canvas->renderTarget()),
            .renderer = makeContentRenderer(),
            .outerFrame = outerFrame,
        });
        m_renderContext->beginFrame(std::move(frame));
        return m_canvasPasses.back().renderer.get();
    }

    void endCanvasContent(gpu::RenderCanvas*) override
    {
        if (m_canvasPasses.empty())
        {
            return;
        }
        flushTo(m_canvasPasses.back().target.get());
        RenderContext::FrameDescriptor resumed = m_canvasPasses.back().outerFrame;
        resumed.loadAction = gpu::LoadAction::preserveRenderTarget;
        // Popped first so this pass's renderer dies before the resumed frame.
        m_canvasPasses.pop_back();
        m_renderContext->beginFrame(std::move(resumed));
    }
#endif

    void saveClipRect(float l, float t, float r, float b)
    {
        save();
        rcp<RenderPath> rect(WebGPUFactory::Instance()->makeEmptyRenderPath());
        rect->moveTo(l, t);
        rect->lineTo(r, t);
        rect->lineTo(r, b);
        rect->lineTo(l, b);
        rect->close();
        clipPath(rect.get());
    }

    void restoreClipRect() { restore(); }

    // A WebGPU image becomes its uploaded texture; anything else passes.
    bool prepImage(const RenderImage*& renderImage)
    {
        if (auto* image = lite_rtti_cast<const WebGPURenderImage*>(renderImage))
        {
            renderImage = const_cast<WebGPURenderImage*>(image)->prep(this);
        }
        return renderImage != nullptr;
    }

    rcp<RenderBuffer> toGPUBuffer(rcp<RenderBuffer> buffer)
    {
        if (auto* cpu = lite_rtti_cast<WebGPURenderBuffer*>(buffer.get()))
        {
            auto& synchronized =
                m_synchronizedBuffers.try_emplace(cpu->uniqueID(), m_renderContext.get(), cpu)
                    .first->second;
            return synchronized.get();
        }
        return buffer;
    }

    void onBufferDeleted(WebGPUResourceID id) { m_synchronizedBuffers.erase(id); }

    void drawImage(const RenderImage* renderImage,
                   const ImageSampler imageSampler,
                   BlendMode blendMode,
                   float opacity,
                   float additiveness) override
    {
        if (m_target != nullptr)
        {
            m_target->drawImage(renderImage, imageSampler, blendMode, opacity, additiveness);
            return;
        }
        if (prepImage(renderImage))
        {
            RiveRenderer::drawImage(renderImage, imageSampler, blendMode, opacity, additiveness);
        }
    }

    void drawImageMesh(const RenderImage* renderImage,
                       const ImageSampler imageSampler,
                       rcp<RenderBuffer> vertices_f32,
                       rcp<RenderBuffer> uvCoords_f32,
                       rcp<RenderBuffer> indices_u16,
                       uint32_t vertexCount,
                       uint32_t indexCount,
                       BlendMode blendMode,
                       float opacity,
                       float additiveness) override
    {
        if (m_target != nullptr)
        {
            m_target->drawImageMesh(renderImage,
                                    imageSampler,
                                    std::move(vertices_f32),
                                    std::move(uvCoords_f32),
                                    std::move(indices_u16),
                                    vertexCount,
                                    indexCount,
                                    blendMode,
                                    opacity,
                                    additiveness);
            return;
        }
        if (prepImage(renderImage))
        {
            RiveRenderer::drawImageMesh(renderImage,
                                        imageSampler,
                                        toGPUBuffer(std::move(vertices_f32)),
                                        toGPUBuffer(std::move(uvCoords_f32)),
                                        toGPUBuffer(std::move(indices_u16)),
                                        vertexCount,
                                        indexCount,
                                        blendMode,
                                        opacity,
                                        additiveness);
        }
    }

    void drawImageMeshInstanced(const RenderImage* renderImage,
                                const ImageSampler imageSampler,
                                rcp<RenderBuffer> vertices_f32,
                                rcp<RenderBuffer> uvCoords_f32,
                                rcp<RenderBuffer> indices_u16,
                                uint32_t vertexCount,
                                uint32_t indexCount,
                                rcp<ImageMeshInstances> instances) override
    {
        if (m_target != nullptr)
        {
            m_target->drawImageMeshInstanced(renderImage,
                                             imageSampler,
                                             std::move(vertices_f32),
                                             std::move(uvCoords_f32),
                                             std::move(indices_u16),
                                             vertexCount,
                                             indexCount,
                                             std::move(instances));
            return;
        }
        if (prepImage(renderImage))
        {
            RiveRenderer::drawImageMeshInstanced(renderImage,
                                                 imageSampler,
                                                 toGPUBuffer(std::move(vertices_f32)),
                                                 toGPUBuffer(std::move(uvCoords_f32)),
                                                 toGPUBuffer(std::move(indices_u16)),
                                                 vertexCount,
                                                 indexCount,
                                                 std::move(instances));
        }
    }

    void save() override { m_target != nullptr ? m_target->save() : RiveRenderer::save(); }
    void restore() override { m_target != nullptr ? m_target->restore() : RiveRenderer::restore(); }
    void transform(const Mat2D& matrix) override
    {
        m_target != nullptr ? m_target->transform(matrix) : RiveRenderer::transform(matrix);
    }
    // Gives a paint's image fill its texture before the paint draws.
    void prepPaint(RenderPaint* paint)
    {
        if (auto* webgpuPaint = lite_rtti_cast<WebGPURenderPaint*>(paint))
        {
            webgpuPaint->prepModulatedImage(this);
        }
    }
    void drawPath(RenderPath* path, RenderPaint* paint) override
    {
        if (m_target != nullptr)
        {
            m_target->drawPath(path, paint);
            return;
        }
        prepPaint(paint);
        RiveRenderer::drawPath(path, paint);
    }
    void clipPath(RenderPath* path) override
    {
        m_target != nullptr ? m_target->clipPath(path) : RiveRenderer::clipPath(path);
    }
    void modulateOpacity(float opacity) override
    {
        m_target != nullptr ? m_target->modulateOpacity(opacity)
                            : RiveRenderer::modulateOpacity(opacity);
    }
    void modulateColor(ColorInt color, bool replace = false) override
    {
        m_target != nullptr ? m_target->modulateColor(color, replace)
                            : RiveRenderer::modulateColor(color, replace);
    }
    void clipStroke(RenderPath* path, const StrokeParams& params) override
    {
        m_target != nullptr ? m_target->clipStroke(path, params)
                            : RiveRenderer::clipStroke(path, params);
    }
    // While recording, the state lives in the recording renderer; this one's
    // own never changes. A cached artboard sizes its bitmap from these.
    bool currentTransform(Mat2D* out) const override
    {
        return m_target != nullptr ? m_target->currentTransform(out)
                                   : RiveRenderer::currentTransform(out);
    }
    bool currentModulatedOpacity(float* out) const override
    {
        return m_target != nullptr ? m_target->currentModulatedOpacity(out)
                                   : RiveRenderer::currentModulatedOpacity(out);
    }

#if defined(RIVE_CANVAS) && defined(RIVE_ORE)
    bool attachSession(WebGPUDeferredSession* session);
    void detachSession();
    bool deferredActive() const { return m_session != nullptr; }
    uint64_t screenTarget() const { return m_screenTarget; }

#ifdef RIVE_WEBGPU_REPLAY_WORKER
    // Replays frames the page recorded for another renderer, so images this
    // renderer draws have to be the worker's own uploads.
    void markReplayWorker() { m_onReplayWorker = true; }
    bool onReplayWorker() const { return m_onReplayWorker; }
    // The frame's target is the recording renderer's identity in its session.
    void replaySnapshot(const cmd::DeferredFrame&,
                        uint64_t target,
                        bool clear,
                        ColorInt color,
                        bool replayOre);
    // The resident resources belong to a session that is gone.
    void resetReplay() { m_host.replayer().reset(); }
#endif

    bool inXR() const { return m_session != nullptr && m_session->inXR(); }
    gpu::RenderCanvas* xrEye(uint32_t slot)
    {
        return inXR() ? m_xr.eye(m_renderContext.get(), *m_session, slot) : nullptr;
    }
    rcp<ore::TextureView> xrDepth(uint32_t slot)
    {
        return inXR() ? m_xr.depth(m_renderContext.get(), *m_session, slot) : nullptr;
    }
    // A view's image as the page's GPUTexture, for it to draw into the WebXR
    // session's own. Null until the view has one.
    emscripten::val xrEyeTexture(uint32_t slot);

private:
    void deferredFlush();

    WebGPUDeferredSession* m_session = nullptr;
    uint64_t m_screenTarget = 0;
    cmd::DeferredInlineHost m_host;
    WebXRImages m_xr;
#ifdef RIVE_WEBGPU_REPLAY_WORKER
    bool m_onReplayWorker = false;
#endif
#endif

private:
#ifdef RIVE_CANVAS
    class ContentRenderer : public RiveRenderer
    {
    public:
        explicit ContentRenderer(WebGPURenderer* owner) :
            RiveRenderer(owner->m_renderContext.get()), m_owner(owner)
        {}

        void drawPath(RenderPath* path, RenderPaint* paint) override
        {
            m_owner->prepPaint(paint);
            RiveRenderer::drawPath(path, paint);
        }

        void drawImage(const RenderImage* renderImage,
                       const ImageSampler imageSampler,
                       BlendMode blendMode,
                       float opacity,
                       float additiveness) override
        {
            if (m_owner->prepImage(renderImage))
            {
                RiveRenderer::drawImage(renderImage,
                                        imageSampler,
                                        blendMode,
                                        opacity,
                                        additiveness);
            }
        }

        void drawImageMesh(const RenderImage* renderImage,
                           const ImageSampler imageSampler,
                           rcp<RenderBuffer> vertices_f32,
                           rcp<RenderBuffer> uvCoords_f32,
                           rcp<RenderBuffer> indices_u16,
                           uint32_t vertexCount,
                           uint32_t indexCount,
                           BlendMode blendMode,
                           float opacity,
                           float additiveness) override
        {
            if (m_owner->prepImage(renderImage))
            {
                RiveRenderer::drawImageMesh(renderImage,
                                            imageSampler,
                                            m_owner->toGPUBuffer(std::move(vertices_f32)),
                                            m_owner->toGPUBuffer(std::move(uvCoords_f32)),
                                            m_owner->toGPUBuffer(std::move(indices_u16)),
                                            vertexCount,
                                            indexCount,
                                            blendMode,
                                            opacity,
                                            additiveness);
            }
        }

        void drawImageMeshInstanced(const RenderImage* renderImage,
                                    const ImageSampler imageSampler,
                                    rcp<RenderBuffer> vertices_f32,
                                    rcp<RenderBuffer> uvCoords_f32,
                                    rcp<RenderBuffer> indices_u16,
                                    uint32_t vertexCount,
                                    uint32_t indexCount,
                                    rcp<ImageMeshInstances> instances) override
        {
            if (m_owner->prepImage(renderImage))
            {
                RiveRenderer::drawImageMeshInstanced(renderImage,
                                                     imageSampler,
                                                     m_owner->toGPUBuffer(std::move(vertices_f32)),
                                                     m_owner->toGPUBuffer(std::move(uvCoords_f32)),
                                                     m_owner->toGPUBuffer(std::move(indices_u16)),
                                                     vertexCount,
                                                     indexCount,
                                                     std::move(instances));
            }
        }

    private:
        WebGPURenderer* m_owner;
    };

    // One per open content canvas, outermost first.
    struct CanvasPass
    {
        RenderContext::FrameDescriptor frame;
        rcp<gpu::RenderTarget> target;
        std::unique_ptr<RiveRenderer> renderer;
        // The frame this pass interrupted, resumed at its end.
        RenderContext::FrameDescriptor outerFrame;
    };
    RenderContext::FrameDescriptor m_screenFrame;
    std::vector<CanvasPass> m_canvasPasses;
    std::vector<std::unique_ptr<RiveRenderer>> m_compositeRenderers;

    // [renderer] as one of the RiveRenderers this host made, or null.
    const RiveRenderer* ownRenderer(const Renderer* renderer) const
    {
        if (renderer == this)
        {
            return this;
        }
        for (const CanvasPass& pass : m_canvasPasses)
        {
            if (renderer == pass.renderer.get())
            {
                return pass.renderer.get();
            }
        }
        for (const auto& composite : m_compositeRenderers)
        {
            if (renderer == composite.get())
            {
                return composite.get();
            }
        }
        return nullptr;
    }
#endif
    // Where draws record while a deferred frame is open.
    Renderer* m_target = nullptr;
    std::unique_ptr<RenderContext> m_renderContext;
    wgpu::Device m_device;
    wgpu::Queue m_queue;
    wgpu::Surface m_surface;
    wgpu::TextureFormat m_format;
    const uint32_t m_deviceGeneration;
    int m_width = 0;
    int m_height = 0;
    rcp<RenderTargetWebGPU> m_renderTarget;
    bool m_haveTarget = false;
    // Drawn into while the surface has no texture; null otherwise.
    wgpu::Texture m_standInTexture;
    wgpu::CommandEncoder m_encoder;
    // Flushes recorded into m_encoder since it was last submitted.
    int m_flushesInEncoder = 0;
    // Ore frames recorded into m_encoder since it was last submitted.
    int m_oreFramesInEncoder = 0;
    bool m_inkbleed = false;
#if defined(RIVE_CANVAS) && defined(RIVE_ORE)
    std::unique_ptr<ore::LayerMaskCompositor> m_layerMaskCompositor;
    bool m_layerMaskFailed = false;
#endif
    std::map<WebGPUResourceID, SynchronizedBuffer> m_synchronizedBuffers;
};

#ifdef RIVE_CANVAS
rive::cmd::DeferredCanvasHost* WebGPUFactory::canvasContentHost() { return s_activeRenderer; }
#endif

WebGPURenderer* WebGPUFactory::currentRenderer()
{
    for (WebGPURenderer* renderer : s_renderers)
    {
        if (renderer->deviceGeneration() == t_deviceGeneration)
        {
            return renderer;
        }
    }
    return nullptr;
}

void WebGPUFactory::onBufferDeleted(WebGPURenderBuffer* buffer)
{
    for (WebGPURenderer* renderer : s_renderers)
    {
        renderer->onBufferDeleted(buffer->uniqueID());
    }
}

rcp<RenderImage> WebGPUFactory::decodeImage(Span<const uint8_t> encodedBytes)
{
#ifdef RIVE_WEBGPU_REPLAY_WORKER
    // The browser decode is the page's; the worker decodes through its own
    // bitmaps.
    if (onReplayWorkerThread())
    {
        return make_rcp<WebGPURenderImage>(encodedBytes, true);
    }
#endif
    return make_rcp<WebGPURenderImage>(encodedBytes);
}

RenderImage* WebGPURenderImage::prep(WebGPURenderer* renderer)
{
#ifdef RIVE_WEBGPU_REPLAY_WORKER
    if (renderer->onReplayWorker())
    {
        return m_shared ? prepOnWorker(renderer) : prepOnThisThread(renderer);
    }
    decodePageCopy();
#endif
    return prepOnThisThread(renderer);
}

RenderImage* WebGPURenderImage::prepOnThisThread(WebGPURenderer* renderer)
{
    const uint32_t generation = renderer->deviceGeneration();
    if (m_page.generation == generation)
    {
        return m_page.renderImage.get();
    }
    // The renderer's device was lost and replaced; it draws nothing new.
    if (generation != t_deviceGeneration)
    {
        return nullptr;
    }
    if (!m_hasBitmap && m_pixels.empty())
    {
        // Uploaded to a device that has since been replaced.
        decodeKept();
        return nullptr;
    }
    // Past the device's limit WebGPU hands back an invalid texture, not a
    // null one, so it has to be refused here. The bitmap or pixels go, so the
    // image draws nothing on this device instead of trying again every draw.
    RenderContext* renderContext = renderer->gpuRenderContext();
    if (!fitsDevice(renderContext, m_Width, m_Height))
    {
        m_page = {generation, nullptr};
        releaseSource();
        return nullptr;
    }
    rcp<RiveRenderImage> renderImage = upload(renderContext, m_Width, m_Height, m_hasBitmap);
    if (renderImage == nullptr)
    {
        return nullptr;
    }
    m_page = {generation, std::move(renderImage)};
    // The texture has them now.
    releaseSource();
    return m_page.renderImage.get();
}

#ifdef RIVE_WEBGPU_REPLAY_WORKER
RenderImage* WebGPURenderImage::prepOnWorker(WebGPURenderer* renderer)
{
    if (!m_arrivedOnWorker.load(std::memory_order_acquire))
    {
        return nullptr;
    }
    if (m_worker.renderImage != nullptr && m_worker.generation == renderer->deviceGeneration())
    {
        return m_worker.renderImage.get();
    }
    // Made on a device that has since been replaced.
    m_worker = {};
    const bool fromPixels = m_encoded.empty();
    const uint32_t width = fromPixels ? m_Width : static_cast<uint32_t>(m_workerWidth);
    const uint32_t height = fromPixels ? m_Height : static_cast<uint32_t>(m_workerHeight);
    RenderContext* renderContext = renderer->gpuRenderContext();
    if (width == 0 || height == 0 || !fitsDevice(renderContext, width, height))
    {
        return nullptr;
    }
    // The worker keeps its bitmap, for the next device.
    rcp<RiveRenderImage> renderImage = upload(renderContext, width, height, !fromPixels);
    if (renderImage == nullptr)
    {
        return nullptr;
    }
    m_worker = {renderer->deviceGeneration(), std::move(renderImage)};
    return m_worker.renderImage.get();
}
#endif

rcp<RenderImage> WebGPUFactory::onMakeImageFromPixels(uint32_t width,
                                                      uint32_t height,
                                                      Span<const uint8_t> rgbaPremul)
{
#ifdef RIVE_WEBGPU_REPLAY_WORKER
    if (onReplayWorkerThread())
    {
        return make_rcp<WebGPURenderImage>(width, height, rgbaPremul, true);
    }
#endif
    return make_rcp<WebGPURenderImage>(width, height, rgbaPremul);
}

rcp<RenderPaint> WebGPUFactory::makeRenderPaint() { return make_rcp<WebGPURenderPaint>(); }

rcp<RenderBuffer> WebGPUFactory::makeRenderBuffer(RenderBufferType type,
                                                  RenderBufferFlags flags,
                                                  size_t sizeInBytes)
{
    return make_rcp<WebGPURenderBuffer>(type, flags, sizeInBytes);
}

#if defined(RIVE_CANVAS) && defined(RIVE_ORE)
// Replays a recorded frame into this renderer's canvas texture. Script GPU
// passes and Rive's own draws record into the renderer's encoder, which
// submits at the end of the frame, and earlier when a second Ore frame or a
// full buffer ring needs it.
class WebGPUFrameSink : public cmd::HostFrameSink
{
public:
    WebGPUFrameSink(WebGPURenderer* renderer,
                    uint64_t target,
                    bool clear,
                    ColorInt color,
                    bool replayOre) :
        HostFrameSink(clear, color, target, replayOre), m_renderer(renderer)
    {}

    RenderContext* renderContext() override { return m_renderer->gpuRenderContext(); }

    // Replay decodes take the browser path too.
    Factory* factory() override { return WebGPUFactory::Instance(); }

    // Ore moves the encoder out of what it is given, so it gets its own
    // reference to the frame's encoder.
    ore::Context::FrameDescriptor oreFrame() override
    {
        m_oreEncoder = m_renderer->encoderForOreFrame();
        return {.externalCommandBuffer = &m_oreEncoder,
                .safeFrameNumber = 0,
                .currentFrameNumber = 0};
    }

    gpu::RenderTarget* targetRenderTarget() override { return m_renderer->screenRenderTarget(); }

    Renderer* beginScreen(uint64_t, bool clear, uint32_t color) override
    {
        m_renderer->beginScreenFrame(clear ? gpu::LoadAction::clear
                                           : gpu::LoadAction::preserveRenderTarget,
                                     color);
        return m_renderer;
    }

    gpu::RenderTarget* outputRenderTarget(uint32_t slot) override
    {
        gpu::RenderCanvas* eye = m_renderer->xrEye(slot);
        return eye != nullptr ? eye->renderTarget() : nullptr;
    }

    rcp<ore::TextureView> outputDepthView(uint32_t slot) override
    {
        return m_renderer->xrDepth(slot);
    }

    RenderImage* prepForeignImage(RenderImage* image) override
    {
        const RenderImage* prepared = image;
        return m_renderer->prepImage(prepared) ? const_cast<RenderImage*>(prepared) : nullptr;
    }

    // Replayed images are WebGPU images, which a plain RiveRenderer drops
    // until they upload, so content draws through one that uploads them.
    Renderer* beginCanvasContent(gpu::RenderCanvas* canvas, uint32_t clearColor) override
    {
        m_activeCanvas = canvas;
        m_renderer->impl()->ensureCanvasBacking(canvas);
        m_renderer->gpuRenderContext()->beginFrame(m_renderer->canvasFrame(canvas, clearColor));
        m_contentRenderer = m_renderer->makeContentRenderer();
        return m_contentRenderer.get();
    }

    // Into the frame's encoder, so the frame still submits once.
    void endCanvasContent() override
    {
        if (m_activeCanvas == nullptr)
        {
            return;
        }
        m_renderer->flushTo(m_activeCanvas->renderTarget());
        m_contentRenderer.reset();
        m_activeCanvas = nullptr;
    }

private:
    WebGPURenderer* m_renderer;
    wgpu::CommandEncoder m_oreEncoder;
    std::unique_ptr<RiveRenderer> m_contentRenderer;
};

bool WebGPURenderer::attachSession(WebGPUDeferredSession* session)
{
    if (session == nullptr)
    {
        return false;
    }
    if (m_session == session)
    {
        return true;
    }
    if (m_session != nullptr || session->everBound())
    {
        return false;
    }
    session->bindReplayCaps(ore::ReplayCaps::from(*m_renderContext->getOreContext()));
    session->bindRenderContext(m_renderContext.get());
    m_screenTarget = session->acquireScreenTarget();
    m_host.bindSession(session, m_screenTarget);
    m_session = session;
    session->bindRenderer(this);
    return true;
}

void WebGPURenderer::detachSession()
{
    if (m_session == nullptr)
    {
        return;
    }
    WebGPUDeferredSession* session = m_session;
    m_session = nullptr;
    m_target = nullptr;
    session->abandonTargetFrame(m_screenTarget);
    session->resetFrame();
    session->releaseScreenTarget(m_screenTarget);
    m_screenTarget = 0;
    m_host.bindSession(nullptr);
    m_host.replayer().reset();
    session->bindRenderContext(nullptr);
    session->bindRenderer(nullptr);
}

void WebGPURenderer::deferredFlush()
{
    m_target = nullptr;
    if (!m_session->endTargetFrame(m_screenTarget))
    {
        return;
    }
    WebGPUFrameSink sink(this,
                         m_screenTarget,
                         m_host.doClear(),
                         m_host.clearColor(),
                         m_host.replayOre());
    // In a WebXR session the canvas is not shown, so the 2D content goes to
    // the panel's image and the views go to the session.
    const bool xr = inXR();
    const bool replayed = m_host.replayInline(sink, [this, xr] {
        flushTo(xr ? m_xr.panel(m_renderContext.get(), *m_session->xr(), m_width, m_height)
                   : screenRenderTarget());
    });
    if (xr && replayed)
    {
        m_xr.layPanel(
            m_renderContext.get(),
            *m_session,
            m_host.replayer().replayedOutputs(),
            m_host.replayer().outputsHeld(),
            [this](RenderContext::FrameDescriptor& frame) { applyFrameMode(frame); },
            [this](gpu::RenderTarget* target) { flushTo(target); });
    }
    // Script passes recorded even when nothing reached the screen.
    submit();
}

EM_JS(emscripten::EM_VAL, xr_texture_object, (WGPUTexture texture), {
    return Emval.toHandle(WebGPU.getJsObject(texture));
});

emscripten::val WebGPURenderer::xrEyeTexture(uint32_t slot)
{
    gpu::RenderCanvas* eye = m_xr.drawnEye(slot);
    if (eye == nullptr || !eye->isBacked())
    {
        return emscripten::val::null();
    }
    auto* target = static_cast<RenderTargetWebGPU*>(eye->renderTarget());
    return emscripten::val::take_ownership(xr_texture_object(target->targetTexture().Get()));
}

rcp<RenderImage> WebGPUDeferredSession::decodeImage(Span<const uint8_t> bytes)
{
#ifdef RIVE_WEBGPU_REPLAY_WORKER
    // Only the worker draws for a session no page renderer holds.
    if (m_renderer == nullptr && s_replayWorkerEnabled.load(std::memory_order_relaxed))
    {
        auto image = make_rcp<WebGPURenderImage>(bytes, true);
        if (!m_everBound)
        {
            image->holdSize();
            m_unsettled.push_back(image);
        }
        return image;
    }
#endif
    return WebGPUFactory::Instance()->decodeImage(bytes);
}

void WebGPUDeferredSession::settleImages(bool onPage)
{
#ifdef RIVE_WEBGPU_REPLAY_WORKER
    for (const rcp<RenderImage>& image : m_unsettled)
    {
        static_cast<WebGPURenderImage*>(image.get())->drawnOnPage(onPage);
    }
    m_unsettled.clear();
#endif
}

rcp<RenderImage> WebGPUDeferredSession::onMakeImageFromPixels(uint32_t width,
                                                              uint32_t height,
                                                              Span<const uint8_t> rgbaPremul)
{
#ifdef RIVE_WEBGPU_REPLAY_WORKER
    if (s_replayWorkerEnabled.load(std::memory_order_relaxed))
    {
        return make_rcp<WebGPURenderImage>(width, height, rgbaPremul, true);
    }
#endif
    return WebGPUFactory::Instance()->makeImageFromPixels(width, height, rgbaPremul);
}

WebGPUDeferredSession::~WebGPUDeferredSession()
{
    if (m_renderer != nullptr)
    {
        m_renderer->detachSession();
    }
}

WebGPUDeferredSession* makeDeferredSession() { return new WebGPUDeferredSession(); }

bool sessionRecordedThisFrame(WebGPUDeferredSession* session)
{
    return session != nullptr && session->recordedThisFrame();
}
#ifdef RIVE_WEBGPU_REPLAY_WORKER
void WebGPURenderer::replaySnapshot(const cmd::DeferredFrame& frame,
                                    uint64_t target,
                                    bool clear,
                                    ColorInt color,
                                    bool replayOre)
{
    WebGPUFrameSink sink(this, target, clear, color, replayOre);
    m_host.replayer().replayFrame(frame, sink);
    if (sink.began())
    {
        flushToTarget();
    }
    // Script passes recorded even when nothing reached the screen.
    submit();
    WebGPUFactory::Instance()->bindActiveRenderer(nullptr);
}

// Frames the worker submitted that the GPU has yet to finish. Each holds its
// slot until the queue reports the work done. Worker only.
class WebGPUWorkDone : public RefCnt<WebGPUWorkDone>
{
public:
    // Calls done once the GPU has finished everything submitted on queue.
    void track(const wgpu::Queue& queue, std::function<void()> done)
    {
        m_frames.push_back(std::move(done));
        queue.OnSubmittedWorkDone(
            wgpu::CallbackMode::AllowSpontaneous,
            [self = ref_rcp(this), epoch = m_epoch](wgpu::QueueWorkDoneStatus, wgpu::StringView) {
                self->finished(epoch);
            });
    }

    // Frees every slot now, for a device or canvas that is going away. Their
    // callbacks may still come, and are ignored.
    void retireAll()
    {
        ++m_epoch;
        std::deque<std::function<void()>> frames = std::move(m_frames);
        m_frames.clear();
        for (std::function<void()>& done : frames)
        {
            done();
        }
    }

private:
    // A queue finishes its work in order, so this is the oldest frame.
    void finished(uint32_t epoch)
    {
        if (epoch != m_epoch || m_frames.empty())
        {
            return;
        }
        std::function<void()> done = std::move(m_frames.front());
        m_frames.pop_front();
        done();
    }

    std::deque<std::function<void()>> m_frames;
    uint32_t m_epoch = 0;
};

// A canvas transferred to the replay worker, kept for the canvas's life so the
// renderers that take it in turn share one surface. The page records for it;
// its surface, renderer and resident resources live on the worker and only the
// worker touches them.
// The caps scripts read, measured on the worker's device before any canvas
// arrives, so a file can initialise its scripts first.
static ore::ReplayCaps s_pageCaps;
static std::atomic<bool> s_pageCapsReady{false};

class ReplaySurface : public RefCnt<ReplaySurface>
{
public:
    enum class State
    {
        pending,
        ready,
        failed,
    };

    // ---- Page ----
    State state() const { return m_state.load(std::memory_order_acquire); }
    // Published by the worker before ready, so read only after it.
    const ore::ReplayCaps& caps() const { return m_caps; }
    RenderContext* renderContext() const { return m_renderContext.load(std::memory_order_acquire); }
    // The backend makes its own depth and stencil, so inkbleed always works.
    bool canInkbleed() const { return true; }
    uint32_t framesInFlight() const { return m_framesInFlight.load(std::memory_order_acquire); }
    void noteFrameQueued() { m_framesInFlight.fetch_add(1, std::memory_order_relaxed); }
    // Bumped when a replaced device drops everything resident.
    uint32_t generation() const { return m_generation.load(std::memory_order_acquire); }
    bool lost() const { return m_lost.load(std::memory_order_acquire); }
    // The worker's caps once its probe has measured them, else null.
    static const ore::ReplayCaps* pageCaps()
    {
        return s_pageCapsReady.load(std::memory_order_acquire) ? &s_pageCaps : nullptr;
    }
    // Scripts may draw into the canvas, as on the page, in the format the
    // worker configures it with (webgpu_replay_worker.js).
    static ore::Context::TargetDesc screenTarget(int width, int height)
    {
        static const bool bgra = EM_ASM_INT({ return riveCanvasPrefersBGRA() ? 1 : 0; }) != 0;
        return ore::Context::TargetDesc::color8(width, height, bgra);
    }

    // ---- Worker ----
    // The message that brought the canvas registered it under the name
    // webgpu_replay_worker.js gives it.
    void attach(int width, int height, bool inkbleed, bool bgra)
    {
        m_width = width;
        m_height = height;
        m_inkbleed = inkbleed;
        m_format = bgra ? wgpu::TextureFormat::BGRA8Unorm : wgpu::TextureFormat::RGBA8Unorm;
        if (m_retired)
        {
            // The canvas went before it arrived.
            retire();
            return;
        }
        m_surface = makeCanvasSurface("!rive-webgpu-replay-canvas");
        if (!build())
        {
            fprintf(stderr, "Rive: the replay worker could not draw with WebGPU.\n");
            m_state.store(State::failed, std::memory_order_release);
            return;
        }
        m_caps = ore::ReplayCaps::from(*m_renderer->gpuRenderContext()->getOreContext());
        m_state.store(State::ready, std::memory_order_release);
    }

    // The newest renderer on the canvas owns the replayer, so an older one's
    // frames and release no longer touch it.
    void claim(uint32_t owner)
    {
        m_owner = owner;
        if (m_renderer != nullptr)
        {
            m_renderer->resetReplay();
        }
    }

    void replay(std::shared_ptr<cmd::DeferredFrame> frame,
                uint32_t owner,
                uint32_t generation,
                uint64_t target,
                int width,
                int height,
                bool clear,
                ColorInt color,
                bool replayOre)
    {
        // A lost device draws nothing, and a frame recorded before a restore
        // names resources that no longer exist, but either still retires.
        if (m_renderer != nullptr && !m_lost && owner == m_owner &&
            generation == this->generation())
        {
            resize(width, height);
            m_renderer->replaySnapshot(*frame, target, clear, color, replayOre);
            frame.reset();
            m_workDone->track(m_renderer->device().GetQueue(), [surface = ref_rcp(this)] {
                surface->m_framesInFlight.fetch_sub(1, std::memory_order_release);
            });
            return;
        }
        frame.reset();
        m_framesInFlight.fetch_sub(1, std::memory_order_release);
    }

    void setInkbleed(bool enabled)
    {
        m_inkbleed = enabled;
        if (m_renderer != nullptr)
        {
            m_renderer->setInkbleed(enabled);
        }
    }

    // The session is gone, so its resident resources and unreplayed frame go
    // too. The surface stays for the canvas's next renderer.
    void release(uint32_t owner, std::shared_ptr<cmd::DeferredFrame> leftover)
    {
        leftover.reset();
        if (owner != m_owner)
        {
            return;
        }
        if (m_renderer != nullptr)
        {
            m_renderer->resetReplay();
        }
        m_replacedRenderers.clear();
    }

    // The canvas itself is gone.
    void retire()
    {
        m_workDone->retireAll();
        m_retired = true;
        EM_ASM({ Module["riveReplayWorkerForget"]($0); }, this);
        m_replacedRenderers.clear();
        m_renderer.reset();
        m_surface = nullptr;
    }

    void contextLost()
    {
        m_lost = true;
        // The lost device may never report the work done.
        m_workDone->retireAll();
    }

    // Everything resident died with the old device, so the page has to record
    // it all again through a fresh renderer.
    void contextRestored()
    {
        if (m_retired || m_renderer == nullptr)
        {
            return;
        }
        // Its session still points at its render context until the page
        // reloads and lets go of it.
        m_replacedRenderers.push_back(std::move(m_renderer));
        if (!build())
        {
            m_state.store(State::failed, std::memory_order_release);
            return;
        }
        m_lost = false;
        m_generation.fetch_add(1, std::memory_order_release);
        // An instance with nothing animating would otherwise never look.
        ReplayWorker::Instance().postToMain([surface = ref_rcp(this)] {
            EM_ASM({ Module["riveReplaySurfaceRestored"]($0); }, surface.get());
        });
    }

private:
    // The renderer clamps to the device's limit and sets the canvas's size.
    void resize(int width, int height)
    {
        if (width == m_width && height == m_height)
        {
            return;
        }
        m_width = width;
        m_height = height;
        m_renderer->resize(width, height);
    }

    bool build()
    {
        const wgpu::Device& device = t_device;
        if (device == nullptr || m_surface == nullptr)
        {
            return false;
        }
        std::unique_ptr<RenderContext> renderContext =
            RenderContextWebGPUImpl::MakeContext(nullptr,
                                                 device,
                                                 device.GetQueue(),
                                                 contextOptions());
        if (renderContext == nullptr)
        {
            return false;
        }
        m_renderer = std::make_unique<WebGPURenderer>(std::move(renderContext),
                                                      device,
                                                      m_surface,
                                                      m_format,
                                                      m_width,
                                                      m_height);
        m_renderer->markReplayWorker();
        if (m_inkbleed)
        {
            m_renderer->setInkbleed(true);
        }
        m_renderContext.store(m_renderer->gpuRenderContext(), std::memory_order_release);
        m_lost = false;
        return true;
    }

    std::atomic<State> m_state{State::pending};
    ore::ReplayCaps m_caps;
    std::atomic<RenderContext*> m_renderContext{nullptr};
    std::atomic<uint32_t> m_framesInFlight{0};
    std::atomic<uint32_t> m_generation{0};

    wgpu::Surface m_surface;
    wgpu::TextureFormat m_format = wgpu::TextureFormat::RGBA8Unorm;
    std::unique_ptr<WebGPURenderer> m_renderer;
    std::vector<std::unique_ptr<WebGPURenderer>> m_replacedRenderers;
    int m_width = 0;
    int m_height = 0;
    bool m_inkbleed = false;
    bool m_retired = false;
    std::atomic<bool> m_lost{false};
    uint32_t m_owner = 0;
    rcp<WebGPUWorkDone> m_workDone = make_rcp<WebGPUWorkDone>();
};

using WebGPUWorkerRenderer = cmd::WebWorkerRenderer<ReplaySurface, WebGPUDeferredSession>;

// Takes the canvas's surface, or makes it on the canvas's first renderer.
WebGPUWorkerRenderer* makeWorkerRenderer(int width, int height, bool inkbleed, uintptr_t surface)
{
    return new WebGPUWorkerRenderer(surface != 0
                                        ? ref_rcp(reinterpret_cast<ReplaySurface*>(surface))
                                        : make_rcp<ReplaySurface>(),
                                    width,
                                    height,
                                    inkbleed);
}

// Pages that enable the worker decode their deferred files' images on it.
EXPORT void riveReplayWorkerEnable()
{
    s_replayWorkerEnabled.store(true, std::memory_order_relaxed);
}

EXPORT bool riveReplayWorkerListening() { return ReplayWorker::Instance().listening(); }

EXPORT uintptr_t riveReplayWorkerThread()
{
    return reinterpret_cast<uintptr_t>(ReplayWorker::Instance().thread());
}

EXPORT void
riveReplayWorkerAttach(ReplaySurface* surface, int width, int height, bool inkbleed, bool bgra)
{
    rcp<ReplaySurface> adopted(surface);
    adopted->attach(width, height, inkbleed, bgra);
}

// The page waits on this, so it answers even when the worker has no device.
EXPORT void riveReplayWorkerProbeCaps()
{
    if (t_device != nullptr)
    {
        std::unique_ptr<RenderContext> renderContext =
            RenderContextWebGPUImpl::MakeContext(nullptr,
                                                 t_device,
                                                 t_device.GetQueue(),
                                                 contextOptions());
        if (renderContext != nullptr)
        {
            s_pageCaps = ore::ReplayCaps::from(*renderContext->getOreContext());
        }
    }
    s_pageCapsReady.store(true, std::memory_order_release);
    ReplayWorker::Instance().postToMain([] { EM_ASM({ Module["riveReplayCapsArrived"](); }); });
}

EXPORT void riveReplayWorkerContextLost(ReplaySurface* surface) { surface->contextLost(); }

EXPORT void riveReplayWorkerContextRestored(ReplaySurface* surface) { surface->contextRestored(); }

// The canvas was collected, so its surface goes, behind every queued frame.
EXPORT void riveReplaySurfaceRelease(ReplaySurface* surface)
{
    ReplayWorker::Instance().post([adopted = rcp<ReplaySurface>(surface)] { adopted->retire(); });
}
#endif // RIVE_WEBGPU_REPLAY_WORKER

#endif // RIVE_CANVAS && RIVE_ORE

Factory* jsFactory() { return WebGPUFactory::Instance(); }

Factory* jsSessionFactory(const emscripten::val& session)
{
#if defined(RIVE_CANVAS) && defined(RIVE_ORE)
    if (!session.isUndefined() && !session.isNull())
    {
        return session.as<WebGPUDeferredSession*>(allow_raw_pointers());
    }
#endif
    return WebGPUFactory::Instance();
}

// This thread's device, imported from JS: the page's (webgpu_renderer.js) or
// the replay worker's own, or null when it could not get one. Renderers made
// from now on draw with it; older ones keep theirs. viewportMustFitTarget is
// whether the device rejects a viewport that reaches past its target.
EXPORT void riveWebGPUSetDevice(WGPUDevice device, bool viewportMustFitTarget)
{
    t_device = device != nullptr ? wgpu::Device::Acquire(device) : wgpu::Device();
    t_viewportMustFitTarget = device != nullptr && viewportMustFitTarget;
    ++t_deviceGeneration;
#ifdef RIVE_CANVAS
    t_deviceLoss = device != nullptr ? std::make_shared<ore::DeviceLoss>() : nullptr;
#endif
}

// The device last handed over is gone, by the page's own destroy() or not.
EXPORT void riveWebGPUDeviceLost(bool destroyed)
{
#ifdef RIVE_CANVAS
    if (t_deviceLoss != nullptr)
    {
        t_deviceLoss->note(destroyed ? ore::DeviceLostReason::destroyed
                                     : ore::DeviceLostReason::unknown,
                           "the WebGPU device was lost");
    }
#endif
}

// Draws with the device webgpu_renderer.js last handed over; the canvas is
// found by the name that file registers it under for the lookup.
WebGPURenderer* makeWebGPURenderer(std::string selector, int width, int height, bool bgra)
{
    if (t_device == nullptr)
    {
        return nullptr;
    }
    wgpu::Device device = t_device;
    wgpu::Surface surface = makeCanvasSurface(selector.c_str());
    if (surface == nullptr)
    {
        return nullptr;
    }

    auto renderContext =
        RenderContextWebGPUImpl::MakeContext(nullptr, device, device.GetQueue(), contextOptions());
    if (renderContext == nullptr)
    {
        return nullptr;
    }
    return new WebGPURenderer(std::move(renderContext),
                              std::move(device),
                              std::move(surface),
                              bgra ? wgpu::TextureFormat::BGRA8Unorm
                                   : wgpu::TextureFormat::RGBA8Unorm,
                              width,
                              height);
}

class WebGPURenderImageWrapper : public wrapper<RenderImage>
{
public:
    EMSCRIPTEN_WRAPPER(WebGPURenderImageWrapper);
    void unref() { RenderImage::unref(); }
    // Every image decodeWebGPUImage() makes is a WebGPURenderImage.
    uint32_t imageID() const
    {
        return static_cast<const WebGPURenderImage*>(static_cast<const RenderImage*>(this))
            ->imageID();
    }
};

WebGPURenderImageWrapper* decodeWebGPUImage(emscripten::val byteArray, emscripten::val session)
{
    std::vector<unsigned char> bytes;
    const auto length = byteArray["byteLength"].as<unsigned>();
    bytes.resize(length);
    copyFromJS(byteArray, bytes.data(), length);
    rcp<RenderImage> image;
#ifdef RIVE_WEBGPU_REPLAY_WORKER
    // Without a session any canvas may draw it, so both threads decode now.
    if ((session.isUndefined() || session.isNull()) &&
        s_replayWorkerEnabled.load(std::memory_order_relaxed))
    {
        auto shared = make_rcp<WebGPURenderImage>(bytes, true);
        shared->drawnAnywhere();
        shared->decodePageCopy();
        image = std::move(shared);
    }
    else
#endif
    {
        image = jsSessionFactory(session)->decodeImage(bytes);
    }
    // Owned by JS until it calls unref().
    image->ref();
    return static_cast<WebGPURenderImageWrapper*>(image.get());
}

EMSCRIPTEN_BINDINGS(RiveWASM_WebGPU)
{
    class_<Renderer>("Renderer")
        .function("save", &Renderer::save)
        .function("restore", &Renderer::restore)
        .function("transform", &Renderer::transform, allow_raw_pointers())
        .function("modulateOpacity", &Renderer::modulateOpacity)
        .function("drawPath", &Renderer::drawPath, allow_raw_pointers())
        .function("clipPath", &Renderer::clipPath, allow_raw_pointers())
        .function(
            "align",
            select_overload<void(Renderer&, Fit, JsAlignment, const AABB&, const AABB&, float)>(
                [](Renderer& self,
                   Fit fit,
                   JsAlignment alignment,
                   const AABB& frame,
                   const AABB& content,
                   float scaleFactor) {
                    self.align(fit, convertAlignment(alignment), frame, content, scaleFactor);
                }));
    class_<WebGPURenderer, base<Renderer>>("WebGPURenderer")
        .function("clear", &WebGPURenderer::clear)
        .function("flush", &WebGPURenderer::flush)
        .function("resize", &WebGPURenderer::resize)
        .function("saveClipRect", &WebGPURenderer::saveClipRect)
        .function("setInkbleed", &WebGPURenderer::setInkbleed)
#if defined(RIVE_CANVAS) && defined(RIVE_ORE)
        .function("attachSession", &WebGPURenderer::attachSession, allow_raw_pointers())
        .function("detachSession", &WebGPURenderer::detachSession)
        .function("deferredActive", &WebGPURenderer::deferredActive)
        .function("xrEyeTexture", &WebGPURenderer::xrEyeTexture)
#endif
        .function("restoreClipRect", &WebGPURenderer::restoreClipRect);
    class_<RenderImage>("RenderImage")
        .function("unref", &WebGPURenderImageWrapper::unref)
        .function("imageID", &WebGPURenderImageWrapper::imageID)
        .allow_subclass<WebGPURenderImageWrapper>("RenderImageWrapper");

#if defined(RIVE_CANVAS) && defined(RIVE_ORE)
    bindWebXRSession<WebGPUDeferredSession>(
        class_<WebGPUDeferredSession, base<Factory>>("DeferredSession")
            .function("recordedThisFrame", &sessionRecordedThisFrame, allow_raw_pointers()));
    function("makeDeferredSession", &makeDeferredSession, allow_raw_pointers());
#endif
#ifdef RIVE_WEBGPU_REPLAY_WORKER
    class_<WebGPUWorkerRenderer, base<Renderer>>("WebGPUWorkerRenderer")
        .function("clear", &WebGPUWorkerRenderer::clear)
        .function("flush", &WebGPUWorkerRenderer::flush)
        .function("resize", &WebGPUWorkerRenderer::resize)
        .function("setInkbleed", &WebGPUWorkerRenderer::setInkbleed)
        .function("attachSession", &WebGPUWorkerRenderer::attachSession, allow_raw_pointers())
        .function("detachSession", &WebGPUWorkerRenderer::detachSession)
        .function("deferredActive", &WebGPUWorkerRenderer::deferredActive)
        .function("acceptsFrame", &WebGPUWorkerRenderer::acceptsFrame)
        .function("contextRestored", &WebGPUWorkerRenderer::contextRestored)
        .function("surfaceRef", &WebGPUWorkerRenderer::surfaceRef);
    function("makeWorkerRenderer", &makeWorkerRenderer, allow_raw_pointers());
#endif
    function("makeWebGPURenderer", &makeWebGPURenderer, allow_raw_pointers());
    function("decodeWebGPUImage", &decodeWebGPUImage, allow_raw_pointers());
}

#endif // RIVE_WEBGPU_RENDERER
