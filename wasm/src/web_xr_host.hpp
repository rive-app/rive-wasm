/*
 * Copyright 2026 Rive
 */

// What the WebGL and WebGPU runtimes share of showing a file through WebXR.

#ifndef _RIVE_WEB_XR_HOST_HPP_
#define _RIVE_WEB_XR_HOST_HPP_

#include "rive/renderer/cmd/deferred_session.hpp"
#include "rive/xr/xr_panel.hpp"
#include "rive/renderer/render_canvas.hpp"
#include "rive/renderer/render_context.hpp"
#include "rive/renderer/render_context_impl.hpp"
#include "rive/renderer/rive_renderer.hpp"
#include "rive/xr/xr_host.hpp"

#include <emscripten/bind.h>
#include <emscripten/val.h>

#include <memory>
#include <optional>
#include <vector>

namespace rive
{
// The headset as the page reports it from WebXR at the top of each frame.
class WebXRHost : public XRHost
{
public:
    SessionState state = SessionState::none;
    BlendMode blend = BlendMode::opaque;
    Space origin = Space::floor;
    uint32_t frame = 0;
    double time = 0;
    std::vector<XRViewState> views;
    std::vector<XRInputState> inputs;
    // Every input's joints end to end, eight floats a joint, whether or not
    // it has any.
    std::vector<float> joints;
    // The canvas's width over its height, and what points at the panel.
    float aspect = 1;
    cmd::XRPanelPointers pointers;
    // The clip planes the latched cameras were built with.
    float latchedNearZ = 0.1f;
    float latchedFarZ = 1000;

    SessionState sessionState() const override { return state; }
    BlendMode blendMode() const override { return blend; }
    Space space() const override { return origin; }
    uint32_t frameId() const override { return frame; }
    double displayTime() const override { return time; }
    uint32_t viewCount() const override { return (uint32_t)views.size(); }
    XRViewState view(uint32_t index) const override { return views[index]; }
    uint32_t inputCount() const override { return (uint32_t)inputs.size(); }
    XRInputState input(uint32_t index) const override { return inputs[index]; }
    // The display's rate and the rates it has, as the page last said.
    float rate = 0;
    std::vector<float> rates;
    float refreshRate() const override { return rate; }
    uint32_t refreshRates(float* out, uint32_t room) const override
    {
        const uint32_t count = std::min<uint32_t>((uint32_t)rates.size(), room);
        std::copy_n(rates.begin(), count, out);
        return count;
    }
    // Kept for the page, which reaches the gamepads, to play after the frame:
    // an input's index, then amplitude, seconds and frequency.
    std::vector<float> vibrations;
    void vibrate(uint32_t index, float amplitude, float seconds, float frequency) override
    {
        vibrations.insert(vibrations.end(), {(float)index, amplitude, seconds, frequency});
    }
    // A session that ended takes what was asked of its hardware with it.
    void forgetHardware()
    {
        vibrations.clear();
        rate = 0;
        rates.clear();
    }
    bool inputJoints(uint32_t index, XRJointState* out) const override
    {
        constexpr size_t kFloats = kXRJointCount * 8;
        if (!inputs[index].hasJoints || joints.size() < (index + 1) * kFloats)
        {
            return false;
        }
        const float* in = joints.data() + index * kFloats;
        for (uint32_t i = 0; i < kXRJointCount; i++, in += 8)
        {
            memcpy(out[i].position, in, sizeof(out[i].position));
            memcpy(out[i].orientation, in + 3, sizeof(out[i].orientation));
            out[i].radius = in[7];
        }
        return true;
    }

    void placePanel() { cmd::xrPlacePanel(panel(), *this, m_panelPlaced); }
    XRPanelState worldPanel() const { return cmd::xrWorldPanel(*this, aspect); }

    void end()
    {
        state = SessionState::none;
        views.clear();
        inputs.clear();
        joints.clear();
        pointers = {};
        m_panelPlaced = {};
        frame++;
    }

private:
    cmd::XRPanelPlacement m_panelPlaced;
};

// The XR half of a file's recording session, which each runtime's own
// session class takes on.
class WebXRSession
{
public:
    virtual ~WebXRSession() = default;
    virtual cmd::DeferredSession& xrRecorder() = 0;

