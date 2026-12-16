// Says when the GPU device behind it is lost, and how a read asked after
// fares, for the browser specs.
// Rebake gpu_lost.riv with:
//   RIVE_BAKE_DIR=packages/runtime_wasm/js/test/scripting/fixture \
//       packages/runtime/tests/web_scripting/fixture/bake.sh gpu_lost
import { Layout, Context } from "rive/host";
import { GPUBuffer, GPUDeviceLostInfo } from "rive/gpu";
import { BufferUsage, DeviceLostReason } from "rive/gpu_enums";
import { Blob } from "rive/shared";

export class Main extends Layout {
    override init(context: Context): bool {
        let reads = context.features().bufferReadback;
        context.gpuLost().andThen((info: GPUDeviceLostInfo): void => {
            let why = info.reason == DeviceLostReason.destroyed ? "destroyed" : "unknown";
            console.log("gpu lost: " + why);
            if (!reads) {
                return;
            }
            new GPUBuffer(BufferUsage.readback, 64).read().andThen((bytes: Blob): void => {
                console.log("gpu read arrived");
            }, (error: string): void => {
                console.log("gpu read failed: " + error);
            });
        });
        console.log("gpu listening, reads " + reads.toString());
        return true;
    }

    // Keeps the host advancing, which is when a loss is heard.
    override advance(seconds: f64): bool {
        return true;
    }
}
