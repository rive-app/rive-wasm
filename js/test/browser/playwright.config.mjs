// Real-browser tests for the builds jest under jsdom can't load: WebGPU,
// workers and shared memory, pixels, image decoding. Run after js/build.sh.
import { defineConfig } from "@playwright/test";

// Headless Chromium has no WebGPU adapter unless asked. SwiftShader (on the
// CPU) runs anywhere, CI's VMs included; RIVE_WEBGPU_ADAPTER=hardware uses
// the machine's GPU instead. Headless Chromium's default compositor can't
// show WebGPU canvases (macOS: invalid textures, then a lost device), so the
// compositor runs on SwiftShader too.
const webgpuArgs =
  process.env.RIVE_WEBGPU_ADAPTER === "hardware"
    ? ["--enable-unsafe-webgpu", "--enable-gpu", "--ignore-gpu-blocklist"]
    : [
        "--enable-unsafe-webgpu",
        "--use-webgpu-adapter=swiftshader",
        "--use-angle=swiftshader",
        "--enable-unsafe-swiftshader",
      ];

export default defineConfig({
  testDir: "specs",
  // Software rendering is CPU-bound: one page at a time keeps frame timing
  // out of the results.
  workers: 1,
  fullyParallel: false,
  // A flaky test should fail CI, not be retried until it passes.
  retries: 0,
  timeout: 30_000,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [["list"], ["github"]] : "list",
  use: {
    browserName: "chromium",
    viewport: { width: 400, height: 400 },
    deviceScaleFactor: 1,
  },
  projects: [
    {
      name: "webgpu",
      testMatch: /webgpu\.spec\.mjs$/,
      use: { launchOptions: { args: webgpuArgs } },
    },
    { name: "lane", testMatch: /lane\.spec\.mjs$/ },
    { name: "xr", testMatch: /xr\.spec\.mjs$/ },
    { name: "decode-image", testMatch: /decode_image\.spec\.mjs$/ },
    { name: "webgl2-threads", testMatch: /webgl2_threads\.spec\.mjs$/ },
    {
      name: "webgl2-no-msaa",
      testMatch: /webgl2_no_msaa\.spec\.mjs$/,
      use: {
        launchOptions: { args: ["--webgl-msaa-sample-count=4294967295"] },
      },
    },
  ],
});