    // Makes the session a headset's, before the file imports, so its scripts
    // see XR views. There is no WebXR session yet and may never be one.
    void enableXR()
    {
        if (m_xr == nullptr)
        {
            m_xr = std::make_unique<WebXRHost>();
            xrRecorder().setXRHost(m_xr.get());
        }
    }
    WebXRHost* xr() const { return m_xr.get(); }
    // How many sessions have ended, for what is kept only within one.
    uint32_t xrEnded() const { return m_xrEnded; }
    bool inXR() const { return m_xr != nullptr && m_xr->viewCount() != 0; }

    // What scripts asked for, for the page to request a session with: a
    // blend mode or a space as its number, -1 while unstated.
    int xrPreferredBlendMode() const
    {
        auto mode = m_xr != nullptr ? m_xr->preferredBlendMode() : std::nullopt;
        return mode ? (int)*mode : -1;
    }
    int xrPreferredSpace() const
    {
        auto space = m_xr != nullptr ? m_xr->preferredSpace() : std::nullopt;
        return space ? (int)*space : -1;
    }
    // Tells scripts the display's rate and answers the one of `rates` they
    // would like it to run at, zero for none.
    float xrRefreshRates(float rate, emscripten::val rates)
    {
        if (m_xr == nullptr)
        {
            return 0;
        }
        m_xr->rate = rate;
        m_xr->rates = emscripten::convertJSArrayToNumberVector<float>(rates);
        return m_xr->nearestPreferredRate(m_xr->rates.data(), (uint32_t)m_xr->rates.size());
    }
    float xrNear() const { return m_xr != nullptr ? m_xr->nearZ() : 0; }
    float xrFar() const { return m_xr != nullptr ? m_xr->farZ() : 0; }

    // One XR frame's cameras and inputs as runs of floats, laid out as xr.ts
    // packs them. `nearZ` and `farZ` are what the cameras were built with.
    void latchXR(int state,
                 int blendMode,
                 int space,
                 double displayTime,
                 uint32_t viewWidth,
                 uint32_t viewHeight,
                 float nearZ,
                 float farZ,
                 float canvasAspect,
                 emscripten::val viewFloats,
                 emscripten::val inputFloats,
                 emscripten::val jointFloats)
    {
        if (m_xr == nullptr)
        {
            return;
        }
        constexpr size_t kViewFloats = 12;
        constexpr size_t kInputFloats = 24;
        const std::vector<float> views =
            emscripten::convertJSArrayToNumberVector<float>(viewFloats);
        const std::vector<float> inputs =
            emscripten::convertJSArrayToNumberVector<float>(inputFloats);
        m_xr->state = (XRHost::SessionState)state;
        m_xr->blend = (XRHost::BlendMode)blendMode;
        m_xr->origin = (XRHost::Space)space;
        m_xr->time = displayTime;
        m_xr->frame++;
        m_xr->views.resize(views.size() / kViewFloats);
        for (size_t i = 0; i < m_xr->views.size(); i++)
        {
            const float* in = views.data() + i * kViewFloats;
            XRViewState& view = m_xr->views[i];
            view.eye = (XRViewState::Eye)in[0];
            memcpy(view.position, in + 1, sizeof(view.position));
            memcpy(view.orientation, in + 4, sizeof(view.orientation));
            view.fovLeft = in[8];
            view.fovRight = in[9];
            view.fovUp = in[10];
            view.fovDown = in[11];
            view.nearZ = nearZ;
            view.farZ = farZ;
        }
        m_xr->inputs.resize(inputs.size() / kInputFloats);
        for (size_t i = 0; i < m_xr->inputs.size(); i++)
        {
            const float* in = inputs.data() + i * kInputFloats;
            XRInputState& input = m_xr->inputs[i];
            input.handedness = (XRInputState::Handedness)in[0];
            input.kind = (XRInputState::Kind)in[1];
            input.hasAim = in[2] != 0;
            input.hasGrip = in[3] != 0;
            memcpy(input.aimPosition, in + 4, sizeof(input.aimPosition));
            memcpy(input.aimOrientation, in + 7, sizeof(input.aimOrientation));
            memcpy(input.gripPosition, in + 11, sizeof(input.gripPosition));
            memcpy(input.gripOrientation, in + 14, sizeof(input.gripOrientation));
            input.select = in[18];
            input.squeeze = in[19];
            input.hasJoints = in[20] != 0;
            input.stick[0] = in[21];
            input.stick[1] = in[22];
            input.buttons = (uint32_t)in[23];
        }
        m_xr->joints = emscripten::convertJSArrayToNumberVector<float>(jointFloats);
        m_xr->placePanel();
        m_xr->aspect = canvasAspect;
        m_xr->pointers.latch(m_xr->worldPanel(), *m_xr);

        // Every view has an image of the same size, with depth.
        const uint32_t count = (uint32_t)m_xr->views.size();
        // Where the device has multiview, both eyes are also one image of
        // two layers in the slot after them.
        ore::Context& recorder = xrRecorder().oreContext();
        const bool multiview =
            count == 2 && recorder.featuresKnown() && recorder.features().multiview;
        if (count != m_xrOutputs || viewWidth != m_xrWidth || viewHeight != m_xrHeight ||
            multiview != m_xrMultiview)
        {
            m_xrOutputs = count;
            m_xrWidth = viewWidth;
            m_xrHeight = viewHeight;
            m_xrMultiview = multiview;
            ore::Context::OutputDesc desc;
            desc.color = {viewWidth, viewHeight, ore::TextureFormat::rgba8unorm, 1};
            desc.hasDepth = true;
            desc.depthFormat = ore::TextureFormat::depth32float;
            std::vector<ore::Context::OutputDesc> descs(count, desc);
            if (multiview)
            {
                desc.color.layers = count;
                descs.push_back(desc);
            }
            xrRecorder().oreContext().setOutputs(descs);
        }
    }

