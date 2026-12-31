// Releases each frame's texture before the frame is submitted, for the browser specs.
// Rebake gpu_textures.riv with:
//   RIVE_BAKE_DIR=packages/runtime_wasm/js/test/scripting/fixture \
//       packages/runtime/tests/web_scripting/fixture/bake.sh gpu_textures
import { Context, Layout } from "rive/host";
import {
    GPUCanvas,
    GPUColorAttachment,
    GPUPassDesc,
    GPUTexture,
    GPUTextureDesc,
} from "rive/gpu";
import { LoadOp, StoreOp, TextureFormat } from "rive/gpu_enums";
import { ImageSampler } from "rive/image";
import { BlendMode } from "rive/paint";
import { Renderer } from "rive/renderer";

const SIZE: u32 = 64;
const TEXTURES: i32 = 20;

export class Main extends Layout {
    canvas: GPUCanvas? = null;
    made: i32 = 0;

    override init(context: Context): bool {
        this.canvas = new GPUCanvas(SIZE, SIZE);
        return true;
    }

    override advance(seconds: f64): bool {
        if (this.made < TEXTURES) {
            this.made++;
            this.paint(this.canvas!);
        } else if (this.made == TEXTURES) {
            this.made++;
            console.log("gpu textures released");
        }
        return true;
    }

    private paint(canvas: GPUCanvas): void {
        let desc = new GPUTextureDesc();
        desc.width = SIZE;
        desc.height = SIZE;
        desc.format = <TextureFormat>canvas.format;
        desc.renderTarget = true;
        desc.sampleCount = 4;
        let texture = new GPUTexture(desc);
        let view = texture.view();
        let color = new GPUColorAttachment();
        color.view = view;
        color.resolveTarget = canvas.colorView();
        color.loadOp = LoadOp.clear;
        color.storeOp = StoreOp.discard;
        color.clearR = 0.9;
        color.clearG = 0.3;
        color.clearB = 0.1;
        color.clearA = 1;
        let pass = new GPUPassDesc();
        pass.color = [color];
        canvas.beginRenderPass(pass).finish();
        view.release();
        texture.release();
    }

    override draw(renderer: Renderer): void {
        renderer.drawImage(this.canvas!.image, ImageSampler(), BlendMode.srcOver, 1);
    }
}