    void endXR()
    {
        if (m_xr != nullptr)
        {
            m_xr->end();
            m_xr->forgetHardware();
            m_xrEnded++;
            m_xrOutputs = 0;
            m_xrMultiview = false;
            xrRecorder().oreContext().setOutputs({});
        }
    }
    // What points at the panel this frame: x and y from 0 to 1 from its top
    // left, then 1 while pressed. Null when nothing does.
    emscripten::val xrPanelPointer() const
    {
        const cmd::XRPanelPointer pointer =
            m_xr != nullptr ? m_xr->pointers.events() : cmd::XRPanelPointer{};
        if (!pointer.over)
        {
            return emscripten::val::null();
        }
        emscripten::val out = emscripten::val::array();
        out.call<void>("push", pointer.x);
        out.call<void>("push", pointer.y);
        out.call<void>("push", pointer.pressed ? 1 : 0);
        return out;
    }
    // What scripts asked to shake since the page last took it, four floats
    // each: the input's index, amplitude, seconds and frequency.
    emscripten::val xrTakeVibrations()
    {
        emscripten::val out = emscripten::val::array();
        if (m_xr != nullptr)
        {
            for (float value : m_xr->vibrations)
            {
                out.call<void>("push", value);
            }
            m_xr->vibrations.clear();
        }
        return out;
    }
    uint32_t xrViewWidth() const { return m_xrWidth; }
    bool xrMultiview() const { return m_xrMultiview; }
    uint32_t xrViewHeight() const { return m_xrHeight; }

private:
    std::unique_ptr<WebXRHost> m_xr;
    // The outputs last declared: how many and their size.
    uint32_t m_xrOutputs = 0;
    uint32_t m_xrEnded = 0;
    bool m_xrMultiview = false;
    uint32_t m_xrWidth = 0;
    uint32_t m_xrHeight = 0;
};

// A renderer's images for a WebXR session, made on first use at the size the
// session declared.
class WebXRImages
{
public:
    gpu::RenderCanvas* eye(gpu::RenderContext* context, const WebXRSession& session, uint32_t slot)
    {
        const uint32_t width = session.xrViewWidth();
        const uint32_t height = session.xrViewHeight();
        if (!session.inXR() || slot >= session.xr()->viewCount() || width == 0 || height == 0)
        {
            return nullptr;
        }
        // Another session's images would show its last frame on a held one.
        if (m_width != width || m_height != height || m_ended != session.xrEnded())
        {
            m_eyes.clear();
            m_depth.clear();
            m_layers = nullptr;
            m_layersDepth = nullptr;
            m_panel = nullptr;
            m_panelDrawn = false;
            m_everDrawn = 0;
            m_width = width;
            m_height = height;
            m_ended = session.xrEnded();
        }
        if (m_eyes.size() <= slot)
        {
            m_eyes.resize(slot + 1);
            m_depth.resize(slot + 1);
        }
        if (m_eyes[slot] == nullptr)
        {
            m_eyes[slot] = context->makeRenderCanvas(width, height);
        }
        context->impl()->ensureCanvasBacking(m_eyes[slot].get());
        return m_eyes[slot].get();
    }

    rcp<ore::TextureView> depth(gpu::RenderContext* context,
                                const WebXRSession& session,
                                uint32_t slot)
    {
        ore::Context* ore = context->getOreContext();
        if (eye(context, session, slot) == nullptr || ore == nullptr)
        {
            return nullptr;
        }
        if (m_depth[slot] == nullptr)
        {
            ore::TextureDesc desc{};
            desc.width = m_width;
            desc.height = m_height;
            desc.format = ore::TextureFormat::depth32float;
            desc.renderTarget = true;
            desc.numMipmaps = 1;
            desc.label = "xr_view_depth";
            if (auto texture = ore->makeTexture(desc))
            {
                ore::TextureViewDesc view{};
                view.texture = texture.get();
                view.mipCount = 1;
                view.layerCount = 1;
                m_depth[slot] = ore->makeTextureView(view);
            }
        }
        return m_depth[slot];
    }

    // Both eyes as the layers of one image, or its depth, for a multiview
    // pass. The host copies each layer into its eye afterwards.
    rcp<ore::TextureView> layers(gpu::RenderContext* context,
                                 const WebXRSession& session,
                                 bool depth)
    {
        ore::Context* ore = context->getOreContext();
        if (!session.xrMultiview() || eye(context, session, 1) == nullptr || ore == nullptr)
        {
            return nullptr;
        }
        rcp<ore::TextureView>& view = depth ? m_layersDepth : m_layers;
        if (view == nullptr)
        {
            ore::TextureDesc desc{};
            desc.width = m_width;
            desc.height = m_height;
            desc.depthOrArrayLayers = 2;
            desc.type = ore::TextureType::array2D;
            desc.format = depth ? ore::TextureFormat::depth32float : ore::TextureFormat::rgba8unorm;
            desc.renderTarget = true;
            desc.numMipmaps = 1;
            desc.label = depth ? "xr_views_depth" : "xr_views";
            if (auto texture = ore->makeTexture(desc))
            {
                ore::TextureViewDesc viewDesc{};
                viewDesc.texture = texture.get();
                viewDesc.dimension = ore::TextureViewDimension::array2D;
                viewDesc.mipCount = 1;
                viewDesc.layerCount = 2;
                view = ore->makeTextureView(viewDesc);
            }
        }
        return view;
    }

    // Where the canvas's frame goes while a session runs, cursors drawn
    // over it. Call with that frame still open.
    gpu::RenderTarget*
    panel(gpu::RenderContext* context, const WebXRHost& host, uint32_t width, uint32_t height)
    {
        if (m_panel == nullptr || m_panel->width() != width || m_panel->height() != height)
        {
            m_panel = context->makeRenderCanvas(width, height);
        }
        context->impl()->ensureCanvasBacking(m_panel.get());
        RiveRenderer over(context);
        const XRPanelState panel = host.worldPanel();
        for (const cmd::XRPanelPointer& pointer : host.pointers.all)
        {
            m_cursor.draw(&over, context, panel, pointer, (float)width, (float)height);
        }
        m_panelDrawn = true;
        return m_panel->renderTarget();
    }

    // Lays the panel into each view. `mode` sets a frame's antialiasing and
    // `flush` ends it into a target. False when a view has no image.
    template <class Mode, class Flush>
    bool layPanel(gpu::RenderContext* context,
                  const WebXRSession& session,
                  uint32_t drawn,
                  bool held,
                  Mode&& mode,
                  Flush&& flush)
    {
        // Views a late lane left alone keep what it last drew.
        m_everDrawn |= drawn;
        if (held)
        {
            drawn |= m_everDrawn;
        }
        const WebXRHost* host = session.xr();
        const XRPanelState panel = host->worldPanel();
        for (uint32_t i = 0; i < host->viewCount(); i++)
        {
            gpu::RenderCanvas* view = eye(context, session, i);
            if (view == nullptr)
            {
                return false;
            }
            // A view no script drew shows the room, or black, behind the
            // panel.
            gpu::RenderContext::FrameDescriptor frameDescriptor = {
                .renderTargetWidth = m_width,
                .renderTargetHeight = m_height,
                .loadAction = (drawn & (1u << i)) != 0 ? gpu::LoadAction::preserveRenderTarget
                                                       : gpu::LoadAction::clear,
                .clearColor = 0,
            };
            mode(frameDescriptor);
            context->beginFrame(std::move(frameDescriptor));
            if (m_panelDrawn && m_panel != nullptr)
            {
                RiveRenderer renderer(context);
                m_mesh.draw(&renderer,
                            context,
                            m_panel->renderImage(),
                            cmd::XRPanelSight(panel, host->view(i)),
                            (float)m_width,
                            (float)m_height,
                            i);
            }
            flush(view->renderTarget());
        }
        return true;
    }

    gpu::RenderCanvas* drawnEye(uint32_t slot) const
    {
        return slot < m_eyes.size() ? m_eyes[slot].get() : nullptr;
    }

private:
    uint32_t m_width = 0;
    uint32_t m_height = 0;
    uint32_t m_ended = 0;
    std::vector<rcp<gpu::RenderCanvas>> m_eyes;
    std::vector<rcp<ore::TextureView>> m_depth;
    rcp<ore::TextureView> m_layers;
    rcp<ore::TextureView> m_layersDepth;
    rcp<gpu::RenderCanvas> m_panel;
    bool m_panelDrawn = false;
    // A bit for each view that has ever been drawn into.
    uint32_t m_everDrawn = 0;
    cmd::XRPanelMesh m_mesh;
    cmd::XRPanelCursor m_cursor;
};

// Binds the above for a runtime's session class, which embind will not take
// as members of a base it has not been told of.
template <class Session, class Binder> void bindWebXRSession(const Binder& binder)
{
    using namespace emscripten;
    binder.function("enableXR", optional_override([](Session& s) { s.enableXR(); }))
        .function("latchXR",
                  optional_override([](Session& s,
                                       int state,
                                       int blendMode,
                                       int space,
                                       double displayTime,
                                       uint32_t viewWidth,
                                       uint32_t viewHeight,
                                       float nearZ,
                                       float farZ,
                                       float canvasAspect,
                                       val views,
                                       val inputs,
                                       val joints) {
                      s.latchXR(state,
                                blendMode,
                                space,
                                displayTime,
                                viewWidth,
                                viewHeight,
                                nearZ,
                                farZ,
                                canvasAspect,
                                views,
                                inputs,
                                joints);
                  }))
        .function("endXR", optional_override([](Session& s) { s.endXR(); }))
        .function("xrPreferredBlendMode",
                  optional_override([](Session& s) { return s.xrPreferredBlendMode(); }))
        .function("xrPreferredSpace",
                  optional_override([](Session& s) { return s.xrPreferredSpace(); }))
        .function("xrPanelPointer",
                  optional_override([](Session& s) { return s.xrPanelPointer(); }))
        .function("xrRefreshRates",
                  optional_override([](Session& s, float rate, emscripten::val rates) {
                      return s.xrRefreshRates(rate, rates);
                  }))
        .function("xrTakeVibrations",
                  optional_override([](Session& s) { return s.xrTakeVibrations(); }))
        .function("xrNear", optional_override([](Session& s) { return s.xrNear(); }))
        .function("xrFar", optional_override([](Session& s) { return s.xrFar(); }));
}
} // namespace rive

#endif
