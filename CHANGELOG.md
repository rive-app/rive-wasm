# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/)
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.61.0](https://github.com/rive-app/rive-wasm/compare/2.60.0...2.61.0)

### Merged

- docs(renderer): Rename tessellation vertices to spokes in all code/comments [`#16895`](https://github.com/rive-app/rive-wasm/pull/16895)
- feat(ore): render into a slice of a 3d texture with depthSlice [`#16854`](https://github.com/rive-app/rive-wasm/pull/16854)
- patch(runtime): Only use WebGL PLS on Apple silicon Macs [`#16807`](https://github.com/rive-app/rive-wasm/pull/16807)
- feat(editor): a plugin command can open a window that stays open; window replaces popout in the plugin API [`#16612`](https://github.com/rive-app/rive-wasm/pull/16612)
- feat(renderer): Add compute tessellation to D3D11 and D3D12 [`#16846`](https://github.com/rive-app/rive-wasm/pull/16846)
- feat(xr): let an AnimaScript file draw into a headset, on Quest and the web [`#16644`](https://github.com/rive-app/rive-wasm/pull/16644)
- fix(apple): build the renderer with the core runtime's scripting defines [`#16295`](https://github.com/rive-app/rive-wasm/pull/16295)
- fix(runtime): build simd.hpp with msvc [`#16857`](https://github.com/rive-app/rive-wasm/pull/16857)
- fix(tests): build the additive image tests on windows [`#16855`](https://github.com/rive-app/rive-wasm/pull/16855)
- fix(runtime): build with clang 23 [`#16848`](https://github.com/rive-app/rive-wasm/pull/16848)
- fix(runtime): include &lt;cstdint&gt; for GCC 15 and build with it on core PRs [`#16795`](https://github.com/rive-app/rive-wasm/pull/16795)
- fix(scripting): keep a sandboxed scene out of the app's process on android [`#16823`](https://github.com/rive-app/rive-wasm/pull/16823)
- fix(scripting): make drawImage and drawImageMesh add with BlendMode.additive [`#16851`](https://github.com/rive-app/rive-wasm/pull/16851)
- feat(runtime): one scroll view at a time takes a drag on nested scroll views [`#16542`](https://github.com/rive-app/rive-wasm/pull/16542)
- fix(renderer): apply modulated opacity once when drawing an image [`#16693`](https://github.com/rive-app/rive-wasm/pull/16693)
- feat(ore): tell a script when its gpu device is lost [`#16836`](https://github.com/rive-app/rive-wasm/pull/16836)
- feat(editor): clean up broken view model paths from the Problems tab [`#16833`](https://github.com/rive-app/rive-wasm/pull/16833)
- fix(js): fall back to no-MSAA webgl2 contexts when antialias: true fails [`#16841`](https://github.com/rive-app/rive-wasm/pull/16841)
- fix(cli, runtime): name the timeline through a transition and under a script's advance [`#16826`](https://github.com/rive-app/rive-wasm/pull/16826)
- feat(scripting): play a sandboxed scene's sound through the app on android [`#16808`](https://github.com/rive-app/rive-wasm/pull/16808)
- ci: move generated core checks and the web scripting suite off mac [`#16830`](https://github.com/rive-app/rive-wasm/pull/16830)
- feat(cli, runtime): name what moved a color channel a bind writes back [`#16828`](https://github.com/rive-app/rive-wasm/pull/16828)
- feat(command-queue): add gamepad input commands [`#12843`](https://github.com/rive-app/rive-wasm/pull/12843)
- feat(scripting): build wamrc as a library for android [`#16771`](https://github.com/rive-app/rive-wasm/pull/16771)
- feat(cli, runtime): name the timeline in a break on value change stop [`#16816`](https://github.com/rive-app/rive-wasm/pull/16816)
- fix(runtime): size a meshed artboard's raster by the display scale reported for it [`#16804`](https://github.com/rive-app/rive-wasm/pull/16804)
- feat(realm): android app that installs titles on the device [`#16780`](https://github.com/rive-app/rive-wasm/pull/16780)
- feat(scripting): give a sandboxed scene on android its compiled scripts [`#16775`](https://github.com/rive-app/rive-wasm/pull/16775)
- feat(scripting): compile scripts on an android device in a sandboxed process [`#16773`](https://github.com/rive-app/rive-wasm/pull/16773)
- fix(ore): keep stencil's own load op on vulkan and zero only a copy's textures [`#16814`](https://github.com/rive-app/rive-wasm/pull/16814)
- feat(renderer): Write to a buffer instead of a texture for tessellation (Vulkan only so far) [`#16525`](https://github.com/rive-app/rive-wasm/pull/16525)
- fix(cli, runtime): name the layer that moves a bind's target after an unnamed write marked the bind [`#16809`](https://github.com/rive-app/rive-wasm/pull/16809)
- fix(cli, runtime): name the layer whose timeline moved a bind's target in a break on value change stop [`#16805`](https://github.com/rive-app/rive-wasm/pull/16805)
- fix(ore): zero new textures on direct3d 11 and what a first load leaves on vulkan [`#16801`](https://github.com/rive-app/rive-wasm/pull/16801)
- fix(ore): enforce the buffer size and uniform binding limits a script is told about [`#16800`](https://github.com/rive-app/rive-wasm/pull/16800)
- fix(scripting): refuse llvm options in wamrc's in memory compile [`#16781`](https://github.com/rive-app/rive-wasm/pull/16781)
- fix(scripting): keep layer masks, bitmap caches and artboard fills working for a file on a lane [`#16785`](https://github.com/rive-app/rive-wasm/pull/16785)
- rasc: build Rive Cloud server functions from the app's file [`#16720`](https://github.com/rive-app/rive-wasm/pull/16720)
- fix(scriptnet): send room datagrams only where a node said [`#16755`](https://github.com/rive-app/rive-wasm/pull/16755)
- feat(CommandQueue): Let hosts send right and middle presses only where listeners want them [`#16723`](https://github.com/rive-app/rive-wasm/pull/16723)
- feat(scripting): compile a wasm module in memory with wamrc [`#16767`](https://github.com/rive-app/rive-wasm/pull/16767)
- feat(scripting): play a scene in a sandboxed process on android [`#16758`](https://github.com/rive-app/rive-wasm/pull/16758)
- fix(ore): refuse a webgpu upload inside the device's own open pass [`#16768`](https://github.com/rive-app/rive-wasm/pull/16768)
- feat(ore): draw indices from a storage buffer a compute shader wrote [`#16765`](https://github.com/rive-app/rive-wasm/pull/16765)
- fix(ore): run a texture upload in the order written among a frame's passes [`#16764`](https://github.com/rive-app/rive-wasm/pull/16764)
- fix(ore): load a one-channel storage texture on direct3d without a one-argument constructor [`#16754`](https://github.com/rive-app/rive-wasm/pull/16754)
- fix(ore): copy between a 3d texture and a 2d one on safari webgpu [`#16714`](https://github.com/rive-app/rive-wasm/pull/16714)
- minor(js): Raise the JS build target from ES5 to ES2020 to reduce JS size [`#16677`](https://github.com/rive-app/rive-wasm/pull/16677)
- feat(scripting): name the script line and cause of an animascript trap [`#16717`](https://github.com/rive-app/rive-wasm/pull/16717)
- feat(ore): load from storage textures and take vertices from storage buffers [`#16732`](https://github.com/rive-app/rive-wasm/pull/16732)
- feat(rooms): latest values over WebRTC for browsers [`#16668`](https://github.com/rive-app/rive-wasm/pull/16668)
- fix(renderer): Drastically reduce heap allocations during rendering [`#15927`](https://github.com/rive-app/rive-wasm/pull/15927)
- feat(ore): report script gpu calls that fail at replay [`#16715`](https://github.com/rive-app/rive-wasm/pull/16715)
- feat(rooms): latest values over UDP, with netcode on native [`#16666`](https://github.com/rive-app/rive-wasm/pull/16666)
- fix(runtime): rebuild layer mask rasters on paint dirt that doesn't recurse [`#16708`](https://github.com/rive-app/rive-wasm/pull/16708)

### Commits

- chore(downstream): advance submodule/refs [`69a1100`](https://github.com/rive-app/rive-wasm/commit/69a11004b92922795d0a6b77473a451799b42e74)
- chore(downstream): advance submodule/refs [`fe5db80`](https://github.com/rive-app/rive-wasm/commit/fe5db802a976992bd07b9d7e4fe55d4822b5d6b9)
- chore(downstream): advance submodule/refs [`ad2442a`](https://github.com/rive-app/rive-wasm/commit/ad2442af07324479a580eebc0e91f354a79d67c9)
- chore(downstream): advance submodule/refs [`f90b4c1`](https://github.com/rive-app/rive-wasm/commit/f90b4c10761db09f1f7f4dcf5f068635f0abc15a)
- chore(downstream): advance submodule/refs [`505074b`](https://github.com/rive-app/rive-wasm/commit/505074b84036c004893db887bd8d02a01efb94e3)
- chore(downstream): advance submodule/refs [`206a521`](https://github.com/rive-app/rive-wasm/commit/206a5216ff4a84e7bb6f67d954383a499216ebdf)
- chore(downstream): advance submodule/refs [`7bf36b7`](https://github.com/rive-app/rive-wasm/commit/7bf36b7f39c865037487ea53dba7ffe75c48e2ec)
- chore(downstream): advance submodule/refs [`2d0e56b`](https://github.com/rive-app/rive-wasm/commit/2d0e56b66e922b66ead371a1b739edb469bac961)
- chore(downstream): advance submodule/refs [`1ff6048`](https://github.com/rive-app/rive-wasm/commit/1ff604824b91cd68bf208398454810a35b63a967)
- chore(downstream): advance submodule/refs [`bdabdcf`](https://github.com/rive-app/rive-wasm/commit/bdabdcf380377342b5d9dadfb4eab7c1ef25ea72)
- chore(downstream): advance submodule/refs [`cec9512`](https://github.com/rive-app/rive-wasm/commit/cec9512adfaa20df0a33fe48021bb2226af1b468)
- chore(downstream): advance submodule/refs [`1e784cb`](https://github.com/rive-app/rive-wasm/commit/1e784cb718b25232f9ea9a38017c90fe1ac531c5)
- chore(downstream): advance submodule/refs [`ae853c4`](https://github.com/rive-app/rive-wasm/commit/ae853c49a1db50de77f1b4fe34bf54aa630680bf)
- chore(downstream): advance submodule/refs [`6e20fea`](https://github.com/rive-app/rive-wasm/commit/6e20fea0dea39bfb1079166220d0defa4584e2ae)
- chore(downstream): advance submodule/refs [`911d31d`](https://github.com/rive-app/rive-wasm/commit/911d31dbb2ce70d957281a232ae5c8f7dd96f4e6)
- chore(downstream): advance submodule/refs [`e86028b`](https://github.com/rive-app/rive-wasm/commit/e86028b07343ef074deb2f30317abb262567f5ab)
- chore(downstream): advance submodule/refs [`0279ed2`](https://github.com/rive-app/rive-wasm/commit/0279ed2200096d7eada06c1cd087225ec1b37304)
- chore(downstream): advance submodule/refs [`5712241`](https://github.com/rive-app/rive-wasm/commit/5712241bf5b08694a55728878a98644821de2334)
- chore(downstream): advance submodule/refs [`91a2cf7`](https://github.com/rive-app/rive-wasm/commit/91a2cf7bd600cddaf25fc5c31e5e9508d083e20a)
- chore(downstream): advance submodule/refs [`3fd8cb0`](https://github.com/rive-app/rive-wasm/commit/3fd8cb00b34ce00ce874e712877171d20d6b8db3)
- chore(downstream): advance submodule/refs [`752625b`](https://github.com/rive-app/rive-wasm/commit/752625b5754e246c976ead1c08ac2c9beba8b448)
- chore(downstream): advance submodule/refs [`75b0137`](https://github.com/rive-app/rive-wasm/commit/75b0137b442546b6aab44b65ce48120f10e3fb69)
- chore(downstream): advance submodule/refs [`49b5264`](https://github.com/rive-app/rive-wasm/commit/49b5264de719cc18ff3657866b934e7e69bf4f59)
- chore(downstream): advance submodule/refs [`a9b4eac`](https://github.com/rive-app/rive-wasm/commit/a9b4eacc83aa5ab0427752753979d90ab15b9407)
- chore(downstream): advance submodule/refs [`6bdae6b`](https://github.com/rive-app/rive-wasm/commit/6bdae6bd1df98d8e8cf25e72448dafbaa0e3ac0f)
- chore(downstream): advance submodule/refs [`f50bc54`](https://github.com/rive-app/rive-wasm/commit/f50bc5492c91b1ca6dbc47ae8176aebd7b53eeb1)
- chore(downstream): advance submodule/refs [`d5f4152`](https://github.com/rive-app/rive-wasm/commit/d5f4152e74e8fee2e0968153d0df1be11174edff)
- chore(downstream): advance submodule/refs [`43bc743`](https://github.com/rive-app/rive-wasm/commit/43bc7437030903c2760050ee09298bd79ba9621e)
- chore(downstream): advance submodule/refs [`bb65f90`](https://github.com/rive-app/rive-wasm/commit/bb65f907d68f8c3775c3a46fb9cf95bb18730357)
- chore(downstream): advance submodule/refs [`907413a`](https://github.com/rive-app/rive-wasm/commit/907413ac689bbaa6dddf18459d18fd9c460f8380)
- chore(downstream): advance submodule/refs [`298ac50`](https://github.com/rive-app/rive-wasm/commit/298ac50b6f04ac2adc432a662501fe9dc4588d39)
- chore(downstream): advance submodule/refs [`c65f8c7`](https://github.com/rive-app/rive-wasm/commit/c65f8c744ff1177368aca487f3bb28be0686e3b5)
- chore(downstream): advance submodule/refs [`57e4788`](https://github.com/rive-app/rive-wasm/commit/57e47885bafe5140de1239392a51b8063f07bcb0)
- chore(downstream): advance submodule/refs [`d0bb0ca`](https://github.com/rive-app/rive-wasm/commit/d0bb0ca7833330f9162d602c21da4938eb3f97dc)
- chore(downstream): advance submodule/refs [`a1c6d99`](https://github.com/rive-app/rive-wasm/commit/a1c6d99393760a87210f545af57701e2e9822967)
- chore(downstream): advance submodule/refs [`6b8a138`](https://github.com/rive-app/rive-wasm/commit/6b8a138a75598ae78544a9ed4b0d1d49c51b6063)
- chore(downstream): advance submodule/refs [`4b621f9`](https://github.com/rive-app/rive-wasm/commit/4b621f97d9a7f6300a3f3423c0e242f774d44bd0)
- chore(downstream): advance submodule/refs [`c51e816`](https://github.com/rive-app/rive-wasm/commit/c51e816be5ed93f74312d180f837b179e1053325)
- chore(downstream): advance submodule/refs [`9e7f1ce`](https://github.com/rive-app/rive-wasm/commit/9e7f1ce1e1e5c92755ded9811570a4a5c570a9be)
- chore(downstream): advance submodule/refs [`593585a`](https://github.com/rive-app/rive-wasm/commit/593585a98b269bb48b8f31636fe6e7bf68fde0b5)
- chore(downstream): advance submodule/refs [`cd3623a`](https://github.com/rive-app/rive-wasm/commit/cd3623a86a6d3a1910380554be1a541a8fe1cdb3)

## [2.60.0](https://github.com/rive-app/rive-wasm/compare/2.59.0...2.60.0) - 2026-12-14

### Merged

- Move the Rive Cloud session flow from the runtime into rive/cloud [`#16657`](https://github.com/rive-app/rive-wasm/pull/16657)
- Runtime: let scripts fetch the Rive API and public hosts [`#16699`](https://github.com/rive-app/rive-wasm/pull/16699)
- fix(ore): validate script textures and compute shaders, keep buffer update order around nested passes [`#16703`](https://github.com/rive-app/rive-wasm/pull/16703)
- fix(scripting): run relaxed simd on the interpreter [`#16705`](https://github.com/rive-app/rive-wasm/pull/16705)
- feat(cli): ship android compiled scripts per abi [`#16706`](https://github.com/rive-app/rive-wasm/pull/16706)
- feat(renderer): Clean up shrinkbleed AA [`#16605`](https://github.com/rive-app/rive-wasm/pull/16605)
- fix(runtime): tell every image asset when a shared web image decodes [`#16658`](https://github.com/rive-app/rive-wasm/pull/16658)
- feat(renderer): Remove clockwiseAtomic mode [`#16586`](https://github.com/rive-app/rive-wasm/pull/16586)
- feat(runtime): Introduce explicit pointer cancellation [`#16503`](https://github.com/rive-app/rive-wasm/pull/16503)
- fix(scripting): cap the lists a lane's host copies out of a frame [`#16678`](https://github.com/rive-app/rive-wasm/pull/16678)
- feat(cli): support Windows editor daemon and include sessions by default [`#16645`](https://github.com/rive-app/rive-wasm/pull/16645)
- fix(scripting): make float vector math exact on 32 bit arm [`#16633`](https://github.com/rive-app/rive-wasm/pull/16633)
- fix(runtime): report the display scale per artboard instead of per file [`#16601`](https://github.com/rive-app/rive-wasm/pull/16601)
- feat(ore): read buffers and textures back on direct3d 11 and 12 [`#16634`](https://github.com/rive-app/rive-wasm/pull/16634)
- ci(scripting): fail a build whose wasm interpreter dispatch was merged [`#16648`](https://github.com/rive-app/rive-wasm/pull/16648)
- test(scripting): time a parallel part until the page's clock moves [`#16649`](https://github.com/rive-app/rive-wasm/pull/16649)
- feat(js): script fetch in the webgl2 build, so it works without threads [`#16646`](https://github.com/rive-app/rive-wasm/pull/16646)
- feat(editor): plugins read and set the selection for any kind of object [`#16641`](https://github.com/rive-app/rive-wasm/pull/16641)
- fix(runtime, rive_core): skip fills over zero-size parametric paths and layouts [`#16654`](https://github.com/rive-app/rive-wasm/pull/16654)
- test(runtime_wasm): wait for each resize to reach the replay worker [`#16662`](https://github.com/rive-app/rive-wasm/pull/16662)
- refactor(runtime): share the drawing pass hit walk, and open host scopes out of line [`#16647`](https://github.com/rive-app/rive-wasm/pull/16647)
- ci(release): post iOS, Android and JS releases to #eng-deploy as a thread [`#16626`](https://github.com/rive-app/rive-wasm/pull/16626)
- fix(cli, runtime): three crashes from the CLI's top crash reports [`#16631`](https://github.com/rive-app/rive-wasm/pull/16631)
- fix(text): lay out a variable font text in the frame its axis changes [`#16635`](https://github.com/rive-app/rive-wasm/pull/16635)
- perf(ore): copy only what a partial buffer update needs to keep [`#16627`](https://github.com/rive-app/rive-wasm/pull/16627)
- feat(text): keep glyph quadratics until a renderer needs cubics [`#16585`](https://github.com/rive-app/rive-wasm/pull/16585)
- fix(js): draw variable fallback fonts at the text's weight [`#15865`](https://github.com/rive-app/rive-wasm/pull/15865)
- fix(scripting): take one answer a turn from a lane's child [`#16625`](https://github.com/rive-app/rive-wasm/pull/16625)
- chore(js): add Playwright browser tests for the webgl2-threads build [`#16013`](https://github.com/rive-app/rive-wasm/pull/16013)
- feat(runtime): draw drawables in global drawing passes [`#15459`](https://github.com/rive-app/rive-wasm/pull/15459)
- feat(cloud): client-side prediction with rollback for tick games [`#16592`](https://github.com/rive-app/rive-wasm/pull/16592)
- feat(scripting): compile scripts ahead of time for 32 bit android [`#16583`](https://github.com/rive-app/rive-wasm/pull/16583)
- fix(scripting): hear a lane's answers past a frame that waits [`#16596`](https://github.com/rive-app/rive-wasm/pull/16596)
- feat(cli): conditional breakpoints, expressions and animascript string sets in the debugger [`#16597`](https://github.com/rive-app/rive-wasm/pull/16597)
- fix(ore): read gl texels back tight and build the readback tests on gl alone [`#16595`](https://github.com/rive-app/rive-wasm/pull/16595)
- feat(ion): show the prompt the agent expects next in the chat composer [`#16591`](https://github.com/rive-app/rive-wasm/pull/16591)
- fix(ore): resolve after the pass where old adreno vulkan drivers lose it [`#16587`](https://github.com/rive-app/rive-wasm/pull/16587)
- feat(ore): read textures back on gl [`#16588`](https://github.com/rive-app/rive-wasm/pull/16588)
- feat(ore): upload a whole mip of depth16unorm [`#16589`](https://github.com/rive-app/rive-wasm/pull/16589)
- feat(ore): store to 2d array and 3d storage textures [`#16590`](https://github.com/rive-app/rive-wasm/pull/16590)
- fix(scripting): pass float arguments to host functions on 32 bit android [`#16582`](https://github.com/rive-app/rive-wasm/pull/16582)
- feat(editor): plugin popouts in a viewport tab, and the plugin host fixes from Three.as [`#16337`](https://github.com/rive-app/rive-wasm/pull/16337)
- feat(cli): view models, animascript values and workspace sessions in the editor's debugger [`#16565`](https://github.com/rive-app/rive-wasm/pull/16565)

### Commits

- chore: tag 2.60.0 [`ea25dad`](https://github.com/rive-app/rive-wasm/commit/ea25dad8038573b8e23ceceb2ca0c29b5a16ff01)
- chore(downstream): advance submodule/refs [`9dfee3d`](https://github.com/rive-app/rive-wasm/commit/9dfee3d944bb6880de1877144f3ee1cd07e63d5c)
- chore(downstream): advance submodule/refs [`05192cb`](https://github.com/rive-app/rive-wasm/commit/05192cb98966ee40a1d9c522e1889304e873bef2)
- chore(downstream): advance submodule/refs [`de39d9e`](https://github.com/rive-app/rive-wasm/commit/de39d9ed17b01da60f0cee9472d2ed428fe3fea3)
- chore(downstream): advance submodule/refs [`c5ea408`](https://github.com/rive-app/rive-wasm/commit/c5ea4082f6003a977e2807241aaefd20eec09cc1)
- chore(downstream): advance submodule/refs [`6df7bd5`](https://github.com/rive-app/rive-wasm/commit/6df7bd55c451f4ab0defe304ee6b0b6d79bdd2f6)
- chore(downstream): advance submodule/refs [`2416fea`](https://github.com/rive-app/rive-wasm/commit/2416fea93fcc1c63f14677bbbd9771cfedcb785f)
- chore(downstream): advance submodule/refs [`19b18bb`](https://github.com/rive-app/rive-wasm/commit/19b18bbb7db1d1d6d6f7b970abbbd32049ff1fd3)
- chore(downstream): advance submodule/refs [`bcd44c2`](https://github.com/rive-app/rive-wasm/commit/bcd44c2102898f0220220e8bf9ce7dba35a2173a)
- chore(downstream): advance submodule/refs [`da5a45a`](https://github.com/rive-app/rive-wasm/commit/da5a45ad783780f26a68a4fa3eb8745032b2b219)
- chore(downstream): advance submodule/refs [`8b1de3e`](https://github.com/rive-app/rive-wasm/commit/8b1de3e58d9edfad262572f685c3fafdb26b7975)
- chore(downstream): advance submodule/refs [`03f7bbb`](https://github.com/rive-app/rive-wasm/commit/03f7bbbf89ad31a17cca4272b918cdecb4dc0b2b)
- chore(downstream): advance submodule/refs [`fb8c24e`](https://github.com/rive-app/rive-wasm/commit/fb8c24e8681b37e11e0e9137e65ff2d4cbfe1078)
- chore(downstream): advance submodule/refs [`e272f7d`](https://github.com/rive-app/rive-wasm/commit/e272f7dfcd0503eac8dc34438e3a5218335c8f20)
- chore(downstream): advance submodule/refs [`58ac1a7`](https://github.com/rive-app/rive-wasm/commit/58ac1a78e02f4cc2c1961cc9b1892a8d269b7d09)
- chore(downstream): advance submodule/refs [`5461792`](https://github.com/rive-app/rive-wasm/commit/5461792347792cfdf46bfffca790524045c23c57)
- chore(downstream): advance submodule/refs [`0f52824`](https://github.com/rive-app/rive-wasm/commit/0f52824f41a92cb7d1edd601978b7fcd3280d82f)
- chore(downstream): advance submodule/refs [`e810955`](https://github.com/rive-app/rive-wasm/commit/e810955202efdd33090cfd855ad366df8d71e0f2)
- chore(downstream): advance submodule/refs [`d9630db`](https://github.com/rive-app/rive-wasm/commit/d9630db957f2fa8117cc5a62f50ca63a0de08eae)
- chore(downstream): advance submodule/refs [`21a78f5`](https://github.com/rive-app/rive-wasm/commit/21a78f5d8af6b0959e3811e6c598534caaf1e926)
- chore(downstream): advance submodule/refs [`3b77cb5`](https://github.com/rive-app/rive-wasm/commit/3b77cb56648cbb3f1d2798044ee61ede47722ef8)
- chore(downstream): advance submodule/refs [`22a82a1`](https://github.com/rive-app/rive-wasm/commit/22a82a16712d32eb6c94dc3c64856c7f539f9b30)
- chore(downstream): advance submodule/refs [`1427344`](https://github.com/rive-app/rive-wasm/commit/1427344c6b546d38606092d9f34b83a9da65ba92)
- chore(downstream): advance submodule/refs [`9dbcc18`](https://github.com/rive-app/rive-wasm/commit/9dbcc188d33c2242463cf76046955dcb288b231c)
- chore(downstream): advance submodule/refs [`424fb82`](https://github.com/rive-app/rive-wasm/commit/424fb823010244c34c4e46bf8d8e87f5b13509ba)
- chore(downstream): advance submodule/refs [`0a497f8`](https://github.com/rive-app/rive-wasm/commit/0a497f8ede0f6483c3245c35b1ad655022c0711a)
- chore(downstream): advance submodule/refs [`7fc903b`](https://github.com/rive-app/rive-wasm/commit/7fc903bcb104bf433db72a33551cd71255512058)
- chore(downstream): advance submodule/refs [`41f1661`](https://github.com/rive-app/rive-wasm/commit/41f1661e1adf13687476620ad9e50934d04a6fad)
- chore(downstream): advance submodule/refs [`5c610d6`](https://github.com/rive-app/rive-wasm/commit/5c610d6e3a506ff9370d7b6a2eb301f991cf9309)
- chore(downstream): advance submodule/refs [`e289643`](https://github.com/rive-app/rive-wasm/commit/e289643d3d773f6c1d588f1ab02b296af2d32b43)
- chore(downstream): advance submodule/refs [`2268dff`](https://github.com/rive-app/rive-wasm/commit/2268dff4379609ca521c4e50895c609130b0a2e1)
- chore(downstream): advance submodule/refs [`689639e`](https://github.com/rive-app/rive-wasm/commit/689639e9cf0fc591bbb7a415e0119324ca840030)
- chore(downstream): advance submodule/refs [`ed288fb`](https://github.com/rive-app/rive-wasm/commit/ed288fb2532214bb5043f399b833507b0be1aead)
- chore(downstream): advance submodule/refs [`27b82b8`](https://github.com/rive-app/rive-wasm/commit/27b82b83f769b0d117d59e0b2ea678ff5fbfc41c)
- chore(downstream): advance submodule/refs [`40726dc`](https://github.com/rive-app/rive-wasm/commit/40726dc90f2d55ba1bd91113b18fa53cadcafeac)
- chore(downstream): advance submodule/refs [`5c5491f`](https://github.com/rive-app/rive-wasm/commit/5c5491fca1eaa0061b2bed1896ba55da229ff383)

## [2.59.0](https://github.com/rive-app/rive-wasm/compare/2.58.0...2.59.0) - 2026-12-09

### Merged

- feat(js): fetch fallback fonts on demand for text no font in the file can draw [`#16529`](https://github.com/rive-app/rive-wasm/pull/16529)
- fix(editor): write a layout's style right after its layout in both runtime exporters [`#16561`](https://github.com/rive-app/rive-wasm/pull/16561)
- fix(vulkan): Skip unused rasterOrdering warmup pipelines [`#16366`](https://github.com/rive-app/rive-wasm/pull/16366)
- fix(apple): draw system emoji through Core Text [`#15909`](https://github.com/rive-app/rive-wasm/pull/15909)
- fix(js): add image.decoded to report when decodeImage's image is decoded, or not an image [`#16497`](https://github.com/rive-app/rive-wasm/pull/16497)
- feat: a live C++ copy of the open file, checked against the Dart exporter [`#16477`](https://github.com/rive-app/rive-wasm/pull/16477)
- feat(cli): watch and edit values, open animascript locals, and edit scenes off the ui thread [`#16516`](https://github.com/rive-app/rive-wasm/pull/16516)
- feat(apple): add language-aware Swift font fallback [`#15626`](https://github.com/rive-app/rive-wasm/pull/15626)
- fix(renderer): set gl's shader compiler thread count once per context [`#16498`](https://github.com/rive-app/rive-wasm/pull/16498)
- feat(cloud): the rooms client, in AnimaScript [`#16510`](https://github.com/rive-app/rive-wasm/pull/16510)
- fix(vulkan): black frames with msaa on adreno 710 and 722 [`#16496`](https://github.com/rive-app/rive-wasm/pull/16496)
- test(ore): keep the baked shader headers clear of both the bake and format checks [`#16491`](https://github.com/rive-app/rive-wasm/pull/16491)
- test(ore): leave the vulkan resolve into a layer unread on android for now [`#16493`](https://github.com/rive-app/rive-wasm/pull/16493)
- fix(renderer): blend opaque paints faded by modulated opacity [`#15896`](https://github.com/rive-app/rive-wasm/pull/15896)
- test(ore): keep the renderer's own programs out of the gl link hook [`#16492`](https://github.com/rive-app/rive-wasm/pull/16492)
- feat(cli): draw with vulkan on linux [`#16480`](https://github.com/rive-app/rive-wasm/pull/16480)
- fix(ore): attach the mip, layer or face a view picks on gl [`#16486`](https://github.com/rive-app/rive-wasm/pull/16486)
- fix(runtime): a script's sound with no owner stops when its file's scripts go [`#16476`](https://github.com/rive-app/rive-wasm/pull/16476)
- fix(ore): take compressed texture uploads in rows of blocks [`#16487`](https://github.com/rive-app/rive-wasm/pull/16487)
- ci(runtime_wasm): release JS from a branch so downstream sync can't strand an npm publish [`#16263`](https://github.com/rive-app/rive-wasm/pull/16263)
- chore(renderer): Rename Draw::paintMatrix -&gt; viewMatrix [`#16482`](https://github.com/rive-app/rive-wasm/pull/16482)
- Editor plugins in AnimaScript, and authored data in scripts [`#15726`](https://github.com/rive-app/rive-wasm/pull/15726)

### Commits

- chore: tag 2.59.0 [`b45af9e`](https://github.com/rive-app/rive-wasm/commit/b45af9e032db6e7556c3865991cf07f66f81bcdf)
- chore(downstream): advance submodule/refs [`c519608`](https://github.com/rive-app/rive-wasm/commit/c5196083eda93ef9dcce2d9a67c914180801e829)
- chore(downstream): advance submodule/refs [`280b694`](https://github.com/rive-app/rive-wasm/commit/280b6947d330b72a6da7592073acc32f188998d6)
- chore(downstream): advance submodule/refs [`ab5903f`](https://github.com/rive-app/rive-wasm/commit/ab5903fc9e946e06985e024e3a5deaa5101a9f2c)
- chore(downstream): advance submodule/refs [`3ff7246`](https://github.com/rive-app/rive-wasm/commit/3ff7246642b777cbdef50821b4bb870120b2c667)
- chore(downstream): advance submodule/refs [`5399112`](https://github.com/rive-app/rive-wasm/commit/5399112cc7cf63b10f4f8d1b635e6b7cd4fbf4e2)
- chore(downstream): advance submodule/refs [`27156da`](https://github.com/rive-app/rive-wasm/commit/27156da8ecb355e0e1228dee3f063999f3cb3e10)
- chore(downstream): advance submodule/refs [`3daf5e1`](https://github.com/rive-app/rive-wasm/commit/3daf5e1fe9d5b96dd02792b19f1112503eb35317)
- chore(downstream): advance submodule/refs [`482950b`](https://github.com/rive-app/rive-wasm/commit/482950b41cc78dcb6a2d75f97dbaa7d9ddfc5418)
- chore(downstream): advance submodule/refs [`bd39142`](https://github.com/rive-app/rive-wasm/commit/bd391425509328af97d4390404ab38f41d637207)
- chore(downstream): advance submodule/refs [`edbdc1d`](https://github.com/rive-app/rive-wasm/commit/edbdc1df02c39194dac62603449a13f30a4fd657)
- chore(downstream): advance submodule/refs [`0ee405b`](https://github.com/rive-app/rive-wasm/commit/0ee405b3c0e2345dc526c2a692243bdafeb804f2)
- chore(downstream): advance submodule/refs [`3c10290`](https://github.com/rive-app/rive-wasm/commit/3c102902fdfc8df23d5cdf5e9d41a9bc45ec68e5)
- chore(downstream): advance submodule/refs [`00fb4b3`](https://github.com/rive-app/rive-wasm/commit/00fb4b3e4be251a12a41dae653ec158d8e7c0000)
- chore(downstream): advance submodule/refs [`6296286`](https://github.com/rive-app/rive-wasm/commit/6296286de5cc2706c37bea00c792e0664f12b120)
- chore(downstream): advance submodule/refs [`dd855f6`](https://github.com/rive-app/rive-wasm/commit/dd855f6d42d332d51b6649bb57ad67f619fdbbea)

## [2.58.0](https://github.com/rive-app/rive-wasm/compare/2.57.1...2.58.0) - 2026-12-07

### Merged

- fix(cli): keep the last good build when a build left to its process cannot get one [`#16481`](https://github.com/rive-app/rive-wasm/pull/16481)
- feat(realm): keep the case or loader up while a game's graphics prepare [`#16414`](https://github.com/rive-app/rive-wasm/pull/16414)
- fix(cli): leave a live window's script start to its scene so a runaway top level cannot hold the build [`#16473`](https://github.com/rive-app/rive-wasm/pull/16473)
- fix(runtime): end a child process whose messages lie or that leaves its answers unread [`#16464`](https://github.com/rive-app/rive-wasm/pull/16464)
- fix(scripting): keep a worker file's engine heard on a large block and after it loses its output [`#16463`](https://github.com/rive-app/rive-wasm/pull/16463)
- feat(cloud_engine): a returning player's hello opens nothing [`#16344`](https://github.com/rive-app/rive-wasm/pull/16344)
- feat(scripting): warn in tooling when a texture copy is the slow kind on direct3d 11 [`#16462`](https://github.com/rive-app/rive-wasm/pull/16462)
- fix(cli): give a preview in a process fresh answers and data equal to a kind's zero [`#16461`](https://github.com/rive-app/rive-wasm/pull/16461)
- fix(runtime): read no width for an image until the thread that draws it has its pixels [`#16460`](https://github.com/rive-app/rive-wasm/pull/16460)
- fix(runtime): read no width for a worker file's image until its page has decoded it [`#16459`](https://github.com/rive-app/rive-wasm/pull/16459)
- feat(cli): play the preview in a process of its own by default [`#16458`](https://github.com/rive-app/rive-wasm/pull/16458)
- test(scripting): meter the runaway top level fixture so a rebake still stops it [`#16457`](https://github.com/rive-app/rive-wasm/pull/16457)
- feat(ore): copy buffers and textures to a readback buffer and read it from a script [`#16452`](https://github.com/rive-app/rive-wasm/pull/16452)
- feat(runtime): replace a nested view model with any view model's instance [`#16377`](https://github.com/rive-app/rive-wasm/pull/16377)
- feat(runtime, rive_core, editor): clockwise clips turn their source like clockwise fills [`#16391`](https://github.com/rive-app/rive-wasm/pull/16391)
- feat(runtime): let a host give a lane its own import and hear its log [`#16431`](https://github.com/rive-app/rive-wasm/pull/16431)
- fix(js): sample the image of a file in a worker of its own through a gpu view on webgl2 [`#16453`](https://github.com/rive-app/rive-wasm/pull/16453)
- feat(scripting): play a file in a worker through its page [`#16443`](https://github.com/rive-app/rive-wasm/pull/16443)
- feat(ore): unclipped depth and filtered 32 bit float textures [`#16446`](https://github.com/rive-app/rive-wasm/pull/16446)
- feat(scripting): let a file in a worker fetch through its page [`#16448`](https://github.com/rive-app/rive-wasm/pull/16448)
- fix(ore): upload to a render target on metal through a blit [`#16450`](https://github.com/rive-app/rive-wasm/pull/16450)
- feat(scripting): let a file in a process of its own fetch through its host's network [`#16417`](https://github.com/rive-app/rive-wasm/pull/16417)
- fix(js): draw the images of a file in a worker of its own on webgl2 [`#16449`](https://github.com/rive-app/rive-wasm/pull/16449)
- fix(renderer): never wait on an ore GL pipeline build [`#16413`](https://github.com/rive-app/rive-wasm/pull/16413)
- test(scripting): compare the workers fixture's counts once its adders stop [`#16439`](https://github.com/rive-app/rive-wasm/pull/16439)
- feat(ore): copy between textures on vulkan and direct3d [`#16436`](https://github.com/rive-app/rive-wasm/pull/16436)
- fix(scripting): refuse a script request on apple whose host resolves to a local address [`#16432`](https://github.com/rive-app/rive-wasm/pull/16432)
- feat(ore): copy between textures on gl [`#16430`](https://github.com/rive-app/rive-wasm/pull/16430)
- feat(ore): store to textures from animascript on vulkan [`#16419`](https://github.com/rive-app/rive-wasm/pull/16419)
- fix(scripting): pin luau at rive_0_734_break so a breakpoint on a field access keeps stopping [`#16424`](https://github.com/rive-app/rive-wasm/pull/16424)
- feat(ore): copy between textures from animascript on metal and webgpu [`#16411`](https://github.com/rive-app/rive-wasm/pull/16411)
- fix(scripting): report whether a file on a lane of its own took the key or text just sent [`#16398`](https://github.com/rive-app/rive-wasm/pull/16398)
- fix(js): fall back to MSAA on Mali instead of WebGL pixel local storage [`#16387`](https://github.com/rive-app/rive-wasm/pull/16387)
- fix(scripting): step a file that draws into a canvas without a frame while its host does not draw it [`#16396`](https://github.com/rive-app/rive-wasm/pull/16396)
- fix(ore): give render targets and multisampled textures only webgpu's formats [`#16401`](https://github.com/rive-app/rive-wasm/pull/16401)
- refactor(scripting): drop the lock on a lane's holds [`#16400`](https://github.com/rive-app/rive-wasm/pull/16400)
- feat(runtime, editor): lend a transition child's artboard to its script [`#16364`](https://github.com/rive-app/rive-wasm/pull/16364)
- fix(ore): hold texture and view creation to webgpu's rules [`#16382`](https://github.com/rive-app/rive-wasm/pull/16382)
- fix(scripting): write a loop's step once in HLSL so FXC can unroll it [`#16256`](https://github.com/rive-app/rive-wasm/pull/16256)
- fix(scripting): hold a lane's shared objects before it can run [`#16386`](https://github.com/rive-app/rive-wasm/pull/16386)
- fix(scripting): draw a file that draws into a canvas in step with its host again after a late frame [`#16389`](https://github.com/rive-app/rive-wasm/pull/16389)
- feat(scripting): run a decoded file in a worker of its own on the web [`#16381`](https://github.com/rive-app/rive-wasm/pull/16381)
- feat(renderer): Batch inkbleed strokes & hairlines together [`#16278`](https://github.com/rive-app/rive-wasm/pull/16278)
- fix(cli): play rev scenes off the editor's ui thread [`#16361`](https://github.com/rive-app/rive-wasm/pull/16361)
- feat(scripting): decode a file onto a thread or a process of its own from animascript [`#16347`](https://github.com/rive-app/rive-wasm/pull/16347)
- fix(scripting): run wamrc in the artifact dir so packaged windows editors get aot [`#16354`](https://github.com/rive-app/rive-wasm/pull/16354)
- feat(renderer): Add compute shader support to the tessellation pipeline (for Vulkan initially) [`#16023`](https://github.com/rive-app/rive-wasm/pull/16023)
- feat(editor, runtime): inkbleed per fill and stroke behind feature flag [`#16061`](https://github.com/rive-app/rive-wasm/pull/16061)
- test(ore): store to a cube face in the storage texture device test [`#16356`](https://github.com/rive-app/rive-wasm/pull/16356)
- fix(ore): read the layer a 2d view names on direct3d [`#16355`](https://github.com/rive-app/rive-wasm/pull/16355)
- feat(ore): storage textures for animascript on direct3d [`#16351`](https://github.com/rive-app/rive-wasm/pull/16351)
- fix(scripting): keep a module's top level budget under a debugger [`#16257`](https://github.com/rive-app/rive-wasm/pull/16257)
- fix(scripting): bound script code the host reaches with no fuel armed [`#16318`](https://github.com/rive-app/rive-wasm/pull/16318)
- feat(editor): bind a draw order's active rule by index or name [`#16327`](https://github.com/rive-app/rive-wasm/pull/16327)
- feat(ore): storage textures for animascript on metal and webgpu [`#16270`](https://github.com/rive-app/rive-wasm/pull/16270)
- fix(runtime): give a file a script decodes its decoder's display scale [`#16335`](https://github.com/rive-app/rive-wasm/pull/16335)
- fix(scripting): keep layout decorations out of workgroup memory in our vulkan spir-v [`#16326`](https://github.com/rive-app/rive-wasm/pull/16326)
- fix(runtime, rive_core): lay out a scripted transition's active child like a Solo's [`#16324`](https://github.com/rive-app/rive-wasm/pull/16324)
- feat(scripting): clear an image property by assigning null or nil [`#16311`](https://github.com/rive-app/rive-wasm/pull/16311)
- perf(scripting): take the quick host call path on windows x64 [`#16303`](https://github.com/rive-app/rive-wasm/pull/16303)
- refactor(scripting): remove the host interrupt so fuel is the only bound on animascript [`#16277`](https://github.com/rive-app/rive-wasm/pull/16277)

### Commits

- chore: tag 2.58.0 [`4f44b9a`](https://github.com/rive-app/rive-wasm/commit/4f44b9aa679e764b3d3609035189cd1f69c45cca)
- chore(downstream): advance submodule/refs [`d948802`](https://github.com/rive-app/rive-wasm/commit/d948802780f0062bfedc756992b6d1e05165420a)
- chore(downstream): advance submodule/refs [`94197e3`](https://github.com/rive-app/rive-wasm/commit/94197e30e76c4ae91b13b200c122aa7681ff519f)
- chore(downstream): advance submodule/refs [`a575053`](https://github.com/rive-app/rive-wasm/commit/a575053874b8c31ca9da1bb70e30db8b769054ba)
- chore(downstream): advance submodule/refs [`147b6a9`](https://github.com/rive-app/rive-wasm/commit/147b6a9899b0b24d15b7c9b8ee53c27567368a5b)
- chore(downstream): advance submodule/refs [`7ce0e9a`](https://github.com/rive-app/rive-wasm/commit/7ce0e9a83e728ae3a0ce5b3bc19cce05f54516da)
- chore(downstream): advance submodule/refs [`7f2cd56`](https://github.com/rive-app/rive-wasm/commit/7f2cd561c9220d6db8993e4d59ca3454b775ef13)
- chore(downstream): advance submodule/refs [`a629530`](https://github.com/rive-app/rive-wasm/commit/a629530f411684d19066866b9a06553d0f7b78ef)
- chore(downstream): advance submodule/refs [`37cadb6`](https://github.com/rive-app/rive-wasm/commit/37cadb6209f15bb7f7f76b799ab34012cc66ed89)
- chore(downstream): advance submodule/refs [`b8a4f72`](https://github.com/rive-app/rive-wasm/commit/b8a4f72061c26f5d9b3dc36af38bd0794ecacda2)
- chore(downstream): advance submodule/refs [`3c3b036`](https://github.com/rive-app/rive-wasm/commit/3c3b036480238bd601b8f23442a84668e5c21ac1)
- chore(downstream): advance submodule/refs [`034b0f0`](https://github.com/rive-app/rive-wasm/commit/034b0f0cf5b3844c7bc2175a50ede1f3c95fb9cb)
- chore(downstream): advance submodule/refs [`ab7db9d`](https://github.com/rive-app/rive-wasm/commit/ab7db9d4d13e7bf080cf0ff6116a00ea044c8817)
- chore(downstream): advance submodule/refs [`fffec10`](https://github.com/rive-app/rive-wasm/commit/fffec101d7b3d60416137281853aa081cdcf5f02)
- chore(downstream): advance submodule/refs [`a38e5b9`](https://github.com/rive-app/rive-wasm/commit/a38e5b9a740d6d2d8be79981f8b8c2b89a657022)
- chore(downstream): advance submodule/refs [`4e060bc`](https://github.com/rive-app/rive-wasm/commit/4e060bcca57a1d5bf526a9b9174e9861b7161401)
- chore(downstream): advance submodule/refs [`f726fbf`](https://github.com/rive-app/rive-wasm/commit/f726fbf8600b06513469f465742675ab29db78b7)
- chore(downstream): advance submodule/refs [`e82661e`](https://github.com/rive-app/rive-wasm/commit/e82661efa234759cbe33c0bac486268403530090)
- chore(downstream): advance submodule/refs [`ea00df2`](https://github.com/rive-app/rive-wasm/commit/ea00df2527d579d929771af9feaa9695bccade58)
- chore(downstream): advance submodule/refs [`cabfa76`](https://github.com/rive-app/rive-wasm/commit/cabfa769186fdf4c93dfd6fe49be3387fe6afbbf)
- chore(downstream): advance submodule/refs [`5a845ff`](https://github.com/rive-app/rive-wasm/commit/5a845ffac845bcfa102a093e3a725c700524ae57)
- chore(downstream): advance submodule/refs [`ae2a036`](https://github.com/rive-app/rive-wasm/commit/ae2a03665cc70e35804ffbaba5b53004eded6d6d)
- chore(downstream): advance submodule/refs [`8aca497`](https://github.com/rive-app/rive-wasm/commit/8aca4972829180fd516d848aea8527aa432699a1)
- chore(downstream): advance submodule/refs [`c1d3558`](https://github.com/rive-app/rive-wasm/commit/c1d3558c6ae0b6c0dd068cf68e187ee3227325fb)
- chore(downstream): advance submodule/refs [`b80bf8a`](https://github.com/rive-app/rive-wasm/commit/b80bf8a8acac6f7a6d42954ddd5b18d9ed4c6d1d)
- chore(downstream): advance submodule/refs [`af6ffed`](https://github.com/rive-app/rive-wasm/commit/af6ffed0cf6ebf3786489d3855e282b3021a25e4)
- chore(downstream): advance submodule/refs [`2a48759`](https://github.com/rive-app/rive-wasm/commit/2a4875919c46e76d419c3f8eb397359143bd6723)
- chore(downstream): advance submodule/refs [`46db2c5`](https://github.com/rive-app/rive-wasm/commit/46db2c5b66bedcdbfdfbb145e8d30e39f1e76c92)
- chore(downstream): advance submodule/refs [`80cbaef`](https://github.com/rive-app/rive-wasm/commit/80cbaeffe018b939b496146740d1d8d67b51b5d7)
- chore(downstream): advance submodule/refs [`a0a6630`](https://github.com/rive-app/rive-wasm/commit/a0a6630a269a273f26bb212e98a2ad6baae9aff6)
- chore(downstream): advance submodule/refs [`90b4580`](https://github.com/rive-app/rive-wasm/commit/90b4580d0addba6382fba5e89a4c0ee4cd34073c)
- chore(downstream): advance submodule/refs [`e07bc5c`](https://github.com/rive-app/rive-wasm/commit/e07bc5c3f046d21a36bda3e87649aca306136ff0)
- chore(downstream): advance submodule/refs [`49193f6`](https://github.com/rive-app/rive-wasm/commit/49193f6e19ad3829d86a2ae7aaabc682064d989b)
- chore(downstream): advance submodule/refs [`c893e3a`](https://github.com/rive-app/rive-wasm/commit/c893e3a0ea984d3adc01a11b92d4614306a79f2a)
- chore(downstream): advance submodule/refs [`34b1799`](https://github.com/rive-app/rive-wasm/commit/34b179921603f0ca010aac459eb8b4c1e83609ee)
- chore(downstream): advance submodule/refs [`66435cb`](https://github.com/rive-app/rive-wasm/commit/66435cb3ee57c9584723430e7a167af43a8057d8)
- chore(downstream): advance submodule/refs [`d9bc3b6`](https://github.com/rive-app/rive-wasm/commit/d9bc3b6b2fb39d52ee5b5a49df9107673b39f5ce)
- chore(downstream): advance submodule/refs [`fd26694`](https://github.com/rive-app/rive-wasm/commit/fd266945546ab254a11999c488671a0a7e0893a9)
- chore(downstream): advance submodule/refs [`1f16fa3`](https://github.com/rive-app/rive-wasm/commit/1f16fa3e3f3308feebc44553cdf8924454e8a17d)
- chore(downstream): advance submodule/refs [`17a8296`](https://github.com/rive-app/rive-wasm/commit/17a8296b7f8b25ef2a719d24630f18b7335e265a)
- chore(downstream): advance submodule/refs [`0f78146`](https://github.com/rive-app/rive-wasm/commit/0f78146da8c950a1ce050f6b65cef21d7272e09e)
- chore(downstream): advance submodule/refs [`f8003dc`](https://github.com/rive-app/rive-wasm/commit/f8003dc34e875fc3c56a9efcded4b7e71aef76a5)
- chore(downstream): advance submodule/refs [`f3e4c28`](https://github.com/rive-app/rive-wasm/commit/f3e4c28db922b30640b389257e4b4d90ea535da0)

## [2.57.1](https://github.com/rive-app/rive-wasm/compare/2.57.0...2.57.1) - 2026-12-02

### Merged

- fix(rive_core): let binds follow a view model reference changed during playback [`#16260`](https://github.com/rive-app/rive-wasm/pull/16260)
- fix(wasm): keep script viewports inside their target where WebGPU requires it [`#16266`](https://github.com/rive-app/rive-wasm/pull/16266)
- fix(ore): round WebGPU sample counts to 1 or 4 [`#16273`](https://github.com/rive-app/rive-wasm/pull/16273)
- feat(cli): add an agent panel for local projects and remote drafts [`#16239`](https://github.com/rive-app/rive-wasm/pull/16239)
- fix(ore): skip the draws of a WebGPU pipeline the browser rejected [`#16267`](https://github.com/rive-app/rive-wasm/pull/16267)

### Commits

- chore: tag 2.57.1 [`784519f`](https://github.com/rive-app/rive-wasm/commit/784519f745d368297ac655436e0b61064b15bc86)
- chore(downstream): advance submodule/refs [`ba2794b`](https://github.com/rive-app/rive-wasm/commit/ba2794bcdb63f6138ba847643cf3e7d0ac85fe7a)
- chore(downstream): advance submodule/refs [`7e13530`](https://github.com/rive-app/rive-wasm/commit/7e1353002e754ff56495a30eafb10550475de154)
- chore(downstream): advance submodule/refs [`f822279`](https://github.com/rive-app/rive-wasm/commit/f822279d43a12261fff3ad3a3467b09526f8f5f5)

## [2.57.0](https://github.com/rive-app/rive-wasm/compare/2.56.0...2.57.0) - 2026-12-02

### Merged

- chore(cloud): call Rive Relay Rive Cloud again [`#16246`](https://github.com/rive-app/rive-wasm/pull/16246)
- fix(js): keep the right scale for webgpu canvases past the texture limit and free undecodable images [`#16268`](https://github.com/rive-app/rive-wasm/pull/16268)
- feat(ore): add r32uint, rg32uint and rgba8uint textures and render targets to animascript [`#16258`](https://github.com/rive-app/rive-wasm/pull/16258)
- patch(js): probe webgl2 antialias with a bare context [`#16255`](https://github.com/rive-app/rive-wasm/pull/16255)

### Commits

- chore: tag 2.57.0 [`8d9e5b8`](https://github.com/rive-app/rive-wasm/commit/8d9e5b88069886bf33914c3b351ae5c55267cda4)
- chore(downstream): advance submodule/refs [`0390e4b`](https://github.com/rive-app/rive-wasm/commit/0390e4bb4896986b5b70e4f95016c8d889314bc9)
- chore(downstream): advance submodule/refs [`0094263`](https://github.com/rive-app/rive-wasm/commit/009426318d1dd2320f77ed7cfb940694a1b61459)
- chore(downstream): advance submodule/refs [`22e13d6`](https://github.com/rive-app/rive-wasm/commit/22e13d6e98e620fb820d02aebd27b479bbff36c8)
- chore(downstream): advance submodule/refs [`8ed4c9b`](https://github.com/rive-app/rive-wasm/commit/8ed4c9b5d9da3fce1d9c5acef73f170b939d7b8d)

## [2.56.0](https://github.com/rive-app/rive-wasm/compare/2.55.1...2.56.0) - 2026-12-02

### Merged

- feat(js): Add a new WebGPU build and JS runtime [`#16204`](https://github.com/rive-app/rive-wasm/pull/16204)
- fix(ore): stop gl shearing uploads whose rows are not a multiple of four bytes [`#16251`](https://github.com/rive-app/rive-wasm/pull/16251)
- fix(runtime, rml): load a state machine past a transition interpolator that doesn't resolve, and refuse cross-artboard references [`#16235`](https://github.com/rive-app/rive-wasm/pull/16235)
- fix(rive_native, rive_core): take a moved layout node out of its old parent [`#16236`](https://github.com/rive-app/rive-wasm/pull/16236)
- fix(ore): keep a 3d texture's depth on vulkan and its upload offset on webgpu and gl [`#16243`](https://github.com/rive-app/rive-wasm/pull/16243)
- fix(ore): refuse texture uploads with an empty buffer or overflowing strides [`#16245`](https://github.com/rive-app/rive-wasm/pull/16245)
- fix(ore): keep sampled 3D textures uncompressed in GPU memory on Metal and WebGPU [`#16216`](https://github.com/rive-app/rive-wasm/pull/16216)
- fix(ore): count storage buffers per pipeline stage in the lint and report r11g11b10float targets as a feature [`#16215`](https://github.com/rive-app/rive-wasm/pull/16215)
- perf(runtime): keep a trim path's contours when only its window changes [`#16207`](https://github.com/rive-app/rive-wasm/pull/16207)
- feat(cli): debug the editor preview's scripts with rive editor --debug [`#16220`](https://github.com/rive-app/rive-wasm/pull/16220)
- Realm for Mac: keep compiled games, and open a game's first time quickly [`#16231`](https://github.com/rive-app/rive-wasm/pull/16231)
- Sign in with Rive without making an anonymous player first [`#16230`](https://github.com/rive-app/rive-wasm/pull/16230)
- fix(renderer): present every frame the web replay worker draws [`#16179`](https://github.com/rive-app/rive-wasm/pull/16179)
- Rive Realm for Mac, with sign-in, self-updating and a release workflow [`#16211`](https://github.com/rive-app/rive-wasm/pull/16211)
- fix(scripting): keep a trapped sort or pin whole, and judge leaks by what is kept [`#16181`](https://github.com/rive-app/rive-wasm/pull/16181)
- fix(scripting): refuse a script mesh draw whose triangles name a vertex past its buffers [`#16206`](https://github.com/rive-app/rive-wasm/pull/16206)
- refactor(scripting): remove luau hosted in wasm, so wasm scripting runs animascript only [`#16196`](https://github.com/rive-app/rive-wasm/pull/16196)
- feat(cli): play the editor preview's scene on a thread of its own [`#16182`](https://github.com/rive-app/rive-wasm/pull/16182)
- Relay: sign in with Rive from the CLI preview [`#16194`](https://github.com/rive-app/rive-wasm/pull/16194)
- refactor(scripting): fill animascript paths clockwise only, as luau does [`#16201`](https://github.com/rive-app/rive-wasm/pull/16201)
- feat(ore): draw and dispatch with arguments read from a buffer [`#16137`](https://github.com/rive-app/rive-wasm/pull/16137)
- fix(runtime): read an enum property whose enum did not resolve as empty [`#16124`](https://github.com/rive-app/rive-wasm/pull/16124)
- Relay: Sign in with Rive [`#16167`](https://github.com/rive-app/rive-wasm/pull/16167)
- fix(renderer): keep gpu stalls from ending threaded web playback's backpressure [`#16176`](https://github.com/rive-app/rive-wasm/pull/16176)
- fix(renderer): don't hold threaded web playback to a divisor of the refresh rate [`#16159`](https://github.com/rive-app/rive-wasm/pull/16159)
- feat(ore): run compute shaders and storage buffers on vulkan, webgpu and direct3d 11 and 12 [`#16129`](https://github.com/rive-app/rive-wasm/pull/16129)
- feat(ore): run compute shaders and storage buffers on metal from animascript [`#15997`](https://github.com/rive-app/rive-wasm/pull/15997)
- feat(runtime): rive/relay follows the player's home region, only within the relay's domain [`#16110`](https://github.com/rive-app/rive-wasm/pull/16110)
- feat(editor): import a library's images, fonts, audio and blobs [`#15930`](https://github.com/rive-app/rive-wasm/pull/15930)
- perf(runtime): skip the bind walk into nested artboards with nothing queued [`#16114`](https://github.com/rive-app/rive-wasm/pull/16114)
- perf(runtime): visit only dirtied components in updateComponents [`#16104`](https://github.com/rive-app/rive-wasm/pull/16104)
- fix(flutter): hide internal native symbols [`#13020`](https://github.com/rive-app/rive-wasm/pull/13020)
- feat(text): underlines, strikethroughs and backgrounds follow text modifiers [`#16057`](https://github.com/rive-app/rive-wasm/pull/16057)
- fix(runtime): show a nested remap time written after the frame's advance in that frame [`#16099`](https://github.com/rive-app/rive-wasm/pull/16099)
- chore(cloud): Rive Cloud is Rive Relay to developers [`#16090`](https://github.com/rive-app/rive-wasm/pull/16090)
- fix(ore): refuse a wgsl storage texture, which nothing can bind [`#16046`](https://github.com/rive-app/rive-wasm/pull/16046)
- fix(text): compute modifier coverage before fitting the font size [`#16012`](https://github.com/rive-app/rive-wasm/pull/16012)
- feat(runtime): send web cloud calls as wrapped requests, with no preflight [`#16041`](https://github.com/rive-app/rive-wasm/pull/16041)
- feat(runtime, editor, core, rml): instance a collapsed nested artboard the first time it is shown [`#15973`](https://github.com/rive-app/rive-wasm/pull/15973)
- perf(runtime): find each object's data binds by target when instancing [`#16075`](https://github.com/rive-app/rive-wasm/pull/16075)
- perf(Command Queue): Move owned strings into the command queue [`#16069`](https://github.com/rive-app/rive-wasm/pull/16069)
- patch(js): Move allowedHosts logic into core runtime and out of JS for centralizing allowlist logic [`#16006`](https://github.com/rive-app/rive-wasm/pull/16006)
- feat(text, scripting): underline and strikethrough, justify, Text.drawLines, and run marks [`#15993`](https://github.com/rive-app/rive-wasm/pull/15993)
- fix(runtime, Android): Reuse view model runtimes and lock legacy lookups [`#15938`](https://github.com/rive-app/rive-wasm/pull/15938)
- chore(Android): Upgrade to NDK r27d and consolidate toolchain selection [`#15971`](https://github.com/rive-app/rive-wasm/pull/15971)
- fix(Command Queue): Lock the command stream before checking for work [`#16016`](https://github.com/rive-app/rive-wasm/pull/16016)

### Commits

- chore: tag 2.56.0 [`632f066`](https://github.com/rive-app/rive-wasm/commit/632f0660f80ca049160bd8b9243f9da0ad900bf3)
- chore(downstream): advance submodule/refs [`bdd494d`](https://github.com/rive-app/rive-wasm/commit/bdd494d97359bc4d012f8aff7b5541023ad7c553)
- chore(downstream): advance submodule/refs [`1dffdd6`](https://github.com/rive-app/rive-wasm/commit/1dffdd6a1495e5477f5db08a7a037b4cf5d6c21b)
- chore(downstream): advance submodule/refs [`1e18695`](https://github.com/rive-app/rive-wasm/commit/1e186951b56c2a80412feecb6c8fd026a8f0f9b6)
- chore(downstream): advance submodule/refs [`65e1e0d`](https://github.com/rive-app/rive-wasm/commit/65e1e0d1186a9b320ade3f687b9fba69f4486b80)
- chore(downstream): advance submodule/refs [`8719364`](https://github.com/rive-app/rive-wasm/commit/8719364bd3158f09b21c6ff8dcedba26e3565bbf)
- chore(downstream): advance submodule/refs [`978573f`](https://github.com/rive-app/rive-wasm/commit/978573f45e7da20de5a6ff86de6f7da78fa26a61)
- chore(downstream): advance submodule/refs [`54db783`](https://github.com/rive-app/rive-wasm/commit/54db783c7911d7774dd32c20488f9dc14f583c9f)
- chore(downstream): advance submodule/refs [`6d51951`](https://github.com/rive-app/rive-wasm/commit/6d519517d9b96a5612fa19e0af9201864a4240b1)
- chore(downstream): advance submodule/refs [`c924e87`](https://github.com/rive-app/rive-wasm/commit/c924e87883f40add9240c50387700771eb048ae7)
- chore(downstream): advance submodule/refs [`2e98d5b`](https://github.com/rive-app/rive-wasm/commit/2e98d5b61c630fc563866132bf1b0b87558353fd)
- chore(downstream): advance submodule/refs [`9766674`](https://github.com/rive-app/rive-wasm/commit/976667430a34f7bed7a4da8a74fee26030f5d58c)
- chore(downstream): advance submodule/refs [`1047af4`](https://github.com/rive-app/rive-wasm/commit/1047af49ea933363855c8b5ee1da42cd1c070ce9)
- chore(downstream): advance submodule/refs [`c9d43ea`](https://github.com/rive-app/rive-wasm/commit/c9d43eac16ab488a89382497480c728048b02dbb)
- chore(downstream): advance submodule/refs [`1ad81cb`](https://github.com/rive-app/rive-wasm/commit/1ad81cb9fa9e72b02aa2c9ad1f82f2764d15ce22)
- chore(downstream): advance submodule/refs [`d06059b`](https://github.com/rive-app/rive-wasm/commit/d06059b26fd2ddb65f38783e11ebb57ff0333bdd)
- chore(downstream): advance submodule/refs [`1f6982e`](https://github.com/rive-app/rive-wasm/commit/1f6982efda4f1c3096363902abe13b0884d4e33f)
- chore(downstream): advance submodule/refs [`66a290f`](https://github.com/rive-app/rive-wasm/commit/66a290fad187b1a027de039e5676b168431d07a6)
- chore(downstream): advance submodule/refs [`66b4632`](https://github.com/rive-app/rive-wasm/commit/66b4632c0d6313a7815eeae06ad3efc4da0c3f5c)
- chore(downstream): advance submodule/refs [`f5f312f`](https://github.com/rive-app/rive-wasm/commit/f5f312f7e63f551147d96932e7786fa871d3f7cb)
- chore(downstream): advance submodule/refs [`4095ae7`](https://github.com/rive-app/rive-wasm/commit/4095ae769e1af49f289f3972fb608f8223f25e72)
- chore(downstream): advance submodule/refs [`0c877ac`](https://github.com/rive-app/rive-wasm/commit/0c877ace42a2d954afaea52281c3da83998eec42)
- chore(downstream): advance submodule/refs [`e58a78c`](https://github.com/rive-app/rive-wasm/commit/e58a78c1b60c12a2ca8b8d9caa0c6d7fb53a0c8e)
- chore(downstream): advance submodule/refs [`5e249ad`](https://github.com/rive-app/rive-wasm/commit/5e249adddde1c268b5171e934a245185e99dc3e7)
- chore(downstream): advance submodule/refs [`48265fd`](https://github.com/rive-app/rive-wasm/commit/48265fd4b5b68b2a203d07933998431714119d72)
- chore(downstream): advance submodule/refs [`82c10ad`](https://github.com/rive-app/rive-wasm/commit/82c10ad3037c03814a5900a3fa0fd554328fb86c)
- chore(downstream): advance submodule/refs [`8029475`](https://github.com/rive-app/rive-wasm/commit/802947591be0ce6e49725b1b26085d19f0b2924b)
- chore(downstream): advance submodule/refs [`451d912`](https://github.com/rive-app/rive-wasm/commit/451d9121714c15d0569dcf9a5530073cf9aeeb74)
- chore(downstream): advance submodule/refs [`f0933f2`](https://github.com/rive-app/rive-wasm/commit/f0933f2919745a273da16889e37dd80e3f5c1140)
- chore(downstream): advance submodule/refs [`2a766ec`](https://github.com/rive-app/rive-wasm/commit/2a766ece9637f165973e1fc6d60649c310b2fef0)
- chore(downstream): advance submodule/refs [`5248e58`](https://github.com/rive-app/rive-wasm/commit/5248e589042d047c4d5c94f6dff1693e5e9bb249)
- chore(downstream): advance submodule/refs [`95f3460`](https://github.com/rive-app/rive-wasm/commit/95f346063b91c91e7a71a2dd03ff0e786ffba640)
- chore(downstream): advance submodule/refs [`e6a70ae`](https://github.com/rive-app/rive-wasm/commit/e6a70ae8334fd4d1e4620a21669a1e81820c86ec)
- chore(downstream): advance submodule/refs [`7e2920a`](https://github.com/rive-app/rive-wasm/commit/7e2920a82ab0518fe3e88f7fc9be4659689e9eda)
- chore(downstream): advance submodule/refs [`9eb0854`](https://github.com/rive-app/rive-wasm/commit/9eb0854b06af9573995b3db22628e51d51390f27)
- chore(downstream): advance submodule/refs [`a11b076`](https://github.com/rive-app/rive-wasm/commit/a11b0764891e2b59a04c7af392792bcb36d11b50)
- chore(downstream): advance submodule/refs [`190b447`](https://github.com/rive-app/rive-wasm/commit/190b44781544140898ccbae5e3fdc641e76320f5)
- chore(downstream): advance submodule/refs [`df1fe6a`](https://github.com/rive-app/rive-wasm/commit/df1fe6a553cd6d2921e473ad37ee2aea0069d695)
- chore(downstream): advance submodule/refs [`0d7ce04`](https://github.com/rive-app/rive-wasm/commit/0d7ce0445c853c50c8a851ddd00be024711c35a7)
- chore(downstream): advance submodule/refs [`c4cf0eb`](https://github.com/rive-app/rive-wasm/commit/c4cf0eb4e180ba7de47b36b5a1af14358a741872)
- chore(downstream): advance submodule/refs [`45504d7`](https://github.com/rive-app/rive-wasm/commit/45504d73f56db1b413f3100b865f4f34015a5912)
- chore(downstream): advance submodule/refs [`3d3f908`](https://github.com/rive-app/rive-wasm/commit/3d3f9083b034771d4e891845cd1dbed2d2c6180e)

## [2.55.1](https://github.com/rive-app/rive-wasm/compare/2.55.0...2.55.1) - 2026-11-23

### Merged

- feat(runtime): Rive Cloud for scripts in the web runtime, per file [`#15926`](https://github.com/rive-app/rive-wasm/pull/15926)
- feat(scripting): script fetch on android over the platform's http stack [`#16000`](https://github.com/rive-app/rive-wasm/pull/16000)
- feat(runtime, editor): let scripts read a node's box with bounds() and worldBounds() [`#15994`](https://github.com/rive-app/rive-wasm/pull/15994)
- perf(runtime): let list rows that host a script go quiet [`#15992`](https://github.com/rive-app/rive-wasm/pull/15992)
- chore(js): Switch jest suite to use non-single JS builds and add tests to assert WASM bindings and the API contract on core JS runtime builds [`#15996`](https://github.com/rive-app/rive-wasm/pull/15996)
- feat(apple): expose per-file deferred decoding [`#15960`](https://github.com/rive-app/rive-wasm/pull/15960)

### Commits

- chore: tag 2.55.1 [`2cc6126`](https://github.com/rive-app/rive-wasm/commit/2cc61263d48263dd6c305b1269919473c1e24d04)
- chore(downstream): advance submodule/refs [`48105f0`](https://github.com/rive-app/rive-wasm/commit/48105f0b7e59bfb1d69eda6886837dcff1edbb0b)
- chore(downstream): advance submodule/refs [`208cd38`](https://github.com/rive-app/rive-wasm/commit/208cd38906d68e776e4d59d53236c84863ddd573)
- chore(downstream): advance submodule/refs [`cf2b935`](https://github.com/rive-app/rive-wasm/commit/cf2b935fdf4166f29b93c451fd5fd2b9ac71b826)
- chore(downstream): advance submodule/refs [`9433066`](https://github.com/rive-app/rive-wasm/commit/9433066edb0c623a7426e83e3285eec1d690e9b2)
- chore(downstream): advance submodule/refs [`0923d6b`](https://github.com/rive-app/rive-wasm/commit/0923d6bd638084d36d29878b0a186b35da1e40cb)
- chore(downstream): advance submodule/refs [`680f589`](https://github.com/rive-app/rive-wasm/commit/680f589ac4650ede7a145d4fafe6f1c3010c3876)

## [2.55.0](https://github.com/rive-app/rive-wasm/compare/2.54.0...2.55.0) - 2026-11-23

### Merged

- feat(scripting): script fetch on linux over our curl [`#15998`](https://github.com/rive-app/rive-wasm/pull/15998)
- feat(ore): read multisampled textures on gl through a resolved copy [`#15947`](https://github.com/rive-app/rive-wasm/pull/15947)
- fix(runtime, editor): keep a virtualized list's rows in place when it shows again [`#15999`](https://github.com/rive-app/rive-wasm/pull/15999)
- perf(runtime): let list rows whose texts use stateful global styles go quiet [`#15989`](https://github.com/rive-app/rive-wasm/pull/15989)
- fix(scripting): find a library's shaders and blobs from animascript the way luau does [`#15986`](https://github.com/rive-app/rive-wasm/pull/15986)
- feat(scripting): read a fetch response's body as it arrives [`#15975`](https://github.com/rive-app/rive-wasm/pull/15975)
- fix(ore): draw with many buffers or unread vertex buffers on metal, and stop reporting compute support [`#15962`](https://github.com/rive-app/rive-wasm/pull/15962)
- feat(scripting): RiveFile.artboard and globals view models from scripts [`#15972`](https://github.com/rive-app/rive-wasm/pull/15972)
- fix(canvas): image fills follow image, scale, offset and rotation changes [`#15953`](https://github.com/rive-app/rive-wasm/pull/15953)
- fix(runtime): let two layer masks share one source [`#15959`](https://github.com/rive-app/rive-wasm/pull/15959)
- fix(js): drop the 64 MiB ceiling on script fetch's response limit [`#15966`](https://github.com/rive-app/rive-wasm/pull/15966)
- fix(ore): make the gl program current before querying its sampler units [`#15937`](https://github.com/rive-app/rive-wasm/pull/15937)

### Commits

- chore: tag 2.55.0 [`e8ed73e`](https://github.com/rive-app/rive-wasm/commit/e8ed73e4ac579a5d11dd71aa80723066058cdc64)
- chore(downstream): advance submodule/refs [`b44f776`](https://github.com/rive-app/rive-wasm/commit/b44f776ac6a20a865818693b2e42347881b4ab43)
- chore(downstream): advance submodule/refs [`4006406`](https://github.com/rive-app/rive-wasm/commit/400640640b5c635e2f70f8ea3e80d5ec5e75fdb0)
- chore(downstream): advance submodule/refs [`3a45b85`](https://github.com/rive-app/rive-wasm/commit/3a45b854a1565235267696330b21d3ac8f068703)
- chore(downstream): advance submodule/refs [`c006840`](https://github.com/rive-app/rive-wasm/commit/c00684088b61e7963aee056b2d0e2a717ccddb3c)
- chore(downstream): advance submodule/refs [`ba01e99`](https://github.com/rive-app/rive-wasm/commit/ba01e9911889cc451332e35dc21a0401b6e33475)
- chore(downstream): advance submodule/refs [`cf54dcf`](https://github.com/rive-app/rive-wasm/commit/cf54dcf286c5c4e4dcbdc73017e356780bc64873)
- chore(downstream): advance submodule/refs [`614d52d`](https://github.com/rive-app/rive-wasm/commit/614d52d6859a9b0e992fa4225ef68110ecaa4e04)
- chore(downstream): advance submodule/refs [`ad6cda3`](https://github.com/rive-app/rive-wasm/commit/ad6cda37b7abec56dc9e9c2282ca1a3e4a0212a6)
- chore(downstream): advance submodule/refs [`95d8985`](https://github.com/rive-app/rive-wasm/commit/95d8985afd63819dbb59760f7b9b3692d3cabfb7)
- chore(downstream): advance submodule/refs [`06e5d34`](https://github.com/rive-app/rive-wasm/commit/06e5d34c5a2118207060d69e3ec5eeeee1616b28)

## [2.54.0](https://github.com/rive-app/rive-wasm/compare/2.53.0...2.54.0) - 2026-11-21

### Merged

- feat(renderer): shrinkbleed! [`#15934`](https://github.com/rive-app/rive-wasm/pull/15934)
- feat(js): let a page ask why the runtime can't run threads [`#15949`](https://github.com/rive-app/rive-wasm/pull/15949)
- fix(runtime): build each nested artboard's focus tree once [`#15948`](https://github.com/rive-app/rive-wasm/pull/15948)
- perf(artboard): Reduce per-frame allocations [`#15851`](https://github.com/rive-app/rive-wasm/pull/15851)
- feat(runtime, editor, core): ink vertical trim that hugs the glyph outlines [`#15941`](https://github.com/rive-app/rive-wasm/pull/15941)

### Commits

- chore: tag 2.54.0 [`3924981`](https://github.com/rive-app/rive-wasm/commit/392498117dac21f191e778ae874858d2eb30429f)
- chore(downstream): advance submodule/refs [`a1a58b6`](https://github.com/rive-app/rive-wasm/commit/a1a58b633c4a74d48c82fd0d426d63a76bb7e0fe)
- chore(downstream): advance submodule/refs [`c3a5e83`](https://github.com/rive-app/rive-wasm/commit/c3a5e833fd0f89edb41f28c329e1e27ff541a91e)
- chore(downstream): advance submodule/refs [`684febf`](https://github.com/rive-app/rive-wasm/commit/684febf2d5f916718e33f7549b5ce61568c74650)
- chore(downstream): advance submodule/refs [`4f7c7c6`](https://github.com/rive-app/rive-wasm/commit/4f7c7c670cb996ad4c9f46a38262da399ddff205)
- chore(downstream): advance submodule/refs [`cd86333`](https://github.com/rive-app/rive-wasm/commit/cd863338dd4b867fec8aee5337edc8a253801acb)

## [2.53.0](https://github.com/rive-app/rive-wasm/compare/2.52.0...2.53.0) - 2026-11-20

### Merged

- fix(runtime): guard source state that instancing writes [`#15916`](https://github.com/rive-app/rive-wasm/pull/15916)
- feat(runtime, editor): let scripts walk their own artboard and rerun when it changes [`#15821`](https://github.com/rive-app/rive-wasm/pull/15821)
- fix(runtime): a wheel scroll lets the scene come to rest [`#15936`](https://github.com/rive-app/rive-wasm/pull/15936)
- feat(CommandQueue): Return null for an artboard without a default view model [`#15875`](https://github.com/rive-app/rive-wasm/pull/15875)
- perf(renderer): Compute depthStencil outsets in the tessellator [`#15924`](https://github.com/rive-app/rive-wasm/pull/15924)
- test(scripting): stop browser pages waiting on the lines they print last [`#15797`](https://github.com/rive-app/rive-wasm/pull/15797)
- perf(runtime): draw a paint without a paint image straight away [`#15923`](https://github.com/rive-app/rive-wasm/pull/15923)
- fix(runtime): a nested artboard's script node takes pointer events only where it shows [`#15905`](https://github.com/rive-app/rive-wasm/pull/15905)
- feat(scripting): add Image.fromPixels [`#15569`](https://github.com/rive-app/rive-wasm/pull/15569)
- refactor(renderer): Move common path params into ContourData [`#15898`](https://github.com/rive-app/rive-wasm/pull/15898)

### Commits

- chore: tag 2.53.0 [`a89b07a`](https://github.com/rive-app/rive-wasm/commit/a89b07a0c606fe4df13f8e3731937938e1bb240c)
- chore(downstream): advance submodule/refs [`0eec548`](https://github.com/rive-app/rive-wasm/commit/0eec548bc0eef893307d2899755c347d0d9301ca)
- chore(downstream): advance submodule/refs [`526687c`](https://github.com/rive-app/rive-wasm/commit/526687c5c143054df1ce720fe9a4764a04756041)
- chore(downstream): advance submodule/refs [`0b847da`](https://github.com/rive-app/rive-wasm/commit/0b847daa331de3ecfb98096f29311bc6e17864d2)
- chore(downstream): advance submodule/refs [`f991941`](https://github.com/rive-app/rive-wasm/commit/f99194137e9ba51b51d13bab6a2bad188a319810)
- chore(downstream): advance submodule/refs [`c81f60b`](https://github.com/rive-app/rive-wasm/commit/c81f60bf616cadcad53c44f6c37b6c6712f13ed3)
- chore(downstream): advance submodule/refs [`20a5c01`](https://github.com/rive-app/rive-wasm/commit/20a5c010225d5e849b5be8802820b7a5bc46fe3f)
- chore(downstream): advance submodule/refs [`c3b4926`](https://github.com/rive-app/rive-wasm/commit/c3b4926c1bea86dc9dfc7634b7dd23752619ffe9)

## [2.52.0](https://github.com/rive-app/rive-wasm/compare/2.51.0...2.52.0) - 2026-11-19

### Merged

- fix(js): Mute the console logs on jest tests when running through release-it to avoid release-it output limits [`#15918`](https://github.com/rive-app/rive-wasm/pull/15918)
- fix(runtime): an artboard slot emptied while hidden releases its artboard [`#15901`](https://github.com/rive-app/rive-wasm/pull/15901)
- feat(runtime): let a capture listener's hit() stop text and keys before a text input [`#15894`](https://github.com/rive-app/rive-wasm/pull/15894)
- fix(js): raise deferDecoding draw test timeout to 10s [`#15914`](https://github.com/rive-app/rive-wasm/pull/15914)
- feat(js): Send mouse button data for pointer up and down listeners, and prevent contextmenu if theres a secondary button listener active [`#15893`](https://github.com/rive-app/rive-wasm/pull/15893)
- fix(runtime): keep every list row taking pointers in Safari [`#15899`](https://github.com/rive-app/rive-wasm/pull/15899)
- feat(cli): a Rive Cloud client for CLI apps, with the player token held by the runtime [`#15786`](https://github.com/rive-app/rive-wasm/pull/15786)
- fix(vulkan): Skip the surface format query on Android [`#15803`](https://github.com/rive-app/rive-wasm/pull/15803)
- fix(ore): bake and draw depth textures read with and without a comparison on gl [`#15897`](https://github.com/rive-app/rive-wasm/pull/15897)
- fix(runtime): root a mounted artboard from another file at its own view model [`#15849`](https://github.com/rive-app/rive-wasm/pull/15849)
- fix(scripting): return a script's released memory to the system on apple platforms [`#15890`](https://github.com/rive-app/rive-wasm/pull/15890)
- refactor(renderer): Rename CONTOUR_FLAG to TESS_FLAG [`#15878`](https://github.com/rive-app/rive-wasm/pull/15878)
- fix(scripting): ignore a generator ref saved in the file for a script whose wasm module failed to load [`#15889`](https://github.com/rive-app/rive-wasm/pull/15889)
- feat(runtime): let a listener action's hit() stop the pointer event [`#14477`](https://github.com/rive-app/rive-wasm/pull/14477)
- fix(scripting): don't run a script in the wrong wasm module when its own fails to load [`#15887`](https://github.com/rive-app/rive-wasm/pull/15887)
- fix(scripting): stop flagging a page's working set as leaked handles [`#15866`](https://github.com/rive-app/rive-wasm/pull/15866)
- perf(renderer): link replayed ore GL pipelines without waiting [`#15869`](https://github.com/rive-app/rive-wasm/pull/15869)
- feat(scripting): let a parallel part see that its call was stopped [`#15864`](https://github.com/rive-app/rive-wasm/pull/15864)
- fix(cli): library add, update, remove and publish fixes from UAT [`#15743`](https://github.com/rive-app/rive-wasm/pull/15743)
- feat(rasc): drop the unsafe gate and record raw memory use per library [`#15863`](https://github.com/rive-app/rive-wasm/pull/15863)
- perf(runtime): evaluate formula converters without allocating [`#15853`](https://github.com/rive-app/rive-wasm/pull/15853)
- fix(cli): Windows CLI starts where it used to crash at launch (0xC0000005) [`#15858`](https://github.com/rive-app/rive-wasm/pull/15858)
- fix(Android): Preserve the original font weight across fallback attempts [`#15860`](https://github.com/rive-app/rive-wasm/pull/15860)
- fix(core): Several perf improvements for text input [`#15790`](https://github.com/rive-app/rive-wasm/pull/15790)
- feat(scripting): NodeRef, a script input naming a node in its artboard [`#15768`](https://github.com/rive-app/rive-wasm/pull/15768)
- fix(runtime): a trackpad coast no longer stalls while the other axis settles [`#15844`](https://github.com/rive-app/rive-wasm/pull/15844)
- patch(js): Use better animating testing fixture for new settling behavior [`#15850`](https://github.com/rive-app/rive-wasm/pull/15850)
- fix(js): cap the webgl2-threads replay worker at 4 canvases [`#15631`](https://github.com/rive-app/rive-wasm/pull/15631)
- fix(text): fall back whole clusters, bound fallback chains, add a cluster proc [`#15689`](https://github.com/rive-app/rive-wasm/pull/15689)
- fix(js): ignore resize entries for canvases removed by cleanup() [`#15845`](https://github.com/rive-app/rive-wasm/pull/15845)
- fix(runtime): a mounted artboard from another file survives a host relink [`#15791`](https://github.com/rive-app/rive-wasm/pull/15791)
- fix(scripting): build script audio's output as the file loads [`#15820`](https://github.com/rive-app/rive-wasm/pull/15820)
- feat(js): Add ability to stop/start render cycle based on Rive settling conditions [`#15761`](https://github.com/rive-app/rive-wasm/pull/15761)
- fix(runtime): Keep text languages in deferred artboards [`#15836`](https://github.com/rive-app/rive-wasm/pull/15836)
- chore(runtime): Add easy subspan creation to rive::Span [`#15818`](https://github.com/rive-app/rive-wasm/pull/15818)
- fix(runtime): a script's sound stops when its artboard is deleted [`#15776`](https://github.com/rive-app/rive-wasm/pull/15776)
- fix(runtime): let a wheel or trackpad scroll pass a text input [`#15787`](https://github.com/rive-app/rive-wasm/pull/15787)
- perf(runtime): sync a component list's focus rows in linear time [`#15784`](https://github.com/rive-app/rive-wasm/pull/15784)
- fix(runtime): Tab reaches the rows a virtualized list hasn't built [`#15789`](https://github.com/rive-app/rive-wasm/pull/15789)

### Commits

- chore: tag 2.52.0 [`b142323`](https://github.com/rive-app/rive-wasm/commit/b14232317d77258946275fed839063d272b35938)
- chore(downstream): advance submodule/refs [`842ce5f`](https://github.com/rive-app/rive-wasm/commit/842ce5f1eb81f56564146287b2f570e414749c2a)
- chore(downstream): advance submodule/refs [`2061f32`](https://github.com/rive-app/rive-wasm/commit/2061f322877ee51ba0d842c813e4d92d7d4be992)
- chore(downstream): advance submodule/refs [`00f1780`](https://github.com/rive-app/rive-wasm/commit/00f178076eb7e31f6dfc7b3650ad3c2f2c348161)
- chore(downstream): advance submodule/refs [`2d331a2`](https://github.com/rive-app/rive-wasm/commit/2d331a226cb7c2ccc6776aae5b8bec4628395bd8)
- chore(downstream): advance submodule/refs [`9c4f9ba`](https://github.com/rive-app/rive-wasm/commit/9c4f9ba3788a5d16c4cb2a2f90f4b6fd6e48eab4)
- chore(downstream): advance submodule/refs [`bcb50a1`](https://github.com/rive-app/rive-wasm/commit/bcb50a15d20266eba6ea843341b8169b743f2751)
- chore(downstream): advance submodule/refs [`32a472c`](https://github.com/rive-app/rive-wasm/commit/32a472cfc897bb4a7e9eed95e8031a82e749365b)
- chore(downstream): advance submodule/refs [`a3b049a`](https://github.com/rive-app/rive-wasm/commit/a3b049a67691fd5fc4badb46ce65d978dde73c44)
- chore(downstream): advance submodule/refs [`99bf6f7`](https://github.com/rive-app/rive-wasm/commit/99bf6f793fa9f8feda0d7cc15f78d5c92058d88f)
- chore(downstream): advance submodule/refs [`538c129`](https://github.com/rive-app/rive-wasm/commit/538c12968e74313150e54a9a77d83641eaa2ff6c)
- chore(downstream): advance submodule/refs [`61f0485`](https://github.com/rive-app/rive-wasm/commit/61f04856ca680904866d10a6f5ec6269be00fe40)
- chore(downstream): advance submodule/refs [`b4009f6`](https://github.com/rive-app/rive-wasm/commit/b4009f6d5fa0afc8799da13de2dd130184b59405)
- chore(downstream): advance submodule/refs [`2ce774d`](https://github.com/rive-app/rive-wasm/commit/2ce774da252d20540b9db509374a5570e2b27236)
- chore(downstream): advance submodule/refs [`a0ee1c8`](https://github.com/rive-app/rive-wasm/commit/a0ee1c87ca855e2ff8d5d57ceb2cc5698f184923)
- chore(downstream): advance submodule/refs [`6b8ef50`](https://github.com/rive-app/rive-wasm/commit/6b8ef50f6f11ab9bc5a07ed0e966330777b72c2e)
- chore(downstream): advance submodule/refs [`223d3bc`](https://github.com/rive-app/rive-wasm/commit/223d3bc3c83e77eba34676cfed1c0cd7560b578d)
- chore(downstream): advance submodule/refs [`0c3ea6a`](https://github.com/rive-app/rive-wasm/commit/0c3ea6aded97978c9a4c8622b5ae2eac41920cb2)
- chore(downstream): advance submodule/refs [`e916dff`](https://github.com/rive-app/rive-wasm/commit/e916dff1deb5006da16f443d953669660e9a708b)
- chore(downstream): advance submodule/refs [`9acb00a`](https://github.com/rive-app/rive-wasm/commit/9acb00a58695422cd108aa2bd6a31966710f8d31)
- chore(downstream): advance submodule/refs [`1bdf186`](https://github.com/rive-app/rive-wasm/commit/1bdf186add9cb3b3a3d180aecab85844aca7c89d)
- chore(downstream): advance submodule/refs [`6c63b41`](https://github.com/rive-app/rive-wasm/commit/6c63b413591580d4292ced2c4a41e9efa14a0aa7)
- chore(downstream): advance submodule/refs [`9f3c495`](https://github.com/rive-app/rive-wasm/commit/9f3c4956eef9c12339ded528427d95d1dc8050a2)
- chore(downstream): advance submodule/refs [`b2404f6`](https://github.com/rive-app/rive-wasm/commit/b2404f6d7b733b63135bc51887f029f34baea903)
- chore(downstream): advance submodule/refs [`84bb00e`](https://github.com/rive-app/rive-wasm/commit/84bb00e97bad07d85e0a58a0255893342184b558)
- chore(downstream): advance submodule/refs [`9a3f96c`](https://github.com/rive-app/rive-wasm/commit/9a3f96c645218dda3a7a20d1a4b5ff45b54e2dca)
- chore(downstream): advance submodule/refs [`cc10bed`](https://github.com/rive-app/rive-wasm/commit/cc10bedddcf9a1c0c0838dbac16bd2142e1f652e)
- chore(downstream): advance submodule/refs [`b1a6464`](https://github.com/rive-app/rive-wasm/commit/b1a646462b68ace563b26ebecd5c8d7d1e163e5a)
- chore(downstream): advance submodule/refs [`52d0853`](https://github.com/rive-app/rive-wasm/commit/52d085349399db0e4637b2aec728d158bca91cd6)
- chore(downstream): advance submodule/refs [`77ed837`](https://github.com/rive-app/rive-wasm/commit/77ed837b9beb4122024cf9a51598364506a3441a)
- chore(downstream): advance submodule/refs [`eec30df`](https://github.com/rive-app/rive-wasm/commit/eec30dfac997a68ab4043da8ebac3be448d776bc)
- chore(downstream): advance submodule/refs [`b3e1885`](https://github.com/rive-app/rive-wasm/commit/b3e188599fcf5b1e420cf5ec8135cae47d8a83c4)
- chore(downstream): advance submodule/refs [`79c7179`](https://github.com/rive-app/rive-wasm/commit/79c717974510979a8eb067889bb3eabe8028efc8)
- chore(downstream): advance submodule/refs [`7cfb038`](https://github.com/rive-app/rive-wasm/commit/7cfb0387f9ba4bb5c539eaf9533d4ead55af9c01)
- chore(downstream): advance submodule/refs [`0bb8b43`](https://github.com/rive-app/rive-wasm/commit/0bb8b43e3d89d55a7cf3a311c414d26a58b1c1ec)

## [2.51.0](https://github.com/rive-app/rive-wasm/compare/2.50.0...2.51.0) - 2026-11-16

### Merged

- perf(renderer): Reduce tess texture fetches [`#15732`](https://github.com/rive-app/rive-wasm/pull/15732)
- feat(CommandQueue): Support per-file deferred decoding [`#15764`](https://github.com/rive-app/rive-wasm/pull/15764)
- feat(js): opt in to deferred decoding with deferDecoding [`#15752`](https://github.com/rive-app/rive-wasm/pull/15752)
- fix(renderer): keep slow first frames from stalling threaded web playback [`#15792`](https://github.com/rive-app/rive-wasm/pull/15792)
- fix(ore): let entry points each declare their own variable on a binding [`#15780`](https://github.com/rive-app/rive-wasm/pull/15780)
- fix(js): pace replay-worker canvases with a worker's animation frames [`#15788`](https://github.com/rive-app/rive-wasm/pull/15788)
- fix(animascript): key maps and sets on view models by instance [`#15772`](https://github.com/rive-app/rive-wasm/pull/15772)
- test(runtime): import each asset once in the state reuse test [`#15770`](https://github.com/rive-app/rive-wasm/pull/15770)
- fix(scripting): zero script memory mapped through virtual address memory [`#15629`](https://github.com/rive-app/rive-wasm/pull/15629)
- feat(masking): composite layer masks in ore and remove the renderer mask op [`#15516`](https://github.com/rive-app/rive-wasm/pull/15516)
- perf(ore): cache compiled HLSL per source on the D3D11 and D3D12 contexts [`#15760`](https://github.com/rive-app/rive-wasm/pull/15760)
- feat(rasc): read blobs by range and share a blob property's bytes [`#15736`](https://github.com/rive-app/rive-wasm/pull/15736)
- fix(js): bounce when trackpad momentum reaches the end of a scroll view [`#15728`](https://github.com/rive-app/rive-wasm/pull/15728)
- perf(runtime): build an artboard's draw targets without scanning its objects [`#15741`](https://github.com/rive-app/rive-wasm/pull/15741)
- fix(runtime): make File::viewModel(name) const so a 0 index isn't ambiguous [`#15738`](https://github.com/rive-app/rive-wasm/pull/15738)
- chore: remove dead code, with skia and the lambda recorder and thumbnailer [`#15695`](https://github.com/rive-app/rive-wasm/pull/15695)
- feat(runtime, editor): claim capture presses with a stopPropagation flag [`#15690`](https://github.com/rive-app/rive-wasm/pull/15690)
- feat(runtime): decode animations, artboards and view model instances … [`#15603`](https://github.com/rive-app/rive-wasm/pull/15603)
- fix(runtime): remove the per minute limit on script fetch [`#15701`](https://github.com/rive-app/rive-wasm/pull/15701)
- fix(runtime): stop path effects before the last one rerunning every update [`#15552`](https://github.com/rive-app/rive-wasm/pull/15552)
- feat(runtime, editor, core): language on Text, TextValueRun and TextI… [`#15357`](https://github.com/rive-app/rive-wasm/pull/15357)
- fix(ore): clear a comparison sampler off gl units the next draw reads without one [`#15646`](https://github.com/rive-app/rive-wasm/pull/15646)
- fix(editor): keep the frame loop going while AnimaScript work is pending [`#15615`](https://github.com/rive-app/rive-wasm/pull/15615)
- fix(scripting): give editor wasm path effects their node and update requests [`#15637`](https://github.com/rive-app/rive-wasm/pull/15637)
- perf(runtime): skip a settled state machine's advance while only script async work is out [`#15613`](https://github.com/rive-app/rive-wasm/pull/15613)
- fix(scripting): close the gaps found porting luau trays to animascript [`#15607`](https://github.com/rive-app/rive-wasm/pull/15607)
- perf(scripting): fuse loop latches, indexed loads and float stores in our wasm interpreter [`#15602`](https://github.com/rive-app/rive-wasm/pull/15602)
- fix(scripting): copy a v128 whole in our wasm interpreter on 32-bit arm [`#15619`](https://github.com/rive-app/rive-wasm/pull/15619)
- perf(scripting): fuse float pairs in our wasm interpreter [`#15597`](https://github.com/rive-app/rive-wasm/pull/15597)
- perf(renderer): Small/flat cubics can often just be represented with a single segment and stay well within tolerance [`#15513`](https://github.com/rive-app/rive-wasm/pull/15513)
- fix(scripting): re-arm scripted objects when their async work settles [`#15614`](https://github.com/rive-app/rive-wasm/pull/15614)
- feat(scripting): forward keyboard and text events into a script's Artboard [`#15599`](https://github.com/rive-app/rive-wasm/pull/15599)
- fix(runtime): a list item's index follows the data list, not only the host's rows [`#15582`](https://github.com/rive-app/rive-wasm/pull/15582)
- fix(runtime, editor): stop list rows from hosting rows of themselves [`#15573`](https://github.com/rive-app/rive-wasm/pull/15573)
- fix(runtime): preserve redraws after pending component updates [`#15506`](https://github.com/rive-app/rive-wasm/pull/15506)
- feat(scripting): context.bindableArtboard for the file's own artboards [`#15588`](https://github.com/rive-app/rive-wasm/pull/15588)
- fix(runtime): follow one finger when a scroll view has several [`#15416`](https://github.com/rive-app/rive-wasm/pull/15416)
- fix(deferred): replay the ore a canvas samples ahead of that canvas [`#15515`](https://github.com/rive-app/rive-wasm/pull/15515)
- perf(scripting): keep our interpreter's dispatch replicated on iOS [`#15590`](https://github.com/rive-app/rive-wasm/pull/15590)
- perf(runtime): skip buffered list rows the scroll viewport clips away [`#15539`](https://github.com/rive-app/rive-wasm/pull/15539)
- fix(editor): correct color picker editing and pointer tracking [`#15565`](https://github.com/rive-app/rive-wasm/pull/15565)
- fix(unreal) fixed issue with unreal nested view models [`#15321`](https://github.com/rive-app/rive-wasm/pull/15321)
- perf(runtime): fade list rows when the list draws them [`#15538`](https://github.com/rive-app/rive-wasm/pull/15538)
- fix(skia, android, rive_native): fade modulated paths instead of darkening them [`#15550`](https://github.com/rive-app/rive-wasm/pull/15550)

### Commits

- chore: tag 2.51.0 [`1d4622a`](https://github.com/rive-app/rive-wasm/commit/1d4622a903e8fe6a7c9b04a8dabe549f7de31e21)
- chore(downstream): advance submodule/refs [`81fe4a7`](https://github.com/rive-app/rive-wasm/commit/81fe4a7087198392cbfde26f827873469366d9dc)
- chore(downstream): advance submodule/refs [`391df82`](https://github.com/rive-app/rive-wasm/commit/391df821567ceed5f47d868e0a69cddefa49305e)
- chore(downstream): advance submodule/refs [`3fffdd6`](https://github.com/rive-app/rive-wasm/commit/3fffdd646053bf192cb6ad946781cb92472da1d4)
- chore(downstream): advance submodule/refs [`c654d76`](https://github.com/rive-app/rive-wasm/commit/c654d76ac6b6822ee4447cd6a2734f6d3fe69c30)
- chore(downstream): advance submodule/refs [`d25d050`](https://github.com/rive-app/rive-wasm/commit/d25d05075211f0d02a621c662044815463484bac)
- chore(downstream): advance submodule/refs [`6970e78`](https://github.com/rive-app/rive-wasm/commit/6970e780f7cab29e5d78c24e9c69bdf3653d16da)
- chore(downstream): advance submodule/refs [`fdc72e3`](https://github.com/rive-app/rive-wasm/commit/fdc72e3e50f4196df47f2a5529f65935f69de962)
- chore(downstream): advance submodule/refs [`8b6beb4`](https://github.com/rive-app/rive-wasm/commit/8b6beb4d9d20067d9438d4fd1f19b699ee75c9c4)
- chore(downstream): advance submodule/refs [`b5d184e`](https://github.com/rive-app/rive-wasm/commit/b5d184e2816ee2a769d4d5ed4444fcc430b223ac)
- chore(downstream): advance submodule/refs [`5eae1a5`](https://github.com/rive-app/rive-wasm/commit/5eae1a53a8010bf21dde31a747df84c7fa7ba499)
- chore(downstream): advance submodule/refs [`c5052b1`](https://github.com/rive-app/rive-wasm/commit/c5052b17dfa54a9deac9f880d5abf8f1f4038034)
- chore(downstream): advance submodule/refs [`ac20f46`](https://github.com/rive-app/rive-wasm/commit/ac20f46315898c8df5da84cb7196209a8c6583aa)
- chore(downstream): advance submodule/refs [`8244184`](https://github.com/rive-app/rive-wasm/commit/824418460195835484e83bc674fbb90beb5f7a22)
- chore(downstream): advance submodule/refs [`9e91fec`](https://github.com/rive-app/rive-wasm/commit/9e91fec92dc2c016968a2c1e6ad247b598a31dc4)
- chore(downstream): advance submodule/refs [`15338aa`](https://github.com/rive-app/rive-wasm/commit/15338aa82a9d73637e8e75473117adea9f1d308c)
- chore(downstream): advance submodule/refs [`c8255b5`](https://github.com/rive-app/rive-wasm/commit/c8255b50cd011cf75d8a1e9dc0ab7530f61c39a3)
- chore(downstream): advance submodule/refs [`b635985`](https://github.com/rive-app/rive-wasm/commit/b63598503d31f0bf27f05e6eab27dee167bab226)
- chore(downstream): advance submodule/refs [`c81e7b9`](https://github.com/rive-app/rive-wasm/commit/c81e7b91d04a3ea83732667da30a3e2f681fdf84)
- chore(downstream): advance submodule/refs [`3be3401`](https://github.com/rive-app/rive-wasm/commit/3be3401326e18674adafb54d5109623386b97582)
- chore(downstream): advance submodule/refs [`648893d`](https://github.com/rive-app/rive-wasm/commit/648893dacce64e0fa56c7f874ad79957acc36755)
- chore(downstream): advance submodule/refs [`7a91298`](https://github.com/rive-app/rive-wasm/commit/7a91298e9022395049865cfada559f609985d673)
- chore(downstream): advance submodule/refs [`0b40c40`](https://github.com/rive-app/rive-wasm/commit/0b40c40b985644ca3b18c110391de0148c996976)
- chore(downstream): advance submodule/refs [`b414072`](https://github.com/rive-app/rive-wasm/commit/b41407290a86f031ac471b3f8e66047494bf8888)
- chore(downstream): advance submodule/refs [`b61517a`](https://github.com/rive-app/rive-wasm/commit/b61517a5bdcdcce54c4b5f50e86bac7e11fadecc)
- chore(downstream): advance submodule/refs [`967b18f`](https://github.com/rive-app/rive-wasm/commit/967b18fbb74beeb0afe6504693d5fbe9c8e177a3)
- chore(downstream): advance submodule/refs [`669c47f`](https://github.com/rive-app/rive-wasm/commit/669c47f029464a5a4d0bb9d97bd961ef8ffe415a)
- chore(downstream): advance submodule/refs [`3eff3b2`](https://github.com/rive-app/rive-wasm/commit/3eff3b2e650467f7947c1ee1f16164b281939cf6)
- chore(downstream): advance submodule/refs [`d7bdd51`](https://github.com/rive-app/rive-wasm/commit/d7bdd51ef9bb37adfa283ab11ae78bc613bdd35d)
- chore(downstream): advance submodule/refs [`cbe844f`](https://github.com/rive-app/rive-wasm/commit/cbe844fee200ddef6cb13da68539553ff2054ce0)
- chore(downstream): advance submodule/refs [`76b7680`](https://github.com/rive-app/rive-wasm/commit/76b7680a7398e971326a5f8f7c911abcbeb76eec)
- chore(downstream): advance submodule/refs [`10ba7d0`](https://github.com/rive-app/rive-wasm/commit/10ba7d07ae5756ae45cc80371b4439eac8f3d1fb)
- chore(downstream): advance submodule/refs [`e6c0b6a`](https://github.com/rive-app/rive-wasm/commit/e6c0b6a995e98013bed7030564b9b4504db31f11)
- chore(downstream): advance submodule/refs [`f4764c4`](https://github.com/rive-app/rive-wasm/commit/f4764c4fdbf6339cee89f9e87ea04a008c2e9215)
- chore(downstream): advance submodule/refs [`3da84bb`](https://github.com/rive-app/rive-wasm/commit/3da84bbcc3f35cb3d290c201b135e95ce4c05e06)
- chore(downstream): advance submodule/refs [`1d49ca8`](https://github.com/rive-app/rive-wasm/commit/1d49ca883568be82509090b88f5295e76a0dc8a0)
- chore(downstream): advance submodule/refs [`35c5fdd`](https://github.com/rive-app/rive-wasm/commit/35c5fdda904be6c62e61cf71ecabc071c35bdf0a)
- chore(downstream): advance submodule/refs [`be94ed4`](https://github.com/rive-app/rive-wasm/commit/be94ed4a07f92d4d84aaff67cf01e3783034e24c)

## [2.50.0](https://github.com/rive-app/rive-wasm/compare/2.49.4...2.50.0) - 2026-11-09

### Merged

- feat: integrate `aws-sdk-cpp` into `peon_cpp_worker` [`#15568`](https://github.com/rive-app/rive-wasm/pull/15568)
- perf(runtime): bind each value a state machine's conditions read once [`#15534`](https://github.com/rive-app/rive-wasm/pull/15534)
- feat(scripting): add loadImage to turn encoded bytes into an Image [`#15445`](https://github.com/rive-app/rive-wasm/pull/15445)
- perf(scripting): give idle script memory back to the system [`#15543`](https://github.com/rive-app/rive-wasm/pull/15543)
- fix(runtime, editor): paint images draw nothing without an image and modulate every text glyph [`#15531`](https://github.com/rive-app/rive-wasm/pull/15531)
- perf(runtime): add and remove a view model value's dependents without a scan [`#15521`](https://github.com/rive-app/rive-wasm/pull/15521)
- fix(runtime): collect script heaps in the command server once a frame [`#15484`](https://github.com/rive-app/rive-wasm/pull/15484)
- perf(runtime): stop state changes allocating [`#15524`](https://github.com/rive-app/rive-wasm/pull/15524)
- fix(runtime): give a hovered list row its exit when the list stops showing it [`#15509`](https://github.com/rive-app/rive-wasm/pull/15509)
- fix(focus): Tab traverses focus in editor playback [`#15486`](https://github.com/rive-app/rive-wasm/pull/15486)
- perf(runtime): let list rows with eased binds go quiet [`#15505`](https://github.com/rive-app/rive-wasm/pull/15505)
- fix(runtime): rebuild layer masks when a nested artboard's content changes [`#15497`](https://github.com/rive-app/rive-wasm/pull/15497)
- fix(js): render image fills on webgl2 and canvas [`#15502`](https://github.com/rive-app/rive-wasm/pull/15502)
- fix(runtime): give each thread its own copy of a shared fallback font [`#15469`](https://github.com/rive-app/rive-wasm/pull/15469)
- fix(flutter): stop Android texture removal waiting on the render thread [`#15272`](https://github.com/rive-app/rive-wasm/pull/15272)
- perf(scripting): pay only for the script stack a call uses [`#15483`](https://github.com/rive-app/rive-wasm/pull/15483)
- fix(runtime): build text without layout [`#15493`](https://github.com/rive-app/rive-wasm/pull/15493)
- fix(runtime): early exit reverses from the blended pose [`#15451`](https://github.com/rive-app/rive-wasm/pull/15451)
- fix(runtime): lay out a nested artboard a Solo activates after load [`#15443`](https://github.com/rive-app/rive-wasm/pull/15443)
- perf(renderer): keep a feathered fill's softened copy across frames [`#15417`](https://github.com/rive-app/rive-wasm/pull/15417)
- perf(yoga): faster grids and no heap allocations in layout passes [`#15426`](https://github.com/rive-app/rive-wasm/pull/15426)
- fix(js): prevent crash on canvas-lite on inside/outside strokes [`#15427`](https://github.com/rive-app/rive-wasm/pull/15427)
- feat(js): Add fetch support for webgl2-threads as opt in via RuntimeLoader [`#15291`](https://github.com/rive-app/rive-wasm/pull/15291)

### Commits

- chore: tag 2.50.0 [`f81a086`](https://github.com/rive-app/rive-wasm/commit/f81a086c15dde13a24d0eeab83ba835aeb2d56bd)
- chore(downstream): advance submodule/refs [`62f1a2f`](https://github.com/rive-app/rive-wasm/commit/62f1a2f2de8ba0aba418b90d4d0a61efbcaa1a40)
- chore(downstream): advance submodule/refs [`cd3a72e`](https://github.com/rive-app/rive-wasm/commit/cd3a72e9de3452add802e6621eef517f13d63571)
- chore(downstream): advance submodule/refs [`52eacc7`](https://github.com/rive-app/rive-wasm/commit/52eacc70c3519a23071fa7dcc1a63134736bd0cd)
- chore(downstream): advance submodule/refs [`696183e`](https://github.com/rive-app/rive-wasm/commit/696183eaf402a6ff9f86297cfa5cee230ebd3bc9)
- chore(downstream): advance submodule/refs [`c9e52f9`](https://github.com/rive-app/rive-wasm/commit/c9e52f9146c71443c0bc73c0e5954b4274ea0975)
- chore(downstream): advance submodule/refs [`980b511`](https://github.com/rive-app/rive-wasm/commit/980b51139e6ac37fde925fb7c6cc8e9c80ca0022)
- chore(downstream): advance submodule/refs [`d7b6576`](https://github.com/rive-app/rive-wasm/commit/d7b6576c7662344d411457fd665075eb77d85a0d)
- chore(downstream): advance submodule/refs [`86e76c1`](https://github.com/rive-app/rive-wasm/commit/86e76c16fcba93c867d5cf2ef6bde8ed23934e6b)
- chore(downstream): advance submodule/refs [`a74e24d`](https://github.com/rive-app/rive-wasm/commit/a74e24d1cfc66fd41b4a7cfa2794927a544c9f70)
- chore(downstream): advance submodule/refs [`7b3d62d`](https://github.com/rive-app/rive-wasm/commit/7b3d62db701d1219fbb4359744f4b3e117f7cfa2)
- chore(downstream): advance submodule/refs [`81b6a4a`](https://github.com/rive-app/rive-wasm/commit/81b6a4a30d40b47f7ff954c81e82d0abf8be2010)
- chore(downstream): advance submodule/refs [`8d58aac`](https://github.com/rive-app/rive-wasm/commit/8d58aac0bca2ffe85fdce68d53bf6163437fd906)
- chore(downstream): advance submodule/refs [`7871c01`](https://github.com/rive-app/rive-wasm/commit/7871c01591ab2021e21168f10f32b2bb5a5f498b)
- chore(downstream): advance submodule/refs [`f8980ce`](https://github.com/rive-app/rive-wasm/commit/f8980ce5973a3c6a897019b97764a56601a0f4cf)
- chore(downstream): advance submodule/refs [`c8252c3`](https://github.com/rive-app/rive-wasm/commit/c8252c3cd9bd16375b541bf28d44fde0d8b308bc)
- chore(downstream): advance submodule/refs [`a7796b0`](https://github.com/rive-app/rive-wasm/commit/a7796b0ee6816136c3b9516ad1af3044787ec8e7)
- chore(downstream): advance submodule/refs [`421b6c8`](https://github.com/rive-app/rive-wasm/commit/421b6c8db5f6b133e7b6ab40af8da727381205dd)
- chore(downstream): advance submodule/refs [`20ba954`](https://github.com/rive-app/rive-wasm/commit/20ba9542c211e75287252e9fad93f18ba8fb5377)
- chore(downstream): advance submodule/refs [`a6b2029`](https://github.com/rive-app/rive-wasm/commit/a6b20293c7ccf8af88fee61afaaac0377d330f58)
- chore(downstream): advance submodule/refs [`0dafb40`](https://github.com/rive-app/rive-wasm/commit/0dafb409094f2c6503043901a676a19d89e19af9)
- chore(downstream): advance submodule/refs [`a1bf3d5`](https://github.com/rive-app/rive-wasm/commit/a1bf3d5a2eeea4cca13b147a81b0d8b2822378d6)

## [2.49.4](https://github.com/rive-app/rive-wasm/compare/2.49.3...2.49.4) - 2026-11-05

### Merged

- docs(runtimes): match READMEs and package metadata to rive.app positioning [`#15442`](https://github.com/rive-app/rive-wasm/pull/15442)
- fix(scripting): build the linux cli release on clang 14 again [`#15423`](https://github.com/rive-app/rive-wasm/pull/15423)
- fix(runtime, runtime_wasm): raise the soft keyboard for text focus only [`#15428`](https://github.com/rive-app/rive-wasm/pull/15428)
- perf(runtime): share bind paths and hold bound values inline when instancing artboards [`#15411`](https://github.com/rive-app/rive-wasm/pull/15411)
- fix(scripting): mint 2d canvases before the device binds, like gpu canvases [`#15399`](https://github.com/rive-app/rive-wasm/pull/15399)
- fix(js): resize the replay worker's canvas in its frame's task [`#15374`](https://github.com/rive-app/rive-wasm/pull/15374)
- perf(runtime): build and sync layouts with fewer allocations [`#15378`](https://github.com/rive-app/rive-wasm/pull/15378)

### Commits

- chore: tag 2.49.4 [`ada7b9f`](https://github.com/rive-app/rive-wasm/commit/ada7b9f35f951ff491f65f5ffc74a3ed3c582203)
- chore(downstream): advance submodule/refs [`64d66f4`](https://github.com/rive-app/rive-wasm/commit/64d66f4230c865d21090109a74a4aa27b0abffe0)
- chore(downstream): advance submodule/refs [`23ed10c`](https://github.com/rive-app/rive-wasm/commit/23ed10c110f14da54bec888ff8220c3d5c088c15)
- chore(downstream): advance submodule/refs [`03b4a3c`](https://github.com/rive-app/rive-wasm/commit/03b4a3c90c0c958b526919fde4841d1deeb6a93b)
- chore(downstream): advance submodule/refs [`b4763c3`](https://github.com/rive-app/rive-wasm/commit/b4763c3608c9a824f1adc43ea2e7d5f26028dcc4)
- chore(downstream): advance submodule/refs [`695e6e2`](https://github.com/rive-app/rive-wasm/commit/695e6e2103776d2c2156c4f6520504457f946d8b)

## [2.49.3](https://github.com/rive-app/rive-wasm/compare/2.49.2...2.49.3) - 2026-11-04

### Merged

- fix(ore): start gl render passes unscissored [`#15400`](https://github.com/rive-app/rive-wasm/pull/15400)
- perf(runtime): share names and size lists when instancing artboards [`#15394`](https://github.com/rive-app/rive-wasm/pull/15394)
- fix(renderer): Bind the virtual patch buffer on Metal [`#15386`](https://github.com/rive-app/rive-wasm/pull/15386)
- perf(renderer): Always enable primitive restart [`#15361`](https://github.com/rive-app/rive-wasm/pull/15361)
- feat(renderer): let deferred hosts open canvas frames with inkbleed [`#15298`](https://github.com/rive-app/rive-wasm/pull/15298)
- fix(rive_native): pace the editor's web replay worker to the GPU's cadence [`#15387`](https://github.com/rive-app/rive-wasm/pull/15387)

### Commits

- chore: tag 2.49.3 [`5d653a0`](https://github.com/rive-app/rive-wasm/commit/5d653a01289d4184492c020cff50574c5d762197)
- chore(downstream): advance submodule/refs [`c6f864f`](https://github.com/rive-app/rive-wasm/commit/c6f864f6fb75412bc3f4791475eb7c0815719212)
- chore(downstream): advance submodule/refs [`e27ce64`](https://github.com/rive-app/rive-wasm/commit/e27ce64a1d1cf31bb936dc0061d6c567c291a46f)
- chore(downstream): advance submodule/refs [`83e013d`](https://github.com/rive-app/rive-wasm/commit/83e013d2f2cd55c42942bf80611b521af0a6ab5d)

## [2.49.2](https://github.com/rive-app/rive-wasm/compare/2.49.1...2.49.2) - 2026-11-03

### Merged

- docs(cli): fix gaps agents hit authoring animated files [`#15237`](https://github.com/rive-app/rive-wasm/pull/15237)
- fix(Vulkan): Skip warmup pipelines without matching subpasses [`#15295`](https://github.com/rive-app/rive-wasm/pull/15295)
- fix(runtime_wasm, rive_native): load the build without threads where threads lose heap growth [`#15355`](https://github.com/rive-app/rive-wasm/pull/15355)
- fix(runtime_wasm): pace webgl2 replay worker frames to the GPU's cadence [`#15362`](https://github.com/rive-app/rive-wasm/pull/15362)
- refactor(Command Queue): Remove unused command server file dependencies [`#15360`](https://github.com/rive-app/rive-wasm/pull/15360)
- perf(runtime): build list rows with fewer allocations [`#15354`](https://github.com/rive-app/rive-wasm/pull/15354)
- fix(editor, runtime): bitmap cache UI pass [`#15356`](https://github.com/rive-app/rive-wasm/pull/15356)
- perf(renderer): Improve batching with a virtual patch buffer [`#15270`](https://github.com/rive-app/rive-wasm/pull/15270)
- fix(runtime_wasm): keep replay on the page where threads miss heap growth [`#15341`](https://github.com/rive-app/rive-wasm/pull/15341)
- perf(runtime, renderer): skip transparent paints and draws under a collapsed transform [`#15303`](https://github.com/rive-app/rive-wasm/pull/15303)
- perf(runtime): let list rows that host artboards go quiet [`#15308`](https://github.com/rive-app/rive-wasm/pull/15308)
- fix(ore): honour invariant positions on metal [`#15336`](https://github.com/rive-app/rive-wasm/pull/15336)

### Commits

- chore: tag 2.49.2 [`beae27c`](https://github.com/rive-app/rive-wasm/commit/beae27cf0d4da6c955e1990c087572ccc99dcce6)
- chore(downstream): advance submodule/refs [`3b68d7a`](https://github.com/rive-app/rive-wasm/commit/3b68d7a0830d7e72bd606b64d61f6c005c5f5f7a)
- chore(downstream): advance submodule/refs [`d37626d`](https://github.com/rive-app/rive-wasm/commit/d37626d7c8cbbabab97eed43a55ab0f5d4950884)
- chore(downstream): advance submodule/refs [`ef7cbdf`](https://github.com/rive-app/rive-wasm/commit/ef7cbdfe67b1f334e5acd4774fc86d701a92fc26)
- chore(downstream): advance submodule/refs [`f573214`](https://github.com/rive-app/rive-wasm/commit/f573214cda5fd7d3bca36af422ed1eaf9a532e4b)
- chore(downstream): advance submodule/refs [`ca79add`](https://github.com/rive-app/rive-wasm/commit/ca79add60c99998edb5730155940e72a49701820)
- chore(downstream): advance submodule/refs [`26fd275`](https://github.com/rive-app/rive-wasm/commit/26fd2756f8404ee8dda7cd3103bd3bbd9a97e7bc)
- chore(downstream): advance submodule/refs [`e4a0f64`](https://github.com/rive-app/rive-wasm/commit/e4a0f6461069fcbca1bf109942ffca3ba66e8b76)
- chore(downstream): advance submodule/refs [`fa52f22`](https://github.com/rive-app/rive-wasm/commit/fa52f22c3af54695aaf3a2a4dd1b21fb525646e4)
- chore(downstream): advance submodule/refs [`e53a82e`](https://github.com/rive-app/rive-wasm/commit/e53a82e058febce05a501d6c7d00a02b52d9b54e)
- chore(downstream): advance submodule/refs [`e4fc685`](https://github.com/rive-app/rive-wasm/commit/e4fc6851161c90bd1a120f765eeb446e1c3eabe9)
- chore(downstream): advance submodule/refs [`a98cb8d`](https://github.com/rive-app/rive-wasm/commit/a98cb8d960dc5f7071bb126bd670b2de988078f5)

## [2.49.1](https://github.com/rive-app/rive-wasm/compare/2.49.0...2.49.1) - 2026-11-02

### Merged

- fix(runtime_wasm): skip already published packages and retry a failed npm publish [`#15335`](https://github.com/rive-app/rive-wasm/pull/15335)
- fix(layout): respect logical left/right on absolute layouts under RTL [`#15296`](https://github.com/rive-app/rive-wasm/pull/15296)
- fix(editor, runtime): additive strength UI pass [`#15333`](https://github.com/rive-app/rive-wasm/pull/15333)
- feat(editor, runtime): blend masked layers with what is beneath them [`#15297`](https://github.com/rive-app/rive-wasm/pull/15297)
- fix(runtime): Keep ClippingShape clips on WebGL2 artboard-paint composites [`#15257`](https://github.com/rive-app/rive-wasm/pull/15257)
- fix(ore): transition only attached subresources on d3d12 [`#15313`](https://github.com/rive-app/rive-wasm/pull/15313)
- perf(scripting): hardware bounds by default only in tool builds [`#15323`](https://github.com/rive-app/rive-wasm/pull/15323)
- fix(ore): honour sampled view mip ranges on gl [`#15322`](https://github.com/rive-app/rive-wasm/pull/15322)
- feat(scripting): hardware bounds on windows on arm [`#15318`](https://github.com/rive-app/rive-wasm/pull/15318)
- perf(text): share a font's variants between the styles that ask for them [`#15300`](https://github.com/rive-app/rive-wasm/pull/15300)
- perf(runtime): reuse list rows that host nested artboards [`#15304`](https://github.com/rive-app/rive-wasm/pull/15304)
- perf(scripting): raise the job reuse limit to 64 MB and let hosts set it [`#15306`](https://github.com/rive-app/rive-wasm/pull/15306)
- feat(cli): pass run arguments to scripts with --arg [`#15311`](https://github.com/rive-app/rive-wasm/pull/15311)
- feat(scripting): run scripts on windows on arm [`#15317`](https://github.com/rive-app/rive-wasm/pull/15317)
- fix(renderer): move a recorded frame's bytes out of the session instead of copying them [`#15314`](https://github.com/rive-app/rive-wasm/pull/15314)
- feat(scripting): flush lane logs while the main lane is stuck [`#15307`](https://github.com/rive-app/rive-wasm/pull/15307)
- perf(runtime): set properties several layers key once a frame [`#15302`](https://github.com/rive-app/rive-wasm/pull/15302)
- fix(scripting): mint gpu canvases before the replay worker binds and refuse multisampled reads on webgl2 [`#15312`](https://github.com/rive-app/rive-wasm/pull/15312)
- test(audio): a sound replayed after a faded stop starts from its first frame [`#15315`](https://github.com/rive-app/rive-wasm/pull/15315)
- fix(audio): a sound stopped with a fade plays and resumes again [`#15310`](https://github.com/rive-app/rive-wasm/pull/15310)
- chore(audio): rebase our miniaudio fork on 0.11.26 [`#15305`](https://github.com/rive-app/rive-wasm/pull/15305)
- perf(scripting): opt in to hardware bounds on mobile [`#15286`](https://github.com/rive-app/rive-wasm/pull/15286)
- feat(metal) inkbleed [`#14947`](https://github.com/rive-app/rive-wasm/pull/14947)
- perf(runtime): text shape reuse [`#15294`](https://github.com/rive-app/rive-wasm/pull/15294)
- perf(runtime): list row focus and bind paths [`#15292`](https://github.com/rive-app/rive-wasm/pull/15292)
- perf(android): faster vulkan first frame, tracked per pr on the pixel 6 [`#15235`](https://github.com/rive-app/rive-wasm/pull/15235)
- perf(scripting): skip the hardware bounds build where no reservation fits [`#15271`](https://github.com/rive-app/rive-wasm/pull/15271)
- feat(scripting): ask the runtime what it supports [`#15227`](https://github.com/rive-app/rive-wasm/pull/15227)
- fix(text input): put the caret after pre-filled text on focus without a press [`#15258`](https://github.com/rive-app/rive-wasm/pull/15258)
- fix(runtime): copy Luau vector args before calls that can move the stack [`#15249`](https://github.com/rive-app/rive-wasm/pull/15249)
- perf(scripting): hardware bounds on ios devices [`#15268`](https://github.com/rive-app/rive-wasm/pull/15268)
- fix(renderer): fill the gap between outer strokes and fills [`#15201`](https://github.com/rive-app/rive-wasm/pull/15201)
- perf(editor, runtime): improve converters advance performance [`#15265`](https://github.com/rive-app/rive-wasm/pull/15265)
- fix(scripting): web parallel call leftovers [`#15248`](https://github.com/rive-app/rive-wasm/pull/15248)
- perf(scripting): hardware bounds in the macos editor [`#15228`](https://github.com/rive-app/rive-wasm/pull/15228)
- fix(cli): fix for wasm lane tests failing locally [`#15234`](https://github.com/rive-app/rive-wasm/pull/15234)
- perf(scripting): direct aot calls skip the callee's entry stub and loads take their offsets as immediates [`#15245`](https://github.com/rive-app/rive-wasm/pull/15245)
- fix(renderer): draw nothing into a zero-area frame [`#15100`](https://github.com/rive-app/rive-wasm/pull/15100)
- perf(runtime): Improve addition and removal of list elements [`#15213`](https://github.com/rive-app/rive-wasm/pull/15213)
- perf(runtime): reuse a hug container's measurement under limits it st… [`#15202`](https://github.com/rive-app/rive-wasm/pull/15202)
- fix(runtime): deleted state machines stop receiving nested artboard e… [`#15241`](https://github.com/rive-app/rive-wasm/pull/15241)
- feat(editor, runtime): support images as targets [`#15119`](https://github.com/rive-app/rive-wasm/pull/15119)
- fix(runtime): converters stop leaving dangling dependents on view model values [`#15200`](https://github.com/rive-app/rive-wasm/pull/15200)

### Commits

- chore: tag 2.49.1 [`a518772`](https://github.com/rive-app/rive-wasm/commit/a5187722095662de2bf6a3c47b183b8547acb243)
- chore(downstream): advance submodule/refs [`fb8cfd0`](https://github.com/rive-app/rive-wasm/commit/fb8cfd0cd48052c3e3e2c18f27051dd1ec7e03d3)
- chore(downstream): advance submodule/refs [`ac49ae6`](https://github.com/rive-app/rive-wasm/commit/ac49ae6c6cca52cd7bb1879617c9cc97e8914263)
- chore(downstream): advance submodule/refs [`4800a6a`](https://github.com/rive-app/rive-wasm/commit/4800a6add2c6f4d27a0fd9a143ed4fe3b88464d0)
- chore(downstream): advance submodule/refs [`9dde567`](https://github.com/rive-app/rive-wasm/commit/9dde567ec6f53ca5df7f0f98586e832c0f9d1b7a)
- chore(downstream): advance submodule/refs [`55b7600`](https://github.com/rive-app/rive-wasm/commit/55b76000f4a687361d6a4c746fa31dd3b2f6f5d5)
- chore(downstream): advance submodule/refs [`6c4cfd2`](https://github.com/rive-app/rive-wasm/commit/6c4cfd25718ec73323d918b7732cc3407921e451)
- chore(downstream): advance submodule/refs [`520b225`](https://github.com/rive-app/rive-wasm/commit/520b225f4ae4429569c5150bf676e04d19fbbdeb)
- chore(downstream): advance submodule/refs [`27f7b12`](https://github.com/rive-app/rive-wasm/commit/27f7b12b282175c30ac683b26264918877ecca71)
- chore(downstream): advance submodule/refs [`ba80c86`](https://github.com/rive-app/rive-wasm/commit/ba80c86117c37769d65a0e42fafaf2b4c0e3b040)
- chore(downstream): advance submodule/refs [`93aedcd`](https://github.com/rive-app/rive-wasm/commit/93aedcd6b82886b0c1e8ccc2bb95be90067e9ac0)
- chore(downstream): advance submodule/refs [`1f7d6a0`](https://github.com/rive-app/rive-wasm/commit/1f7d6a0b8416a52e4174627247610b169d6d843a)
- chore(downstream): advance submodule/refs [`dc36cef`](https://github.com/rive-app/rive-wasm/commit/dc36cefd6f1b516bf996cf4227ba9f8a61651125)
- chore(downstream): advance submodule/refs [`bf70308`](https://github.com/rive-app/rive-wasm/commit/bf703084ec5b0561cfa0c2493d77bb8869aa7215)
- chore(downstream): advance submodule/refs [`b0685e9`](https://github.com/rive-app/rive-wasm/commit/b0685e9a84376a579180bec248494545a526609e)
- chore(downstream): advance submodule/refs [`1098dff`](https://github.com/rive-app/rive-wasm/commit/1098dff7cb9036bed14477861514876850bcaea6)
- chore(downstream): advance submodule/refs [`fdfa28b`](https://github.com/rive-app/rive-wasm/commit/fdfa28beafcf9251654dcd7a5f2483cd15ab046c)
- chore(downstream): advance submodule/refs [`939555b`](https://github.com/rive-app/rive-wasm/commit/939555b034847c13f3e0a0d9d3335034dd50b137)
- chore(downstream): advance submodule/refs [`e0ca1c4`](https://github.com/rive-app/rive-wasm/commit/e0ca1c4f3fed5b55df3d60a4fe3ed900062dcc75)
- chore(downstream): advance submodule/refs [`8cb19d7`](https://github.com/rive-app/rive-wasm/commit/8cb19d75b55459d53feec76b5a6bae2009158332)
- chore(downstream): advance submodule/refs [`2bffb41`](https://github.com/rive-app/rive-wasm/commit/2bffb4163734329ae7b1ac352c1ade2fbcc88f7f)
- chore(downstream): advance submodule/refs [`3428b8c`](https://github.com/rive-app/rive-wasm/commit/3428b8c71a335293029212b6781affca926b8c22)
- chore(downstream): advance submodule/refs [`0eed90a`](https://github.com/rive-app/rive-wasm/commit/0eed90af37944a22f4e17d2bb2decff8ff3cfb61)
- chore(downstream): advance submodule/refs [`842bc34`](https://github.com/rive-app/rive-wasm/commit/842bc34ed82996600ee60c314e2fbe5bf742e495)
- chore(downstream): advance submodule/refs [`d965564`](https://github.com/rive-app/rive-wasm/commit/d9655644ca1f955bebefe49d9c70c47ebf6f92a5)
- chore(downstream): advance submodule/refs [`ac7d796`](https://github.com/rive-app/rive-wasm/commit/ac7d796e6dadadd53127a4787ec297dd8bdb5e33)
- chore(downstream): advance submodule/refs [`15fc997`](https://github.com/rive-app/rive-wasm/commit/15fc997c7eae1a29a423912c6fa2f00e2ad6a2a8)
- chore(downstream): advance submodule/refs [`81457cb`](https://github.com/rive-app/rive-wasm/commit/81457cb59bb4bba2a10eae3e360cf785e357cbb5)
- chore(downstream): advance submodule/refs [`cbbc92a`](https://github.com/rive-app/rive-wasm/commit/cbbc92a4b8702ef116e9711a13371a677e36276c)
- chore(downstream): advance submodule/refs [`9068e91`](https://github.com/rive-app/rive-wasm/commit/9068e913848c99f5e77df3505e785760f0ecf86e)
- chore(downstream): advance submodule/refs [`66dac42`](https://github.com/rive-app/rive-wasm/commit/66dac427a0f7064ab2724f38db2148f459e74553)
- chore(downstream): advance submodule/refs [`49aaaeb`](https://github.com/rive-app/rive-wasm/commit/49aaaebdd92dd3c708bbbc44deb536d37b9a26c3)
- chore(downstream): advance submodule/refs [`f53118d`](https://github.com/rive-app/rive-wasm/commit/f53118d70da84f290a1142b3681f76a456167a72)
- chore(downstream): advance submodule/refs [`f64429b`](https://github.com/rive-app/rive-wasm/commit/f64429b0a4a1cc28ae2a4ea43bbde709faf25c53)
- chore(downstream): advance submodule/refs [`21aa7be`](https://github.com/rive-app/rive-wasm/commit/21aa7be8517e85d6cb6b9da9b7ae94fdadabc346)
- chore(downstream): advance submodule/refs [`b6be150`](https://github.com/rive-app/rive-wasm/commit/b6be1509a3e5018625a25f9856a2329fc7cd6630)
- chore(downstream): advance submodule/refs [`78e44ca`](https://github.com/rive-app/rive-wasm/commit/78e44ca342b4bf06e017717846395a6997412e56)
- chore(downstream): advance submodule/refs [`e52d512`](https://github.com/rive-app/rive-wasm/commit/e52d512c5a168d5cfe85b2aa178affb73d61fbf0)

## [2.49.0](https://github.com/rive-app/rive-wasm/compare/2.48.0...2.49.0) - 2026-10-29

### Merged

- fix(audio): exact mp3 lengths, and toBlob decodes a slice per poll without pool threads [`#15191`](https://github.com/rive-app/rive-wasm/pull/15191)
- feat(runtime): WinHTTP transport for scripts' fetch() on Windows [`#15168`](https://github.com/rive-app/rive-wasm/pull/15168)
- feat(layouts): Aspect ratio lock [`#15163`](https://github.com/rive-app/rive-wasm/pull/15163)
- perf(scripting): hardware bounds on windows x64 [`#15170`](https://github.com/rive-app/rive-wasm/pull/15170)
- refactor(renderer): Combine non-contiguous ranges into batches [`#15037`](https://github.com/rive-app/rive-wasm/pull/15037)
- perf(scripting): reserve 4 gb and a guard per hardware bounds memory instead of 8 gb [`#15169`](https://github.com/rive-app/rive-wasm/pull/15169)
- fix(scripting): lanes on web pool threads read the page's clock [`#15189`](https://github.com/rive-app/rive-wasm/pull/15189)
- perf(renderer): Merge "Path" and "Paint" into one buffer [`#15147`](https://github.com/rive-app/rive-wasm/pull/15147)
- fix(scripting): read windows aot float constants from the right address [`#15172`](https://github.com/rive-app/rive-wasm/pull/15172)
- fix(canvas2D): Add angular gradients, image paint, and inner/outer strokes [`#15074`](https://github.com/rive-app/rive-wasm/pull/15074)
- perf(scripting): hardware bounds checks by default on macos and linux [`#15153`](https://github.com/rive-app/rive-wasm/pull/15153)
- fix(runtime): time a trackpad fling's first delta from the priming event, and zero ScrollEvent's delta [`#15174`](https://github.com/rive-app/rive-wasm/pull/15174)
- perf(editor, runtime): text render bug fixes [`#15180`](https://github.com/rive-app/rive-wasm/pull/15180)
- chore(editor): dart monotonic triggers [`#15112`](https://github.com/rive-app/rive-wasm/pull/15112)
- feat(scripting): decode or stream an AudioSource's samples to scripts [`#15098`](https://github.com/rive-app/rive-wasm/pull/15098)
- fix(js): release the MSAA probe WebGL context [`#15173`](https://github.com/rive-app/rive-wasm/pull/15173)
- fix(editor, runtime): rtl text ellipsis [`#15162`](https://github.com/rive-app/rive-wasm/pull/15162)
- fix(runtime): hangs and crashes from unset path positions, long trims and paintless strokes [`#15171`](https://github.com/rive-app/rive-wasm/pull/15171)
- feat(editor, runtime): recursively data bind converters [`#15140`](https://github.com/rive-app/rive-wasm/pull/15140)
- fix(text): text shaped ahead of the update still draws [`#15152`](https://github.com/rive-app/rive-wasm/pull/15152)
- chore(editor): fetch support in editor [`#15009`](https://github.com/rive-app/rive-wasm/pull/15009)

### Commits

- chore: tag 2.49.0 [`06560dc`](https://github.com/rive-app/rive-wasm/commit/06560dcc7233b887b3d109bf2e0f7054cbbe8393)
- fix(runtime_wasm): drop the unreleased changelog entry that blocks the rive-wasm sync (#15203) d73a375973 [`598627c`](https://github.com/rive-app/rive-wasm/commit/598627c7f493cab5e1d297c79a278419ee67cb84)
- chore(downstream): advance submodule/refs [`5057285`](https://github.com/rive-app/rive-wasm/commit/5057285e405b7cfdb733cf3500086a935a4360db)
- chore(downstream): advance submodule/refs [`29c5b8e`](https://github.com/rive-app/rive-wasm/commit/29c5b8e44327c41634105c01c6a9aa1f1dad61f0)
- chore(downstream): advance submodule/refs [`f35ac66`](https://github.com/rive-app/rive-wasm/commit/f35ac662b1e0cd618feee04896d0f0d0fe31afb4)
- chore(downstream): advance submodule/refs [`16cf964`](https://github.com/rive-app/rive-wasm/commit/16cf964e253fb7a85ac609a4187eccf29362999e)
- chore(downstream): advance submodule/refs [`a27da2c`](https://github.com/rive-app/rive-wasm/commit/a27da2ce840e9858842868f8b3cf4a94c009d5c4)
- chore(downstream): advance submodule/refs [`f982e5a`](https://github.com/rive-app/rive-wasm/commit/f982e5a7e0e71d956e60c265a04eb766ab738164)
- chore(downstream): advance submodule/refs [`96cb915`](https://github.com/rive-app/rive-wasm/commit/96cb9159816c0445ed8c29056cb0bf0716ba873f)
- chore(downstream): advance submodule/refs [`15c04ac`](https://github.com/rive-app/rive-wasm/commit/15c04acca2891ab76d36dff111ade22c37910dfe)
- chore(downstream): advance submodule/refs [`cb10c96`](https://github.com/rive-app/rive-wasm/commit/cb10c9677557693752d524f4365370dd0477e10d)
- chore(downstream): advance submodule/refs [`4cac6a2`](https://github.com/rive-app/rive-wasm/commit/4cac6a2607c72645911f8dad7f863883ba811516)
- chore(downstream): advance submodule/refs [`1955c02`](https://github.com/rive-app/rive-wasm/commit/1955c023f485a782bdb95d7381acc6baec40b6fc)
- chore(downstream): advance submodule/refs [`6958fb3`](https://github.com/rive-app/rive-wasm/commit/6958fb381b57550dab4114c517286e9839ae452f)
- chore(downstream): advance submodule/refs [`443f965`](https://github.com/rive-app/rive-wasm/commit/443f965bd04c13c153e003a60c8617eca2ff6527)

## [2.48.0](https://github.com/rive-app/rive-wasm/compare/2.47.1...2.48.0) - 2026-10-27

### Merged

- Bound a Luau module top level [`#15079`](https://github.com/rive-app/rive-wasm/pull/15079)
- chore(global text styles): data bind to run, and complete libraries [`#15035`](https://github.com/rive-app/rive-wasm/pull/15035)
- feat(runtime, editor): capture-phase listeners for keys and pointers [`#14928`](https://github.com/rive-app/rive-wasm/pull/14928)
- fix(runtime): measure scroll velocity on a clock the tests control [`#15132`](https://github.com/rive-app/rive-wasm/pull/15132)
- fix(editor, runtime): listener vm from property [`#15121`](https://github.com/rive-app/rive-wasm/pull/15121)
- fix(runtime): bound undelivered fetch answers and never send a fetch cancelled while queued [`#15086`](https://github.com/rive-app/rive-wasm/pull/15086)
- fix(scripting): compile closures past 64 parameter cells ahead of time [`#15118`](https://github.com/rive-app/rive-wasm/pull/15118)
- feat: make TextStyle.fontAssetId animatable [`#15064`](https://github.com/rive-app/rive-wasm/pull/15064)
- fix(js): start the frame clock at the first rAF frame, not the load task [`#15096`](https://github.com/rive-app/rive-wasm/pull/15096)
- chore: tag 2.47.1 [`#443`](https://github.com/rive-app/rive-wasm/pull/443)
- refactor(renderer): wrap allocator release in virtual call [`#15110`](https://github.com/rive-app/rive-wasm/pull/15110)
- fix(runtime): skip layout re-collection on Solo switch without layout… [`#15114`](https://github.com/rive-app/rive-wasm/pull/15114)
- feat(js): Add gamepad support for JS runtime [`#15066`](https://github.com/rive-app/rive-wasm/pull/15066)
- feat(scripting): faster lane sync and compiled scripts, lane clocks, release builds [`#15091`](https://github.com/rive-app/rive-wasm/pull/15091)
- fix(scripting): play script audio through the iOS silent switch [`#15090`](https://github.com/rive-app/rive-wasm/pull/15090)
- ci(runtime_wasm): build release wasm flavors in parallel [`#15088`](https://github.com/rive-app/rive-wasm/pull/15088)

### Commits

- chore: tag 2.48.0 [`b1510ce`](https://github.com/rive-app/rive-wasm/commit/b1510ce53be56d31f3748b397d66560ca7456659)
- chore(downstream): advance submodule/refs [`8cc0236`](https://github.com/rive-app/rive-wasm/commit/8cc0236ca5e9df028c9ffab43f68f3356d30ef1e)
- chore(downstream): advance submodule/refs [`6fd63d8`](https://github.com/rive-app/rive-wasm/commit/6fd63d802b500710df743b8b5a4fc7fb08f1b0d5)
- chore(downstream): advance submodule/refs [`542ba20`](https://github.com/rive-app/rive-wasm/commit/542ba2001e9700beeda83190cb3c57846b1a5464)
- chore(downstream): advance submodule/refs [`49faf36`](https://github.com/rive-app/rive-wasm/commit/49faf3652462c39bec2d3a4065c7eb632c200f28)
- chore(downstream): advance submodule/refs [`6f8ffba`](https://github.com/rive-app/rive-wasm/commit/6f8ffbad8742e25802c5540940e513cbe7296fa5)
- chore(downstream): advance submodule/refs [`951bfde`](https://github.com/rive-app/rive-wasm/commit/951bfdea217a53ea8c103fcd0e3f33bb99b0fc27)
- chore(downstream): advance submodule/refs [`ab47b3d`](https://github.com/rive-app/rive-wasm/commit/ab47b3dc6a9389a0ac0fa269cccc69062d8077c8)
- chore(downstream): advance submodule/refs [`cbb0692`](https://github.com/rive-app/rive-wasm/commit/cbb0692bff0da3ee4b8fc5c1db69f92cc5c66340)
- chore(downstream): advance submodule/refs [`982dcfd`](https://github.com/rive-app/rive-wasm/commit/982dcfd331f61cad2f46b176fc7dcc2c60028787)
- chore(downstream): advance submodule/refs [`bade998`](https://github.com/rive-app/rive-wasm/commit/bade9980b1ff11d54aed2a746b19386c755b670b)
- chore(downstream): advance submodule/refs [`0661974`](https://github.com/rive-app/rive-wasm/commit/06619749aaab1cd5c020a7440d12d5710af869d5)

## [2.47.1](https://github.com/rive-app/rive-wasm/compare/2.47.0...2.47.1) - 2026-10-24

### Merged

- fix(runtime_wasm): play script audio in webgl2-threads without a hosted worklet [`#15082`](https://github.com/rive-app/rive-wasm/pull/15082)
- chore: tag 2.47.0 [`#441`](https://github.com/rive-app/rive-wasm/pull/441)
- fix(metal/ore): Use MTLStorageModeManaged for uploadable textures on Intel [`#15063`](https://github.com/rive-app/rive-wasm/pull/15063)

### Commits

- chore(downstream): advance submodule/refs [`e8f45f9`](https://github.com/rive-app/rive-wasm/commit/e8f45f9745892ebb844f6d72aeeceacfc2af9a72)
- chore(downstream): advance submodule/refs [`15f390d`](https://github.com/rive-app/rive-wasm/commit/15f390d9b164e1dd6d500e3448e4d3995b940cba)

## [2.47.0](https://github.com/rive-app/rive-wasm/compare/2.46.0...2.47.0) - 2026-10-24

### Merged

- feat(runtime_wasm): add @rive-app/webgl2-threads [`#15076`](https://github.com/rive-app/rive-wasm/pull/15076)
- fix(runtime): host opacity reaches a nested artboard in the same advance [`#15040`](https://github.com/rive-app/rive-wasm/pull/15040)

### Commits

- chore(downstream): advance submodule/refs [`e97ac3f`](https://github.com/rive-app/rive-wasm/commit/e97ac3f01122fcde72ff3555334263071feb684f)
- chore(downstream): advance submodule/refs [`cac4fe8`](https://github.com/rive-app/rive-wasm/commit/cac4fe8cef25e8761ab7da0014934f6a71b72311)

## [2.46.0](https://github.com/rive-app/rive-wasm/compare/2.45.1...2.46.0) - 2026-10-23

### Merged

- feat(scripting): add a std barrier for workers that split one computation [`#14937`](https://github.com/rive-app/rive-wasm/pull/14937)
- chore(runtime): update lite RTTI to handle casting to intermediate classes [`#15058`](https://github.com/rive-app/rive-wasm/pull/15058)
- fix(js): ship the advanced packages' fallback wasm and self-contained typings [`#15061`](https://github.com/rive-app/rive-wasm/pull/15061)
- feat(scripting): run scripts across threads with jobs, workers, shared memory and audio processors [`#14689`](https://github.com/rive-app/rive-wasm/pull/14689)
- chore(editor_native): regenerate C++ core and check it in CI [`#15021`](https://github.com/rive-app/rive-wasm/pull/15021)
- fix(ore): bind D3D11 groups at the pipeline's registers [`#15039`](https://github.com/rive-app/rive-wasm/pull/15039)
- fix(ore): bind layouts reused across shaders at the pipeline's slots [`#15034`](https://github.com/rive-app/rive-wasm/pull/15034)
- feat(runtime): queue script fetches past their limits instead of rejecting them [`#15033`](https://github.com/rive-app/rive-wasm/pull/15033)
- feat(text): word breaking for Korean, Thai, Lao, Khmer and Burmese [`#14980`](https://github.com/rive-app/rive-wasm/pull/14980)

### Commits

- chore: tag 2.46.0 [`b9f44b4`](https://github.com/rive-app/rive-wasm/commit/b9f44b46f9c3df77863d8b07797742da1affbceb)
- chore(downstream): advance submodule/refs [`ab5f4e2`](https://github.com/rive-app/rive-wasm/commit/ab5f4e2a83c5e5b725983753d1b34dc83a6c9f13)
- chore(downstream): advance submodule/refs [`560d3ce`](https://github.com/rive-app/rive-wasm/commit/560d3ce2a2890880babd52a2caa97ea0615d4147)
- chore(downstream): advance submodule/refs [`d75ffe1`](https://github.com/rive-app/rive-wasm/commit/d75ffe109583df2abdcf11ed4179a18c1045538d)
- chore(downstream): advance submodule/refs [`7dcfdff`](https://github.com/rive-app/rive-wasm/commit/7dcfdffee167068d3c4566a7b39143e2df347b68)
- chore(downstream): advance submodule/refs [`335dc5e`](https://github.com/rive-app/rive-wasm/commit/335dc5efc029eed4095cde3c3fd9538499413922)
- chore(downstream): advance submodule/refs [`0cdd839`](https://github.com/rive-app/rive-wasm/commit/0cdd8396db530ebfbe4b071b6e2b6d043a244c0a)
- chore(downstream): advance submodule/refs [`2516fbf`](https://github.com/rive-app/rive-wasm/commit/2516fbfa58e67fd082cd87b8385a35df185fc3a7)
- chore(downstream): advance submodule/refs [`366a2f6`](https://github.com/rive-app/rive-wasm/commit/366a2f6bf281b22b55861c7124ac6bda0a7e002d)
- chore(downstream): advance submodule/refs [`929b3f1`](https://github.com/rive-app/rive-wasm/commit/929b3f1eb2185ed125885620b53af2828d7dcd88)
- fix(wgpu): Define USE_WEBGPU_SAMPLERS when compiling glsl (#15030) 523433dd12 [`ec17df7`](https://github.com/rive-app/rive-wasm/commit/ec17df7f2ae431a6281f8ad6b17d7262ce89de44)
- fix(rive-cli): draw layout backgrounds, clips and button state in REV (#15019) b5a4149aad [`4e22b3e`](https://github.com/rive-app/rive-wasm/commit/4e22b3e9ec8c17d34cd6ccbf6d299c0b18029b2b)
- fix(ore): delete gl textures ore creates (#15026) 9ad2c07208 [`c7a90eb`](https://github.com/rive-app/rive-wasm/commit/c7a90ebe838856d44ef889072acd945685c11bb5)
- refactor(renderer): Insert dstBlend barriers before building batches (#14992) 822d4a08d5 [`5bcac24`](https://github.com/rive-app/rive-wasm/commit/5bcac242b50a45a6446a2b35fb1b47f6741485e7)

## [2.45.1](https://github.com/rive-app/rive-wasm/compare/2.45.0...2.45.1) - 2026-10-22

### Commits

- chore: tag 2.45.1 [`dc6c233`](https://github.com/rive-app/rive-wasm/commit/dc6c23329b5395591aad6fb9cc29c30fa75e87cc)
- fix(runtime, editor): angular gradient transforms animate in nested artboards; gradient rotation binds in degrees (#15001) c8a386f870 [`7da2865`](https://github.com/rive-app/rive-wasm/commit/7da28658bdb46153637c662e17034268f1ad01a0)
- perf(renderer): Restructure initForMidpointFan to be more SIMD-compatible (#14902) 7bbd2f397e [`2c76662`](https://github.com/rive-app/rive-wasm/commit/2c766621e60fa64b0c2585ca06bc629d03afc9ef)
- feat(js): end cancelled touches in the scene (#14847) e0d39a0201 [`0d0151b`](https://github.com/rive-app/rive-wasm/commit/0d0151bd684421658e0dce956ff5d41d9cec25a0)
- chore(runtime): artboard memory sizeof (#15007) fcb5780ac1 [`920c782`](https://github.com/rive-app/rive-wasm/commit/920c7821e9dcd7dd814af695f5b1f12a47093c05)
- fix(Android): Exclude invalid Vulkan shader warmup permutations (#15013) c4031da867 [`98ffa92`](https://github.com/rive-app/rive-wasm/commit/98ffa92603359b2eeaaf05603bd15b4591ffa5a1)
- fix(ore): build vulkan pipelines from single entry spir-v modules (#14998) 670ca2ccc7 [`5aa9d07`](https://github.com/rive-app/rive-wasm/commit/5aa9d07474c224f0da031fc9c858c0d7ebd9935a)
- feat(runtime, editor): global text style support (#14660) d5a254a548 [`6617733`](https://github.com/rive-app/rive-wasm/commit/661773359e65e335c411450f0062b6939460fb3c)
- perf(runtime): stop artboard instances copying and recopying shared l… (#15000) 5bb99d58c5 [`a826c5f`](https://github.com/rive-app/rive-wasm/commit/a826c5fba853340d83ea5442475dd7eac9fbb76e)
- fix(rasc): deep review follow ups across typing, frame gc, hosts and the editor (#14954) 131893a9ca [`9049b75`](https://github.com/rive-app/rive-wasm/commit/9049b755355136e2fa682b855d20794ed594f166)
- feat(cli): preview images and random numbers the way the web does (#14834) 7fefb25731 [`e1efc14`](https://github.com/rive-app/rive-wasm/commit/e1efc14e7d77e2bf0d8a2b35902a94226dd5d538)
- fix(js): Reuse rectanizer and atlasTransform objects each frame to prevent memory leak. Fix atlasInitialHeight initialization too (#14991) 5eed7372aa [`fa8f3b1`](https://github.com/rive-app/rive-wasm/commit/fa8f3b1a6db8952a6de45f68190fadc67e2d07e4)
- fix(renderer): fix WebGL blit feedback loop after the first PLS flush (#14944) 90175f40f2 [`3a13214`](https://github.com/rive-app/rive-wasm/commit/3a132146bf3dd603a0504c78db41a73c14bc802f)
- fix(deploy_tests): fix minor error with previous change (#14984) 297f8d2efc [`f1164e9`](https://github.com/rive-app/rive-wasm/commit/f1164e990bd5800d4a28aef40657026d24fa8955)
- fix(runtime): stop data converter interpolators holding a frame on re… (#14982) a2da115b3e [`749c8b2`](https://github.com/rive-app/rive-wasm/commit/749c8b2c680be67167ef827fba486cf6aed17f59)
- fix(deploy_tests): Fix a few minor issues with deploy_tests (#14973) 4cfff50106 [`d34c091`](https://github.com/rive-app/rive-wasm/commit/d34c091e033a18cdcba0c9f0d707b5e686b0586f)
- chore(runtime): remove two core graphics renderers that aren't needed (#14951) e2b1fd9333 [`343beb9`](https://github.com/rive-app/rive-wasm/commit/343beb928c27f1733292249f8ce253f304631bc3)
- fix(ore): judge sampling per entry point and build fromRstb shaders on the host (#14972) 26e77e6f7d [`e194bb2`](https://github.com/rive-app/rive-wasm/commit/e194bb2683cc6b4a569ae785d17be21b1e675be5)
- fix(renderer): Flip the angular gradients upside-down (#14971) 2317858b7b [`747894b`](https://github.com/rive-app/rive-wasm/commit/747894b4fd06f21f6009c581195d415d9ca438c4)
- fix(masking): apply layer masks in the web editor (WebGL2 / depthSten… (#14950) 310ceef29d [`19cfaff`](https://github.com/rive-app/rive-wasm/commit/19cfaff176f5f3cce1b095604128621618f0da49)
- chore(js): check main JS runtimes for publish failure before logging issue and only warn for other variants (#14952) 989589287f [`981e9e7`](https://github.com/rive-app/rive-wasm/commit/981e9e7eadba14452aa410d675bc3016f6c42273)
- perf(runtime): skip redundant layout dirt (#14945) 71dc1f61cb [`f806007`](https://github.com/rive-app/rive-wasm/commit/f806007e3f0101a10e8f1dd87caddcb8fef1608b)
- fix(unreal): clang format unreal shader fix (#14949) cda0a3d366 [`366f39a`](https://github.com/rive-app/rive-wasm/commit/366f39aad5211105467a4f361a945a58fad869fc)
- feat(text_input): max characters and max lines limits (#14926) 9125edcd6c [`d502282`](https://github.com/rive-app/rive-wasm/commit/d502282b75832834d3815e502bd349de3bedd6f6)
- fix(runtime): rebuild inner feather path when inner changes (#14948) 36b38ae3d6 [`2ecc336`](https://github.com/rive-app/rive-wasm/commit/2ecc336cc5ae1412f23753731ffc1f5231a4c692)

## [2.45.0](https://github.com/rive-app/rive-wasm/compare/2.44.2...2.45.0) - 2026-10-17

### Commits

- chore: tag 2.45.0 [`8e3484b`](https://github.com/rive-app/rive-wasm/commit/8e3484b8d90a73bf51c8ff505d6977e547703177)
- fix(ore): run animascript in the web test player and take anisotropic samplers on webgpu (#14924) fb3c617552 [`c3de725`](https://github.com/rive-app/rive-wasm/commit/c3de725d0d836da18dbb1c7202302e8b01c6c016)
- fix(housekeeping): Reformat with clang-format 19.1.7 (#14927) 49c42f3a86 [`fabeea4`](https://github.com/rive-app/rive-wasm/commit/fabeea4f3c88bc036b248cc473bc7f9378986fd9)
- perf(renderer): Make a ShaderFeature for angular gradients (#14826) 2fc1a52418 [`b2a926a`](https://github.com/rive-app/rive-wasm/commit/b2a926abf46b57512ce007bfd0fb716222912a6b)
- chore(c++): clang-format changes (#14883) c87e67374e [`ce87cb1`](https://github.com/rive-app/rive-wasm/commit/ce87cb117bb0abdd4d5682bea0de131b8fef8030)
- feat(d3d/12): inkbleed (#14855) e8230e6d6c [`aa2ea34`](https://github.com/rive-app/rive-wasm/commit/aa2ea345855c7ecba777d2695baf4e64f78b5184)
- fix(deferred): replay only a canvas's last frame per session frame (#14913) d3495be515 [`839cbff`](https://github.com/rive-app/rive-wasm/commit/839cbff53acfafece1e40c48015b70f6998079e5)
- fix(ore): derive automatic layouts from a pipeline's own entry points (#14918) 0c99e9ed71 [`d2d0165`](https://github.com/rive-app/rive-wasm/commit/d2d01655c4adfe313ee2a3887c024e678db03eb4)
- feat(text input): blur on a press outside the focused field (#14687) 315f0f8aa9 [`bf309ed`](https://github.com/rive-app/rive-wasm/commit/bf309ed5fdb1b26677e2f11bd7b1ccf89d89af63)
- fix(artemis): kit lanes build harfbuzz again (#14919) f6f6162502 [`28e6804`](https://github.com/rive-app/rive-wasm/commit/28e6804e66ff8dd966be45731ce1e7cec2c03a1a)
- perf(layout): make a stack's cell the stack (`minmax(0, 1fr)`) (#14914) 5237e87d45 [`012d48a`](https://github.com/rive-app/rive-wasm/commit/012d48a48fb107720ca0a1d4b7b758f7a5b39350)
- perf(runtime): solve a text's layout once per change (#14905) ed4257407e [`1b52c0b`](https://github.com/rive-app/rive-wasm/commit/1b52c0b070b92c5a882679dbc1fb3045a9dafc9c)
- feat: base support for Angular (sweep) gradients (#14841) 82759fe334 [`d0ea1ca`](https://github.com/rive-app/rive-wasm/commit/d0ea1ca93fa99b0c33cab75bc198e2622513866f)
- fix(vulkan): stop aborting when the loader fails extension enumeration (#14832) b04bcf8b50 [`7f4735b`](https://github.com/rive-app/rive-wasm/commit/7f4735b750c49c4320cff8ce665f041aafb7b6ae)
- fix(web): sync mesh buffers when a mesh samples a canvas image (#14894) f89f0962e1 [`7510399`](https://github.com/rive-app/rive-wasm/commit/7510399e8190d9b6db019414bcc1b6b7a5fc081f)
- perf(ore): stop stalling android frames on gpu canvas waits (#14879) ac444ea724 [`78100c3`](https://github.com/rive-app/rive-wasm/commit/78100c3321e78694523e3a776141ea472fd22cf2)
- perf(renderer): Track per-verb counts in RawPath (#14858) 8f26372882 [`f47103c`](https://github.com/rive-app/rive-wasm/commit/f47103c3d041d3f968c4378d7eb0467a88c4696e)
- perf(renderer): Skip the full chop search for cubics that definitely don't need chops (#14859) 3054bea6d1 [`42a37c8`](https://github.com/rive-app/rive-wasm/commit/42a37c855e1dc4abf0514bd51547a9e33ed9e168)
- perf(renderer): Draw stroke cusps as full round joins (#14857) fddb30d8c4 [`0eebd28`](https://github.com/rive-app/rive-wasm/commit/0eebd281a3d8fc5c7f514adf76d80ea5f1065f7a)
- perf(math): SIMD helpers, and faster float min/max on 32-bit ARM (#14860) eacb8fd4c6 [`5ae131e`](https://github.com/rive-app/rive-wasm/commit/5ae131eeb6298a57c3af33605aca995a7051beb2)
- fix(runtime): stop scripts without pointer handlers blocking pointer hits (#14650) 86830a1eaa [`f801525`](https://github.com/rive-app/rive-wasm/commit/f8015259caabd2949595544682ab468d6fbb3dec)
- perf(renderer): Pixel bounds calculation perf improvements (#14856) 68469c17f4 [`d3db11b`](https://github.com/rive-app/rive-wasm/commit/d3db11b805063f54f9fe1caa215b27619ca8c8f4)
- fix (runtime) Ensure that when a variable font is updated, if the base font is null the variable font cache is cleared. (#14861) 39d02d9083 [`7493154`](https://github.com/rive-app/rive-wasm/commit/7493154217205503c65ee95279980d510b2b3460)
- CLI: add optional native REV authoring (#14708) 2690b5c2e6 [`1aba97f`](https://github.com/rive-app/rive-wasm/commit/1aba97f0265587ef75a5ca9633f00314c0c87bc1)
- fix(renderer): rotate and fence the GL storage-texture polyfill on Mali (#14846) cde30f8817 [`95b13f0`](https://github.com/rive-app/rive-wasm/commit/95b13f08328475a0d05f41687e87a252db8154df)
- fix(scripting): stop the editor piling up script property wrappers, make untracking O(1) (#14854) b338e46bf8 [`6fe233b`](https://github.com/rive-app/rive-wasm/commit/6fe233bf3e81d0d147b4e18a68abde72124765f4)
- feat(unreal) Rhi inkbleed support (#14796) 34aabd1345 [`b3a87d8`](https://github.com/rive-app/rive-wasm/commit/b3a87d8220701ce3d4646e2e13bcf55252a4f607)
- chore(renderer): Add ubershader pre-creation to GL render context (#14849) f652c01305 [`8692640`](https://github.com/rive-app/rive-wasm/commit/86926403da2c6df2f03b49a8c8102a44c58ab855)
- feat(runtime): add support for painting with an artboard (#14661) 7e93df692d [`715388c`](https://github.com/rive-app/rive-wasm/commit/715388c8dc012ad951a0d75061eded2259773936)
- feat(renderer): Expose RenderContext::selectInterlockMode() (#14844) 7f0f87751a [`0aaaf83`](https://github.com/rive-app/rive-wasm/commit/0aaaf83315f84f3505d9b758f18f577d736a9efc)
- fix(core, runtime): stop script undo at its starting text and build editor runtimes again (#14836) ef0f2d25b2 [`742d4ac`](https://github.com/rive-app/rive-wasm/commit/742d4acf49375a175ee6b6d778c4d8c1d28be38b)
- feat(data-binding): string template converter (#14752) f00868b041 [`ff04f05`](https://github.com/rive-app/rive-wasm/commit/ff04f05c1a0e742cb1e1705dd9313f854594ef15)
- fix(deferred): back a canvas before a paint samples its image (#14819) 767340d959 [`59060e4`](https://github.com/rive-app/rive-wasm/commit/59060e4949589b060f9fbbd70c89dabe4a516b89)
- feat(renderer): Angular Gradients (#14792) 5700c26022 [`2a08e64`](https://github.com/rive-app/rive-wasm/commit/2a08e640de9f9d43befa1f6e26db7598861f3c1a)
- fix(CLI): library view models broke in the CLI (#14821) ee15f4de7a [`ccf8e74`](https://github.com/rive-app/rive-wasm/commit/ccf8e74355e69266f38d8eda0cb03e2fe203d3ad)
- perf(renderer): Break draw sort ties by draw index (#14755) 4efcefbc3c [`239ee3a`](https://github.com/rive-app/rive-wasm/commit/239ee3ab8f3f8cf2e2c773f5dfa355b681a4b46d)
- fix(ore): refuse empty bind group entries and skip comments when placing entry points (#14804) 9e3eda5d8f [`3cc71b2`](https://github.com/rive-app/rive-wasm/commit/3cc71b29a2fb2b3345dd6c9817491404d6108269)
- fix(rasc): deep review fixes across the compiler, frame gc, hosts and aot (#14805) 0964d166c2 [`c2239ea`](https://github.com/rive-app/rive-wasm/commit/c2239eab94346bb833312125408262e946f9f8ae)
- CLI: add a font viewer with interactive character previews (#14788) 4827c3f7bf [`594c0a2`](https://github.com/rive-app/rive-wasm/commit/594c0a2ad91e90ad2c89c2dcf05e662fe0460ce6)
- feat(ore): catch what WebGPU rejects before it reaches the web (#14802) 280ddfd23e [`1a56eb1`](https://github.com/rive-app/rive-wasm/commit/1a56eb1ceba3d6c8ec8fdfa825cd9230aed80396)
- fix(runtime): play a backwards state entered at its forward twin's en… (#14795) 33cd3ae5c8 [`3ab3976`](https://github.com/rive-app/rive-wasm/commit/3ab3976e07b98e8cfec3932e9294b03a0df096a2)
- fix(scripting): release reaped handles after the frame collection (#14760) 8ba2c2772f [`589b787`](https://github.com/rive-app/rive-wasm/commit/589b787c8a50b528db0071d9bc22e6b21ab13604)
- perf(runtime): sync selectable text over drawables, not every object (#14772) 22c7218f9b [`ebe5f02`](https://github.com/rive-app/rive-wasm/commit/ebe5f027048db08c096206fb87c86c0b046b8553)
- fix(runtime): drop draw targets whose drawable doesn't resolve (#14771) 0c128612bf [`0bcb5ac`](https://github.com/rive-app/rive-wasm/commit/0bcb5acf96261a92d1f0d57e729e5ea7741e2f42)
- fix(runtime): reclaim large script buffers at the next frame and pace chained async work (#14769) 4a48578cdd [`1e36ddc`](https://github.com/rive-app/rive-wasm/commit/1e36ddc3e0ec8a91e1e2edd357d42f0500fafea7)
- perf(runtime): collapsed components and keyframe applies (#14764) 815caccd33 [`2e48a85`](https://github.com/rive-app/rive-wasm/commit/2e48a855cbb149bbccc0bb83bb602ab96f37d6e5)
- feat(interpolators): Instance scripted interpolators per owner, shared down layout inherit… (#14732) 60a83e153a [`85c09cc`](https://github.com/rive-app/rive-wasm/commit/85c09cc2114e5d25f7b11216d66ed078d9038966)
- perf(runtime): runtime performance improvements (#14761) fde0fe1f7b [`0ae84d6`](https://github.com/rive-app/rive-wasm/commit/0ae84d6922ae855452414f94de236d489ca92f5d)

## [2.44.2](https://github.com/rive-app/rive-wasm/compare/2.44.1...2.44.2) - 2026-10-10

### Commits

- chore: tag 2.44.2 [`85009a8`](https://github.com/rive-app/rive-wasm/commit/85009a88615125bf6a8d976c530920f17ecfe4bd)
- fix(runtime): release a file's wasm VMs before its artboards (#14759) bca625aa5a [`b30780f`](https://github.com/rive-app/rive-wasm/commit/b30780fda5b16665cd2b1b491403ab3e5c1f40dc)
- fix(deferred): require sinks to supply a render context for canvas backings (#14758) bbc8191cb0 [`793163b`](https://github.com/rive-app/rive-wasm/commit/793163b93f63a2fc27e8d1b59e13530fa52f865f)
- Mesh and N-Slice on Node-mode Components (#14571) 8dbe045630 [`9acccd9`](https://github.com/rive-app/rive-wasm/commit/9acccd915599919090b34fae0dddbd9faa6a9398)
- fix(runtime, agent): deform a skinned cubic vertex that has no weight (#14753) 9300fb8927 [`04d998a`](https://github.com/rive-app/rive-wasm/commit/04d998a0becdf00d053e24ac25e8b811bc9ddee3)
- fix(runtime): stop an Artboard input that leads back to its own artbo… (#14749) ad62acb5ce [`ab6d286`](https://github.com/rive-app/rive-wasm/commit/ab6d286c12990a9df6cb0bdf87950ec8f9884cc4)
- fix(editor, runtime): some sentry fixes (#14746) 21dcd685a9 [`6e9c470`](https://github.com/rive-app/rive-wasm/commit/6e9c470edac3fac97dd0379eb67b927c1a1efb67)
- perf(ore): stop stalling WebGL frames on per pass GL syncs (#14727) 46121aeea9 [`4042307`](https://github.com/rive-app/rive-wasm/commit/4042307a1c8508b4bacbe85126822e019151beed)
- fix(wgpu): Don't reallocate the render target every frame in player (#14733) 68cf35a934 [`dfcfe10`](https://github.com/rive-app/rive-wasm/commit/dfcfe108f6204d0653f04018fed7a80a0bd5d795)
- fix(runtime): a script draw that traps closes the saves it left open (#14731) 5ba6c23627 [`3345f6f`](https://github.com/rive-app/rive-wasm/commit/3345f6ffc3ece7ee6deaf110f3ff07a275555916)

## [2.44.1](https://github.com/rive-app/rive-wasm/compare/2.44.0...2.44.1) - 2026-10-09

### Merged

- Revert the mirror of stale stack commit 3067d371 that undid later master changes [`#433`](https://github.com/rive-app/rive-wasm/pull/433)

### Commits

- chore: tag 2.44.1 [`3d1c84d`](https://github.com/rive-app/rive-wasm/commit/3d1c84d66192dfa2d8f763a7d2db7f9535d49174)
- fix(wasm): build and test our js runtime from the rive-wasm layout (#14729) 22b4ff1222 [`81ab447`](https://github.com/rive-app/rive-wasm/commit/81ab447b6e9c4bb4a1e3720d51924cf461f62cba)
- feat(scripting): unsigned animascript modules with simd on by default (#14679) f728be53f5 [`0d2f829`](https://github.com/rive-app/rive-wasm/commit/0d2f829f801770f7d16092c471a35a0e75f695f6)
- fix(runtime): bounce when trackpad momentum reaches the end of a scroll view (#14720) 6294c9d4d0 [`ca72906`](https://github.com/rive-app/rive-wasm/commit/ca72906e7d65851ed4a4dc4fb5815a1666bc2167)
- feat(wgpu): Implement pseudo dynamic state (#14702) c8cd8128a2 [`8220175`](https://github.com/rive-app/rive-wasm/commit/8220175e119eea835f9783cdc91d5cc83a757e62)
- fix(text input): mark the artboard changed when the caret blinks (#14701) 1f0e0b588f [`4a06a3d`](https://github.com/rive-app/rive-wasm/commit/4a06a3d071c54f3944a6d2cb4fe16c733e6c2370)
- feat(renderer): Implement inkbleed for clockwise fills (#14675) 6a20ea77c3 [`d6acc6c`](https://github.com/rive-app/rive-wasm/commit/d6acc6c4540aee7622de3541ae0d100be79cee52)
- fix(runtime, editor): scripts no longer advance freed artboards after a splice, and new list rows take a pending trigger (#14680) 3049b90d57 [`43e710e`](https://github.com/rive-app/rive-wasm/commit/43e710e6e568cb486f4afb5144925bd0ebaf9ba7)
- fix(runtime): play audio from list items and later bound artboards with external audio engines (#14581) 6ecdb95e09 [`6c47a26`](https://github.com/rive-app/rive-wasm/commit/6c47a26d679b59da5e19bc3f0d8d27cb5e65f4f6)
- fix(web): webgl gpu script uniforms and layout script display scale (#14676) 190c9a07b0 [`192ed8d`](https://github.com/rive-app/rive-wasm/commit/192ed8ded3f34cac4a59009df94729f1f76010b9)
- feat: `coop_file` service (#14603) a4a43aa65c [`7d7260f`](https://github.com/rive-app/rive-wasm/commit/7d7260fc7f58b4e581e7f0b4b08fbebf8748c48d)
- feat(js): run animascript files in our npm scripting packages (#14665) d94274b472 [`ba01455`](https://github.com/rive-app/rive-wasm/commit/ba014556c73c5ea3a6fb2b6ad43f297565ac00b0)
- feat(renderer): Implement inkbleed strokes (#14574) 1d87855d29 [`248528c`](https://github.com/rive-app/rive-wasm/commit/248528c5c528f46a9c83d1b35cf07f611ac70328)
- fix(wasm): keep simd in our main wasm builds (#14664) 963306b0aa [`5bc7b3a`](https://github.com/rive-app/rive-wasm/commit/5bc7b3ae6191c7e0e88d20174b17323ddf15faf3)
- fix(text input): take presses across the whole scroll viewport (#14657) 19d9f54cc5 [`70064d2`](https://github.com/rive-app/rive-wasm/commit/70064d266f985e3f35687f9a56ffa02c8e75a952)
- fix(artemis): kit lanes build again (#14658) 0fa377b3e2 [`196f442`](https://github.com/rive-app/rive-wasm/commit/196f442639417141d7e10cc49a9f2ae1d00f254c)
- fix(runtime): hold rotation constraint limits across the half turn (#14555) fe473795bf [`5fcf9e8`](https://github.com/rive-app/rive-wasm/commit/5fcf9e8af266b921e027f0fa04e49ef2a5db17de)
- fix(runtime): keep finished animations going while script async work is out (#14649) ac160369ea [`f92d562`](https://github.com/rive-app/rive-wasm/commit/f92d562585f77517914b425e7ea9450d9831d3b9)
- feat(scripting): boot animascript straight onto aot -O3 (#14613) 6c7fb86204 [`4c333fe`](https://github.com/rive-app/rive-wasm/commit/4c333fe04641c9d3ac0a6d508e278bd5f6714659)
- feat(scripting): run animascript modules on the browser's wasm engine (#14271) 0bce9e7ba6 [`58adfa4`](https://github.com/rive-app/rive-wasm/commit/58adfa43fee8ec17b3a49007add0662a5dc28344)
- feat(editor): wasm scripting flavor of the flutter editor (#14202) 0ece9f60a4 [`f844460`](https://github.com/rive-app/rive-wasm/commit/f8444606640220a6cfc2debb2244de359ae7cae8)
- fix(runtime): resolve script decodeImage promises on state machine ho… (#14628) 90d53d1f60 [`ef6438f`](https://github.com/rive-app/rive-wasm/commit/ef6438fa35eb952f5bab14c0f7393d569f595ed0)
- feat(scripting): deliver scroll input to scripts (#14607) 1e518c5da6 [`e89de11`](https://github.com/rive-app/rive-wasm/commit/e89de11299d36d945d83bcad0dd74ce4a7bb1807)
- fix(runtime, core, editor, native): stop resetting triggers every frame (#13575) 12cd5090d1 [`6249379`](https://github.com/rive-app/rive-wasm/commit/6249379e8baa0f670eb4da820304d834474090bc)
- feat(runtime): let layout size virtualized grid tracks from every item (#14592) 383784096c [`270631e`](https://github.com/rive-app/rive-wasm/commit/270631ed3241cb6622936aef096cb0fbd53ff82c)
- feat(runtime): virtualize scrolling in wrapping and grid layouts, in one or two directions (#14586) e787d9c895 [`e3e5d88`](https://github.com/rive-app/rive-wasm/commit/e3e5d88c2ea3e52003de51b72b91eedaf49e004e)
- fix(runtime): include cstddef for size_t in write attribution (#14593) 9705667f92 [`b0442dc`](https://github.com/rive-app/rive-wasm/commit/b0442dc2f70a0a10e56228e98b977a02336b0ffd)
- feat(cli): break when a view model value changes (#14588) 20323ff75e [`f39fbab`](https://github.com/rive-app/rive-wasm/commit/f39fbabee14549c98a404a12184474ce78695e7f)
- perf(scripting): tune AnimaScript AOT codegen, std and the guard page tier (#14587) a5263457f3 [`ed802c7`](https://github.com/rive-app/rive-wasm/commit/ed802c7b4534a4f4b33143a6e02a5d662fecc669)
- fix(ore): dynamic uniform offset checks, D3D11 buffer fixes and bench tier reporting (#14585) bc8ef7cdc7 [`e7df026`](https://github.com/rive-app/rive-wasm/commit/e7df0267faf5f3be32e53f490877db496e6ea2c3)
- fix(runtime): commit Luau MeshInstances writes once per draw (#14577) d38bc656f1 [`c57aa03`](https://github.com/rive-app/rive-wasm/commit/c57aa03d095e2501bb6779258989d0f22a328428)
- perf(scripting): advance detached view models without scanning every handle (#14582) eee0f4b21c [`fdc2b3f`](https://github.com/rive-app/rive-wasm/commit/fdc2b3f384b53f71c03931e775a545f6365d1a72)
- fix(scripting): 2D script vectors always have z = 0 (#14575) 173c62a681 [`7b587fc`](https://github.com/rive-app/rive-wasm/commit/7b587fc60acc2b801de7b51fd1f44cbbd35213c4)
- feat(cli): device tooling, emulators and simulators, ios aot, rive build (#14489) fc63b889c1 [`6470d9c`](https://github.com/rive-app/rive-wasm/commit/6470d9c5ca1de928805bf9ccaf441ea52c391b3a)
- feat(ore): opt in per pass gpu profiler (#14364) 441de4a86c [`d5bd3d0`](https://github.com/rive-app/rive-wasm/commit/d5bd3d03e497bcb8fc497bf657a5957d12752ae8)
- feat(cli): compile scripts ahead of time for linked android devices with --aot (#14488) 28fb0ac022 [`8c0ad79`](https://github.com/rive-app/rive-wasm/commit/8c0ad79cc07c099879258cf52e2ddf314f7769b2)
- print's argument separator is not a console span (#14566) 9e498e651b [`76fec03`](https://github.com/rive-app/rive-wasm/commit/76fec0302d66f755202a40d9cc3a9c0232a1266f)
- fix: Probe system font coverage before initializing Rive fonts 020ea5de4e [`ec689ad`](https://github.com/rive-app/rive-wasm/commit/ec689adc74876e98ffc0d955fbe1a05cc9545ddc)
- feat(editor): stroke position (#14437) fa1cd145d3 [`a5a6313`](https://github.com/rive-app/rive-wasm/commit/a5a631377e61956e2738ef52425092fc11cb9446)
- fix(runtime): don't blur into deleted components when destroying an artboard on an adopted focus manager (#14504) ac3546564e [`5e58b89`](https://github.com/rive-app/rive-wasm/commit/5e58b89668f59384a9bbf7493e1c2ff4b1bcf17d)
- feat(unreal): Support specific button input (#14547) 9323bb804f [`e845924`](https://github.com/rive-app/rive-wasm/commit/e845924bf9b01078327092aaa0513d1ffbf41eb1)
- feat(artemis): native test lane at 120 Hz and VRR (#14523) 37aef8611c [`4bacdf7`](https://github.com/rive-app/rive-wasm/commit/4bacdf7dfad664766c022af4f25d69e571a06fe7)
- feat(rasc): errors test cases and thrown messages in script errors (#14532) bd0142048b [`791100d`](https://github.com/rive-app/rive-wasm/commit/791100d055124f89f0c226cfd6b48f13faadd4c4)
- feat(rasc): document the AnimaScript std and close its gaps with the Luau API (#14524) b80a7fc662 [`4256c7e`](https://github.com/rive-app/rive-wasm/commit/4256c7e13ba74bc2407dff79aefcce51a20bfaa1)
- refactor(unreal): NEEDS_GAMMA_CORRECTION  removal (#14516) 1462fc31e1 [`89b9a7a`](https://github.com/rive-app/rive-wasm/commit/89b9a7a968b709c313ba6c0f9851b527898c2da0)
- feat(core): mouse button options (#14518) 60eb10b83d [`d3c6f12`](https://github.com/rive-app/rive-wasm/commit/d3c6f12be03e3f1022ee4d5eb610f862a05279bc)
- perf(runtime): Idle state machines stop redoing work that can't change anything (#14508) 30c30acec9 [`3adbb93`](https://github.com/rive-app/rive-wasm/commit/3adbb931442579e0dc9737d90c02a1ed71889179)
- fix(renderer): vulkan rotation, mali triangle padding and wgsl bounds for script gpu passes (#14485) 4c2d79894f [`bf8302f`](https://github.com/rive-app/rive-wasm/commit/bf8302ff2695f6512ad8d5ca68a5330068b5fda3)
- refactor(rasc): rename AssemblyScript to AnimaScript (#14510) 4057f908b2 [`ebf82ac`](https://github.com/rive-app/rive-wasm/commit/ebf82acfb069d9f9e8c6dd5087318907237fb475)
- feat(ore): scripts render GPU passes into our render target (#14436) cf39effc4d [`8aa6102`](https://github.com/rive-app/rive-wasm/commit/8aa6102e01566334f83c63738e1cdccd4fcef405)
- feat(core runtime): Scroll wheel and trackpad support for ScrollConstraint (#14321) f42f02a06d [`a63ff8c`](https://github.com/rive-app/rive-wasm/commit/a63ff8ce9d28e7447e90fff2b0d6cce2f576eb77)
- fix(editor, runtime): guard bindable enums against out-of-range numbers (#14484) 8d951c92f3 [`fe26bbc`](https://github.com/rive-app/rive-wasm/commit/fe26bbcd5738c9d7e6b384cc326222af1dd98c5f)

## [2.44.0](https://github.com/rive-app/rive-wasm/compare/2.43.1...2.44.0) - 2026-09-30

### Commits

- chore: tag 2.44.0 [`b62850e`](https://github.com/rive-app/rive-wasm/commit/b62850efe54fc0f1efe897141be96009d9e99027)
- fix(text): stop fitFontSize hanging on an inf or huge font size (#14497) 6f7a868171 [`03586f0`](https://github.com/rive-app/rive-wasm/commit/03586f0e2adb991ba00b79807b7c645d519b1a48)
- feat(js): add text input and key input support (#14470) ba0755c07b [`dfcb9ab`](https://github.com/rive-app/rive-wasm/commit/dfcb9ab35e5dfd652c9e444f1b754b28233e667a)
- fix(runtime): keep coincident control points exact when trimming paths (#14474) dcd60ea7f5 [`30f2522`](https://github.com/rive-app/rive-wasm/commit/30f2522e6636861f349db82f15dad5781ed9422a)
- fix(runtime): measure a skinned path's pose winding exactly (#14480) 0b5fd6293b [`42f493e`](https://github.com/rive-app/rive-wasm/commit/42f493e6088f40eb27ec6f82b2099d00f9fd2c94)
- fix(evi): build and run the scripting player on ios and android devices (#14425) 961a2accfa [`b1ed807`](https://github.com/rive-app/rive-wasm/commit/b1ed8071b45585fab61bcf659833ec73e7820627)
- fix(runtime): skinned winding follow ups for the bind pose (#14465) f848d2174f [`8f6f847`](https://github.com/rive-app/rive-wasm/commit/8f6f847e2d0bb1d48b96c003d5f3b7886cb1a9ba)
- chore: pass pointer type and timestamp to scripted drawable handlers (#14472) e3c4939942 [`b267c9d`](https://github.com/rive-app/rive-wasm/commit/b267c9da5015694721b47192c60305dbe67379af)
- fix(runtime): take a skinned path's winding from its bind pose (#14452) 89a770ce65 [`29638b0`](https://github.com/rive-app/rive-wasm/commit/29638b0917dcd021c787c26887b377b1510d0427)
- fix(scripting): let aot memory grow on demand instead of pregrowing to the ceiling (#14450) e04516db64 [`64507e9`](https://github.com/rive-app/rive-wasm/commit/64507e9d2bd4f4d58d259018c553919af7161bb0)
- perf(runtime): more performance improvements (#14443) 06eb2c8cc2 [`45624a9`](https://github.com/rive-app/rive-wasm/commit/45624a9bfbd549cfb6b5992da0c991e496901773)
- fix(runtime): re-run a hidden paint's effects when it shows (#14445) 3980f99de5 [`eafb1ef`](https://github.com/rive-app/rive-wasm/commit/eafb1efd0b57eee0c580052989fccef15cf883fa)
- feat(scripting): expose fonts and text shaping to Luau and AssemblyScript scripts (#14413) da672b77c1 [`3e44fc7`](https://github.com/rive-app/rive-wasm/commit/3e44fc7e49815676348f52c291c05b64d0ee50f9)
- perf(runtime): several performance improvements (#14422) 9832676b43 [`66533f8`](https://github.com/rive-app/rive-wasm/commit/66533f8e337d05a6e586e0ea188142990c7fa0a2)
- feat(editor, runtime): add masking support (#14369) c7dc382c34 [`6353858`](https://github.com/rive-app/rive-wasm/commit/6353858fb9f7ac12c7ee76ac6f5734610a26b40b)
- feat(renderer): Convert depthStencil fills to repeating index patterns (#14382) 10a55a3ad0 [`2bdd4fe`](https://github.com/rive-app/rive-wasm/commit/2bdd4fe6fd614ac1c3e251631e6da44a7dfeb960)
- perf(scripting): bring the AssemblyScript interpreter to Luau parity on the cli demos (#14399) 022bb5a920 [`edbb101`](https://github.com/rive-app/rive-wasm/commit/edbb1017ae026ee9186159d8a32d00a2a62b690e)
- feat(runtime, editor): set view model properties from listener input … (#14410) b305b0e0ae [`3053a28`](https://github.com/rive-app/rive-wasm/commit/3053a28f04fdac5e5815acb6ce8f7123ac001566)
- fix(scripting): bounds check the whole of element counted wasm buffers (#14412) d6413e7bb9 [`19043a0`](https://github.com/rive-app/rive-wasm/commit/19043a0c4c09eb5895a8b9d622ba55013ab2e2ef)
- perf(runtime): several performance improvements at runtime (#14407) 3d72bf8611 [`95ab657`](https://github.com/rive-app/rive-wasm/commit/95ab657b78572f13d2868977766983bb991605cb)
- fix(renderer): resolve foreign images in Image:view() under deferred … (#14395) 564840c19d [`20bf691`](https://github.com/rive-app/rive-wasm/commit/20bf69113c914b500816a8eaf9870330f8b599ca)
- perf(renderer): Pack miterRatio from the tessellation shader (#14393) 075963d9a1 [`3be1d2d`](https://github.com/rive-app/rive-wasm/commit/3be1d2d2a5cad5be493b3ea83c3afd6f79ade019)
- feat(renderer): Add support for instanced image meshes (#14381) f231dd41e6 [`7d60ea8`](https://github.com/rive-app/rive-wasm/commit/7d60ea8c689555501c18d838708593f78054bfba)
- fix(renderer): deferred canvases take the host's interlock mode, Artemis kit gets a Vulkan 1.3 device (#14368) b2ba7ec758 [`c8e1d05`](https://github.com/rive-app/rive-wasm/commit/c8e1d0517c747bdb0a0c7923edbf9d708c68edb0)
- feat(player): layout artboards fill the window (#14379) 7c31167223 [`b37b449`](https://github.com/rive-app/rive-wasm/commit/b37b449a5a789ff3195cb0219222b4af8820e07f)
- chore(diff): Handle image size mismatch in diff script (#14366) f5e6021486 [`6bf90ff`](https://github.com/rive-app/rive-wasm/commit/6bf90ff82bd6674c470a037902973b4421143589)
- feat(js): Add support for directional focus and foundation for keyInput (#14351) 53e5eeb542 [`b25a2d1`](https://github.com/rive-app/rive-wasm/commit/b25a2d16f0c3340d9c97edb0d11be3c076c85cda)
- feat(renderer): Pack zIndex15:coverage8 in the depth buffer (#14236) 183579b29f [`91876e6`](https://github.com/rive-app/rive-wasm/commit/91876e664d67c4e71c2cd5c0f99c107f1f30bb9e)
- Preserve spacing after GLSL macro calls in shader minifier (#12979) 85ba899663 [`fed07e4`](https://github.com/rive-app/rive-wasm/commit/fed07e4683d69a13ce70b15f1dca54e39d966a86)
- fix(runtime): don't dereference a list row with no artboard (#14362) d237390642 [`3b8d3b7`](https://github.com/rive-app/rive-wasm/commit/3b8d3b7b3fe2e54bd24633c28210f7235a10d941)
- feat(scripting): the luau translator follows gamepad and custom property scripts (#14344) e8623bca4b [`2e3060b`](https://github.com/rive-app/rive-wasm/commit/2e3060b2a88fac7b0cb28df50e8c4aede4da5dfc)
- feat(player): threaded render option for deferred replay (#14336) 10509ba6f3 [`c1c92ab`](https://github.com/rive-app/rive-wasm/commit/c1c92ab427646fff2b8ee4d3589ee3c6dcaac4b4)
- fix(scripting): gl fixup tables cover every entry point of a stage (#14339) c96cfa9962 [`f8586d2`](https://github.com/rive-app/rive-wasm/commit/f8586d2969eb61c8be4352b526748a3a3a7a35e6)

## [2.43.1](https://github.com/rive-app/rive-wasm/compare/2.43.0...2.43.1) - 2026-09-23

### Commits

- chore: tag 2.43.1 [`7d7071e`](https://github.com/rive-app/rive-wasm/commit/7d7071ef263d864cecf408a0f9ca0dd623cc1cf1)
- feat(blend): additive blend mode with a 0-100% amount (#14175) 2349364c71 [`6bfc35d`](https://github.com/rive-app/rive-wasm/commit/6bfc35d4c6d6aab340e580e3a5cc66e4fd3667cd)
- feat(artemis): the pad reaches the state machine as a standard gamepad (#14338) 06b40c24e0 [`53a88a2`](https://github.com/rive-app/rive-wasm/commit/53a88a2f9e480a6d2e1a94b4ebaaf6dba69dc7d4)
- fix(unity): stop images flickering on Vulkan when they have no gradient (#14335) a97a9b1142 [`bcd82c5`](https://github.com/rive-app/rive-wasm/commit/bcd82c5ebdd113541ddb7fe54e81f7fa3ac84ced)
- fix(js): Add check for artboard presence before setting width/height for Fit.Layout in resizeDrawingSurfaceToCanvas (#14337) 9f7c18a03a [`1385a76`](https://github.com/rive-app/rive-wasm/commit/1385a76a6c0241c57a55b8258b6d68dd581dae7e)
- perf(artemis): record ore into the frame command buffer and stop waiting on it (#14334) 322733ec8e [`d9ea08f`](https://github.com/rive-app/rive-wasm/commit/d9ea08f7ec9997c7f56a85a523e2be3afec48e42)
- fix(tests): set `DeterministicTriangulationThresholds` in the deferred flush parity tests (#14224) 2116c7cfdc [`99d1a00`](https://github.com/rive-app/rive-wasm/commit/99d1a00ab6a9c7b90b01e9fbb4ff152ec871636f)
- feat(command-queue): add synchronized focus traversal and key input (#14286) 2cf72d67e9 [`80c4fff`](https://github.com/rive-app/rive-wasm/commit/80c4fffcc90c8f4d7d6ce2aa98fa0e6f8f91db0c)
- fix(text): don't charge the vertical trim band twice when fitting a font (#14327) 4f1b884dbe [`b1c0a51`](https://github.com/rive-app/rive-wasm/commit/b1c0a51d1124166c04fa25c52a6fe512f41f84ab)
- fix(runtime): don't let hidden nested artboards and lists take pointe… (#14325) 4406a2542f [`c5df366`](https://github.com/rive-app/rive-wasm/commit/c5df366ca2c6038616c04842c7399d15d712650c)
- minor(js): add focus and key/textInput APIs to StateMachineInstance and plumb into WASM bindings (#14319) 9f183d58ca [`b7048b1`](https://github.com/rive-app/rive-wasm/commit/b7048b1134ccaa6f2df4bada69dd2167416fdd95)
- fix(scripting): keep libc-wasi in wamr, the luau blob's constructors spin without it (#14324) 018ff05e28 [`74a4073`](https://github.com/rive-app/rive-wasm/commit/74a40737fc241b2675bea9f08401dc3f49a01488)
- Add Device Reset to PathFiddle (#11256) b2b9f12a39 [`873af68`](https://github.com/rive-app/rive-wasm/commit/873af68cf483092a17fe1fecd6761e4bc45d74cb)
- fix(runtime): the wasm host serves the luau blob's remaining wasi imports (#14320) 9ba30dbad9 [`166c96c`](https://github.com/rive-app/rive-wasm/commit/166c96c4c5ab755a85c122a9237cfb80115bf45f)
- perf(runtime, performance): preserve path geometry on rigid transform (#14315) 4c824e6f05 [`13ad28b`](https://github.com/rive-app/rive-wasm/commit/13ad28b502dad2809d05e5cca5a2722c69a5ffa8)

## [2.43.0](https://github.com/rive-app/rive-wasm/compare/2.42.2...2.43.0) - 2026-09-22

### Commits

- chore: tag 2.43.0 [`130f6f9`](https://github.com/rive-app/rive-wasm/commit/130f6f9d4698d8d2080a1c590a26aea9f04f89fe)
- chore(unreal): Unreal target IOS (#14291) 10821b0399 [`b566bd0`](https://github.com/rive-app/rive-wasm/commit/b566bd08f52196776f3dff40c48960b439a490fa)
- perf(scripting): build wamr without libc-wasi (#14305) 603235d269 [`360f298`](https://github.com/rive-app/rive-wasm/commit/360f298cb0da1f4ee97e74fc26fa2043fd271aa5)
- perf(runtime): cheaper advance for rigs with many hidden shapes (#14255) 6dcbf68a58 [`eea6643`](https://github.com/rive-app/rive-wasm/commit/eea664301d5ad6394a10f55d1cd44efc6f82e4b7)
- perf(runtime): measure intrinsic bounds without copying the path (#14304) f09c4e58ae [`90ab889`](https://github.com/rive-app/rive-wasm/commit/90ab889c54275345aad0370486876364582e4fe3)
- fix(rml, runtime): text cursor, RML draw-rule export, collapsed data binds (#14299) 14b3ecbd92 [`7ffea41`](https://github.com/rive-app/rive-wasm/commit/7ffea411f6dfe87a4f62878bd804e71d5f0f38f4)
- perf(runtime): measure shape bounds without copying the path (#14290) adbd04619a [`8ac01a7`](https://github.com/rive-app/rive-wasm/commit/8ac01a76503776090793024169eb8d3276b34962)
- feat(layout): add option to hug leaf objects unbounded (#14174) ccb1b42f73 [`6286634`](https://github.com/rive-app/rive-wasm/commit/6286634f339fb991e347a1122dfc9c609fdc16c1)
- fix(editor): release GPU memory when a file is closed (#14269) 4db1142ace [`094b085`](https://github.com/rive-app/rive-wasm/commit/094b085355c9157e1ef33463ff697b5ea3cb931d)
- chore(player): add ios support for player (#14259) f42ec65903 [`c22def8`](https://github.com/rive-app/rive-wasm/commit/c22def8730d110b94808da7e994ca9e037f7c6fb)
- fix(editor): fix scripted viewmodel wrapper cache (#14285) b66d9fd18b [`39cbd73`](https://github.com/rive-app/rive-wasm/commit/39cbd73b8d5a5e21f213d62d3ad7860e9d012054)
- fix: blend IK from the pose on its chain, not the bones' authored angles (#14284) 5e74739083 [`f07684c`](https://github.com/rive-app/rive-wasm/commit/f07684c24a495f1db514f45d9ed62580067c9e09)
- fix(ore): wait on prior reads before a vulkan pass clears its attachments (#14281) 1456fd234b [`f540c02`](https://github.com/rive-app/rive-wasm/commit/f540c027b372b04a1809a48ccb5ed7accdace92f)
- fix(unit_tests): keep command queue text input literals as char on msvc (#14282) 322307ae27 [`85d5806`](https://github.com/rive-app/rive-wasm/commit/85d5806bb925c6991519b5360d6fac847d9ae058)
- patch(js): Check focus state after focusNext/Previous() to see if Stop edge should continue to intercept tab navigation (#14272) 39618fb77a [`3661298`](https://github.com/rive-app/rive-wasm/commit/3661298f053964253aeb750e27c8201b094ae50e)
- patch(js): Soften language on Rive Event depreaction messaging and add warning suppression API (#14200) 9088f8e435 [`985d5f0`](https://github.com/rive-app/rive-wasm/commit/985d5f0785572ddcac776760987e25950c11daa9)
- chore(deps): clear the critical advisories in the tooling lockfiles (#14190) 08e8c3e446 [`6235f32`](https://github.com/rive-app/rive-wasm/commit/6235f32ef370b4b8f730dbef3819458a2dc2562e)
- feat(Cmdq): Add command queue keyboard and text input (#14244) 9b3f12db4a [`7972397`](https://github.com/rive-app/rive-wasm/commit/7972397b6751772e3345e670fc4d7b83adefe105)
- feat(scripting): tag drawables with custom properties and draw them modulated (#14267) 6997dee497 [`2e28735`](https://github.com/rive-app/rive-wasm/commit/2e28735f53fbfc85aaa9117e63c92a837bc7994e)
- fix(runtime): clockwise fills on bone bound paths (#14253) 691c7bb92a [`baa3f85`](https://github.com/rive-app/rive-wasm/commit/baa3f85c4ea1189350421c9fab3129f815c40e63)
- perf(scripting): pass assemblyscript strings to our host without encoding them first (#14266) 560c429cba [`bdac767`](https://github.com/rive-app/rive-wasm/commit/bdac76769f11844367c6ca16d1f03be16517a489)
- perf(scripting): cheaper host to script callbacks in our wasm lane (#14264) 2ff8df0a88 [`b5507c5`](https://github.com/rive-app/rive-wasm/commit/b5507c533b1c14427b689be7e4aae4fe7c642e53)
- fix(scripting): keep the return stack balanced in our aarch64 aot call stub (#14263) 29363baa3f [`7e03a14`](https://github.com/rive-app/rive-wasm/commit/7e03a14292c8a48ce8849cf2e86a61802b6fd367)
- fix(editor, runtime): map the system emoji font instead of copying it (#14250) f6747d8c64 [`2322df3`](https://github.com/rive-app/rive-wasm/commit/2322df394d3abcc9902e0ea9e35ed9982e1ecc8c)
- fix(deferred): hosts and sessions detach each other on death (#14258) c3430556ac [`4843e00`](https://github.com/rive-app/rive-wasm/commit/4843e0053db98844437df3962615393b0bb99d9a)
- fix(renderer): compile non-comparison depth-texture samples on D3D11/D3D12 (#14229) 0003188d2a [`711c891`](https://github.com/rive-app/rive-wasm/commit/711c891d64abe0241539aff8ae86ab97a4f9bfc6)
- feat(artemis): canvas content on artemis and the vulkan fixes it surfaced (#14213) 64a7992eb9 [`02a3872`](https://github.com/rive-app/rive-wasm/commit/02a387268b9b1ac8f71f0041ecb3cf3c6183ce09)
- fix(ore): render into non-zero mip levels (#14231) 4ddc185641 [`c11a800`](https://github.com/rive-app/rive-wasm/commit/c11a800d748af62caf891ebe1cae9fc83ff4808b)
- fix(runtime, editor): sentry crash fixes (#14246) 54c5b1a8b6 [`c0f5187`](https://github.com/rive-app/rive-wasm/commit/c0f51877ebda228ed443890ea3b45ddd684728b7)
- feat(Command Queue): Runtime messaging (#12621) 8ba396fe91 [`db13bc2`](https://github.com/rive-app/rive-wasm/commit/db13bc2a430aefa028e53ccfb14147b4a828098b)
- fix(editor, runtime): some sentry based crash fixes (#14228) 2a2d2132b0 [`7e6d031`](https://github.com/rive-app/rive-wasm/commit/7e6d0317074b0621865e6acde55d5f9b30267093)
- fix(runtime): free the script inputs a scripted interpolator owns (#14234) df53427c11 [`753b4a3`](https://github.com/rive-app/rive-wasm/commit/753b4a36dd67b06567437b96d8c8d4e1cf5d7578)
- chore(scripting): pin luau at rive_0_734_ice (#14225) 4939c6262f [`47a4c0c`](https://github.com/rive-app/rive-wasm/commit/47a4c0c8ade88bc1902158b09f937d1e96ee2c3e)
- fix(editor): some crash fixes (#14211) de3b0d317e [`4fbdec7`](https://github.com/rive-app/rive-wasm/commit/4fbdec73143203c272820467b67b92431a3e59bc)
- feat(text): select and copy across regular text objects (#14194) 737d347e26 [`069db04`](https://github.com/rive-app/rive-wasm/commit/069db04cfca78cb5c91c5f47c4fb58ed1bc222e4)
- feat(renderer): add inner/outer strokes to the Rive renderer (#14117) c5292843b7 [`1e9c47a`](https://github.com/rive-app/rive-wasm/commit/1e9c47aadb8c00ef638dfc546670858943baa708)

## [2.42.2](https://github.com/rive-app/rive-wasm/compare/2.42.1...2.42.2) - 2026-09-16

### Fixed

- fix(Cmdq): Suppress value callbacks for failed property reads (#14078) c09464b052 [`#470`](https://github.com/rive-app/rive-android/issues/470)

### Commits

- chore: tag 2.42.2 [`dc4d3a1`](https://github.com/rive-app/rive-wasm/commit/dc4d3a12a1927974f58a3a202bc6a7b47e8aa94c)
- feat(runtime): add command queue font data binding (#13405) 880afe5687 [`a047758`](https://github.com/rive-app/rive-wasm/commit/a0477589f5d0a979c5d3990d405d6b388332d68e)
- feat(editor,runtime): author-controlled word breaking on text (#14172) 1a54eafd1e [`501d2b2`](https://github.com/rive-app/rive-wasm/commit/501d2b24293dde300acf48a72782ece3077afe51)
- fix(ore): apply bound vertex buffers under the current pipeline, guard wasm draws (#14163) a30921151e [`c286917`](https://github.com/rive-app/rive-wasm/commit/c286917406d095930c08c4d741bb6e5d8b7aa134)
- fix(scroll): drag threshold for new scroll constraints, and no fling when content fits (#14165) f8a17aa43a [`ec29d1c`](https://github.com/rive-app/rive-wasm/commit/ec29d1ce5d299e9b759aaaeae31101e52ed84813)
- feat(wasm): os.date and runtime string.format for the assemblyscript library (#14162) 05a3b72fe9 [`d57ba41`](https://github.com/rive-app/rive-wasm/commit/d57ba418bf4ba539079bac096236073761060a1f)
- perf(renderer): Single exit from unpack_tessellated_path_vertex() (#14141) ce124a773e [`02b7c7f`](https://github.com/rive-app/rive-wasm/commit/02b7c7f40279d819a9cae7d4d882a34dc58d1550)
- feat(renderer) : Add additive blending (#14051) 77a122fbb0 [`f66fb86`](https://github.com/rive-app/rive-wasm/commit/f66fb864e87ee1c09e3139c1b38eb78b8e3b5d0a)
- Nnnnn improve load performance (#14149) 1d51731ef0 [`efb4583`](https://github.com/rive-app/rive-wasm/commit/efb4583e6339ccebef0b13b2daf18167375f67c0)
- fix(editor,runtime,cli) (#14151) 1d567b30ab [`a26ceb6`](https://github.com/rive-app/rive-wasm/commit/a26ceb62261e3ba1cbd0e9de581b8f66fe5456ac)
- feat(wasm): audio and node data surface for assemblyscript scripts (#14153) 0050835bb9 [`680b106`](https://github.com/rive-app/rive-wasm/commit/680b10667c8424410c6bb8204bf6f20a7cea0d12)
- Rive CLI: rigging diagnostics (named verify errors, decoded inspect, two runtime crash fixes) (#14137) 2e25993fe5 [`b6595cc`](https://github.com/rive-app/rive-wasm/commit/b6595ccc9fc74219233bb39b08168d7c8c7fba29)
- fix(command-queue): preserve parent listener when releasing list children (#14138) cf297a3880 [`2586270`](https://github.com/rive-app/rive-wasm/commit/258627051ca4de3691a229962d34d47df599acbc)
- fix(cli): rml and cli fixes (#14133) 0a79ccbd4f [`f78d12c`](https://github.com/rive-app/rive-wasm/commit/f78d12c44c985b17830d26b5e796d45f0d141ed4)
- feat(cli): improvements to keyboard input and focus (#14129) 10e8c5874e [`658e751`](https://github.com/rive-app/rive-wasm/commit/658e7519cfce3a1ad369cbb0462c58845be6b67b)
- perf(runtime): stop DependencySorter copying and shifting per component (#14130) 3eb9df63bc [`f9b6869`](https://github.com/rive-app/rive-wasm/commit/f9b6869fe22d127e0ea62ac57d3fb0ee5f68e290)
- fix(runtime,recorder): stop artboard audio when no engine is assigned (#14107) e0f985d128 [`735ad4f`](https://github.com/rive-app/rive-wasm/commit/735ad4f68b209e0f910ba6843668e19f19e7baab)
- feat(text): unicode line breaking (#14113) 2432604068 [`668d256`](https://github.com/rive-app/rive-wasm/commit/668d2566f1c9006d3a0d227da613428935759c2d)
- feat(renderer): Add ability to clip against stroked paths (#14090) cbcf536e4c [`e44a148`](https://github.com/rive-app/rive-wasm/commit/e44a148bc9cca9879486852ce5b718693b6504f0)
- Chore(Renderer): Hybrid premult (#13969) 789960dd5a [`a198298`](https://github.com/rive-app/rive-wasm/commit/a1982981ea651481a297217c308f7ba5e6e52b56)
- Nnnnn cache components as bitmap (#13778) 121398eae3 [`c2b2632`](https://github.com/rive-app/rive-wasm/commit/c2b26325faeff519635b5727ebda870d7137bf71)
- feat(image paint and transition protocol) (#13763) 7219a2d76e [`67a4445`](https://github.com/rive-app/rive-wasm/commit/67a44454b0a39477cb90dcfb59a2c8c50845d51a)
- fix(wasm): request a major collection on handle growth before warning (#14097) 37a6d9cb68 [`820bed6`](https://github.com/rive-app/rive-wasm/commit/820bed63c00c5e9f02ee2a6e934da11edf2e4000)
- fix(ore): clear instead of load on a never written vulkan texture (#14087) 2d96efeede [`661dbaa`](https://github.com/rive-app/rive-wasm/commit/661dbaa9a470b7bdfd682a0ac2c06aa1cec1183c)
- feat(evi,cli): Integrated macOS title bar with native traffic lights (#14086) aa4c17a6cf [`4eca41e`](https://github.com/rive-app/rive-wasm/commit/4eca41e5e4fa27bd0c6e37d0112f86877b214186)
- fix(ore): keep vulkan depth test on for always compare writes (#14089) 554ba2e7e2 [`149f254`](https://github.com/rive-app/rive-wasm/commit/149f2547d6e0e8210294267b8637f60b25cebd2a)
- cleanup(renderer): Delete NEVER_GENERATE_PREMULTIPLIED_PAINT_COLORS (#14085) 3f8420dbaf [`0b82e2a`](https://github.com/rive-app/rive-wasm/commit/0b82e2aacc062a95567f60cf7f7c87189d669941)

## [2.42.1](https://github.com/rive-app/rive-wasm/compare/2.42.0...2.42.1) - 2026-09-10

### Commits

- chore: tag 2.42.1 [`d1e45a0`](https://github.com/rive-app/rive-wasm/commit/d1e45a0a3b8f7355b8f0b768acdeef2b80892534)
- fix(text): measure a fitFontSize text at its fitted size (#14074) 2505c4bb9c [`e0bfcec`](https://github.com/rive-app/rive-wasm/commit/e0bfcec3ccd0f1dee01686776da68f439a95cbfa)
- feat(cli): debug AssemblyScript scripts in the preview (#14047) c5874e1044 [`8209048`](https://github.com/rive-app/rive-wasm/commit/82090488b215f5c12114a65b20c8d4bbebf78837)
- fix(renderer): render GL canvas targets top down (#14059) acc1e5016d [`b7d181c`](https://github.com/rive-app/rive-wasm/commit/b7d181c378d1953db952c6525561723328b1a25c)
- feat(renderer): Implement "msaa1" modes (#13964) 131951d4d4 [`9d87919`](https://github.com/rive-app/rive-wasm/commit/9d8791973d7b0c2021683393a629122dbe6a8153)
- fix(cli): Fix crash and pointer positions in Windows viewer (#14070) 2c4d9a91a2 [`d6d223d`](https://github.com/rive-app/rive-wasm/commit/d6d223db1719140e35a4c942970af37cc14f3610)
- fix(renderer): Fix assert with dynamic state enabled (#14058) f9b508d875 [`f97bc10`](https://github.com/rive-app/rive-wasm/commit/f97bc10f131fda5e9301bae1f4fbd9b30661eeee)
- chore(runtime): Add [[nodiscard]] to some AABB functions (#14035) 2b02c3bacb [`fac9748`](https://github.com/rive-app/rive-wasm/commit/fac97480c94e822afaffc5025e01de433ffd96e5)
- Check golds refactor (#13965) 0173b0daa6 [`f8e6e5b`](https://github.com/rive-app/rive-wasm/commit/f8e6e5bf6d3e96efa66f1344942e339aa3d0f33e)
- feat(scripting): wasm scripting and prelinked aot for artemis (#13876) 17390ee227 [`338cd25`](https://github.com/rive-app/rive-wasm/commit/338cd250ad2b150f6e91cd9c40852d8d0ea591a0)
- fix(ore): reject a uniform buffer shorter than the shader's block (#14044) dc8aa9cbcc [`6c96b4b`](https://github.com/rive-app/rive-wasm/commit/6c96b4b918a6801c2252aae98b4ce2321642e28e)
- feat(cli): luau script debugger for vs code (#14017) 5ceb65b029 [`2633afa`](https://github.com/rive-app/rive-wasm/commit/2633afafc89d59c769161704bb163e428a8d33d5)
- fix(web): write decoded image pixels through wasmMemory (#14036) 67ea382322 [`2fa8b14`](https://github.com/rive-app/rive-wasm/commit/2fa8b140732f9d86edfe2087ebb64aad6fcb4e73)
- feat(data): bind view model instance values in lists (#13998) 43d66a1b34 [`e5cd8df`](https://github.com/rive-app/rive-wasm/commit/e5cd8dfcd4c745b7eb40f01fa9c9737b03c7a1bd)
- feat(wasm): 2d canvas for the assemblyscript library (#14003) 08a4ca3bb9 [`ece4e3b`](https://github.com/rive-app/rive-wasm/commit/ece4e3bbe5c629dc256c0dd7bffa433d05ac8a1f)
- feat(cli): semantics authoring support (#13944) c343828fbe [`5d6ba49`](https://github.com/rive-app/rive-wasm/commit/5d6ba49123f149d46f848359efadcd1559eda000)
- feat(ore): nestable script render passes (#14001) 5e4ad7e34e [`4a81d38`](https://github.com/rive-app/rive-wasm/commit/4a81d38af5e39a59f3d8fd81d8c3a281c9c5f888)
- fix(runtime): reclaim only the canvas frames and render pass a script… (#13996) f5f2a5c824 [`52045f2`](https://github.com/rive-app/rive-wasm/commit/52045f2e07de769797d435b88ea286bdcf1af17c)
- fix(runtime): hold one data context per DataBindContainer (#13929) a8b09b6b40 [`d1b1a94`](https://github.com/rive-app/rive-wasm/commit/d1b1a941a4f3c4b9b63ae3f3d4ae60e68717c5ed)
- feat(editor): text input playback capture + layout-aware placement (#13972) 15c001515b [`09f94d1`](https://github.com/rive-app/rive-wasm/commit/09f94d1e83e5ab45b67312dac4f757dbc106af70)
- feat(text): select all on keyboard focus and selectAllOnFocus (#13997) 4b89f3eea6 [`f7bd3bb`](https://github.com/rive-app/rive-wasm/commit/f7bd3bb174458cc8b3c7b570c2c80401310e650b)
- feat(scripting): @input artboard and view model kinds typed by class, with @input("name") renames (#13993) dd77cc28cf [`25480fa`](https://github.com/rive-app/rive-wasm/commit/25480fad31769f41ed07117de5d22a0a2933dbcf)
- feat(scripting): assemblyscript rive library with artboard, data binding, paint, path and events (#13992) 2d863a5854 [`bf472b0`](https://github.com/rive-app/rive-wasm/commit/bf472b0b6b833b0eb8d99b1c09a48ada05c1af9d)
- feat(scripting): pin the debug tier so sync-o0 boots stay on -O0 (#13978) f7fd4b5d04 [`36fa02e`](https://github.com/rive-app/rive-wasm/commit/36fa02e8c269288c423d2b90143aefa6176297ec)
- feat(scripting): sync aot boot compiles at load instead of running interp (#13976) ef43b97105 [`2021d5b`](https://github.com/rive-app/rive-wasm/commit/2021d5bfbe7c65405c8f5e0832c7e899a2f14c1f)
- perf(renderer): Compile out atomic shaders on android (#13985) 9092512ab0 [`a7059b3`](https://github.com/rive-app/rive-wasm/commit/a7059b3777c9e18cb24f001d13418b029a38c1bf)
- fix(runtime): stop layouts reading uninitialized interpolator pointers (#13970) a87af1c977 [`f63ef94`](https://github.com/rive-app/rive-wasm/commit/f63ef94e5adcd03528e656594b2ef8314a7b4b99)
- feat: Add fit to parent layout toggle on NestedArtboardLeaf (#13977) e46ec77959 [`7ba3daa`](https://github.com/rive-app/rive-wasm/commit/7ba3daa394d01ddfd0eb8f3a9fe3c033f09c7fb3)
- fix(scripting): boot wamrc artifacts of vm_host, compile the ladder from pristine bytes (#13958) 87109f7956 [`c099f23`](https://github.com/rive-app/rive-wasm/commit/c099f23dcf3fed1221a5becb49fed77297650c82)
- fix(scripting): reserve x18 in wamrc artifacts for apple and windows aarch64 (#13956) b7a396a8da [`f9266b7`](https://github.com/rive-app/rive-wasm/commit/f9266b73ecab813191448570549a1634a6092af1)
- feat(flutter): first-class semantics opt-in and stability fixes (#13892) 9311d9445b [`f8f2356`](https://github.com/rive-app/rive-wasm/commit/f8f2356aa9637d2d7b450a20151d0edc8febb93c)
- fix(renderer): Reset the GL color mask in Ore before clearing (#13893) b33e0ef17d [`9ccb099`](https://github.com/rive-app/rive-wasm/commit/9ccb0996cc52a316e22cd8994efa7b48d8d57203)
- fix(renderer): Get stroke/feathered paths working with image paint in atomic mode (#13952) 1d33b08f44 [`2b05ff1`](https://github.com/rive-app/rive-wasm/commit/2b05ff1805f39ab66b855fc47143c75027b31250)
- feat(Android): Synchronous deferred rendering with GPU canvas (#13442) 622f60fe50 [`c23e701`](https://github.com/rive-app/rive-wasm/commit/c23e7014fa698f02c88bc91a6454a79cf14afc60)
- fix(renderer): Add partial support for image paint to atomic mode (#13907) 601805c212 [`ff32fb9`](https://github.com/rive-app/rive-wasm/commit/ff32fb943c046ab322afac9cb9cbe26ade6457af)
- feat(cli): watermark .riv exports with a bundled pre-roll artboard (#13930) 3162948820 [`2b12be1`](https://github.com/rive-app/rive-wasm/commit/2b12be19dfd99d79700063085dc693a2a7f3875c)
- feat(command-queue): apply global asset changes to all loaded files (#12954) cfd611f559 [`b9f5fc5`](https://github.com/rive-app/rive-wasm/commit/b9f5fc571ddec39bff44dcf3495c7b57b5c4e801)
- fix(runtime): read the header file id at full 64 bit width (#13900) 11ef1543e1 [`0dbd927`](https://github.com/rive-app/rive-wasm/commit/0dbd927357de82eabda4fb141cc0d15e74920927)
- perf(runtime): shrink StateMachineLayerInstance and LinearAnimationInstance (#13894) 51f34f0bfb [`c476c8f`](https://github.com/rive-app/rive-wasm/commit/c476c8f0de5ac64b11dc5826780e8c67bffd738d)
- chore(goldens): gate --deferred on RIVE_CANVAS, not scripting (#13902) ec359aee6a [`584654d`](https://github.com/rive-app/rive-wasm/commit/584654d17f628fdc4b8a1b718b413c12cc3866f1)
- feat(Renderer): Allow GMs in testing to use Uber shader or not (#13626) f0c2d52b31 [`3077c32`](https://github.com/rive-app/rive-wasm/commit/3077c32fcbee6665e27b9f96352fa7438c6ad5e5)

## [2.42.0](https://github.com/rive-app/rive-wasm/compare/2.41.1...2.42.0) - 2026-09-02

### Commits

- chore: tag 2.42.0 [`9290fb8`](https://github.com/rive-app/rive-wasm/commit/9290fb809aabb9580148854aaae17db4a4fc95eb)
- feat(wasm): synchronous deferred rendering for webgl2 and canvas2d (#13450) ad527a507e [`cb8b0d6`](https://github.com/rive-app/rive-wasm/commit/cb8b0d6a679746c77e33bee3f47a0fb749e25b9c)

## [2.41.1](https://github.com/rive-app/rive-wasm/compare/2.41.0...2.41.1) - 2026-09-01

### Commits

- chore: tag 2.41.1 [`0c5af63`](https://github.com/rive-app/rive-wasm/commit/0c5af63634a5267a740417c662b17d1132e319dc)
- chore(vulkan): Add Vulkan frame sync coordinator (#13058) bcdfe4fe5f [`4ebb27c`](https://github.com/rive-app/rive-wasm/commit/4ebb27c8e39c5e21210f1e60b13d3d56f2c9f104)
- feat(runtime): report successful view model instance lookups (#13875) 1c69c3de41 [`3526380`](https://github.com/rive-app/rive-wasm/commit/35263808eefb5597262adfeccd765cd0aac8bdfe)
- feat(runtime): gate the wasm tier ladder behind tools builds (#13882) 314202c0f2 [`9dd2e46`](https://github.com/rive-app/rive-wasm/commit/9dd2e46c649f06632ab9a9330b78e2cead857a1e)
- fix(runtime): keep pre-7.3 files on the legacy text sizing path (#13886) 9fe2b415a7 [`8bfc506`](https://github.com/rive-app/rive-wasm/commit/8bfc506c09acb94dfef4957e07f5af09b2c8364f)
- chore(renderer): split ImageDrawInstance (#13746) 636e181568 [`324d9b8`](https://github.com/rive-app/rive-wasm/commit/324d9b81f1978b864224e270807da1768859106f)
- feat(scripting): frame generational collector for wasm scripts (#13869) 0613f5b262 [`2676b15`](https://github.com/rive-app/rive-wasm/commit/2676b154db7a7150954638f10bf24aed49257dcf)
- chore(editor): add some small features and improvements (#13887) 6066a2edc0 [`1afe46c`](https://github.com/rive-app/rive-wasm/commit/1afe46c8a6ce416460048ffc2651736ee60362ef)
- test(layout): add a generated layout conformance matrix (#13870) c3f33e5c04 [`d69a6e4`](https://github.com/rive-app/rive-wasm/commit/d69a6e40fc01e25899119a3b9a1783d67a911d92)
- feat(rive-cli): build and run on windows (#13880) 95154f6907 [`be2d3a6`](https://github.com/rive-app/rive-wasm/commit/be2d3a6369b193f18b53b6db961e2b9b0a36ccdb)
- fix(runtime): keep focus on a leaf as visibility changes (#13848) b261e90067 [`7e123e5`](https://github.com/rive-app/rive-wasm/commit/7e123e5520f8c7df847f4c6126e4daf02392e878)
- fix: Stop a constraint discarding a nested artboard's origin (#13855) c2dd421f6a [`fe23264`](https://github.com/rive-app/rive-wasm/commit/fe23264e1faa9833140532473a9b2d6789a0cdce)
- feat(scripting): layout resize and surface scale for assemblyscript protocols (#13849) f239d55c5c [`a004be9`](https://github.com/rive-app/rive-wasm/commit/a004be9bf1ac6d968040e961b2bcef448ade0dc7)
- feat(unreal): Artemis 2 framebuffer fetch support (#13838) b40bf7760e [`41c6fcb`](https://github.com/rive-app/rive-wasm/commit/41c6fcb6eace7a92711fd678fb127f3cb64d482d)
- fix(editor_native): render coop files faithfully on the native editor stage (#13829) f1ca57510e [`d9bfc83`](https://github.com/rive-app/rive-wasm/commit/d9bfc83e0c77c986188f8745434bf51cd66c162f)
- fix(renderer): Work around Adreno 530 driver bugs (#13833) 71e9c6a055 [`d898ce9`](https://github.com/rive-app/rive-wasm/commit/d898ce95a0563f03d46b85046a401ddb172f3775)
- feat(Android): Accessibility semantics (#13783) ef32137d74 [`e4a804a`](https://github.com/rive-app/rive-wasm/commit/e4a804aafb58da8e9ed7542db76213b5c4893b36)
- fix(runtime): own the FocusManager on the artboard, not the state machine (#13830) ce1fc479e8 [`dd2ee9b`](https://github.com/rive-app/rive-wasm/commit/dd2ee9bf81f560db97fd6fde93bd642accbbdb9c)
- feat(apple): add opt-in gpu canvas support to the Concurrency API (#13676) 7924855ea3 [`b0091dd`](https://github.com/rive-app/rive-wasm/commit/b0091dd86124e4a7cbeb83a2657e24fbdb55ab04)
- fix(rive-cli): drain autoreleased drawables on the deferred render thread (#13818) 25bbf3ee6a [`f134043`](https://github.com/rive-app/rive-wasm/commit/f1340438790915c9ac3e8327f7c2e6c28000664c)
- fix(js): Parse checked semantic state as a single value, not 2 independent bit flags (#13814) 3ac56c1897 [`e0f47b8`](https://github.com/rive-app/rive-wasm/commit/e0f47b87ce9f48ede0c980a8f0e3604ac26b6e21)
- feat(Runtime): Add GMs for SVG renderer (#13647) 83e416ed15 [`630af62`](https://github.com/rive-app/rive-wasm/commit/630af6279d0791e393117c91cb0b9e178786c01d)
- feat(text_input): obscured mode for password entry (#13785) e53cfbe655 [`1d5ca37`](https://github.com/rive-app/rive-wasm/commit/1d5ca37c25c625b6e5523a18737223b4d5bdd53f)
- refactor(renderer): Rename InterlockMode::msaa -&gt; depthStencil (#13807) c0abfa2ee7 [`0f3e19d`](https://github.com/rive-app/rive-wasm/commit/0f3e19d519b863f21ae97ffb5daff6202797d848)
- feat(command-queue): add focus traversal (#13501) 42c3f6efef [`e9704ae`](https://github.com/rive-app/rive-wasm/commit/e9704ae39743ba8948086b426065bbe7b5075894)
- chore(semantic): make semantic check state bindable (#13804) 40c1d72941 [`d3b6882`](https://github.com/rive-app/rive-wasm/commit/d3b688208665ae5140936ba42e1f919842aaf157)
- chore(renderer): Eliminate redundant set entries in minify.py (#13790) 6fd7b5d78f [`cafa3d5`](https://github.com/rive-app/rive-wasm/commit/cafa3d5fee5c535e3272aec9db32952f9bf17c3b)
- feat(gl): Implement dynamic state on GL (#13779) 1bde1cb854 [`1db098a`](https://github.com/rive-app/rive-wasm/commit/1db098a753fea7d0572910472653f92c12342947)
- fix(runtime): high surrogate calculation for SMP chars in UTF::ToUTF16 (#13789) 6d8968a21d [`5a1151e`](https://github.com/rive-app/rive-wasm/commit/5a1151e72317b55f344eedbdad8f7dcdb5ac6817)
- feat(runtime): Add GMs for canvas 2D (#13571) 416c5f2ae2 [`aa9ae94`](https://github.com/rive-app/rive-wasm/commit/aa9ae94704c4cfbc736781812991c6222cc3a524)

## [2.41.0](https://github.com/rive-app/rive-wasm/compare/2.40.1...2.41.0) - 2026-08-26

### Commits

- chore: tag 2.41.0 [`f659d18`](https://github.com/rive-app/rive-wasm/commit/f659d18bd86e2e2c11dc22f95d72ff5300505337)
- perf(ore): lend scratch FBO/VAO to GL render passes instead of minting per pass (#13757) aa6d454839 [`6de63f3`](https://github.com/rive-app/rive-wasm/commit/6de63f3c400c8f2262b243d96ac2c375e0b01e9c)
- feat(text input): add more text input properties (#13761) ed7059fc0b [`8bf8d50`](https://github.com/rive-app/rive-wasm/commit/8bf8d5032b0d05cae8d700cd7dad0f609a8210a5)
- fix: Fix forward declare use issue for ore::context (#13737) 6debf52e7d [`d611b67`](https://github.com/rive-app/rive-wasm/commit/d611b67791c43ab282e3cc1f58ec36a920347d91)
- bug: check for animator before running animator.stop (#13775) 7be51ecfb7 [`40c222b`](https://github.com/rive-app/rive-wasm/commit/40c222bf6666b7e189b755c1f87e40dcb0c059d2)
- Revert "bug: check for animator before running animator.stop (#378)" [`a0fe814`](https://github.com/rive-app/rive-wasm/commit/a0fe814ba4b2b3b4425d085d3b437fc1a815e320)
- perf(runtime): shrink StateMachineInstance and DataBindContainer (#13697) d13f76fdc4 [`f418733`](https://github.com/rive-app/rive-wasm/commit/f4187333958f67d474f91ed6fb03750d14d7d48b)
- feat(scripting_workspace): rasc format, definitions, tests protocol and in-memory bake (#13701) daa3a2ec88 [`5aaa322`](https://github.com/rive-app/rive-wasm/commit/5aaa3222c68fda42a4b8c2c9560936c14862314e)
- chore: Address layout consistency items (#13692) 1da7f74c5b [`6a51373`](https://github.com/rive-app/rive-wasm/commit/6a51373304f5d64c28a856ac0c04edfd563b22e2)
- fix(focus): stop a destroyed FocusData leaving a live node in the foc… (#13678) f663d597cb [`65d42ea`](https://github.com/rive-app/rive-wasm/commit/65d42eaaaabc8d158561d52308b33f36c00d6d4c)
- feat(scripting): arena-epoch reaping of wasm module handles (#13698) 554ba71bef [`367507c`](https://github.com/rive-app/rive-wasm/commit/367507c82c0a789b2d63b5ca5b3040022572bacc)
- fix: Honor a nested artboard's fill/hug inside grid/stack layouts (#13685) b6eba932c6 [`978d9e5`](https://github.com/rive-app/rive-wasm/commit/978d9e58819b0c7b0a34ee0d78d4b28cc31fa47b)
- refactor(rasc): move rasc under one package so its downstream ci mirrors from mono (#13671) d8604cbf13 [`070991d`](https://github.com/rive-app/rive-wasm/commit/070991df28c1e0ca3cfab10b35d89cb47da15713)
- fix(unreal): raster order mode fix. (#13658) 56da77ec1c [`48ad4e8`](https://github.com/rive-app/rive-wasm/commit/48ad4e83e6a4c007469b104f146ca62ce81939d2)
- feat(scripting): wasm script execution lane (#13595) e6598b59db [`c91898d`](https://github.com/rive-app/rive-wasm/commit/c91898d8a0bcb24dc19e0a1c16a0d15cff0e563a)
- fix: Layouts propagate size down to solo children (#13656) 2f12e4ae15 [`7d62219`](https://github.com/rive-app/rive-wasm/commit/7d622192b2d62076343073ff7fb361c7764bd04f)
- fix(ore): let a pipeline take its vertex and fragment from different shader files (#13646) a156d37294 [`a1dd79a`](https://github.com/rive-app/rive-wasm/commit/a1dd79a512675ef31d388685915fe67057b0027c)

## [2.40.1](https://github.com/rive-app/rive-wasm/compare/2.40.0...2.40.1) - 2026-08-20

### Commits

- chore: tag 2.40.1 [`3a0405f`](https://github.com/rive-app/rive-wasm/commit/3a0405f262eb24e875e2bca7b4609bb086a8e4f6)
- fix(renderer): Include ubershaders for dynamic-state DrawTypes (#13619) 3a60a0f69d [`d1fa312`](https://github.com/rive-app/rive-wasm/commit/d1fa31259e16151742eb6ca42cc730dff4754d60)
- fix(focus): gamepad input fixes (#13649) 3de152d473 [`d344aab`](https://github.com/rive-app/rive-wasm/commit/d344aab78d7a9eff41c7cf2bbc851743c0227dda)
- feat(Android): Asset manifest (#13651) 688b6ed4a0 [`3c2b373`](https://github.com/rive-app/rive-wasm/commit/3c2b373a7b656b5ae9e4d3fe62926a5988097a68)
- chore(runtime): shrink LayoutComponent per-instance memory (#13565) e776cb3cc5 [`7f290ad`](https://github.com/rive-app/rive-wasm/commit/7f290adee5a304101929d1e590f64a17e49ec32b)
- feat(editor): clipboard copy/cut/paste in Rive-based artboard header (#13641) a8f3a6828c [`9269da0`](https://github.com/rive-app/rive-wasm/commit/9269da02ba9bd177cac3e84a2d76e255714b64a1)
- fix(gms): build the canvas dag gms without scripting (#13643) c3bd820e64 [`192f6d5`](https://github.com/rive-app/rive-wasm/commit/192f6d58c8d4dcf672c451d2412700c4131d17f1)
- fix(runtime): rehome semantics when a data-bound nested artboard swaps (#13633) 16f53812e8 [`d6f091e`](https://github.com/rive-app/rive-wasm/commit/d6f091ea0118ff1fc3655de70f711cefd5056e21)
- chore(editor): Enable layout transforms (#13632) 6369d54dc7 [`eae6857`](https://github.com/rive-app/rive-wasm/commit/eae68571f64405f71adbf9f6bab9949035a95a33)
- fix(js): blur Rive focus on Rive domain blur. Ensure internal Rive cleared focus allows DOM to move on (#13615) dd7a165c5b [`f4489af`](https://github.com/rive-app/rive-wasm/commit/f4489af93737718bd133b8b70a8d921fea1bf85c)
- feat(deferred): allocate canvas backings at replay, not at record (#13604) 610f9a3366 [`765aae8`](https://github.com/rive-app/rive-wasm/commit/765aae8e0959fc93be079deeea141bdaa30f83cb)
- fix(scripting): route the device off the import factory, not the command server's (#13605) 7e613062a0 [`e2a0126`](https://github.com/rive-app/rive-wasm/commit/e2a0126a4bb541fb1215ba1d7e1c0e8045b72a41)
- fix(text): make feather work on text style backgrounds (#13611) 54fe0949ab [`7d210ee`](https://github.com/rive-app/rive-wasm/commit/7d210eee695ba1e9fe4a1707abc3a8d3b3250683)
- feat(unreal): initial deferred renderer support (#13602) e7b57f6bad [`6fe3c6e`](https://github.com/rive-app/rive-wasm/commit/6fe3c6ee1db8b2a071c97b16b02ddbb692a207ba)
- refactor(unreal) msaa mode for android with engine patches for performance (#13527) 3026fa99a0 [`9ef71a7`](https://github.com/rive-app/rive-wasm/commit/9ef71a7e6f6f92c8a3df7f2060da563a9cf5b259)
- fix(renderer): fail Vulkan init gracefully instead of aborting (#13546) edc6b5c78c [`82480d0`](https://github.com/rive-app/rive-wasm/commit/82480d03629174986239b45692b14adfaca6e447)
- fix(unreal): Unreal random fixes (#13593) 54b48a70ae [`e9c4e93`](https://github.com/rive-app/rive-wasm/commit/e9c4e93e2bd564754a791e6d5cec66d1572008dd)
- fix: Grid, core int type fixes (#13580) 584f66bc95 [`49a04f7`](https://github.com/rive-app/rive-wasm/commit/49a04f7812ba7c5ad3ddb29dced9948b4facb8b4)
- fix(runtime): resolve data-bound keyframe values on all playback paths (#13579) f997139aa3 [`87d5ca5`](https://github.com/rive-app/rive-wasm/commit/87d5ca5dcc0eca109d3e7bd99689e3ec06b0cd1e)
- chore(text): scale font attributes with fitFontSize (#13572) 77e027c061 [`76229e9`](https://github.com/rive-app/rive-wasm/commit/76229e9420e934b730215ce9ceebb628f9088ff7)
- feat(ore): bake bind group layout identity into the shader sidecar (#13577) 4d73f37a3d [`5c7337c`](https://github.com/rive-app/rive-wasm/commit/5c7337c20643da5eeeecf429f86f9167791a8e22)
- refactor(ore): derive bind group layouts from shaders at the ore layer (#13566) d93e7c98b2 [`f600f75`](https://github.com/rive-app/rive-wasm/commit/f600f75ada71ab05924034330f29a7c4f97b2314)
- chore: rev luau to rive_0_734 (#13561) ba609f1a74 [`816a04b`](https://github.com/rive-app/rive-wasm/commit/816a04ba2e99e5380720843506b68c096e259ec2)
- perf(runtime): write layout styles into the yoga node directly (#13438) 976a024a33 [`74feed4`](https://github.com/rive-app/rive-wasm/commit/74feed4358f5938030480a53f35475f3f971f175)
- fix(web): build every heap view from wasmMemory (#13574) 0490b73a17 [`97bbe87`](https://github.com/rive-app/rive-wasm/commit/97bbe87c7de95c1a3b78066ac33b30a243a253dd)
- chore(renderer): Update GrTriangulator to skia:fee7272f5b (#13570) 16992a5769 [`d76c03a`](https://github.com/rive-app/rive-wasm/commit/d76c03a6d4436afd6e6de262fe1006e78a758b9c)
- feat(renderer): Implement interior triangulation for MSAA (#13535) 4e97bffbd8 [`836336b`](https://github.com/rive-app/rive-wasm/commit/836336ba89334f35a5c000858b1a4456dca5d538)
- chore(viewer): add support for recording an interaction session with … (#13551) a764fff4f6 [`8ae4a44`](https://github.com/rive-app/rive-wasm/commit/8ae4a449c66f6de79d0c4abef17472c6bc9c8b35)
- fix(Android): Silently handle other asset classes (#13462) cde6977172 [`f7624d9`](https://github.com/rive-app/rive-wasm/commit/f7624d985e2f3fb6395f331875c6ed63dae4663b)

## [2.40.0](https://github.com/rive-app/rive-wasm/compare/2.39.2...2.40.0) - 2026-08-14

### Commits

- chore: tag 2.40.0 [`8143708`](https://github.com/rive-app/rive-wasm/commit/814370888ce77cdcef54ad8b1deac87770469844)
- fix(deferred): construct the path geometry test session from caps (#13553) ee809ba7f0 [`1e93918`](https://github.com/rive-app/rive-wasm/commit/1e9391880df1d501b98d165d2db89284025462eb)
- fix(renderer): drop empty segments from recorded and scripted geometry (#13550) bd16ad7c56 [`79c696a`](https://github.com/rive-app/rive-wasm/commit/79c696a6cae99e936fc31b0e9778a01850ca8245)
- refactor(deferred): caps are the only way to construct a session (#13547) 7c5552a159 [`b5d2e79`](https://github.com/rive-app/rive-wasm/commit/b5d2e79d3b49cd1f9f86f62542c602cfb1ac855b)
- feat(scripting): report shader bake failures in the problems panel, and rev naga to 30 (#13517) 6be5324af7 [`d1cc807`](https://github.com/rive-app/rive-wasm/commit/d1cc8072a97550c39092775beab5bac678694902)
- fix(editor): focus brackets track the focused element through host-side motion (#13531) 20a1155662 [`f75baf1`](https://github.com/rive-app/rive-wasm/commit/f75baf154e49267f807197b892464797cf75a622)
- feat(editor): interpolatable color channels with bitmask passthroughs (#13532) 2e258b0fcb [`138380a`](https://github.com/rive-app/rive-wasm/commit/138380a7e076fb18a2f49e42865c56bf7cf310da)
- chore(build): Bump the build_rive.sh emsdk version to 4.0.23 (#13536) 002824f2d3 [`16af7fe`](https://github.com/rive-app/rive-wasm/commit/16af7fe78ecdf64f56231ac139c40be2e07aa7ce)
- refactor(deferred): carry replay device caps as data, recording never holds the device (#13537) a51af172cb [`3d693b6`](https://github.com/rive-app/rive-wasm/commit/3d693b68e610e94b5c27cf9da14e18e77182eb71)
- feat(js): bump emscripten to 4.0.23 and add -Os linker optimization (#13375) 1588036da0 [`f8c9b7e`](https://github.com/rive-app/rive-wasm/commit/f8c9b7e084bc566151e5a68cd928385239499deb)
- fix: Proper handling of components and artboard lists in layout stack (#13519) 26581e759f [`3e74f1e`](https://github.com/rive-app/rive-wasm/commit/3e74f1e564167222155fa2c22f2384d281e952fa)
- fix(ore): apply gl sampler state to the units the shader actually samples from (#13498) 0bcde60fa2 [`6433998`](https://github.com/rive-app/rive-wasm/commit/6433998b93f948af924b2f9c44bf22d38352c974)
- feat: Add support for layout translation offset & compat with all constraints (#13418) 504b4ece0d [`d592fe2`](https://github.com/rive-app/rive-wasm/commit/d592fe24f7ba94679203984e98b65489f6acbc97)
- chore: refactor deferred host layer for the runtimes, and a deferred player (#13439) 0683749ce0 [`8823f1d`](https://github.com/rive-app/rive-wasm/commit/8823f1d90f2d8f1e30190bb4f7f147d08edce289)
- feature(rive-cli): the Rive command line tool (#13112) 098135fb37 [`7622351`](https://github.com/rive-app/rive-wasm/commit/76223514558c40612f81d4c2dbb8ae2b75a61799)
- feat(renderer): Begin adding image to RenderPaint (#13337) cea8da5875 [`8a6eb82`](https://github.com/rive-app/rive-wasm/commit/8a6eb820a45aca89b00ea2973a77f90c36451636)
- feature: image sampler filter and wrap options on assets and image nodes (#13428) f192e02d5f [`0c7fd07`](https://github.com/rive-app/rive-wasm/commit/0c7fd07058d738e5308dcf7f2a2118ad024e58cf)
- chore(runtime): store rarely-set Core properties in lazy sidecars (#13415) 586ddfa997 [`feef73d`](https://github.com/rive-app/rive-wasm/commit/feef73dec11c342ef16ba590d2002c8212c32f6b)
- feat(runtime and editor): expose global view models to Lua scripts (#13420) 37b731d146 [`9df9cf8`](https://github.com/rive-app/rive-wasm/commit/9df9cf897709e1c0cdee174c74b2d02a6f1e1862)
- chore: Reset legacy layout transforms (#13400) 6dec243962 [`4bd0cec`](https://github.com/rive-app/rive-wasm/commit/4bd0cec46ca3b8a8964e6a885284c40ffff02474)
- refactor(gms): Testing framework reactor (#13371) b1e4c061ec [`30423ff`](https://github.com/rive-app/rive-wasm/commit/30423ff927819f42d4fffdfa9d74dd21ec0287bc)
- chore(ci): count gms runs toward coverage (#13387) c6de07afe5 [`dbfb4b0`](https://github.com/rive-app/rive-wasm/commit/dbfb4b0ab216066c2b42f1457e477ce57b5ef01c)
- feat(editor and runtime): per-channel (R/G/B/A) passthrough color pro… (#13324) 20db61d6e7 [`a51c1cf`](https://github.com/rive-app/rive-wasm/commit/a51c1cf13291798bb940021bdd266d7e6d789f49)
- feat(deferred): one session per render context, multi target replay, and the context tier deleted (#13368) e9f24d0296 [`bb5c527`](https://github.com/rive-app/rive-wasm/commit/bb5c527d6050cca7e2bc18a9c5c43d7e82758949)
- fix(runtime): prevent IK constraint pose pop from stale FK base (#13301) e17fbf4aa8 [`a608659`](https://github.com/rive-app/rive-wasm/commit/a6086590db4162df15aac45fb69ec8bd73fcda11)

## [2.39.2](https://github.com/rive-app/rive-wasm/compare/2.39.1...2.39.2) - 2026-08-04

### Commits

- chore: tag 2.39.2 [`68dbf3a`](https://github.com/rive-app/rive-wasm/commit/68dbf3a775df37fc4a6f128fb685eb9ed4bf149b)
- feat(editor): instance TextInput from a library, bundled into the edi… (#13345) 289d353ac5 [`00efe34`](https://github.com/rive-app/rive-wasm/commit/00efe346b9e20193a290edaf62812f65f7d52972)
- feat: Allow clipping to shapes with path effects (#13356) 0c254772d2 [`657028a`](https://github.com/rive-app/rive-wasm/commit/657028aa7c3053c37d736dea4ac19a11da8a72e5)
- build: pin macOS deployment floor at link time (minos) (#13341) 5df57079b5 [`916be15`](https://github.com/rive-app/rive-wasm/commit/916be1575d311e701214c2c48651e68c73a89b70)
- feature: text style backgrounds with corner rounding (#13338) 5cdcaab570 [`6ab954a`](https://github.com/rive-app/rive-wasm/commit/6ab954a74a71091aad485d1d8f614e4e2f5fa583)
- fix(renderer): Disable VK_EXT_color_write_enable on Adreno and PowerVR (#13300) 3b27c1c696 [`e066302`](https://github.com/rive-app/rive-wasm/commit/e0663021e0ac2cdbc313861a6e5a2fb4eef7e46a)
- fix(js): make sure global view model instances have observability on their property values (#13343) 3ef275bfaa [`1fa6174`](https://github.com/rive-app/rive-wasm/commit/1fa61748af3f697e5f8ee7ef04e0f441e6fe932c)
- chore: single non-root updatePass for the layout-fit leaf reflow (#13329) 6485df5f2d [`987348f`](https://github.com/rive-app/rive-wasm/commit/987348f97fa097cdb0e7d7ab399019e4b6682c3f)
- feature: FileFormat protocol (#13275) f82054a61f [`cd51a36`](https://github.com/rive-app/rive-wasm/commit/cd51a361fd83f943a0ac377753e162e623be8249)
- fix(scripting): stable identity for asset Property.value reads (#13326) eaf1c9dcb6 [`bc3e382`](https://github.com/rive-app/rive-wasm/commit/bc3e382ee849fdbd62500471e280452e6812d15d)
- feat(cmdq+unreal) asset blob support (#13327) 7316a7b1c4 [`2524dde`](https://github.com/rive-app/rive-wasm/commit/2524ddeb057b55244327830da3ec47e4013115ef)
- chore: run Unreal gms/goldens on win-runner-01 (UE 5.7) (#13310) b22111c1db [`2f9ee71`](https://github.com/rive-app/rive-wasm/commit/2f9ee71240aa914553d6a1dfe94d2925c90aafab)
- fix(renderer): Don't dither when alpha == 0 (#13309) 797918509f [`1a4eff7`](https://github.com/rive-app/rive-wasm/commit/1a4eff72e143f2509c9407ef8e47bf05f2b88b92)
- feat: add blob view-model data binding with script access (#13297) 2ebcaa259c [`98d74eb`](https://github.com/rive-app/rive-wasm/commit/98d74eb62a85a9f6cf9e131a2b4315a5441d9fba)
- chore(runtime): Build layout backgrounds without a Rectangle (#13320) 0420a01877 [`12584af`](https://github.com/rive-app/rive-wasm/commit/12584af5bf246f33196bb8f9728f7a4bacb2334b)
- fix(unreal): rhi msaa update (#13321) c5e5fea584 [`df0ccea`](https://github.com/rive-app/rive-wasm/commit/df0ccea3cf106d5549fd738b8ac7e08ca89267a2)
- fix(runtime): prevent use-after-free when remapping text-run listeners (#13317) 665fbe83c0 [`18b4206`](https://github.com/rive-app/rive-wasm/commit/18b4206c383119eb92c0f4bd204365544118796b)
- feat: Layout improvements (#13033) 1d47d5a857 [`98d8884`](https://github.com/rive-app/rive-wasm/commit/98d888435de1421766653dc9de1f89bcba923a19)
- fix(js): fix github release notes template to match other runtimes template (#13222) 8dd57832fa [`0983f06`](https://github.com/rive-app/rive-wasm/commit/0983f06e9bf7386db679c1c1febb561e51b25b6f)
- fix(unreal): RHI vulkan atomics was broken now it's not. (#13281) 38ad1ef498 [`9a3ca5f`](https://github.com/rive-app/rive-wasm/commit/9a3ca5f9cce0fe16cf3ed0abf06ef93cd0b5730c)
- fix(renderer): Make interior triangulations cacheable (#13252) 9e498b2635 [`6d99a6e`](https://github.com/rive-app/rive-wasm/commit/6d99a6ec28d71846c94467f7ccbc2933d703c4df)
- fix(runtime): propagate render image/font when data binding into a ne… (#13284) b8c8df7cf4 [`37594f1`](https://github.com/rive-app/rive-wasm/commit/37594f1b88d58cda5ca5d8a17a41872d689c6946)
- feat(build): More tweaks for Incredibuild (#13263) a89a351b4b [`f19367a`](https://github.com/rive-app/rive-wasm/commit/f19367a53a7224a0ba9ec73ed21f19db27544226)
- fix(rive_native): windows fence wait thread use after free and join deadlock on teardown (#13248) 4512342b3b [`c9e3999`](https://github.com/rive-app/rive-wasm/commit/c9e399956ab4bdb1f1301f848a423e0b1a26d223)
- feat(wgpu): Hook up GL blend & msaa exensions (#13240) b1240d8ad7 [`def1935`](https://github.com/rive-app/rive-wasm/commit/def1935370b43d661c8e1c419f3acfe5d9ce4df5)
- refactor(Unreal): check golds refactor (#13246) 6c1e5ce40d [`a8ef19f`](https://github.com/rive-app/rive-wasm/commit/a8ef19fc4e4a2d77b74a03f1cc683b938c423c9a)
- fix(feather): Remove inner feather when converting fill to stroke (#13239) d991cbd65b [`2890795`](https://github.com/rive-app/rive-wasm/commit/2890795007b95a15b18e76d70aaf22a60d065b8c)
- fix(runtime): skip non-solo-set children when data binding a solo by … (#13243) bbaae8e464 [`ff58535`](https://github.com/rive-app/rive-wasm/commit/ff5853554dd911d449c5ae681b4712e02633ebaf)
- perf(vulkan): Combine MSAA fast-path fill subpasses, +47% on Adreno 750 (#13227) 0ab7665690 [`4780c7b`](https://github.com/rive-app/rive-wasm/commit/4780c7b30cb2fa4a0c8c6938952828bca061eb44)
- refactor(unreal): Ue build linux (#13209) fb62252e58 [`b76d2d6`](https://github.com/rive-app/rive-wasm/commit/b76d2d6cd274f6eb92919da3eb32592fadc17043)
- fix(runtime): harden file import against truncated/corrupt input (#13221) 7052067aef [`369dcda`](https://github.com/rive-app/rive-wasm/commit/369dcda510a61f565de58f20e8af128018315f7e)
- chore: rev Luau to rive_0_731 (upstream 0.731) (#13232) 2ea12e7438 [`eda9bf6`](https://github.com/rive-app/rive-wasm/commit/eda9bf65ebaaaf3ca9ba4d3ef07b49c779398044)
- feature: font data binding from Luau scripts (#13230) 25347a39e4 [`d9881b0`](https://github.com/rive-app/rive-wasm/commit/d9881b08022f948e8a35ce96fe9ca3910b68c12f)
- feat(runtime): add opacity and transform (rotation/scale) support on … (#13224) 76284ae1ea [`3bcfa53`](https://github.com/rive-app/rive-wasm/commit/3bcfa53ce122678a011e1fbb699e7274b491ff79)
- fix: host-bound view models bind through riveLuaPushArtboard (#13229) b144bfbfb3 [`ef5f1ac`](https://github.com/rive-app/rive-wasm/commit/ef5f1ac71c1721d43f503424cdc9479dec18c40b)
- chore: Ensure text sizes to its parent layout with min/max sizes applied (#13223) 61c50c6f87 [`263437c`](https://github.com/rive-app/rive-wasm/commit/263437c64c256a35dc75f1ef2a12b9882749f00c)
- feat(build): Add support for Incredibuild (#13213) 44509e3c52 [`cad25e5`](https://github.com/rive-app/rive-wasm/commit/cad25e5595085b50d51a1149cb9338a6ae2e0a3d)
- fix(runtime): Image computed width/height always returned 0 (#13219) aaf9a7f344 [`8cf33dc`](https://github.com/rive-app/rive-wasm/commit/8cf33dcb5a07b94a8b1f1311a0a76199a9852111)
- fix(runtime): propagate opacity and layout to paused nested artboards (#13210) 284d33e8cd [`d0fe055`](https://github.com/rive-app/rive-wasm/commit/d0fe0551c7a545bad7057e6de31b903129f7cc44)
- Nested view model properties mint the referenced type from scripts (#13208) 50c75768ff [`353e667`](https://github.com/rive-app/rive-wasm/commit/353e667701a6a901e5d906d3b4451c19dfdc90fa)

## [2.39.1](https://github.com/rive-app/rive-wasm/compare/2.39.0...2.39.1) - 2026-07-23

### Commits

- chore: tag 2.39.1 [`a7629a9`](https://github.com/rive-app/rive-wasm/commit/a7629a91010ef99f05629f1fd1836a08afcf2cbd)
- fix(js): Add new semantics folder types to each npm folder's files (#13206) fcc05484ae [`c8fd52f`](https://github.com/rive-app/rive-wasm/commit/c8fd52f58b8626188bc3d1ddc75aa55b5fd4cb3b)
- fix: virtualized scroll sizing/overscroll and view model listener event fixes (#13200) b9d702b78d [`185fc17`](https://github.com/rive-app/rive-wasm/commit/185fc17f1f4a818cd25eda8e0767136526c83dca)
- chore: rev Luau to rive_0_730 (upstream 0.730) (#13190) d9a71b90b5 [`2af4a6a`](https://github.com/rive-app/rive-wasm/commit/2af4a6ad70a26add1e09ac1008c4ac751462baee)
- chore(js): add github releases to release process for js/wasm runtime alongside tags (#13158) 281b46387e [`6f30375`](https://github.com/rive-app/rive-wasm/commit/6f303754d5c7af5f0f58c7876ef37e1591224011)
- fix(runtime): guard scripted data converter against unhydrated instance (#13185) 6898043c1e [`2a41f9f`](https://github.com/rive-app/rive-wasm/commit/2a41f9f631948695f0ab4fd9cac6358fca2bca23)
- fix(scripting): Copy thread data to async coroutines (#13188) 2b3e2f0686 [`df4e23b`](https://github.com/rive-app/rive-wasm/commit/df4e23bcde129aa29ca1f898d6be752d6336f718)
- refactor(unreal): Unreal ore gm support step 1 (#13172) b66482739b [`327497b`](https://github.com/rive-app/rive-wasm/commit/327497b8304b4b20fb49c1a1a910ed59b73faa66)
- fix(runtime): Crash when databound Artboard resolves to null (#13175) 2d9f6d3fbe [`12fc887`](https://github.com/rive-app/rive-wasm/commit/12fc88786945041022f1f0998928dc16ee88c99b)
- feat(editor): bidirectional binding for stateful component properties (#13159) 3d671afd9c [`2b1cf21`](https://github.com/rive-app/rive-wasm/commit/2b1cf21bce38b809e2f482a57d2a550d72621434)
- Advertise colorBufferHalfFloat on the Metal backend (#13160) a144d9df03 [`4f9cb9f`](https://github.com/rive-app/rive-wasm/commit/4f9cb9f0dcb0e00ce4b0adb1228427a49bfba943)
- feature: tree-shake unused scripts from runtime export (#13150) f92794960a [`df1a7b7`](https://github.com/rive-app/rive-wasm/commit/df1a7b7e96139d55c879f29b669081ab94890427)

## [2.39.0](https://github.com/rive-app/rive-wasm/compare/2.38.5...2.39.0) - 2026-07-21

### Commits

- chore: tag 2.39.0 [`b808ebe`](https://github.com/rive-app/rive-wasm/commit/b808ebea808ff420a30d1fdc41f2ecb195f7ea63)
- patch(cpp): add focus dirty flag to prevent unnecessary tree walks on hasFocusNodes each frame (#13126) 0cf838a9ec [`2586730`](https://github.com/rive-app/rive-wasm/commit/25867305d44f854d53e1f3b7173a68eb90ef0a11)
- chore(unreal): better gm support for unreal (#13139) ac92e5b5fb [`d65e60b`](https://github.com/rive-app/rive-wasm/commit/d65e60be2b2c39c26446211eff9faa8ba1e03736)
- Tag ore GM shader modules with fixture asset ids (#13148) 504ea98308 [`d861a19`](https://github.com/rive-app/rive-wasm/commit/d861a19c097c28fa03e8501e1647f3d1b0b81b5d)
- chore(global view models): add unset methods (#13144) df03a957ba [`a70eead`](https://github.com/rive-app/rive-wasm/commit/a70eead0e032f3202d3c3a4871bb2c78bc51105b)
- scripting: statically link library requires (#13134) 4c6b7ed8a2 [`ad15f28`](https://github.com/rive-app/rive-wasm/commit/ad15f2834c26ca69e24b4d8c9e51d14aaeb243c1)
- Performance tab updates (#13080) 4fd600f16c [`50e3bd9`](https://github.com/rive-app/rive-wasm/commit/50e3bd99898beb55475b71d017fe7aca05e5d92f)
- chore: Textinput improvements (#13130) e1b960c043 [`d402a73`](https://github.com/rive-app/rive-wasm/commit/d402a739037c802155c88162797a0801b557696c)
- feat(web): implementation for semantics (#12723) 4dcb7f3580 [`b7c8f19`](https://github.com/rive-app/rive-wasm/commit/b7c8f19ccf5786e673e775c202489c120af11b35)
- refactor(unreal): Rive Descriptor Editor Update (#13129) f1ca2e4394 [`592a044`](https://github.com/rive-app/rive-wasm/commit/592a044a470901fe25158728570cf25e573f1c63)
- chore(renderer) some renames (#13109) 9716c48826 [`c484075`](https://github.com/rive-app/rive-wasm/commit/c4840754f90df3c85136883d5902f87b1d84aa92)
- chore(js): Log a GH issue if npm publishing fails for any npm package during publish workflow (#13119) 868ed5a6c5 [`7833756`](https://github.com/rive-app/rive-wasm/commit/783375652d7e091ef277f94e5308f6c98b794da5)
- chore(runtime and editor): advance cycle updates (#13120) 343c6e3dab [`1d2409a`](https://github.com/rive-app/rive-wasm/commit/1d2409a6f8ce90d3c511024fafb0fa2603aa1fdf)
- fix(ci): Generate thumbnails for the goldens landing page (#13083) 7a78062e63 [`14918d8`](https://github.com/rive-app/rive-wasm/commit/14918d84258939bb5b70763eab26617c27b3c8a9)
- feature: data binding keyframes (#13097) 864d68d032 [`d958673`](https://github.com/rive-app/rive-wasm/commit/d9586732273e0a315ae4b50c4079de729435d226)
- fix(tests): Run android test apps in landscape on TVs (#13103) e94936fac8 [`29962a8`](https://github.com/rive-app/rive-wasm/commit/29962a8df9e7a4c13dad9f1844cab291af13e0e5)
- fix: add focus nodes on nested artboards to main focus tree when added to main artboard (#12788) 90140f105b [`c8aad83`](https://github.com/rive-app/rive-wasm/commit/c8aad83e9ec869e65df2038a7300a1073940900f)
- fix: Text opacity modifier falloff with feathering applied (#13089) 476a0f6f85 [`4ef67ed`](https://github.com/rive-app/rive-wasm/commit/4ef67edd4b33582443725f3dec4365ced13d6d5d)
- scripting: library scope follow ups (#13088) 9bcb8fe4a7 [`f64e617`](https://github.com/rive-app/rive-wasm/commit/f64e6170892db6dc970b8fc28332a6fc132d71a7)
- feat(webgpu): support WebGPU compatibility mode (#12949) 5d05097962 [`19f6402`](https://github.com/rive-app/rive-wasm/commit/19f64028d61b4ff92cac9e28943b2c5ebe899601)
- fix(runtime): Prevent use-after-free in ScriptedDataConverter type changes (#13107) d7280b6962 [`8eeda39`](https://github.com/rive-app/rive-wasm/commit/8eeda396c5ec192532dcf52cd21f2678f1789b08)
- fix(renderer) Tighten the combined draw bounds (#13093) a39edb59ab [`28f4e61`](https://github.com/rive-app/rive-wasm/commit/28f4e612b5fdf6a2e9637405f967b6993fb2c902)
- fix: Crash on software mode emulators (#13067) a5bf12c58e [`1c7c169`](https://github.com/rive-app/rive-wasm/commit/1c7c1693bda1f9c6660b68f83c9a3eaa952a273b)
- perf(tests): Don't pre-pass drawCanvases in player yet (#13104) 9c7a56dfc0 [`fa59854`](https://github.com/rive-app/rive-wasm/commit/fa59854f829b69c706cce73c2345418bcbd7df03)
- fix: VM trigger only fires once in script hosted artboard (#13096) c7ec04d45d [`44eae27`](https://github.com/rive-app/rive-wasm/commit/44eae278c4908d0041b4ad54821663a36f857958)
- chore: Capture intended values with scrollIndex and scrollPercent (#13084) 9ebf0f88df [`e1a063e`](https://github.com/rive-app/rive-wasm/commit/e1a063e3fbb638284ec692ad80a6af9bd190425a)
- scripting: library scope for imported scripts (#13054) d24376c1d6 [`8957a19`](https://github.com/rive-app/rive-wasm/commit/8957a19d1b9e33c88f1f76ea7cc5a4b0e813cfe8)
- fix(global view models): fixes (#13087) 5868c1ba5f [`f933dba`](https://github.com/rive-app/rive-wasm/commit/f933dbaff84a27fb3b8aabea4a2ac03161403155)
- fix(editor): make scripting vm ref counted on artboards (#13085) 9aeb2e571b [`4892678`](https://github.com/rive-app/rive-wasm/commit/4892678df11fd5e1109bc7d812d2b706233c293b)
- feat(Android): VMI name (#13079) 2a59ec434e [`7e007e8`](https://github.com/rive-app/rive-wasm/commit/7e007e80f7f05427607983b4221b64c370ce4876)
- feat(UAT): Global View Models (#12888) f564fe7c61 [`647c9de`](https://github.com/rive-app/rive-wasm/commit/647c9deca82bad9bfca4903eaaf5845087cc2307)
- feat(renderer): Convert "ImageDrawUniforms" to "ImageDrawInstance" (#12990) bb61acd900 [`8aef2f5`](https://github.com/rive-app/rive-wasm/commit/8aef2f5d6fc87740668dcac875bfe2e422287df0)
- fix(runtime): Only apply the originating direction of a bidirectional bind (#13069) cf605e8083 [`5287f23`](https://github.com/rive-app/rive-wasm/commit/5287f23cdf531b81f3158fc139a97d103d2cc5ba)
- feat(renderer): Optimized scissor and clip rejection (#12965) 7e203ecdbc [`2ed3641`](https://github.com/rive-app/rive-wasm/commit/2ed36412387232e5bee2a1bb3226686d63efb600)
- feature(runtime and editor): add support to override artboard origin (#13062) 1d4b62e857 [`941b6da`](https://github.com/rive-app/rive-wasm/commit/941b6da256a2a383e4ac29cff821b3e25729521a)
- fix(scripting): decode lua colors as unsigned integers (#13053) 991f5d87ab [`deb1431`](https://github.com/rive-app/rive-wasm/commit/deb1431e009ab1cb505f88b4021e297829ba1493)
- feat(runtime): add requestArtboardSize to command queue (#12854) d3fe2f47e6 [`91ca440`](https://github.com/rive-app/rive-wasm/commit/91ca4403649d7df6050e2fdf0657b2a68309df5c)
- fix(shaders): stabilize cross-stage HLSL names, per-stage id fallbacks collided and silently dropped the struct-layout sidecar (#13046) 662780d846 [`e4c98ce`](https://github.com/rive-app/rive-wasm/commit/e4c98cedb4cc10ef8af5f60b83a0da6452b6312e)
- fix(editor and runtime): arboard selection and state machine selection (#13049) 6150d71336 [`111cc8a`](https://github.com/rive-app/rive-wasm/commit/111cc8ad0271017f884466c0c3d8c1b0f973e4e2)
- feat(focus): ui pass 1 (#13029) 72963a4d12 [`8d6b1d9`](https://github.com/rive-app/rive-wasm/commit/8d6b1d9be7a0953a8ac6e0ce0d82172134cc1580)
- fix(unreal): Unreal layout alignment fix and other small things (#13028) b20256f368 [`3074807`](https://github.com/rive-app/rive-wasm/commit/30748072bfa4e61863c6bf8110d05d6dadafeed0)
- feature: add data bind font support (#13031) 25b5033ad8 [`3227bb9`](https://github.com/rive-app/rive-wasm/commit/3227bb98da2f19155bbce9b393bf4b80cdaf8878)
- feat(cpp): expose enum name in getProperties for cpp and js (#13032) ced1506e5b [`2f60f80`](https://github.com/rive-app/rive-wasm/commit/2f60f80203cf59533c8813366d3021f166cf72af)

## [2.38.5](https://github.com/rive-app/rive-wasm/compare/2.38.4...2.38.5) - 2026-07-08

### Commits

- chore: tag 2.38.5 [`761c318`](https://github.com/rive-app/rive-wasm/commit/761c318fb4931f18852e07cedb49ef4053843bd6)
- fix(peon_worker): Handle vulkan initialization errors in gpu recorder (#13035) 37997d7366 [`fc180dd`](https://github.com/rive-app/rive-wasm/commit/fc180dd0347ab46a87cbb90e6b3d89987b5dc46a)
- chore(runtime): add new core type (#12981) ac4657c21c [`9687c86`](https://github.com/rive-app/rive-wasm/commit/9687c8634b0d375e0f80aa0acff46d9431e69452)
- fix(js): add miniaudio to Closure externs to prevent cross-runtime audio clash (#13017) 48df83c484 [`d573456`](https://github.com/rive-app/rive-wasm/commit/d57345685a201efd953773a935b5222819ca9e46)
- chore(runtime): expose data bind runtime methods (#13018) eb0c54ee20 [`507405f`](https://github.com/rive-app/rive-wasm/commit/507405fd975755c6ea94f22cf8987ae1219b86ab)
- perf(tests): Spawn image_diff.py only once per job (#13013) c4ea178471 [`82ff2ef`](https://github.com/rive-app/rive-wasm/commit/82ff2efdd4f533dc7147a1d7045529303cc4ecc9)
- fix(build): Don't compile metal shaders for android or wasm (#13015) 19d8fb7957 [`edb8279`](https://github.com/rive-app/rive-wasm/commit/edb82799f75a0bcfd1d8efe9f213ce3b6972b191)
- fix(runtime): ensure lua data is initialized (#13010) e27bf13d74 [`0c7181d`](https://github.com/rive-app/rive-wasm/commit/0c7181d3bdc107d0ae1f46ee19a941d370b3f049)
- feature: test.blob(name) reads blob assets from test scripts (#13005) afd68206e6 [`c2d5dc6`](https://github.com/rive-app/rive-wasm/commit/c2d5dc68c5d7244f496ce0ebda29ebef3ff4c951)
- fix(scripting): Advance detached view model instances at end of frame (#13002) a77c1355bd [`5c60809`](https://github.com/rive-app/rive-wasm/commit/5c60809c034c613286278ae5bf8f934988cedced)
- feat(scripting): 3D Vector ops, Mat4 lookAt/ortho, Vector buffer writes, GPUBuffer write source range (#13003) ef0e100413 [`f524730`](https://github.com/rive-app/rive-wasm/commit/f524730aeb0f4b92b5507df365eafd4413230c4b)
- feature (Unreal) Ore Support (#12941) eeb280d7f9 [`2f40bb6`](https://github.com/rive-app/rive-wasm/commit/2f40bb64d3dbfae916401c36b3c25dc8e7356070)
- chore: rev Luau to rive_0_728 (upstream 0.728) (#13000) e4c22c3ef7 [`600e35d`](https://github.com/rive-app/rive-wasm/commit/600e35d9f60bd3c74686271e69983ef3442ae551)
- fix(runtime): validate bindablePropertyInstance before using it (#12989) e2c7b48dc0 [`d32afbb`](https://github.com/rive-app/rive-wasm/commit/d32afbb5af675ee1f92129852781f9e02ad53f11)
- Texture compression fixups (#12939) a23e2ba586 [`66da7b7`](https://github.com/rive-app/rive-wasm/commit/66da7b7e4ebe9f41329eb039b3b14c618f310b41)

## [2.38.4](https://github.com/rive-app/rive-wasm/compare/2.38.3...2.38.4) - 2026-07-01

### Commits

- chore: tag 2.38.4 [`1d7d829`](https://github.com/rive-app/rive-wasm/commit/1d7d8292fcc4e8d49a25b89ba451c183a1d4c996)
- feat(editor - text input): expose trigger property to focus on text i… (#12975) 50fdb3bb9f [`ff5fdbd`](https://github.com/rive-app/rive-wasm/commit/ff5fdbda432b3838615402c299bac682e742d73c)
- fix(runtime-focus): resolve focus to first leaf on direct focus (#12974) d607980229 [`b164d37`](https://github.com/rive-app/rive-wasm/commit/b164d37c771741e9fd09973882bc0422570d6803)
- feat(image): compose layout fit as a separate scale so user scale stays independent (#12896) c372d0d9d4 [`36fb99a`](https://github.com/rive-app/rive-wasm/commit/36fb99af1d4ee2c3a49f8c7a6b5fbf92e44ae916)
- fix: ore buffer per-frame update race (#12976) cc34cea963 [`dc8e0ed`](https://github.com/rive-app/rive-wasm/commit/dc8e0ed2ffcb6fb070f0fec2b269bfb86617a8ec)
- feat(apple): add semantics support (#12642) 9f3eef8634 [`d82357f`](https://github.com/rive-app/rive-wasm/commit/d82357f7da6d554a73ee6d7573729812e0fa7598)
- feat(runtime): add semantics command queue api (#12198) bd587cb83f [`d4d9933`](https://github.com/rive-app/rive-wasm/commit/d4d9933cf28397332cb6cc2c71521e31b1bf2a62)
- feat: add artboard volume to command queue/server (#12816) 88115b0949 [`e7a7980`](https://github.com/rive-app/rive-wasm/commit/e7a79809ad46362587e8600d590b147f7fe76567)
- Rev Luau to rive_0_726 (upstream 0.726) (#12953) 61822bb247 [`6133d67`](https://github.com/rive-app/rive-wasm/commit/6133d67ec22e39ee96a81800ffa131d684ef32b6)
- chore(editor): add view model uses to dependencies panel (#12948) 63b8450361 [`1f94d63`](https://github.com/rive-app/rive-wasm/commit/1f94d639695bee2f72c57194bd0150f145e8738e)
- fix(renderer): Update dead macro names (#12933) 09c54e8737 [`5ce4873`](https://github.com/rive-app/rive-wasm/commit/5ce487317d41b27c73daa4528b8c86fc5e777a69)

## [2.38.3](https://github.com/rive-app/rive-wasm/compare/2.38.2...2.38.3) - 2026-06-24

### Commits

- chore: tag 2.38.3 [`df35482`](https://github.com/rive-app/rive-wasm/commit/df35482bbbebefa872158c0d29dd6b1ec2a2c4d7)
- fix(runtime): bidirectional data bind with source preference does not… (#12927) adb0834474 [`1b6d428`](https://github.com/rive-app/rive-wasm/commit/1b6d428236e8dca9663a7e92748814a2f7843c19)
- feat(renderer): Add scissor support to more backends (#12778) 424d2323f9 [`f4e5e4c`](https://github.com/rive-app/rive-wasm/commit/f4e5e4c8f849b8ab7bba08cdb608c29e3174a01b)
- Nnnnn focus management fixes (#12303) b2438309fa [`760e86b`](https://github.com/rive-app/rive-wasm/commit/760e86ba05ca86aca88be3c2ef5ec2dd3418efcf)

## [2.38.2](https://github.com/rive-app/rive-wasm/compare/2.38.1...2.38.2) - 2026-06-22

### Commits

- chore: tag 2.38.2 [`73ec2f6`](https://github.com/rive-app/rive-wasm/commit/73ec2f677fecd362a125fcdf0c1da875394d4473)
- Feat: Updates to recorder to enable thumbnail generation in prod (#12878) fcbebb25e4 [`ccb33a6`](https://github.com/rive-app/rive-wasm/commit/ccb33a6c7df4c6d3daa2944764b33b53a1632aa4)
- fix(js): add asset Wrapper types to type definition on asset setter APIs to fix typescript mismatch error (#12883) 4296a3cd9a [`17d5123`](https://github.com/rive-app/rive-wasm/commit/17d512315bc96c50ee176bfe0a7f715d41f3b879)
- Add ASTC and ETC2 compression modes (#12518) 0ed7a0a13d [`a4cac9b`](https://github.com/rive-app/rive-wasm/commit/a4cac9b643de8e6a364992db90e1466c1637a922)
- Update testing_window_android_vulkan.cpp (#12898) 4bf87f97a6 [`e2d3ccd`](https://github.com/rive-app/rive-wasm/commit/e2d3ccd4d7b24ac29e73ff3a1d4ad104024ead1e)
- Add include instead of fwd declare (#12897) c5b59b956e [`cd85846`](https://github.com/rive-app/rive-wasm/commit/cd85846f0aa7ed019e98952330159dc12687a510)
- chore(runtime): notify property changes (#12683) 32f2243f54 [`183a278`](https://github.com/rive-app/rive-wasm/commit/183a278bd0a730b9e16bdb55c6914d80d5c2a013)
- fix(js): bind GL context before artboard/file teardown and for offscreen renderers (#12886) 1b5c4ac067 [`0c74c03`](https://github.com/rive-app/rive-wasm/commit/0c74c0390ca1057a432403539d5f7236a51582b3)
- feat(wgpu,webgl): Get WebGPU and WebGL deploying to a real browser (#12849) 684824c253 [`6a13820`](https://github.com/rive-app/rive-wasm/commit/6a13820b602b4fc6fcc5a3b78e0cc7e9a3d790de)
- fix(renderer): Get an external target building again (#12884) 3a6064b95e [`01acae0`](https://github.com/rive-app/rive-wasm/commit/01acae024c3d8d4290ce0f83711fda7b2e086fc7)
- feat: Scroll constraint drag multiplier (#12880) 2551181ab2 [`7d8c4fb`](https://github.com/rive-app/rive-wasm/commit/7d8c4fb1f3d0f02a60f9fd89475b70edefdd427f)
- text vertical trim (#12861) a3fb919b91 [`426e219`](https://github.com/rive-app/rive-wasm/commit/426e219e988d3e9311a1acab943950dd089651fe)
- feat(command-queue): add file asset listing via FileListener (#12662) 4a612198f1 [`317d63a`](https://github.com/rive-app/rive-wasm/commit/317d63af868e71d62f196e6d2ce399dd79035b4c)
- fix(runtime): invalidate all scripted VM property caches on instance swap (#12863) ca0054c077 [`89a360b`](https://github.com/rive-app/rive-wasm/commit/89a360bdfb48a96d25662b548adc6590fae9c1a4)
- fix: Snap enabled scrolling not respecting last item padding (#12856) f11274b5d9 [`e9437d9`](https://github.com/rive-app/rive-wasm/commit/e9437d9da6de8a51d82928f86ba516d0daabc529)
- chore(editor): Generate Windows pdbs for symbolication (#12720) 2fce4282b6 [`ebd004f`](https://github.com/rive-app/rive-wasm/commit/ebd004ff3b06ea71229ed050ea5d489fd2d21fd4)

## [2.38.1](https://github.com/rive-app/rive-wasm/compare/2.38.0...2.38.1) - 2026-06-12

### Commits

- chore: tag 2.38.1 [`f393955`](https://github.com/rive-app/rive-wasm/commit/f3939555a83fc7064b37a2a8d48a5c106a78500a)
- fix(renderer/d3d11): guard MicroProfile GPU init against multi-context re-entry (#12766) 13fba5c3d5 [`68512c8`](https://github.com/rive-app/rive-wasm/commit/68512c8e5686deabd3df187e4d4d0fcb2b176f2c)
- chore: Stateful Component handling of source artboard databinds (#12776) e9483b78c4 [`ab6da86`](https://github.com/rive-app/rive-wasm/commit/ab6da86b2b24e11f52d6a1a45f2a6e57ab539791)
- fix(build): locate Visual Studio via vswhere as a fallback (#12840) c5d462f9d9 [`1f198b0`](https://github.com/rive-app/rive-wasm/commit/1f198b06ffb1e1a50288f9913455166c510f885d)
- chore(runtime): add computed root values test (#12830) d17e462c1a [`18a6bad`](https://github.com/rive-app/rive-wasm/commit/18a6badbddccc0740f10cf76b04a4dcd13c4d73a)
- feature: fit text content by font size (#12792) c623003932 [`801a3a1`](https://github.com/rive-app/rive-wasm/commit/801a3a18dcb84a96a3f03dffd54fd71184e1bf46)
- fix(ore/vk): MSAA resolve corruption on Xclipse 920 (resolve targets missed the post-pass layout hand-off) (#12810) bd3b3f3b75 [`f3afe0a`](https://github.com/rive-app/rive-wasm/commit/f3afe0a236a8eeadc3bec5afcade459ccef4aa10)
- C++ Runtime Readme revamp (#12537) c8bb275d99 [`8921806`](https://github.com/rive-app/rive-wasm/commit/892180603c43523b717b2c77e30c4d3310387f38)
- feat(Android/Cmdq): Advance after pointer down and up (#12786) ba9b94960c [`10956bc`](https://github.com/rive-app/rive-wasm/commit/10956bc6553c561ebb56b65840f113c81b649176)
- Fix: Bind GL context before deleting renderer on cleanup (#12770) a999606644 [`8e31737`](https://github.com/rive-app/rive-wasm/commit/8e31737e18f1924b2c5257eaecb9ffd8f6c173bb)
- Nnnnn export bindable object with different (#12779) a680ab80e5 [`a096f8e`](https://github.com/rive-app/rive-wasm/commit/a096f8e14d7154b11817120e82f8a6d9a81a6196)
- Add Factory::ore() and drop the redundant ore context cache in ScriptingContext (#12769) 76eeeed5d9 [`c09c363`](https://github.com/rive-app/rive-wasm/commit/c09c3631684d27a37688b5b985f7a89606cf8a03)

## [2.38.0](https://github.com/rive-app/rive-wasm/compare/2.37.8...2.38.0) - 2026-06-05

### Commits

- chore: tag 2.38.0 [`c0f6ff4`](https://github.com/rive-app/rive-wasm/commit/c0f6ff47b4bf896c047ab3dc73b9b512415f7d0a)
- feat(js): poll Rive focus state to conditionally drive focus back to the canvas from elsewhere in the DOM (#12713) 6169c50d9f [`5099fd7`](https://github.com/rive-app/rive-wasm/commit/5099fd75b77e125a3618fbf6a514ae708073d7b9)
- feat(Android): Vulkan (#12653) 528ab110eb [`cda1f11`](https://github.com/rive-app/rive-wasm/commit/cda1f11f3da2598e7315231879cd556647f9ce44)
- feat(js): advance state machine by 0 and process events/vm property changes immediately after pointerUp/Down (#12759) 9b3ff14e24 [`ffd8274`](https://github.com/rive-app/rive-wasm/commit/ffd82746c868b221312593bf728dd4d7cec31af4)
- fix(runtime): assign view model instances to the right view models (#12756) 018a0724d9 [`be97a0d`](https://github.com/rive-app/rive-wasm/commit/be97a0dc61eefdd0a67dea5f91baf1ecd9a7d97a)
- gl: route feathers to atlas on Mali-G52 to avoid PLS corruption (#12753) f60e429709 [`570f44f`](https://github.com/rive-app/rive-wasm/commit/570f44fce8b784cad746c27d386e1be6b959e588)
- Bezier render prototype (#12727) 4b2501f748 [`67e3c26`](https://github.com/rive-app/rive-wasm/commit/67e3c26bc86fff097631f664fff25506a33c84d9)
- ore: gate float render targets and baseVertex on backend features (#12712) 10e90773d5 [`72e13b7`](https://github.com/rive-app/rive-wasm/commit/72e13b7b66b748d79751318a3699d983175572a6)
- Deferred GPUCanvas reports speculative format (#12701) 557c18ea05 [`4fd0770`](https://github.com/rive-app/rive-wasm/commit/4fd0770d618ec1179184f6b3760ecf2a7318acc1)
- feat(editor): Expose ScrollConstraint velocity and scrollActive computed properties (#12671) d797171a0b [`aa3af83`](https://github.com/rive-app/rive-wasm/commit/aa3af83c34d06f9d4697e17657a21f20d0aa0889)
- fix(js): prevent calling assetLoader callback for asset types not user-provided at runtime (#12684) 33025832b5 [`30208ec`](https://github.com/rive-app/rive-wasm/commit/30208ec2d70d7a44df9f396e0c96b3c7ea5742e9)
- feature(scripting): serialize implemented methods (#12670) 8957983a44 [`f13de97`](https://github.com/rive-app/rive-wasm/commit/f13de97de5464744d27c51689aea26f7da69f374)
- Nnnnn gamepad input support (#12646) 867dce9f73 [`09a84f9`](https://github.com/rive-app/rive-wasm/commit/09a84f971319effac62de860ddb4e94252e60929)
- Add gpu compressed decoders (#12237) 195d4fcb25 [`5997f43`](https://github.com/rive-app/rive-wasm/commit/5997f43774a326b16dac086f2292c3c658191948)
- feature(scripting): LuauDirectFieldGet for hot userdata reads (#12650) fe77b2ec3d [`d3a6abe`](https://github.com/rive-app/rive-wasm/commit/d3a6abe5d4a566a029c54167213c2a350966f28a)
- fix(runtime): fix data bind container re-entries (#12649) 0649b58ff5 [`dfd3018`](https://github.com/rive-app/rive-wasm/commit/dfd301888817fa9f1d37016dd0b36c7e97a1fec5)
- ci: move linux + windows rive_native builds to self-hosted; fetch prebuilt premake on windows (#12640) 1548d0bb39 [`c32db10`](https://github.com/rive-app/rive-wasm/commit/c32db10dc535cf4b562999a855459ff984ac8979)
- remove lua_gc and set File reference as raw pointer (#12590) 1ff3ef872f [`f166fce`](https://github.com/rive-app/rive-wasm/commit/f166fce1e1cf728ad605b42301a86bafd2aba6cf)
- fix(luau): GC crash in markroot from FFlag flip after lua_newstate (#12638) 6f4bc8aa47 [`0d5c5e3`](https://github.com/rive-app/rive-wasm/commit/0d5c5e3edecfd698b094f0bb89da291ed048508c)
- chore: bump vendored luau fork to rive_0_36 (#12632) dc34cab787 [`b449621`](https://github.com/rive-app/rive-wasm/commit/b449621b279fd82cb9b590ca0f2f0b96147b657a)
- GPUCanvas: deferred construction, beginRenderPass with view sugar, generator gets Context (#12634) 69767598c6 [`177f369`](https://github.com/rive-app/rive-wasm/commit/177f369ead9415a39b418e001af22f4da0430253)
- chore: Add "resize" Image fit type to differentiate from "fill" (#12627) 91c4dd9b77 [`a64d3b0`](https://github.com/rive-app/rive-wasm/commit/a64d3b0c31acc631821dd185fc6fc6c246660a7f)

## [2.37.8](https://github.com/rive-app/rive-wasm/compare/2.37.7...2.37.8) - 2026-05-21

### Commits

- chore: tag 2.37.8 [`bf02dc7`](https://github.com/rive-app/rive-wasm/commit/bf02dc7087991090388f931118670ddf9db1d360)
- fix(unity): add missing neon palette png symbols to fix iOS crash (#12620) 463745fd0b [`bc56011`](https://github.com/rive-app/rive-wasm/commit/bc560112ab2ee7d0afd3418bd97970c2fcb36532)
- chore(focus): expose focus polling API (#12617) fdb0536723 [`eaac76e`](https://github.com/rive-app/rive-wasm/commit/eaac76e4b7b826a520ba7cbb3331b363cd656190)
- refactor(ore): convert ore classes to be virtual with per backend implementations (#12599) e5c20369ec [`59b7301`](https://github.com/rive-app/rive-wasm/commit/59b7301119cdd75eadb9ea4ab11d4488828de71b)
- fix: Scroll to hidden layouts using scrollIndex (#12598) 679b808585 [`bc0cc5f`](https://github.com/rive-app/rive-wasm/commit/bc0cc5f2c2dd3b0002777939b16689f15b6e216d)
- fix: PropertyRecorder UB calling &front() on empty buffers (#12607) 623d5fe7a3 [`745bf11`](https://github.com/rive-app/rive-wasm/commit/745bf110b2660e5ef6f435e78e4bd798b3ad30cd)
- fix(js): restart rAF loop on document visibilitychange event to ensure we pause and resume the state machine accordingly (#12596) 1f69963ced [`5d3f1fb`](https://github.com/rive-app/rive-wasm/commit/5d3f1fbf075052ec7931c0fc72439a3fbe138c32)
- feat(wgpu): Use wgsl (finally) in the WebGPU backend (#12541) d779307982 [`21585e3`](https://github.com/rive-app/rive-wasm/commit/21585e32366d916fb2666a4fd406e9be0f03eefa)
- fix(runtime): Incorrect modulo in scroll using snap and carousel (#12586) 308565c15e [`cc214a0`](https://github.com/rive-app/rive-wasm/commit/cc214a0d187acf628eeb895612e31f21bb4d4ba4)
- fix(tests): Update gms & goldens to support 16K page sizes (#12584) 4440cf2dec [`002ab0a`](https://github.com/rive-app/rive-wasm/commit/002ab0ab0936a15ad81c0ed8931bcb85ae69dfd6)
- feat: add user-driven focus management support for js/wasm. plumb through focus manager methods to SMI (#12522) ea3739b107 [`9a17f5a`](https://github.com/rive-app/rive-wasm/commit/9a17f5a46e78a25561ef04bf888460f8b4337f2b)
- fix(apple): retain and clear artboard/image property values in ViewModelInstance (#12561) d938779f2b [`e500205`](https://github.com/rive-app/rive-wasm/commit/e50020561860826c7158c72763b7358aa78f8879)
- refactor(gpu): move beginRenderPass from GPUCanvas to Context (#12579) 1cac286905 [`9edf529`](https://github.com/rive-app/rive-wasm/commit/9edf529b8d97a35c23afc3b5672d8b7b5303f470)
- fix: drop 32-bit integer vector VertexFormats (#12570) 2e4ed32ffa [`7551667`](https://github.com/rive-app/rive-wasm/commit/755166726120da9094525932681ddb84786095fc)
- fix: pass file to data bind clone (#12569) 717b403dd9 [`d813fc0`](https://github.com/rive-app/rive-wasm/commit/d813fc042d9c3388b796bfc2070c4e9f0de19b3d)
- fix(editor): Stateful component fixes (#12563) 26b149f92c [`895600f`](https://github.com/rive-app/rive-wasm/commit/895600f7e1ac61e6bcc3b130da5d92baa1d7df33)
- fix(runtime): pass pointerId to drag events (#12559) 43b857965b [`1d11be1`](https://github.com/rive-app/rive-wasm/commit/1d11be184af0fcebe62b5f5b2546a9d9cab0cef2)

## [2.37.7](https://github.com/rive-app/rive-wasm/compare/2.37.6...2.37.7) - 2026-05-15

### Commits

- chore: tag 2.37.7 [`3984a8a`](https://github.com/rive-app/rive-wasm/commit/3984a8a6bc01f35f1a9b0b61378b9c26af4d16e4)
- fix: Make ViewModelInstanceTrigger keyable for Stateful Components (#12556) c2f1000a63 [`95048a9`](https://github.com/rive-app/rive-wasm/commit/95048a90b7fdfc37d7f5f96c718eff9893a092b8)
- Support ktx2 (#12385) f454e3170e [`3ad1efa`](https://github.com/rive-app/rive-wasm/commit/3ad1efa01e33730d14beaf2fa82dc5cb71602050)
- fix(js): catch errors when creating the renderer and send to Rive LoadError event (#12553) e89dcdca47 [`b313226`](https://github.com/rive-app/rive-wasm/commit/b313226fba80a178fcfcf790724c2b7605f40df2)
- Fix render_canvas_prepass_multi GL flip pivot (#12488) db997822be [`575568e`](https://github.com/rive-app/rive-wasm/commit/575568ea021bb0751064399dd8748c36dd5c02f4)
- chore(runtime): resolve build error after merge conflicts (#12545) 320eff3f97 [`1603626`](https://github.com/rive-app/rive-wasm/commit/1603626855f4263213031f38fe2757202765d949)
- feat(scripting_workspace): HLSLStructLayout v2 with per-resource stageMask (#12544) a9d6eff838 [`b3c62c7`](https://github.com/rive-app/rive-wasm/commit/b3c62c74482ae599b4102a88f3084298f90f3aa3)
- chore(rive_native): build microprofiler behind a flag (#12514) 44ba1a605e [`8a3046c`](https://github.com/rive-app/rive-wasm/commit/8a3046c7d3e629b4dc2d28c9676f9375359e1f93)
- fix: memory pressure during dart allocations from luau trampoline cal… (#12540) 2dab5352d7 [`cce3914`](https://github.com/rive-app/rive-wasm/commit/cce3914ca18fb08e194bce828a8fa95d7f465d0d)
- fix(scripting_workspace): HLSL export cleanup (#12512) 60b685278c [`6d75a6d`](https://github.com/rive-app/rive-wasm/commit/6d75a6d5fe3e56094f64eb47d130b20cbbfca60d)
- chore: Guard from calling markNeedsUpdate in update (#12525) fab85a4fd5 [`ea0ff90`](https://github.com/rive-app/rive-wasm/commit/ea0ff90ccdac691ae29ee8e87055319a52fa5905)
- fix(editor): reset scripted objects initialization when data context is cleared (#12523) 9faec1e36e [`4d5c72c`](https://github.com/rive-app/rive-wasm/commit/4d5c72cb564028a5b4629aa9deb72e847557a1c7)
- validate inputs for logging (#12521) 8e58f305c1 [`9d804e3`](https://github.com/rive-app/rive-wasm/commit/9d804e36956a094d7b2c0a45d9a3a5e617a49144)
- Update profiler to fix build (#12515) 687a80a7a8 [`87f8275`](https://github.com/rive-app/rive-wasm/commit/87f8275e24941f9ee0b9bd85c4ccb06149cde318)
- chore(js): force js/npm/** changes through downstream push with up-to-date versions. add rive_fallback.wasm to webgl2 package files to actually publish with that file (#12502) d3ee0f9e01 [`a64cc66`](https://github.com/rive-app/rive-wasm/commit/a64cc66caf6a050e5d8961345f918e7953cf7f0a)
- Nnnnn scripted interpolators (#12505) 44b83c5345 [`310b1b8`](https://github.com/rive-app/rive-wasm/commit/310b1b84d34194cc5a07a771fcd9edb1406bdb59)
- chore(editor): Move stateful toggle to NestedArtboard (#12490) 9f0dc79e3f [`3ad6d1f`](https://github.com/rive-app/rive-wasm/commit/3ad6d1f230666606b02c9f1796755349d2d70e33)
- refactor(runtime): added overload for decoding shader (#12492) f1c2f2c776 [`1315a1d`](https://github.com/rive-app/rive-wasm/commit/1315a1dc73a1a720c61c12f58ea19ab9e7754c49)
- chore: drop multi-shader machinery, drop legacy ScriptAsset-RSTB fallback (#12485) f74ec7dfd5 [`c1632cf`](https://github.com/rive-app/rive-wasm/commit/c1632cf0a2f290ac41886ce8dc497f6de46eb77c)
- chore(shaders): call draw canvases from the draw command and gate met… (#12489) afccc14a00 [`e85a10a`](https://github.com/rive-app/rive-wasm/commit/e85a10af8a0423aacae5e1304f09b278ff020166)
- added internal asset loader so you can bypass cmdq (#12487) a53f08a914 [`ea4e75c`](https://github.com/rive-app/rive-wasm/commit/ea4e75cfefc4d8d0dddfba47a0273b8a3f18d84c)
- chore: delay running data binds until necessary (#12469) ee223deb96 [`0439aba`](https://github.com/rive-app/rive-wasm/commit/0439aba0b78211892c5d15c43975865ce23bb1dd)
- Move from .rtex to .ktx2 (#12369) db268e8c81 [`13064a2`](https://github.com/rive-app/rive-wasm/commit/13064a23d01d586d7399230581a5329b68062ad9)

## [2.37.6](https://github.com/rive-app/rive-wasm/compare/2.37.5...2.37.6) - 2026-05-08

### Commits

- chore: tag 2.37.6 [`219bd99`](https://github.com/rive-app/rive-wasm/commit/219bd9938ccad6b08c400ff55bc4f6da43e4c138)
- Fix/render bc7 images (#12344) 3b74a52148 [`2833de3`](https://github.com/rive-app/rive-wasm/commit/2833de372c0d22596494c89c328008ce5b1106d7)
- fix(browserstack): Fix the browserstack run for vk gms (#12473) b70b191146 [`1a46ed8`](https://github.com/rive-app/rive-wasm/commit/1a46ed8267c629fbe0009a4834740027a7d116ae)
- fix(glmsaa): Fix MSAA artifacts with dstBlend barriers and no KHR (#12413) 82af6951bf [`f59f28b`](https://github.com/rive-app/rive-wasm/commit/f59f28b84aba5013a6eb3e5bcb6ceb8eda0d6268)
- chore: drop D3D11/D3D12 pre-compiled DXBC ingestion path (#12475) 1de58d297c [`381df50`](https://github.com/rive-app/rive-wasm/commit/381df504bfc847c1db7c9475e74a0944745975b2)
- feature: track ShaderAsset assetId on ShaderModule (TRACK_RIVE_SHADER_ID) (#12474) d2e31a1f65 [`dcb1ecb`](https://github.com/rive-app/rive-wasm/commit/dcb1ecb3598bc0bb93eff1d4217702df45a67583)
- chore(runtime): improve initialization performance of clipping shapes… (#12472) 666dc5691e [`7ae4825`](https://github.com/rive-app/rive-wasm/commit/7ae4825d986b51524fe9584ddde1547613f66a1f)
- fix(tests): gate render_canvas GMs behind with_rive_canvas (#12441) 1aab0beb60 [`4c3a7c8`](https://github.com/rive-app/rive-wasm/commit/4c3a7c8679b569142fd49d34022403ae7e9f2cd7)
- fix: Absolute layout fill behavior (#12471) 6cce514679 [`3e32f3f`](https://github.com/rive-app/rive-wasm/commit/3e32f3f684667a1fb9026911b2d26d6c9df68d6b)
- fix(runtime): Fix top level artboard hug behavior (#12462) 0e91142f40 [`775e004`](https://github.com/rive-app/rive-wasm/commit/775e004d01360d2db0d202014f03a48359d28a7d)
- fixes(editor and runtime): follow path and editor reload (#12461) ed48c0a53d [`8ea2397`](https://github.com/rive-app/rive-wasm/commit/8ea2397fba8034443b4d1c2394406bd97ecc1a13)
- fix(js): ensure onLoadError is invoked for any part of the initialization process (#12394) ebd828108a [`1eaaced`](https://github.com/rive-app/rive-wasm/commit/1eaaced2dc831878d70f9a4afca13c0aa6edded4)
- fix(tests): make Rand produce identical sequences across platforms (#12432) 9a8f7e7a19 [`817fdbb`](https://github.com/rive-app/rive-wasm/commit/817fdbb44a63b86aac6e7c1318db541bf224124c)
- feat(scripting): Mat4 affine fast paths + reverse-Z perspective (#12454) 072832aecc [`889f9fb`](https://github.com/rive-app/rive-wasm/commit/889f9fb82857b83d77e57b7b4cc8ea9d6606f9e5)
- feat(Command Queue): Add draw key cancellation (#12451) 7c539a46ff [`7dcec81`](https://github.com/rive-app/rive-wasm/commit/7dcec81cdc2a47d19be9470d6ab6ac63a7a0912e)
- track state machine state for profiler (#12434) 565f8ad739 [`5d8b0fe`](https://github.com/rive-app/rive-wasm/commit/5d8b0fe4d5a0f6aca5a9208603b011c1a1a4ee44)
- feat(scripting): first-class Mat4 type with SIMD multiply (#12445) a076a8abde [`db0eb6c`](https://github.com/rive-app/rive-wasm/commit/db0eb6c6e2f7a404810964c482c45762ba084b00)
- chore: Add more Stateful Component tests (#12438) 13be041786 [`b5b04d3`](https://github.com/rive-app/rive-wasm/commit/b5b04d3574d8bd2ecd446b3616268925718b31ee)
- Split Ore Context into per-backend subclasses (#12442) ee268b5467 [`26f62a9`](https://github.com/rive-app/rive-wasm/commit/26f62a930af8c6ea224f3eeb5c048a166d1ef627)
- refactor(unreal): main branch compatability (#12440) 66dbcd05f3 [`d8a5b83`](https://github.com/rive-app/rive-wasm/commit/d8a5b83814ca69667b93c66ba9fe5e48ad23f5cc)
- Add code for tier levels on profiler (#12411) 0a621bb320 [`576069d`](https://github.com/rive-app/rive-wasm/commit/576069d22336777962f49ac4a1a95d3a952461b7)
- fix(vulkan): Resolve driver crash on some mobile GPUs (#12403) 1deebb93aa [`9d47a27`](https://github.com/rive-app/rive-wasm/commit/9d47a27dc958d7d0173150a5c02f480be88b2cbe)
- fix: make `SimpleArray` constructor overflow safe(r) (#12313) ea38312ee1 [`5adb712`](https://github.com/rive-app/rive-wasm/commit/5adb712b2e7e92608575a995381a5dc0dc2b61be)
- Expose context:preferredCanvasFormat() to Dart-hosted scripts (#12419) 852622182f [`273da87`](https://github.com/rive-app/rive-wasm/commit/273da87dbf9265cdd54bc20d41a0a48c04a897a6)
- chore: Stateful component input/output display name (#12406) 1c0be407fa [`0d8993e`](https://github.com/rive-app/rive-wasm/commit/0d8993eae8cb9bc0068f6b9592ca3fdadd3128ef)
- fix(ore): depth only pipeline (#12408) a2f90edf62 [`815c0f4`](https://github.com/rive-app/rive-wasm/commit/815c0f4b3af33d8963701eab9ec5ddb318a07621)
- feat(ore): 3D (#12319) 462e0574ec [`c9a1f12`](https://github.com/rive-app/rive-wasm/commit/c9a1f1233d209cc5efc62a95fe6c30fe369d64b7)
- fix(d3d12): sampler heap rotation must re-create immutable samplers & initialize unused SRV  (#12399) 27bd52389b [`9612c65`](https://github.com/rive-app/rive-wasm/commit/9612c6536d2fe40325ec52f10604b859fe1ffdc3)
- feature(scripting): expose view model image properties (#12390) 48d4b69f15 [`de7f580`](https://github.com/rive-app/rive-wasm/commit/de7f580b59dd34767f6b340b86c1322533315beb)
- Enumerate Compressed texture formats (#12358) 5e9fc9910b [`080455a`](https://github.com/rive-app/rive-wasm/commit/080455abe602e35c4fdaaff3277ad525e83046ab)
- fix(d3d12): image samplers must use default-mode filter, not comparison (#12395) cdfb9acc06 [`d0c1286`](https://github.com/rive-app/rive-wasm/commit/d0c128645da1d7523c07251f88c84db75a724b25)
- fix(cmdq) fix race condition (#12392) 3698608ea4 [`bb0a661`](https://github.com/rive-app/rive-wasm/commit/bb0a661c8378d26fb59aea2b2be3a48c48245ce9)
- Nnnnn scripted properties lifecycle (#12375) 1df363d3b8 [`fd4761f`](https://github.com/rive-app/rive-wasm/commit/fd4761fd82a2f3cda749d00da7fd4932ec991a0a)
- fix: Layout ScaleType keying with percent units bug (#12388) 1f4b65d3dd [`b21dfb2`](https://github.com/rive-app/rive-wasm/commit/b21dfb24c7aa27e3fa572f1729afd6839bcc8b8a)
- fix(d3d12): rebind invalidated root descriptor tables after sampler heap rotation (#12387) 9354e62e9a [`aeea3b2`](https://github.com/rive-app/rive-wasm/commit/aeea3b295cf01aca7c8e02afc4fa553f6811ac10)
- feat(ui update): data value toggle [flagged] (#12357) c8af6cfdcc [`206f1aa`](https://github.com/rive-app/rive-wasm/commit/206f1aa2c7b759af124617f5d73a27bbcec8c7c0)
- chore: Rebaseline silvers (#12379) a3dd13b312 [`35dc420`](https://github.com/rive-app/rive-wasm/commit/35dc4207affd7ce8c77672717baebd122e2bd303)
- chore: validate size of lists before iterating (#12365) 1a5100efcf [`391862d`](https://github.com/rive-app/rive-wasm/commit/391862de25c23275c2ee0c3495957b99555a24c9)
- fix(renderer): Only apply barriers on drawGoup boundaries (#12347) 31aa875e47 [`3eba7f0`](https://github.com/rive-app/rive-wasm/commit/3eba7f0efb25f0b96df52c15780a4e2b6ccc425d)
- feat(cmdq): sync mouse events (#12322) d2cf8f885b [`5b5a3e5`](https://github.com/rive-app/rive-wasm/commit/5b5a3e5d38f1ff772bc83492f8d4d5a4d9573ba1)
- Fix Runtime Compressed texture loading (#12338) 5e1daebe83 [`960167f`](https://github.com/rive-app/rive-wasm/commit/960167f4d7a0620c857fd47b02337f80ad9db4aa)
- feature(scripting): expose access to list index property (#12286) 1b04939b52 [`6f90515`](https://github.com/rive-app/rive-wasm/commit/6f90515b650d4c8034986d1bbc69d23b8ca2a96c)
- feature - RSTB edit-time generation (#12341) 25e5123be4 [`0334eaa`](https://github.com/rive-app/rive-wasm/commit/0334eaa5bf3e455773cb79326ca6350a51422b50)
- feature(focus): add support for focus traversal actions (#12327) eb578eb9f6 [`097073a`](https://github.com/rive-app/rive-wasm/commit/097073a8785ad63bff78e91f0728752221ce7a81)

## [2.37.5](https://github.com/rive-app/rive-wasm/compare/2.37.4...2.37.5) - 2026-04-28

### Commits

- chore: tag 2.37.5 [`3f4ebae`](https://github.com/rive-app/rive-wasm/commit/3f4ebaee781dc79d15957d70895a164f9e3485f7)
- fix(scripting): clear scripted view model cache when instance changes (#12325) bc28f6b706 [`e04b021`](https://github.com/rive-app/rive-wasm/commit/e04b0216bb5bd02734ade4d8af77dd2e76ea6ef1)
- chore(renderer): pre-Ore PLS misc fixes (#12324) 53d9569d3e [`8ded17a`](https://github.com/rive-app/rive-wasm/commit/8ded17a8f8184ada997dd7d1fba657d953e7f782)
- Runtime compressed texture support (#12026) 7009e7fdec [`ed02349`](https://github.com/rive-app/rive-wasm/commit/ed0234969cd0a996fe41e9afbf0aa67880af118a)
- fix(d3d12): three spec-compliance fixes uncovered by stricter D3D12 validation (#12316) 68e0e5ef0d [`e928c93`](https://github.com/rive-app/rive-wasm/commit/e928c930f404e32e6214e8a79d4041d7cc6723cd)
- feat(runtime): added clear list command (#12301) fe2c92535c [`314d6a9`](https://github.com/rive-app/rive-wasm/commit/314d6a995f6943e8ccb38b9505866132409f6e09)

## [2.37.4](https://github.com/rive-app/rive-wasm/compare/2.37.3...2.37.4) - 2026-04-24

### Commits

- chore: tag 2.37.4 [`e586055`](https://github.com/rive-app/rive-wasm/commit/e586055527909602aa92d94a6dace1078b7ef7a4)
- chore: Add additional nullptr checks in ArtboardComponentList (#12292) 87fbb1cdff [`5581955`](https://github.com/rive-app/rive-wasm/commit/5581955bf70d8976c60254de1a9c50c128e70582)
- refactor(semantic): simplify SemanticManager refresh() bounds and ordering (#12282) d5bd1a0bd8 [`23bd88f`](https://github.com/rive-app/rive-wasm/commit/23bd88f3fd1d92a05938ec45ec40f5020ebf7523)
- Nnnnn focus management fixes (#12290) 12495d656d [`0c2704b`](https://github.com/rive-app/rive-wasm/commit/0c2704be80ec1a01c8aa7859483ca1f977195ce6)
- feature: add support for data binding solos to enums (#12009) ab78bca1e5 [`0c2de4f`](https://github.com/rive-app/rive-wasm/commit/0c2de4f332896bf0eeabccacc500841ac2402df3)
- fix: do not default artboard value to 0 to avoid initializing to wron… (#12007) d722a63bb8 [`c88bd38`](https://github.com/rive-app/rive-wasm/commit/c88bd38492a38346f831f23190a8a05d5ae1cb16)
- feat: accessibility semantics (#11896) 30ace69c91 [`f577ced`](https://github.com/rive-app/rive-wasm/commit/f577ced09699fdca5403245277fae3f21941a1f7)
- chore: ensure stateful components are bound (#12241) c352234f45 [`c6f4052`](https://github.com/rive-app/rive-wasm/commit/c6f4052672af7a78ae51adacf047607b588d7fad)
- Texture compression cli tool (#12115) 77f2cf82a4 [`6e0b29f`](https://github.com/rive-app/rive-wasm/commit/6e0b29f9233a90cc28d986ccef6591b8c9cd1681)
- fix: ListenerAction import and stateful ArtboardHost calls advanced() (#12238) 4ce0cedebd [`f94d6b2`](https://github.com/rive-app/rive-wasm/commit/f94d6b2120936ba4715618a754640eefb0dc5540)
- feature: add support for draw index on artboard component lists (#12234) d83826e10b [`f8083bd`](https://github.com/rive-app/rive-wasm/commit/f8083bdb3aa2430b69c517c0c8f3fd2e5e5563ea)
- fix(unity): add missing libpng symbol renames for Unity 6.4+ WebGL builds (#12236) 4744c8972a [`b593e79`](https://github.com/rive-app/rive-wasm/commit/b593e79f74b67b6673e826bd09ebd1e6296707a6)

## [2.37.3](https://github.com/rive-app/rive-wasm/compare/2.37.2...2.37.3) - 2026-04-20

### Commits

- chore: tag 2.37.3 [`f527948`](https://github.com/rive-app/rive-wasm/commit/f5279481b4463e0de110ac1f7076414e1723031b)
- fix: for single-touch mode, track the primary fingers movements only (#12227) 7b89ab2a1c [`2168ba4`](https://github.com/rive-app/rive-wasm/commit/2168ba443ccd66ddd76263964094f959e4ea68cc)
- fix(runtime): leak in ElasticScrollPhysics helpers (#12226) f6fa7f21cf [`a5c64ae`](https://github.com/rive-app/rive-wasm/commit/a5c64ae3d54d4b290d44e079dee7fc80245642e7)
- feat: TextInput Tool Improvements (#12221) 5bd28c734a [`595e26b`](https://github.com/rive-app/rive-wasm/commit/595e26bcf757bac13d9f2d8713e9f9259bb8e56b)
- feat(renderer): Implement clip for clockwiseAtomic (#12120) da326b3fca [`f1cedb7`](https://github.com/rive-app/rive-wasm/commit/f1cedb7bc5b0ac2a7195154e1aa8fb91366c726b)
- feat(cq): add success callbacks for instantiations (#12213) e5ce0c3387 [`1f3600a`](https://github.com/rive-app/rive-wasm/commit/1f3600ab618e0dcfe42d7d7cd780a68aed64a13d)
- fix: null-terminate char-array shaders in MSVC mode (#12218) 6d3708536a [`ecce5e0`](https://github.com/rive-app/rive-wasm/commit/ecce5e0df6736ee94efe9eb30efc47837a3f59bc)
- feature: add support for triggering actions on state transitions and … (#12209) 235ca76b31 [`28b4b35`](https://github.com/rive-app/rive-wasm/commit/28b4b354b2760237b9632504b9ec6d2f42012bc6)
- fix(Android): Fix linking issues on ARMv7 devices due to TLS relocations (#12175) a921b11eb8 [`ff394fc`](https://github.com/rive-app/rive-wasm/commit/ff394fc13b92978772276d2c2249bddfb191d717)

## [2.37.2](https://github.com/rive-app/rive-wasm/compare/2.37.1...2.37.2) - 2026-04-17

### Commits

- chore: tag 2.37.2 [`68ce5df`](https://github.com/rive-app/rive-wasm/commit/68ce5df3496f3c05fc681fc2db9c959e144a4527)
- chore(runtime): Remove tess renderer (#12207) 862f1ff44c [`01452a0`](https://github.com/rive-app/rive-wasm/commit/01452a05ce0e218bfaff7eaf635c4122f8135c55)
- feature(scripting): add support for remove and removeAt (#12201) 0015c1d29e [`bf05e29`](https://github.com/rive-app/rive-wasm/commit/bf05e294ed704cda9d615884d277e447acba4c1e)
- fix(editor): track orphan ScriptedProperty on ScriptingContext (WITH_… (#12195) 0475399dc5 [`666c6ae`](https://github.com/rive-app/rive-wasm/commit/666c6aeab958b8bdc075713fcf10aceda6d92b05)
- fix(webgl): Update to latest PLS api (#12192) c8d7c868ca [`0790445`](https://github.com/rive-app/rive-wasm/commit/07904450bb726399e36342197edbf4e37f4b02df)
- fix: include BlobAsset in File::read() asset import switches (#12191) a8142e0e4f [`62a9d33`](https://github.com/rive-app/rive-wasm/commit/62a9d335f85032fe0cccf137a954123f126ab16b)
- fix: create new render path if a path is used multiple times in the s… (#12182) 85a72f0ffd [`8bd63e7`](https://github.com/rive-app/rive-wasm/commit/8bd63e71e5cb614cc802150f410d4c1902c6cf2e)
- fix(wgpu): honor offscreen render target in testing_window_wgpu (#12174) f129648151 [`525208f`](https://github.com/rive-app/rive-wasm/commit/525208fdbadb6c5db07457902deade29e607e6b9)
- Handle linebreaks in single/multiline TextInput (#12154) dab97cd7b1 [`74b0c10`](https://github.com/rive-app/rive-wasm/commit/74b0c10f0eb7f843bfe2eab188ea47a0da96a1d4)
- Feat: Rive Renderer in Recorder (#12113) 7adf1e50c8 [`5969740`](https://github.com/rive-app/rive-wasm/commit/5969740cb552d0fd66cc2808e36945b0d38b83f4)
- fix(editor): Fix Viewmodel duplicate naming & databind preview toggle stuck after undo (#12132) 223c4c3721 [`6f85294`](https://github.com/rive-app/rive-wasm/commit/6f852944c7fc9201738509e0f22d0fd2e005897c)
- fix(runtime): advance view models from bindable artboards (#12135) f1f9769606 [`f940a9d`](https://github.com/rive-app/rive-wasm/commit/f940a9da1aa7f2aa334a49e2e5b75b385d67ffb7)
- fix: look for view model properties by name and type (#12133) 51992ddcda [`c7e6a2b`](https://github.com/rive-app/rive-wasm/commit/c7e6a2b64caa88e42ddc550ee1373a8e12739318)
- fix(Vulkan): Fix saturation blend mode on some devices (#12111) b6b80d795a [`801945d`](https://github.com/rive-app/rive-wasm/commit/801945dffb1dcbc6c5b5567ad91b9aebdfe4f868)
- feat: Single/multiline support in TextInput and improved scrolling (#12127) 74f49dd1be [`83596a1`](https://github.com/rive-app/rive-wasm/commit/83596a1dc81d9ac6f582067eb0b1fdabe096a118)
- Get the downstream rive-runtime Linux tests passing (#12121) 1902f9ddf3 [`deefb22`](https://github.com/rive-app/rive-wasm/commit/deefb22e7377fd536418484ac2dba4b129eaa176)
- chore(testing_window): Default shader compilation mode changes (#12119) 49e0b94a5f [`4a2509b`](https://github.com/rive-app/rive-wasm/commit/4a2509b6ec7025a6b80432789be82e1ca3f38fb2)
- refactor(tests): Refactored deploy_tests to use the same file instead of one per console (#12116) 478898e6b4 [`0fb07fe`](https://github.com/rive-app/rive-wasm/commit/0fb07fe3dc635e4fe6c821c92ba77de18d2f8534)
- feature: add support for component based conditions (#12059) 5483819400 [`d167d80`](https://github.com/rive-app/rive-wasm/commit/d167d80cf92313e36062e8418da56ef931b89ca5)

## [2.37.1](https://github.com/rive-app/rive-wasm/compare/2.37.0...2.37.1) - 2026-04-09

### Commits

- chore: tag 2.37.1 [`fae9cc6`](https://github.com/rive-app/rive-wasm/commit/fae9cc6b42ee8a63a43b496f157dbce271aef5b6)
- chore(unit_tests): Get inline shaders compiling in MSVC (#12100) d3d433b8b3 [`f6a20c7`](https://github.com/rive-app/rive-wasm/commit/f6a20c7a5cbdd00257cd147ab5be73f87c2388ac)
- docs: update JS readme (#12088) 3f39f0349a [`34f012c`](https://github.com/rive-app/rive-wasm/commit/34f012c8ec92854eb71f6ff99d1931eea5a64203)
- fix: add bash-native VS dev environment setup for Windows (#12094) d302b78b45 [`3bdc154`](https://github.com/rive-app/rive-wasm/commit/3bdc154667fb9aa8b2d591657e06447c0724989a)
- fix(editor): Store ScriptedContext on ScriptedObject for disposal (#12070) cb54233310 [`0f24983`](https://github.com/rive-app/rive-wasm/commit/0f24983c51380e3af5b8a7a7ee1e6cb64578e01d)
- fix(runtime): when an interpolation duration is set to zero, reset th… (#12086) 3afc336770 [`9d2b8ad`](https://github.com/rive-app/rive-wasm/commit/9d2b8adac64793c363ad5296f07413ff17c86b41)
- fix: add new types to be released in high-level runtimes too for package.jsons [`daf94c2`](https://github.com/rive-app/rive-wasm/commit/daf94c2d113b8cb119eff81a312122275deea5fd)
- fix: remove the old webgl package variants [`bb11211`](https://github.com/rive-app/rive-wasm/commit/bb112114b9e0df2e67c08b6b99eb971a21d56476)
- feat: Image Fit & Alignment when parented by Layout (#12057) ca2ce7d096 [`cc8ecee`](https://github.com/rive-app/rive-wasm/commit/cc8ecee15e09a48d6910bb97196a32c1794757bd)
- chore(runtime): Enum bitset refactor and new enum util functions (#12038) 19c486654a [`3ed9240`](https://github.com/rive-app/rive-wasm/commit/3ed924099368e592b1f78fc6ccd4a069c5451cdd)
- chore(glsl): Rename PLS_*_ATOMIC to PLS_*_UAV (#12056) 2390433e6b [`7db0a6b`](https://github.com/rive-app/rive-wasm/commit/7db0a6b42de4d4ae55198047d7d6ae7c43e36d2b)
- chore(runtime): Remove duplicate degreesFromRadians function (#12054) 44a307ef2e [`2d4266b`](https://github.com/rive-app/rive-wasm/commit/2d4266b37750a8e51242f34c921c58930639c9ea)
- fix(runtime): memory leak with listeners on scripted view model prope… (#12047) 3201f83d97 [`bcbb7c5`](https://github.com/rive-app/rive-wasm/commit/bcbb7c5c388d67acfceee1783f3a245af1c86393)

## [2.37.0](https://github.com/rive-app/rive-wasm/compare/2.36.0...2.37.0) - 2026-04-03

### Commits

- chore: tag 2.37.0 [`20f3572`](https://github.com/rive-app/rive-wasm/commit/20f3572332a8bafdfb7fc4f7d424c59c6d68b27a)
- chore: add duration to audio API (#12040) a3c233b32a [`0cb3674`](https://github.com/rive-app/rive-wasm/commit/0cb367476723933ab4821625568a608ea1645e4f)
- feat(vulkan): Add ability to pre-build draw pipelines (#11945) 15be2c7178 [`d988ab7`](https://github.com/rive-app/rive-wasm/commit/d988ab73372306485c53ff66ce05535508730885)
- Bind stateful component VM instances with provided instances (#11999) 46c241d197 [`0f712bf`](https://github.com/rive-app/rive-wasm/commit/0f712bfc0da5683395ac898a078be49c09a97b44)
- feature: provide text and keyboard inputs to drawable scripts (#12002) b76bd385af [`75b195a`](https://github.com/rive-app/rive-wasm/commit/75b195a4c446acccb78a098da67d0e1a0264c05d)
- test(gl): Reset atlas type back to r16f after changing it for testing (#12000) a5ba42dab9 [`fbb040f`](https://github.com/rive-app/rive-wasm/commit/fbb040f3cdd812992460079180de1431d465aa91)
- Stateful component fixes (#11982) a10b1aecc6 [`08f4c10`](https://github.com/rive-app/rive-wasm/commit/08f4c10abad4caa813ee111a276ed4595151857f)
- Nnnnn state machine key input listeners part 4 (#11979) cf9c8526a5 [`1cb858e`](https://github.com/rive-app/rive-wasm/commit/1cb858e8d12b6a2a3fd28680af91fa167de85bf9)
- fix(renderer) gamma correction fix (#11949) 5513f3f042 [`46e69fe`](https://github.com/rive-app/rive-wasm/commit/46e69fe01aae5f114bccf171ec526e517a9d4d72)

## [2.36.0](https://github.com/rive-app/rive-wasm/compare/2.35.4...2.36.0) - 2026-03-27

### Commits

- chore: tag 2.36.0 [`d376e7d`](https://github.com/rive-app/rive-wasm/commit/d376e7dbcef2a7672c78a77c00b7cda4c2d5b263)
- feat: expose view model name from view model instance as a property on viewmodel_runtime_instance (#11944) 85c89c739c [`824640c`](https://github.com/rive-app/rive-wasm/commit/824640c58fbaf8d99f1c77a15d35386aa71db730)
- fix(editor/runtime): Honor path effect shape for inner vector feathering (#11971) 263c8a422d [`73ceb3a`](https://github.com/rive-app/rive-wasm/commit/73ceb3a83e77bd48af0b2df02c6428710673a15e)
- Disable broken tests for now. (#11959) 31ff9f971a [`209a406`](https://github.com/rive-app/rive-wasm/commit/209a4069da3fed982b24bda4abc793d8dfc40d86)
- Nnnnn state machine key input listeners part 3 (#11952) a77fcaadfe [`9d1fbd5`](https://github.com/rive-app/rive-wasm/commit/9d1fbd5eca050647aebe66ae507a10f83c42c2e6)
- chore: Use structured Github Issue forms across runtimes (#11828) 50b70f682a [`0929c2d`](https://github.com/rive-app/rive-wasm/commit/0929c2d56c63d84f4be7ca58b3fe38ff56abbb4d)
- fix(runtime): Databind State machine transition duration (#11947) 98ac9c07a3 [`5b4cc06`](https://github.com/rive-app/rive-wasm/commit/5b4cc064fe33a625169727fc5de60a4d90ce6424)
- fix(runtime): Add nullptr check for ConditionComparison during transition (#11955) fc1c3488ec [`8cfc88d`](https://github.com/rive-app/rive-wasm/commit/8cfc88d849968a5e7784a09dd005464ff98a8357)
- fix build: looks like a `rivestd` got left behind by a merge (#11953) 5069323843 [`31b98f0`](https://github.com/rive-app/rive-wasm/commit/31b98f04242fc28c387297fdb4ced7ca1bfefbea)
- fix(unity): add symbol renames to prevent HarfBuzz collisions with Unity (#11951) c17d930238 [`80d0c38`](https://github.com/rive-app/rive-wasm/commit/80d0c38f95c56ecec6f9089f7364198011d177fd)
- Nnnnn state machine key input listeners part 2 (#11936) 8a82cf2e25 [`b6d599f`](https://github.com/rive-app/rive-wasm/commit/b6d599f49ce0279ab9e7b23bb9ebc39540dc1616)
- chore: Bump core runtime to C++17 (#11946) 235eba5b6b [`5890692`](https://github.com/rive-app/rive-wasm/commit/5890692aab891212e41d02fdc1df7f234242df08)
- feat: optimize wasm and js build script and add some features to profile Rive (#11921) da1ef24f0f [`8956c9c`](https://github.com/rive-app/rive-wasm/commit/8956c9cc4f270954f717cb9d2b7cecd76bd4aee1)
- fix(runtime): store relinked view model instance on nested artboard (#11931) 76c7232fa1 [`5e2a4c4`](https://github.com/rive-app/rive-wasm/commit/5e2a4c4d8ac95f62ee5c379bde0ca622e0d6a6fd)
- feature: add support for sending keyboard inputs to focused elements (#11924) 19486d13d0 [`13d4d29`](https://github.com/rive-app/rive-wasm/commit/13d4d2965e9afe416c1472ffcc44c177ad16c62e)

## [2.35.4](https://github.com/rive-app/rive-wasm/compare/2.35.3...2.35.4) - 2026-03-23

### Commits

- chore: tag 2.35.4 [`b38a584`](https://github.com/rive-app/rive-wasm/commit/b38a58405f76735bdf0856cb32ccc70efb091e2b)
- fix: Fixes occasional mesh crash on each draw with different technique to grab uv, vtx, indices from WASM heap (#11911) 6033a9a49b [`5c70f18`](https://github.com/rive-app/rive-wasm/commit/5c70f18651a6c32a4b3dc94a70bb00356c6825c9)
- Add support for setting ViewModel value using Listeners and comparing ViewModels in Transition Conditions (#11917) 46a089fc12 [`bee1d1a`](https://github.com/rive-app/rive-wasm/commit/bee1d1a692f06e434ea4ef8d5197e622ca332a21)
- chore: skip focus nodes that are collapsed or fully transparent (#11916) 57139fa664 [`51b0c5b`](https://github.com/rive-app/rive-wasm/commit/51b0c5b0803ed8b6ab48345b5727f6e42897c5e9)
- fix: type enum issue with vm property DataType. re-expose the enum for runtime use (#11915) c07d10f899 [`a82466e`](https://github.com/rive-app/rive-wasm/commit/a82466e98ef8eb41817d43ff46453554a049268c)
- Nnnnn library export fixes (#11884) 68176685ac [`89e956e`](https://github.com/rive-app/rive-wasm/commit/89e956edc1ab67ba62058fa281de8094fe7ccf4e)
- feat(vkcwa): Implement advanced blend (#11858) 37c39e85d4 [`327710e`](https://github.com/rive-app/rive-wasm/commit/327710e3b942f52f84e2ffa3a8bced82f972cf94)
- Bind ViewModelInstanceList with Stateful Components (#11878) e4abf64f44 [`3b38385`](https://github.com/rive-app/rive-wasm/commit/3b38385d35efbf49349f01448d62c5e47f8e8857)
- fix: correct emoji image buffer size and dual-presentation fallback (#11876) 7640c5a47a [`f8e57de`](https://github.com/rive-app/rive-wasm/commit/f8e57de6078fd42c72eb1c7f34afa7be4a8c54eb)
- feature: add support for removing all elements from a view model list (#11872) 354acb8533 [`0a1c9a6`](https://github.com/rive-app/rive-wasm/commit/0a1c9a69217043ac0066ffd4fa41165c8cbad174)

## [2.35.3](https://github.com/rive-app/rive-wasm/compare/2.35.2...2.35.3) - 2026-03-16

### Commits

- chore: tag 2.35.3 [`51315fd`](https://github.com/rive-app/rive-wasm/commit/51315fd8f8f35100276258ac7e757dfd331b1a66)
- feature: add support for multiple inputs on listeners (#11862) 501b7f488c [`4cd4607`](https://github.com/rive-app/rive-wasm/commit/4cd4607f079503933f43040222470d81e33948dc)
- feature: emojis! (#11857) 89305a5fed [`93f2356`](https://github.com/rive-app/rive-wasm/commit/93f23564dcb913cef883175a792082fb177391cd)
- fix(runtime): Don't early out when processing KeyedObjects with missing objects (#11856) 3eb4211852 [`d25b756`](https://github.com/rive-app/rive-wasm/commit/d25b7563feacd3c9f7c70c257516ca8223421bf0)
- Component Input/Output Properties (#11854) 3034940065 [`50d11aa`](https://github.com/rive-app/rive-wasm/commit/50d11aaa23b92e6f5a7eeda3fa8274f713ab440f)
- fix(apple): support language hints, create font from tables (#11807) 30fcb84a44 [`e1266c4`](https://github.com/rive-app/rive-wasm/commit/e1266c4b5cbc370095afc74426289bec5c9b59c2)
- feat(renderer): Enable reordering on clockwise mode (#11843) b5b724b93a [`ecdee3a`](https://github.com/rive-app/rive-wasm/commit/ecdee3a2d703d372abdc5e9c409c1c2d139715c9)
- Stateful Component Properties (#11800) b09cb6b29e [`52b8003`](https://github.com/rive-app/rive-wasm/commit/52b8003100c241118818514a5aae50d99997ea66)
- feature: add support for replacing view model property values (#11826) c8242bfa23 [`f8101f8`](https://github.com/rive-app/rive-wasm/commit/f8101f82b6a6210b01202be9c498519873909f0c)
- fix: missing psql install (#11838) 96919e93b7 [`34f2043`](https://github.com/rive-app/rive-wasm/commit/34f2043487beca75d3d539da4c2073405a01d8b7)
- chore: bump to luau 0.711 (#11837) e74f1cb12e [`a9a5690`](https://github.com/rive-app/rive-wasm/commit/a9a56903d439ea5512f5fb9ead86a865d0cb7493)
- feature: RenderCanvas, a GPU texture usable as both render target and render image (#11836) 2b8d8a0b03 [`d1d57fc`](https://github.com/rive-app/rive-wasm/commit/d1d57fc317aaf5c0a4497cd6834d0015464ca391)
- Focus nodes (#11814) 017a4f41e3 [`c73c0e9`](https://github.com/rive-app/rive-wasm/commit/c73c0e9da3efa39715b63e05278fea0340af90cb)

## [2.35.2](https://github.com/rive-app/rive-wasm/compare/2.35.1...2.35.2) - 2026-03-09

### Commits

- chore: tag 2.35.2 [`1156d6b`](https://github.com/rive-app/rive-wasm/commit/1156d6b6ed8b1a59cb044b551d015c20c84eb85d)
- fix(gl): Enable linear filtering on the atlas texture (#11818) 3312a8f159 [`e8ccf0f`](https://github.com/rive-app/rive-wasm/commit/e8ccf0f6b634490f5faccef772f94a034f04091b)
- fix: restore indexing order of view model symbols (#11817) f7c0374b8f [`05c2f29`](https://github.com/rive-app/rive-wasm/commit/05c2f29d0ebabe317f0a7ebecfceb7aa485dbac1)

## [2.35.1](https://github.com/rive-app/rive-wasm/compare/2.35.0...2.35.1) - 2026-03-05

### Commits

- chore: tag 2.35.1 [`62990c1`](https://github.com/rive-app/rive-wasm/commit/62990c1dc33da80e711ef12814e6d985b22fe56c)
- Simplify Renderer Sort Key Generation (#11782) dd441653df [`8b2f44a`](https://github.com/rive-app/rive-wasm/commit/8b2f44a209eb03b399fcc9436febeb8415effe96)
- fix: reinit scripted objects owned by the state machine (#11783) 72f38fef07 [`01f5683`](https://github.com/rive-app/rive-wasm/commit/01f5683bf0b6c60e88fdd0bde3f3fc55d8e909ee)
- chore: make viewmodel references safer (#11781) 0961388866 [`3fb2c61`](https://github.com/rive-app/rive-wasm/commit/3fb2c6159f44f2c8b39fa3db0679393ac30a0cc3)
- fix(unit tests): Update a test case to have a correctly-formatted category (#11778) 4edb867bde [`3ddbb43`](https://github.com/rive-app/rive-wasm/commit/3ddbb43200e01fd3f77e3ac6d563636c5d00eaf5)
- Intersection board in renderer now allows overlap (#11724) 352adc26ac [`8e3b153`](https://github.com/rive-app/rive-wasm/commit/8e3b153b8ffe67fc207c62cd208b3f3446156ca3)
- feat(vkcwa): Move borrowed coverage to a dedicated subpass (#11761) 57feaeef08 [`42d050d`](https://github.com/rive-app/rive-wasm/commit/42d050dca97d376bb549ae2d1e003f59505e1dd0)
- fix: allow artboard conditions without data context (#11776) e9c66affc8 [`36d5a0f`](https://github.com/rive-app/rive-wasm/commit/36d5a0fe7aca2a37a0dd103c4d97f2ff3bf5f2ae)
- fix(editor): stop audio when playback is stopped (#11771) d8ff1c2d88 [`ce343b3`](https://github.com/rive-app/rive-wasm/commit/ce343b3571c2c1fce64dab1d0a4762af58249b00)
- Armor the use of mapped gpu buffers (#11738) c4874f9ca2 [`7b40026`](https://github.com/rive-app/rive-wasm/commit/7b40026edcad612a4602e4d4e0c333ea30b61eec)
- Create TesselationDataFormat.txt (#11767) 2d76643c5e [`2049dd0`](https://github.com/rive-app/rive-wasm/commit/2049dd03107d86d712d3a4dd2e56b9b95a5f6de6)
- feature: expand view model instance support in scripting (#11744) a1966ba517 [`f4bbcd4`](https://github.com/rive-app/rive-wasm/commit/f4bbcd48dfd44374335deccabc9c742c39af0022)
- ArtboardComponentList optimizations (#11757) a3ef3daa73 [`d8bf172`](https://github.com/rive-app/rive-wasm/commit/d8bf1724dfd3b6a48462ac1cc7fb00b770ea6c27)
- fix: only disable microprofile’s webserver for rive_native (#11729) fba8d3eb5a [`bea1ae8`](https://github.com/rive-app/rive-wasm/commit/bea1ae8675133182bec14efc01bee854d780f207)
- chore: do not advance data binds without source (#11727) 44b4d20401 [`a53abc7`](https://github.com/rive-app/rive-wasm/commit/a53abc7ec4089b8dd3a86648f33874806b04d527)
- refactor(rive_native): flutter runtime build without rive_tools (#11712) 0170b92c8c [`b8a6947`](https://github.com/rive-app/rive-wasm/commit/b8a6947ad364cb924336b59b885cdb8f48fbb574)
- feat(vk): Implement clipRect and dither for clockwiseAtomic (#11709) 78c811b5dc [`1fbbaf6`](https://github.com/rive-app/rive-wasm/commit/1fbbaf62dda3c4c846b4d76cf4b5f933412541a8)
- Stateful Components (#11706) 37f69c268c [`75bf84b`](https://github.com/rive-app/rive-wasm/commit/75bf84bbf5f336b4ca028ea82a62b9cca9a57eeb)
- fix(vk): Always use premultiplied alpha (#11674) 92387c12da [`d542478`](https://github.com/rive-app/rive-wasm/commit/d542478a57ef70449b73f5cfeb6dd0a461489d1e)
- Improve Library Script dependency import (#11681) 7a527f1881 [`e1f0958`](https://github.com/rive-app/rive-wasm/commit/e1f0958a24c95ea715fa63b7a21f0ef96c047732)
- Nnnnn update flamegraph UI 2 (#11695) 29c76e799a [`32dd2af`](https://github.com/rive-app/rive-wasm/commit/32dd2afea341761dc22777208b6ff007f5effcb1)
- fix(unreal): Fixed Mac RHI (#11694) 8e1ff5eb60 [`599f74d`](https://github.com/rive-app/rive-wasm/commit/599f74d3f4390f0d091c41579c0d2c7eee42c275)
- chore(editor): get viewmodel instances from cpp on demand (#11680) d04d8106fb [`c06140b`](https://github.com/rive-app/rive-wasm/commit/c06140bfbdc7583dcef40b3400ac6aaa4a906b23)
- Optimized feather (#11625) 72f05121ea [`ecc386b`](https://github.com/rive-app/rive-wasm/commit/ecc386b03cb12075334df5a4f452d4881ca030bf)
- Fix Lua stack imbalance when registering module (#11683) a03a19071f [`5c04149`](https://github.com/rive-app/rive-wasm/commit/5c04149b483d9d02becf3a931f67deb9d3e46cbe)
- Make better dithertypes image (#11664) 3fb7ee93b6 [`b03ad91`](https://github.com/rive-app/rive-wasm/commit/b03ad91c35b35ec7a399bd731357c012e28fd9fd)
- feat(renderer): Implement dither for clockwise mode (#11660) 1de6e822b1 [`68c4a65`](https://github.com/rive-app/rive-wasm/commit/68c4a65839818143c7e46551a0e878fe4ca50287)
- feature: Mirror Performance Profiling & Editor Performance View (#11667) 9ff17d62ca [`dd2ec6f`](https://github.com/rive-app/rive-wasm/commit/dd2ec6f394029ee605dc482031d4254f2e018f76)
- feat(vk): Add an option to disable fixed function clockwise mode (#11666) 838cad2bf2 [`824615a`](https://github.com/rive-app/rive-wasm/commit/824615ada707025b4210755e95ab9de7bf4f6709)
- fix(shaders): fix for angle gm (#11670) f4c16df15d [`bf176b0`](https://github.com/rive-app/rive-wasm/commit/bf176b0f18077af16fbe450a10a0161103c7904b)
- Convert Atlas texture to be Float16 from Float32 (#11637) ce781fdcc0 [`b7226ef`](https://github.com/rive-app/rive-wasm/commit/b7226ef78e843b7274a87817f1c9c110a55ac762)
- fix(renderer): Interleave positive and negative feather atlas triangles (#11654) 37764336db [`6396b39`](https://github.com/rive-app/rive-wasm/commit/6396b3906f118f2b408c89b4012f0a13efd3de4d)

## [2.35.0](https://github.com/rive-app/rive-wasm/compare/2.34.2...2.35.0) - 2026-02-12

### Commits

- chore: tag 2.35.0 [`2724030`](https://github.com/rive-app/rive-wasm/commit/272403008065a00cebdb3c2eb429aa8a5e3aac36)
- fix: Check for bindableProperty nullptr in TransitionViewModelCondition (#11653) aa788cab46 [`31702a3`](https://github.com/rive-app/rive-wasm/commit/31702a3853554179379109d9e9aa5f017aec5ad1)
- Microprofile on Mac (#11650) c0ee8aa205 [`f8cb9ba`](https://github.com/rive-app/rive-wasm/commit/f8cb9ba634dc9a34cc12bd70b8d1b2fdf26cee4e)
- feature: mirror! (#11640) c7217d5b3c [`dd94900`](https://github.com/rive-app/rive-wasm/commit/dd9490051687a7b236de380716edbb94fd7e76f7)
- fix: dispose ScriptedContext when ScriptedObject is disposed (#11616) a153b953bf [`14b091d`](https://github.com/rive-app/rive-wasm/commit/14b091d5086ea13cf8fd1cf141a8cef269394bb1)
- feature: expose audio engine absolute time for synced playback (#11619) 3109712183 [`25da9df`](https://github.com/rive-app/rive-wasm/commit/25da9dfe30b74b2a418c44fc7c39024c263362da)
- Add dither functions (#11282) 599f58a196 [`de763e8`](https://github.com/rive-app/rive-wasm/commit/de763e85d6677d15d9fe0009695c30fd3aa4c845)
- feat(vk): Add a "virtual tile" feature (#11589) d4355212e2 [`c405b78`](https://github.com/rive-app/rive-wasm/commit/c405b78899a769b7068f367fe7f4b9c92d673241)
- Changed namespace of RectanizerSkyline (#11617) 68d898e3de [`6ba93a7`](https://github.com/rive-app/rive-wasm/commit/6ba93a714baa5b5205ca41ae57f117723a0a50a4)
- fix(Unreal): UE platform updates (#11621) 9df72a3757 [`eeb7e0c`](https://github.com/rive-app/rive-wasm/commit/eeb7e0cfc7ce1fb44308115b586e14a0c05b4fef)
- feature(unreal): New Platform support (#11604) 7182effde6 [`eff251f`](https://github.com/rive-app/rive-wasm/commit/eff251f0f82e9c219f202658c103f6650b444da5)
- fix: use after free of lua_State (#11618) fb6d35a8d3 [`e1040b5`](https://github.com/rive-app/rive-wasm/commit/e1040b5a2a7f7ff7b77775613d639eebde26863d)
- Fix script compilation speed (#11592) c286304f4d [`da247dd`](https://github.com/rive-app/rive-wasm/commit/da247dd5e2efabdb638221a372a8e398c77d7b42)
- feature: fast function calls for Vector (#11602) 953dd2021b [`f611025`](https://github.com/rive-app/rive-wasm/commit/f61102545cfc1e94c00f512fa6a711aac0447b52)
- feature: add audio support on scripts (#11582) 3e2bbcf7f0 [`dc5d8e5`](https://github.com/rive-app/rive-wasm/commit/dc5d8e518dc351946bee4ce795e6a6f4a0a1a7e2)
- fix: remove metatable creation (#11598) bd80286805 [`57b7fdc`](https://github.com/rive-app/rive-wasm/commit/57b7fdce187e9b0b6a49696864a8d39428e362d6)
- feature: add support to provide view model instance to artboard and p… (#11590) 924040d3e2 [`afcd6d2`](https://github.com/rive-app/rive-wasm/commit/afcd6d219f00feb73a02c16d83c7dd79080055ac)
- feature: add support for deterministicMode for tests (#11562) 0bd4a639ab [`220de62`](https://github.com/rive-app/rive-wasm/commit/220de62b316833fe3b32f1208c82eef4b5cfda50)
- feature: add support for asPath and asPaint script methods (#11580) 6ce4ab9eb1 [`bd5f625`](https://github.com/rive-app/rive-wasm/commit/bd5f62507f5f7ea1522e7bac725f1e790380dce0)
- chore(Vulkan): Vulkan "core" is now Vulkan 1.1 (#11581) 9b93015635 [`2d3cdc2`](https://github.com/rive-app/rive-wasm/commit/2d3cdc2cf2a1205d9f21f2cf07852c2c8da83603)
- feature(editor): Importing a library script imports its dependencies (#11385) 11572bfdab [`3b0a5ad`](https://github.com/rive-app/rive-wasm/commit/3b0a5ade6b41000bba77d3ca57aa9ad1869dcb13)
- fix: missing blob_asset.json files (#11574) 0e3db43471 [`9271d3d`](https://github.com/rive-app/rive-wasm/commit/9271d3dd67bada685f172e5ad0120b9dcd13d133)
- fix: hit tests on leaves of collapsed layouts should not succeed (#11568) e680a845a5 [`c09e460`](https://github.com/rive-app/rive-wasm/commit/c09e4609082a61544f000787f063f412f4aa78c6)
- fix: luau stack on layouts (#11565) 55743a6610 [`bb0f837`](https://github.com/rive-app/rive-wasm/commit/bb0f8372b444e40f6fa49061223dd0b2d073234d)
- feature: expose data context via scripting (#11560) 02996b61bb [`b324a4b`](https://github.com/rive-app/rive-wasm/commit/b324a4b23f7aff284c12459768cc562d6cada06d)
- refactor(Renderer): Better Offscreen render support (#11521) b840c40aa1 [`e82c80b`](https://github.com/rive-app/rive-wasm/commit/e82c80b5aac56fa22d5d02c012ef5b097041217f)
- chore(Vulkan): Make the Vulkan bootstrapping code error handling more recoverable (#11536) 482babcfce [`c5354d7`](https://github.com/rive-app/rive-wasm/commit/c5354d7148e7691b745a5545b30b62a5e7f590d8)
- fix(fiddle_context): fix memory leak when window resized (#11557) 82290a8976 [`0def0e7`](https://github.com/rive-app/rive-wasm/commit/0def0e7031c948b2919f6a097bf70454fbebc66b)
- fix(editor): Fix crashes when resizing hierarchy panel and generating share link (#11556) 84435c6038 [`b91fcdb`](https://github.com/rive-app/rive-wasm/commit/b91fcdb0c20cfd81503d94ca0768cb962d606cdb)
- fix: Only apply layout interpolation on new frame (#11555) 4c6e0011da [`f4424ee`](https://github.com/rive-app/rive-wasm/commit/f4424ee51cf35cef4e3f71dfdf8e74637725ebf9)
- feature: blob asset! (#11554) fdaec2ec5d [`e29c3a8`](https://github.com/rive-app/rive-wasm/commit/e29c3a8b071e7d96c67fbdfd43b80c33dc2e1aed)
- feature: ScriptedRenderImage! (#11473) 12f56c871a [`4ed8c52`](https://github.com/rive-app/rive-wasm/commit/4ed8c52de2871c10600597e3392d00ec7007adc6)
- feature: bump to luau 706 (#11544) 0edc7b14a8 [`e854c88`](https://github.com/rive-app/rive-wasm/commit/e854c88be7e948d8b94163a9de9a93b690249d16)

## [2.34.2](https://github.com/rive-app/rive-wasm/compare/2.34.1...2.34.2) - 2026-01-27

### Commits

- chore: tag 2.34.2 [`952fe86`](https://github.com/rive-app/rive-wasm/commit/952fe8654268470954e0c8de31270cf443ae3276)
- Prevent layout animation on Artboards just added to ArtboardHosts (#11548) f16f751405 [`fbba869`](https://github.com/rive-app/rive-wasm/commit/fbba869f2f0c7b098c600714ceae8e263516807a)
- fix: crash on script dispose (#11542) e86db167ed [`cc21ba4`](https://github.com/rive-app/rive-wasm/commit/cc21ba47c435284599ba3d6585dc5e156e39cbc2)
- feature: expose root viewmodel to scripting via context (#11539) 0eadaaea47 [`1929167`](https://github.com/rive-app/rive-wasm/commit/192916729c870db27d1742feeb676fdc0e5a0e9c)
- fix(apple): use core text suggested fallback font if necessary (#11530) 147fe75b6b [`452d70c`](https://github.com/rive-app/rive-wasm/commit/452d70cf68c1e243c5f8b07af974701d5707f9ab)
- feature: add support for mapping view models to artboards in lists (#11524) 41002bf174 [`bfb27e6`](https://github.com/rive-app/rive-wasm/commit/bfb27e60ecdf54fef03d0c847f38738c750dc187)
- fix(UAT): script asset key id (#11525) e59db089ed [`8c89967`](https://github.com/rive-app/rive-wasm/commit/8c8996731e12ebbbfd6caa5ea5a09c335134420b)
- feature: add support for creating text runs from view model lists (#11519) 904f37cdf3 [`c1f9b8d`](https://github.com/rive-app/rive-wasm/commit/c1f9b8d78b75db4c801a4a3b8b8d71d6e0585520)
- Add copy/paste support for ScriptAssets (#11522) f2df4669c8 [`57197ab`](https://github.com/rive-app/rive-wasm/commit/57197abd24ad9efdffa4191042361cc45edfa7a1)
- Nnnnn add scripted inputs (#11494) a8418441ca [`cbfb94e`](https://github.com/rive-app/rive-wasm/commit/cbfb94eb07e03add9e55a1d712d9f9ffb0f80557)
- feature: add scripted transition condition protocol (#11479) 853b2a08b5 [`8997566`](https://github.com/rive-app/rive-wasm/commit/8997566d12a77b6c76667dfa6234ea57e6d43155)
- chore: process listeners in specified order (#11487) 3253c0beae [`16799e1`](https://github.com/rive-app/rive-wasm/commit/16799e1a759aac2e1219e8539be61f087740cfac)
- Add microprofile support (#11403) c83919a247 [`1940ce3`](https://github.com/rive-app/rive-wasm/commit/1940ce3083119820f81ed756f380e692ac0b7b2d)
- fix(gl): Get running on Adreno 308 (#11467) 28e95e51e7 [`0fb873c`](https://github.com/rive-app/rive-wasm/commit/0fb873c1e2092ac8f00f54391662bed3204c30cb)
- chore: Pass Lua VM from editor when decoding runtime File (#11458) f57124001d [`55228b5`](https://github.com/rive-app/rive-wasm/commit/55228b52214335e905c6a4f7f7e60bf03027a098)
- feature: scripted listener actions (#11468) f3a89390cb [`8f32cf5`](https://github.com/rive-app/rive-wasm/commit/8f32cf5c33f583b0733ca7d6aed81aa85a387bf3)

## [2.34.1](https://github.com/rive-app/rive-wasm/compare/2.34.0...2.34.1) - 2026-01-15

### Commits

- chore: tag 2.34.1 [`4700697`](https://github.com/rive-app/rive-wasm/commit/470069761f1a3fa6046aa596747ee6958c5a20fc)
- fix: dispatch a frame draw when canvas width or height changes (#11459) da69332bb9 [`281533b`](https://github.com/rive-app/rive-wasm/commit/281533b65e3be1af852e53b55599e4bbd3c98fdc)
- feat(Android): Scripting support (#11438) 9112280455 [`4621d7a`](https://github.com/rive-app/rive-wasm/commit/4621d7a0288b5ac1339d8a92497cf5e482edee01)

## [2.34.0](https://github.com/rive-app/rive-wasm/compare/2.33.3...2.34.0) - 2026-01-13

### Commits

- chore: tag 2.34.0 [`04aaf7a`](https://github.com/rive-app/rive-wasm/commit/04aaf7ac670dc02e19e4a67aba7dc77f70d9baf8)
- Fix ScriptedDrawable save/restore (#11451) e7142dcfed [`dce5351`](https://github.com/rive-app/rive-wasm/commit/dce535104be3d02b5c5b7ea0edb0a6590d8660b9)
- No double deref luau (#11448) 62fcec60de [`d23890b`](https://github.com/rive-app/rive-wasm/commit/d23890b978acdf2700c5cf3e590004f1c5639352)
- Add opacity support to ScriptedDrawables (#11446) 9b416a02f6 [`fee6824`](https://github.com/rive-app/rive-wasm/commit/fee68246186a1b896df56744126bbb222dc36e52)
- fix(scripting): search first parent transform component to build scri… (#11443) 99ca3a30cc [`44212d9`](https://github.com/rive-app/rive-wasm/commit/44212d9e7097488b76d9dd9be844c06aeb6b18a4)
- feature(scripting): add support for accessing view models and enum pr… (#11437) 620000211e [`341f45b`](https://github.com/rive-app/rive-wasm/commit/341f45bb2c0935bc99fa077ab17b7f097b9efde7)
- Nnnnn provide path node data (#11428) 67006966a5 [`27735c6`](https://github.com/rive-app/rive-wasm/commit/27735c6346e8e7e67f89e49cc26c57f58a348106)
- Scripting namespaces (#11429) f810efd11a [`f958426`](https://github.com/rive-app/rive-wasm/commit/f9584262348875aba19724e16ed5f644df1007ce)
- feature: add support for data binding scripted artboard inputs (#11423) 48d14f1521 [`ce7020e`](https://github.com/rive-app/rive-wasm/commit/ce7020edaf6f2c2620cacf8bad4dcf46d00c8d4b)
- feature: configure scripting timeout & improve Data warnings (#11425) 8328e97639 [`b3ae1e5`](https://github.com/rive-app/rive-wasm/commit/b3ae1e506f3a3c3ef1f99a91146ea04660329321)
- feature(scripting): instance linear animations (#11386) 722a1ae998 [`54d6424`](https://github.com/rive-app/rive-wasm/commit/54d6424e5b6c925a1fc76fa653afce98f8e5344b)
- feat(scripting): build dummy luau vm if disabled (#11422) 393e19b4fa [`f215708`](https://github.com/rive-app/rive-wasm/commit/f21570848edaa5a77992014c5668949908aaac5f)
- fix: Scroll with snapping max scroll target (#11419) ce274af56c [`fc6ec4c`](https://github.com/rive-app/rive-wasm/commit/fc6ec4c03eff1c0b495940eaa397914522172061)
- Nnnnn different fixes (#11415) 4b0ea7e631 [`119f95d`](https://github.com/rive-app/rive-wasm/commit/119f95de9aa325b92f65d2ee641f59c7acc7d34b)
- feat(scripting): forward declare luastate (#11418) a08d538dbf [`5a12457`](https://github.com/rive-app/rive-wasm/commit/5a1245702beeaaabae4df57f63455dec55b7cc3c)
- feature: pass view model instance to bindable artboard (#10815) 3734dc3ab9 [`a657839`](https://github.com/rive-app/rive-wasm/commit/a657839d1f9ec74da30504651bfc1b8870507673)
- Nnnnn fix memory lua issues (#11412) ba94f03ad0 [`cf03285`](https://github.com/rive-app/rive-wasm/commit/cf0328569c82a93a462f80fe30c1f72001acfcd5)
- fix: force a redraw when the canvas is resized (#11407) ad85a2bbf0 [`0469021`](https://github.com/rive-app/rive-wasm/commit/04690210696a808a600c2c92f6895cfc52d2d2cd)

## [2.33.3](https://github.com/rive-app/rive-wasm/compare/2.33.2...2.33.3) - 2026-01-08

### Commits

- chore: tag 2.33.3 [`739aeb8`](https://github.com/rive-app/rive-wasm/commit/739aeb86bdc109974fafd4c158b980ceec0b140a)
- fix: trigger change on solid color change (#11399) b5a73917b1 [`f646cd0`](https://github.com/rive-app/rive-wasm/commit/f646cd07cea6bf184a6348bfa4047cbcc16c4937)
- chore: advance scripting only if it is still active (#11394) 0488666fb0 [`cacc1bb`](https://github.com/rive-app/rive-wasm/commit/cacc1bbac64efe713c1e83b841e490f6b7503f21)
- chore: Move clockwiseAtomic shaders to the new system (#11388) 85c5519c6e [`70a383d`](https://github.com/rive-app/rive-wasm/commit/70a383d5d0f9a4f7b2d9e3586a19d351a319fcae)
- test: Add a 'paintType' option to player (#11371) 209e1b6d96 [`baac902`](https://github.com/rive-app/rive-wasm/commit/baac902c47eb4b75ec4b762367268ea76a4054aa)
- fix(runtime): ScriptedArtboard origin fix (#11395) 88f2054b8a [`1f38327`](https://github.com/rive-app/rive-wasm/commit/1f38327683a654e7503e2c00f6266d8ecf7e9114)
- fix(runtime): additional null checks on audio play (#11281) a4e9d50469 [`04fc85f`](https://github.com/rive-app/rive-wasm/commit/04fc85feca6d5e5beaf54e4e1cec6ba7d1491fa4)

## [2.33.2](https://github.com/rive-app/rive-wasm/compare/2.33.1...2.33.2) - 2026-01-06

### Commits

- chore: tag 2.33.2 [`66cf983`](https://github.com/rive-app/rive-wasm/commit/66cf9831c31f17db0ab34f19bf777d8f60c74aac)
- fix(scripting): some crashed related to paths (#11378) c05b97d6d5 [`c9be803`](https://github.com/rive-app/rive-wasm/commit/c9be803f05b765daa6b8d8261b87aa5c7046c4c7)
- chore: Enable with_rive_scripting flag for wasm (#11329) 8e395d6bb0 [`5b20c48`](https://github.com/rive-app/rive-wasm/commit/5b20c488c8c9ac9a5039aebe591c94602735829b)
- chore: complete groups path effects work (#11373) 8f9dae9f36 [`e16bc56`](https://github.com/rive-app/rive-wasm/commit/e16bc563785eecf3fab02a7d147f7a13162ffb76)
- feature: add group effects support (#11359) df0db41a9c [`3ca4d8a`](https://github.com/rive-app/rive-wasm/commit/3ca4d8a01325174c44f05379754186641fa73f8b)
- Nnnnn relative data bind all paths (#11346) 41d316c675 [`da3bf2c`](https://github.com/rive-app/rive-wasm/commit/da3bf2c70f7c8f1bae921be00c4a38b735a8d7cf)
- fix: lua error on in-flight path mutation (#11350) 56f08da6b1 [`6872214`](https://github.com/rive-app/rive-wasm/commit/6872214f1b087a04bf23e02644289773649bca1e)
- feature: add support for relative view model data bind paths for nested artboards (#11344) 923b32059d [`90ab6a7`](https://github.com/rive-app/rive-wasm/commit/90ab6a7cb33d2635efdefabd5e6ab80e8677f0da)
- fix: cast int as double when solo is bound to a number (#11332) 699b891b79 [`fd86801`](https://github.com/rive-app/rive-wasm/commit/fd86801b6da034abdb68615795e5a62f73fd8ee2)

## [2.33.1](https://github.com/rive-app/rive-wasm/compare/2.33.0...2.33.1) - 2025-12-19

### Commits

- chore: tag 2.33.1 [`cbb99a0`](https://github.com/rive-app/rive-wasm/commit/cbb99a0a901e70718bf9f229e31a15a6ced2bc88)
- Library Scripts export fix (#11294) 978d565911 [`7ba7d0d`](https://github.com/rive-app/rive-wasm/commit/7ba7d0d0ee042864ec0d69a08daf59095a7d175d)
- fix: initialize did change as true (#11323) 9f2de92c4c [`4ae005e`](https://github.com/rive-app/rive-wasm/commit/4ae005eaf56a0bfbf3a61582b66ebedac94e01ce)
- feature: allow listeners to listen to any type of view model change (#11313) 4b7a5a8032 [`d2dfd60`](https://github.com/rive-app/rive-wasm/commit/d2dfd60c9718e5ad150883ae56b24f2689803a15)
- fix(vulkan): Fix "player" (#11314) 08c2e47d44 [`aead96d`](https://github.com/rive-app/rive-wasm/commit/aead96d7817a01c5450e254ef227be21a0f36a34)
- fix(unity): webgl harfbuzz conflict in unity 6.3 (#11309) 5e2ecca169 [`c65fef0`](https://github.com/rive-app/rive-wasm/commit/c65fef02e343758a59424962c5a5e7f33494d7bd)
- feature: support name based binding paths (#11007) a55da7f31f [`e0416d0`](https://github.com/rive-app/rive-wasm/commit/e0416d031f3132f91e2707b75b67b83a82e4a02c)
- Update public key for verifying script signatures (#11301) db3368437f [`fab41c5`](https://github.com/rive-app/rive-wasm/commit/fab41c5333942d30382b76155891e3439ed86e0a)
- feat(vk): Avoid a copy for rasterOrdering non-input-attachment passes (#11298) e4ef1ece98 [`ba7ce04`](https://github.com/rive-app/rive-wasm/commit/ba7ce04d334e1d0cfdd5c994cbf1e2d69623e6c1)
- feature: bytecode header format (#11293) 68f1096d75 [`c8158b2`](https://github.com/rive-app/rive-wasm/commit/c8158b2cb549ac40838e919a95084fce02d1816b)

## [2.33.0](https://github.com/rive-app/rive-wasm/compare/2.32.2...2.33.0) - 2025-12-17

### Commits

- chore: tag 2.33.0 [`745e603`](https://github.com/rive-app/rive-wasm/commit/745e6035d9d8fb42a15d14ceb3ef11c1040ed004)
- chore(wasm): update npm publish workflow with OIDC support (#11296) 47f11d90fb [`909c06a`](https://github.com/rive-app/rive-wasm/commit/909c06a41dd372f108c3aaa3616c0fbe7ee4749b)
- fix(vk): Make the color ramp pass interruptible (#11270) ba953a142b [`887112d`](https://github.com/rive-app/rive-wasm/commit/887112d271ec175ec06039abc3ff4aef1d445c2a)
- Refactor Script registration (#11280) bc6f965d1f [`97f6766`](https://github.com/rive-app/rive-wasm/commit/97f6766d848750bb067242826a8cb6b61173a2e0)
- chore: bump to luau 0.703 (#11285) 752595c590 [`6fd618d`](https://github.com/rive-app/rive-wasm/commit/6fd618d8551813733479550e02497e8bcf7467e1)
- Add .frag and .vert to file list (#11289) 3bd6d37844 [`48cf20b`](https://github.com/rive-app/rive-wasm/commit/48cf20bd0e7a27fafd1d06cffe966bf40931f8b5)
- Remove Vulkan support for PowerVR devices below Vulkan 1.3 (#11284) f15e7dd47a [`c793a0d`](https://github.com/rive-app/rive-wasm/commit/c793a0d2448574c669c847454b55d3a17124c21b)
- fix(UAT): only trigger callback when instance is created from scripting (#11283) 7564ef1fcb [`9c9c5f6`](https://github.com/rive-app/rive-wasm/commit/9c9c5f60ca18b3e4af3e8eae3acc00a52b471334)
- feat(runtime): skip drawing unchanged frames (#11127) f32a23806c [`9827d30`](https://github.com/rive-app/rive-wasm/commit/9827d30cddacd8482ce416662751db53fbe3bda5)
- fix(vulkan) Rebuild vulkan device between gms on less devices (#11275) 8cdc26684f [`b297362`](https://github.com/rive-app/rive-wasm/commit/b297362f1ccf36f40269532573e6ab355116daf3)
- Nnnnn add data metatable and viewmodels (#11269) f23eb70aec [`6e8eb71`](https://github.com/rive-app/rive-wasm/commit/6e8eb71aa9bc170f7998bcd9a562eb04b0e5c940)
- fix(ci): Increase tolerance on histogram compare (#11274) 332a226197 [`1d6732c`](https://github.com/rive-app/rive-wasm/commit/1d6732c8a4f9df4decfc462731d60b3edce0f9bc)
- fix(vk): Actually apply a workaround for the Android overflow texture (#11273) e6c21bf6fd [`56f6259`](https://github.com/rive-app/rive-wasm/commit/56f6259d48c22e58b9afe554c57afd349bc3cee1)
- fix(Vulkan) Work around a Vulkan driver OOM on Mali devices (#11271) 37439d5fb6 [`aa9e798`](https://github.com/rive-app/rive-wasm/commit/aa9e798277f952b5d5ec2e63b2d43bf3a15e7a35)
- fix(editor): Input to VM toggle fix (#11272) 1dd286c979 [`f946f1b`](https://github.com/rive-app/rive-wasm/commit/f946f1bd5349cb5f50ec21760f342592184d2a53)
- Unity dx12 (#11162) 2517eb7d7f [`0d21d2d`](https://github.com/rive-app/rive-wasm/commit/0d21d2d16ea051dd1962620581fd2bcaad1521c4)
- fix(vk): Make the tessellation pass interruptible (#11233) e7608ff659 [`3e019a0`](https://github.com/rive-app/rive-wasm/commit/3e019a0e2d84bffc729fd25c22189aea76436574)
- Layout animation time bindable (#11264) c95fe9334e [`0cccbf4`](https://github.com/rive-app/rive-wasm/commit/0cccbf470ff440ab9c34c9362dc96eee6cadf738)
- feat: Text input from editor + start of Focusable (#9905) e5c8a7ae8f [`88d8bb0`](https://github.com/rive-app/rive-wasm/commit/88d8bb01adacc50c50865a3a3ad52b18ee957cab)
- feature(scripting): add support to create view model instances from s… (#11232) 6fc23e1608 [`f8bd263`](https://github.com/rive-app/rive-wasm/commit/f8bd26370c99009ae4946d4c65bc16b4c0151efd)
- Scripting in Core Runtime (#11235) 0a5325e474 [`b9b8b0a`](https://github.com/rive-app/rive-wasm/commit/b9b8b0a271a1b1a7949cddbe0ed91d8f56ea778d)
- chore: bump macos-version-min to 11 (#11260) 08a3949a0d [`f8b1b3d`](https://github.com/rive-app/rive-wasm/commit/f8b1b3dc19e4e11cb080d68411ffdd4d4dbfa083)
- fix(wgpu): Bit rot (#11245) 47f4ec46d4 [`b32709f`](https://github.com/rive-app/rive-wasm/commit/b32709f703d7a8716c77cdbc929f8e483dfda4f7)
- chore: skip save operations on clipped single shapes (#11244) d352fe277e [`bb553b4`](https://github.com/rive-app/rive-wasm/commit/bb553b44d4693e9f32a2788c07a289aa617e2051)
- fix: virtualized lists with data bound artboards map to the correct s… (#11242) 44c9c0b2ec [`a9e6ca7`](https://github.com/rive-app/rive-wasm/commit/a9e6ca78b7bb6820bcbc61de84cfb5dbbbd2a97f)
- feat(vk): Set the maxTextureSize in Vulkan (#11227) 8b2069142c [`8fd697b`](https://github.com/rive-app/rive-wasm/commit/8fd697b6323e566794c1b70fbf74aada72f4b9d5)
- fix(vulkan): Resolve validation error when resuming too-complex render passes (#11229) 3a8b9ba454 [`57853cc`](https://github.com/rive-app/rive-wasm/commit/57853ccd03a604764a11ac5a715aa949fab46bca)
- feature: add support for animated clipping layouts and shapes (#11222) e2a5390cb1 [`93648cc`](https://github.com/rive-app/rive-wasm/commit/93648ccef38df09e171eb4cce9089722510a6f5a)
- fix(Unreal): Unreal perf improvements (#11221) 6a24742e15 [`99d2fde`](https://github.com/rive-app/rive-wasm/commit/99d2fdeab0a236fa60d0cdab4a7862d61d584fb1)
- fix(Unreal): Layout fit type fix (#11217) 294afdc22a [`c2e1f43`](https://github.com/rive-app/rive-wasm/commit/c2e1f4362082e07dfa59609ef75a7833e6620141)
- fix(vk): Adreno atlas rendering workaround (#11219) 9b177fd1df [`a387fad`](https://github.com/rive-app/rive-wasm/commit/a387fade74b646c87f7162c2cb2e0fb0afde98fa)
- fix(vk): Workaround a crash on early Android tilers (#11212) 5d4d4b98f6 [`734d3e1`](https://github.com/rive-app/rive-wasm/commit/734d3e10c4d4b0ac622909953b6752edd597708b)
- fix(Vulkan): Work around a driver issue causing graphical corruption, other minor changes (#11204) b8b0d3e01c [`38c6b86`](https://github.com/rive-app/rive-wasm/commit/38c6b8685bb66fc9d6dec800783843bdd40fa437)
- Update the versions of the spir-v shaders to all be 460 (#11209) f38d54d8e4 [`099015b`](https://github.com/rive-app/rive-wasm/commit/099015b9487139ec3469a440dc36edfd552cf4a2)
- fix: list updates correctly when items are added or removed (#11206) 255f1ba3d2 [`2963196`](https://github.com/rive-app/rive-wasm/commit/2963196a72b8e86728e157cd6ca1e60855ff90d2)
- fix: ignore non visible clips when removing redundant operations (#11207) 673820da1a [`6f8d69e`](https://github.com/rive-app/rive-wasm/commit/6f8d69e5aeba9e95bc6fae4546a2cb9d19dad50f)
- update scripted drawable clipping to new strategy and remove unused function (#11195) 8002b223a3 [`9e6bc5e`](https://github.com/rive-app/rive-wasm/commit/9e6bc5e958a8a877419227a692260490a764765f)
- fix(JS): make start rendering synchronous (#11203) 159f181df8 [`9db92c9`](https://github.com/rive-app/rive-wasm/commit/9db92c93a3c1593e11c464d702e0f89e11cde4e5)
- fix(scripting): store data on all cases (#11197) 7fae9fb6c8 [`b93196b`](https://github.com/rive-app/rive-wasm/commit/b93196b070e5f82e52090e4d26c549a5e35f8af5)
- fix(EA): list index can be compared to numbers (#11194) e2f7d6cde1 [`6b911be`](https://github.com/rive-app/rive-wasm/commit/6b911bea709f1036542cb1900684d6f8a7bdb7bf)
- feature: apply clippings as separate drawables (#11183) c3237c0283 [`575ce52`](https://github.com/rive-app/rive-wasm/commit/575ce523f4f9f077fdcf77e5c5e0464551ec2c21)
- chore(scripting): add clipping support to scripted drawables (#11184) 27085dfb0c [`9865e2b`](https://github.com/rive-app/rive-wasm/commit/9865e2b1cc416de9c25a1c16e9fa01237c88b96c)
- fix(editor): Display runtime errors when Script input VM properties not set (#11177) cd70e30236 [`e7895ad`](https://github.com/rive-app/rive-wasm/commit/e7895ad42ef15e50073d7e056947fcae2f0dbe91)
- chore: Refactor invalidateEffect for StrokeEffects (#11173) 05630acdb1 [`cd5755e`](https://github.com/rive-app/rive-wasm/commit/cd5755e28f4fc98819c32a27a313a1a67e231e07)
- chore: complete scripted converters implementation (#11166) 55853117b2 [`81aaf24`](https://github.com/rive-app/rive-wasm/commit/81aaf24ae82aee7a36f01695d26b752555a1709a)
- chore: Preprocess transitions conditions on initialization (#11150) bb52cbd4a3 [`8f7a2fa`](https://github.com/rive-app/rive-wasm/commit/8f7a2fa6b9b06b7eb6e7c15bdb930008085c1c64)
- fix: reset interpolator and initialize it on convert (#11157) 0791ee519d [`5387cf6`](https://github.com/rive-app/rive-wasm/commit/5387cf6cd5dc7fe285ca89043f739d630ec2f9e0)
- feature: goto definition (#11143) 4f005f715e [`bbbdcdc`](https://github.com/rive-app/rive-wasm/commit/bbbdcdcfc2548d1d8e0257dfb0abda857f520fe5)

## [2.32.2](https://github.com/rive-app/rive-wasm/compare/2.32.1...2.32.2) - 2025-11-25

### Commits

- chore: tag 2.32.2 [`e3868be`](https://github.com/rive-app/rive-wasm/commit/e3868be6313ee68f92e0fd0e4323a67b004c10b8)
- chore: updating to luau_701 (#11142) d4dfc63c3a [`0216783`](https://github.com/rive-app/rive-wasm/commit/02167830f9b238ee589473b1f24746c76ff7ca0e)
- fix(vk): Implement manual MSAA resolves (#11120) 756dc2db91 [`f489006`](https://github.com/rive-app/rive-wasm/commit/f4890062fc262be6406dc0ba51737d03df7abe45)
- feature: add path effects for fills (#11136) 376052977b [`607ad33`](https://github.com/rive-app/rive-wasm/commit/607ad332c8c19988806459d7f4b7ea4b7597e883)
- fix(vk): Only rely on implicit PowerVR raster ordering on Vulkan 1.3 (#11132) 4cdb5779cd [`bee6210`](https://github.com/rive-app/rive-wasm/commit/bee621065ee10af28f99ef727dc5109aea2bf726)
- Update path_fiddle.cpp (#11123) 19be344a5a [`318da1b`](https://github.com/rive-app/rive-wasm/commit/318da1ba0e416afdcee145642145ae7c90f066e0)
- fix(Vulkan) Vulkan synchronization fixes (#11091) 810e208837 [`ea071b9`](https://github.com/rive-app/rive-wasm/commit/ea071b9d400abdf0c037b60bd6579a3c2c905139)
- Nnnnn add support for path effect part 3 (#11107) c27b081319 [`5fa1ed2`](https://github.com/rive-app/rive-wasm/commit/5fa1ed21b412b02474dae5997330f17d7294e3b3)
- fix: rename Node to NodeData (#11110) c46192f1fe [`e4afc96`](https://github.com/rive-app/rive-wasm/commit/e4afc965ae090763de1827686017d26deb125c8d)
- add support for path effect (#11095) ab13b4d1a2 [`4cbca95`](https://github.com/rive-app/rive-wasm/commit/4cbca9583f092f6ab28ad167abd72fbcdd55e6ff)
- chore: rename vec2d to vector in scripts (#11097) 4ad14fbe73 [`096b7cf`](https://github.com/rive-app/rive-wasm/commit/096b7cf2dc3840daf641cbbcc1ad52186e485704)
- chore: Runtime Scripting fixes & tests (#11094) 539bd8c48c [`8539d1f`](https://github.com/rive-app/rive-wasm/commit/8539d1fb6232ac9a58fd75a38d79cb43b4cf4cda)
- feature: autocomplete requires! (#11090) 6bd796b5f0 [`8a2cdee`](https://github.com/rive-app/rive-wasm/commit/8a2cdeeb4a3b225415f1e9a9d61130d0df39168b)
- fix(vk): Never read the resolve attachment (#11081) 2430b66647 [`1016fdd`](https://github.com/rive-app/rive-wasm/commit/1016fdd5887c4d5df4755e100a914602a483760d)
- chore(scripting): rename scripting (#11084) 85b425bf93 [`e89d476`](https://github.com/rive-app/rive-wasm/commit/e89d476a89f483563482c871b6b8c3307885813b)
- Peon Worker Script Signing (#11063) 8748f53562 [`0bb0734`](https://github.com/rive-app/rive-wasm/commit/0bb07344489f9cfb97f897f299a8630a156baf32)
- feature: Script signing (#11016) 9295f20b82 [`db69323`](https://github.com/rive-app/rive-wasm/commit/db693234282a5346badb80986f966e870de62d94)
- fix(vk): Use rasterOrdering mode on Imagination GPUs (#11072) 69b2a3c643 [`5d1521b`](https://github.com/rive-app/rive-wasm/commit/5d1521bc60671eb1e8634f77f538748f3fcd1092)
- fix(editor): Prevent runtime script advance when state machine not playing (#11062) 81f6b8ffa7 [`b1ad5b0`](https://github.com/rive-app/rive-wasm/commit/b1ad5b0a80c32ac56270935593859fca4c9857e3)
- chore: rev to latest luau release 700 (rive_0_23) (#11060) 2ac436db1b [`70068cc`](https://github.com/rive-app/rive-wasm/commit/70068cc74804313ab3a6508c9c971a8cfe4cc8d2)
- chore: ScriptedDataConverter in runtime (#11053) 05e1b4ab9f [`a44a453`](https://github.com/rive-app/rive-wasm/commit/a44a453686223ae0c7fc35150e5776a8cadf2430)
- feature: add ScriptedContext (#11052) 1d2c69015a [`1d588fd`](https://github.com/rive-app/rive-wasm/commit/1d588fd495860a497f8c98d2d29cd18f1fc52540)
- chore: cache advancing components and support any core object as adva… (#11039) a9e670e153 [`4e0ddcb`](https://github.com/rive-app/rive-wasm/commit/4e0ddcb457a7dd411269d81e2faac43e16bb3422)
- chore: Scripted PointerEvents at runtime (#11046) 7507e62b37 [`ad3af7e`](https://github.com/rive-app/rive-wasm/commit/ad3af7e20f24e7d9fe30a83fcca2f83b2f8e8049)
- feature: add contour measure to scripted path! (#11049) b63286db94 [`90a0968`](https://github.com/rive-app/rive-wasm/commit/90a096839a6134e4fc9d4a5347760d56b879e29d)
- fix: only delete invalid objects when an artboard is destroyed (#11048) c85665930c [`150bc16`](https://github.com/rive-app/rive-wasm/commit/150bc1648919cafebc01925b008a2813ec227f9e)
- chore: Perform Script's method validation only once (#11037) c783bb438c [`5ba8411`](https://github.com/rive-app/rive-wasm/commit/5ba8411998f526a525ed14762c5d32ed065420ee)
- fix: advance current state by 0 when there is no previous state (#10994) f1fb606c21 [`cc6401c`](https://github.com/rive-app/rive-wasm/commit/cc6401ce16f30f1719d89051459bc0254c13a696)
- Scripted Layouts C++ Runtime (#10907) 6f471b7939 [`f4f4ed2`](https://github.com/rive-app/rive-wasm/commit/f4f4ed233e5ff0cdcaec51d312c2fa2115b69bd8)
- fix(webgpu): Various fixups (#11023) 4ecb920d73 [`ae9090b`](https://github.com/rive-app/rive-wasm/commit/ae9090b300f42191484a9807b35e42412de5a526)
- chore: Implement ScriptedObjectImporter to import ScriptInputs (#11002) 08647852bf [`d119603`](https://github.com/rive-app/rive-wasm/commit/d11960310df209c1bea4d290581e800ab8f4fc81)
- fix(dx12) intel and Intel arc support (#11022) 21cbb65eef [`219be9e`](https://github.com/rive-app/rive-wasm/commit/219be9ef589602c4a2583487baaa12cfdd4884d1)
- chore: rev to luau 0.699 (#11019) 1bb021d018 [`bb98d84`](https://github.com/rive-app/rive-wasm/commit/bb98d84f5eea9cbb492df3e77ac8ace88bf9cf02)

## [2.32.1](https://github.com/rive-app/rive-wasm/compare/2.32.0...2.32.1) - 2025-11-11

### Commits

- chore: tag 2.32.1 [`82e4d9f`](https://github.com/rive-app/rive-wasm/commit/82e4d9f59984ff0257434c7a1d7f3273fbdada51)
- Fix Vulkan bootstrapping API version reporting (#11001) f5191dd154 [`97b8496`](https://github.com/rive-app/rive-wasm/commit/97b8496f83f366de1a6c87dea01ac108825097a0)
- Update our signal handler to break into the Windows debugger if it's attached (#11015) d9b3ed9801 [`d76061a`](https://github.com/rive-app/rive-wasm/commit/d76061a781691a03324ad15b152027343dcd556d)
- fix(wasm): Remove ASAN from the default WASM debug build (#10995) 0743b80014 [`c235db3`](https://github.com/rive-app/rive-wasm/commit/c235db35a691fd9d8d3880df96f165fd27368271)
- feat: Implement clockwise mode on GL_EXT_shader_pixel_local_storage2 (#10987) 5f018f395b [`90adc03`](https://github.com/rive-app/rive-wasm/commit/90adc03f653baa940fc9bfbf8b5902e1bfe73a09)
- chore: improve collapsed data bind processing performance (#10962) ed5a446ff2 [`f9b9011`](https://github.com/rive-app/rive-wasm/commit/f9b9011ecb14c196eaba68bb4d4ac302a3f56723)
- fix(runtime): Revert state machine checks for needsAdvance (#10985) 3b82e09da9 [`1b862c7`](https://github.com/rive-app/rive-wasm/commit/1b862c7a6efa9c56496444f0239e2003027187fc)
- Report missing gms in overnight/manual GM Tests (#10988) 5615843df1 [`afd6987`](https://github.com/rive-app/rive-wasm/commit/afd6987b6b1b72c8c2252bddc2308cc067fc8509)
- fix(renderer): d3d12 AMD / Intel support / raster order support (#10983) c47562209d [`75f4841`](https://github.com/rive-app/rive-wasm/commit/75f484113a8423c975c2fd9282eff216bdd6c8d7)
- Bump to latest wagyu port (build 69) (#10977) d0b67890c8 [`4082b78`](https://github.com/rive-app/rive-wasm/commit/4082b78085a0d051de0aeb3e07878112dfe19fe9)
- feat(vk): Support faster texture updates (#10978) 0049d6e21e [`6e6cab5`](https://github.com/rive-app/rive-wasm/commit/6e6cab51abd4fc1e8be978c134c929a6c7efee4f)
- fix: crash when multiple definitions have the same name (#10976) 43585faefe [`31ddfb1`](https://github.com/rive-app/rive-wasm/commit/31ddfb1b46e71860fa0813f448e84f748f3ad430)
- Improvements to Browserstack golden/gm runs (#10967) d2f21b08aa [`1832ba2`](https://github.com/rive-app/rive-wasm/commit/1832ba236b7e7ff6e34f8f02957e41312f108c27)
- chore(scripting): add support for creating pointer events in scripts (#10968) 2daf848d0a [`ec70d88`](https://github.com/rive-app/rive-wasm/commit/ec70d8806282f035715ddf1660505be3fbe58c42)
- fix(unreal): Several fixes for unreal (#10963) 5a321f1807 [`41a62ae`](https://github.com/rive-app/rive-wasm/commit/41a62ae29f7468d1a8c253ba70bb22fb6354cf2f)
- refactor(renderer): move gamma correction logic to atomic resolve. (#10966) b9471b7d2a [`b30a8cb`](https://github.com/rive-app/rive-wasm/commit/b30a8cb8d4aeebb006147cac053bf8afd9ca9f25)
- feature: rev to latest luau (#10960) ac8e6c591e [`9642d88`](https://github.com/rive-app/rive-wasm/commit/9642d88a055d23d44590bee3075dfd6e07134a62)
- feature: add to path (#10961) 1607b4d220 [`0968b10`](https://github.com/rive-app/rive-wasm/commit/0968b100cf80aae3a2c0611dff52e7163078010d)
- feature(scripting): expose pointer events (#10958) d571f01f6e [`5da5e97`](https://github.com/rive-app/rive-wasm/commit/5da5e97371268da420babb12def821711089b3d6)
- feat(unreal): basic rhi msaa support (#10926) a2fcd46df8 [`4a347f8`](https://github.com/rive-app/rive-wasm/commit/4a347f8a3113ef467a4719830f2fbea60b0a4a8c)
- chore: add utf8 library for scripting (#10956) 097cdb71c3 [`da49332`](https://github.com/rive-app/rive-wasm/commit/da493327cee68897f525eb8cc7b9bebc61f2ba5a)
- fix: treat conditions as unmet if the state machine is not bound (#10955) 5c6dfc4b7a [`3b9117b`](https://github.com/rive-app/rive-wasm/commit/3b9117b8434d4e869d9e0d55b08aa47bd319c143)
- feat: Implement clockwise mode using the interlock in Vulkan (#10951) 9903c18b2e [`8f2d4cc`](https://github.com/rive-app/rive-wasm/commit/8f2d4cc95c0dcaff15a5036e73c53d0977b71bd1)
- fix: require order causing a crash (#10953) fd749cce47 [`fb42dbf`](https://github.com/rive-app/rive-wasm/commit/fb42dbfe252f3f5b30d97cd849cc5cf0411b507d)
- feature: add support for quantization and speed controls on nested artboards (#10839) 96e8debf43 [`db943cd`](https://github.com/rive-app/rive-wasm/commit/db943cd0b222cc38aeede4dce8e98508a73585e0)
- feature: add scripted nodes! (#10949) 6a61e45ac0 [`2fc7031`](https://github.com/rive-app/rive-wasm/commit/2fc7031c0a29f9e2b4732faa69c99fc3fb18fd40)
- fix: no crash if bindableProperty is nullptr (#10944) 45400d8398 [`5603383`](https://github.com/rive-app/rive-wasm/commit/5603383da34dbc2feeecb11db1a6a8b963620c4f)
- chore: add more scripted converter features (#10939) 5f3da40291 [`5a0a386`](https://github.com/rive-app/rive-wasm/commit/5a0a3863df60df3584b45ce8b6a243ec3dbd6dd1)
- fix: fp16 precision issue in clockwise rendering (#10940) 1a7500295d [`4529a5d`](https://github.com/rive-app/rive-wasm/commit/4529a5d2825f7e8262c92049b3b13afca0b8cad2)
- fix(Vulkan): Various Android Vulkan fixes (#10927) a7d233d7c1 [`b536ed6`](https://github.com/rive-app/rive-wasm/commit/b536ed621ceaa3bc519724a6063c620597509a3a)
- feat: missing Mat2D.invert to use existing Mat2D ref (#10935) a406176fa6 [`b55fba3`](https://github.com/rive-app/rive-wasm/commit/b55fba36388a5c4bd6cdd7c07f73c4d3d6a88feb)
- minor scripting dogfood fixes (mat2d setters & artboard input) (#10934) a15901421d [`9a1dddd`](https://github.com/rive-app/rive-wasm/commit/9a1dddd631e13fcde48bd866bc282df8e2795835)
- feat(vk): Use the PLS transient backing resource in Vulkan (#10905) 4e366e3ddb [`730b77f`](https://github.com/rive-app/rive-wasm/commit/730b77f55ac768e88ca757c429cb541e89cedcb7)
- feature: adding scripted pointer events (#10915) 3ebf132c40 [`5fa9fd3`](https://github.com/rive-app/rive-wasm/commit/5fa9fd3df788c9322147b6ac75dc5fa630aab8c0)
- feature: expose width/height setter/getter for scripted artboards (#10917) d01497d380 [`5e229cd`](https://github.com/rive-app/rive-wasm/commit/5e229cdb5bfa6b92e566d0a48d469333d2b90601)
- feature(scripting): add data value color support for scripted converters (#10909) dfa19bdfbb [`4fd8065`](https://github.com/rive-app/rive-wasm/commit/4fd80657c1de70f0b10cfb102a3e55460cde33d2)
- feature: expose time functions (#10916) 6b70e37991 [`ca37f10`](https://github.com/rive-app/rive-wasm/commit/ca37f1074917bfa00dad2fb5c5221374fd86d168)
- style(Android): Many warnings and style fixes (#10886) abb33a5433 [`0624829`](https://github.com/rive-app/rive-wasm/commit/06248291fbf0320efac0d6420563a2eeb5596e61)
- rev to rive_luau_18 (#10901) c1e0f7b595 [`9a93de7`](https://github.com/rive-app/rive-wasm/commit/9a93de7d80e60c9af6ef5f643c8aeabe4741427a)
- feat: Initial implementation of a clockwise rendering mode (#10897) 2fb75868b5 [`c528294`](https://github.com/rive-app/rive-wasm/commit/c52829497f329da6678615942804c2553172929a)
- chore: add support for zero width spaces as word breakers (#10899) c804e738de [`9e42f01`](https://github.com/rive-app/rive-wasm/commit/9e42f01f704759deb1ea251a6554a29f1faa6dd4)
- fix: set dataContext to nullptr when unbinding (#10898) 684c603b1a [`1ba5bb9`](https://github.com/rive-app/rive-wasm/commit/1ba5bb98c93974e02923d90f80480507dd4ec7b9)
- fix(vulkan): Fix image/gradient rendering on some Android devices (#10894) d8e7fbdb7b [`32cdcfa`](https://github.com/rive-app/rive-wasm/commit/32cdcfa87d2fee3ef31a12cdf9f5abd4e271cb50)
- chore(vk): Remove a redundant interlock mode from the draw pipeline key (#10887) 979c4feb82 [`c98d6de`](https://github.com/rive-app/rive-wasm/commit/c98d6de500442042abeea0b3eda9d45cb03b924d)
- Add fire events to player (#10758) 15693e8ff1 [`efdda32`](https://github.com/rive-app/rive-wasm/commit/efdda32eabfdbd0f3702a03702393c15dfb590ea)
- fix: when the artboard is checking for ancestors it should return its… (#10883) d5b8889321 [`c8721dc`](https://github.com/rive-app/rive-wasm/commit/c8721dc2f346e4d4f1cc8f633604d251626a39de)

## [2.32.0](https://github.com/rive-app/rive-wasm/compare/2.31.5...2.32.0) - 2025-10-23

### Commits

- chore: tag 2.32.0 [`0a76200`](https://github.com/rive-app/rive-wasm/commit/0a76200da0c72d556093a018aba480e2e26566c5)
- ci(wasm): adjust release-it verbose flag (#10888) babe116bba [`a459460`](https://github.com/rive-app/rive-wasm/commit/a4594608e2a27c8a287bed53db8dfe35a004f40c)
- Add gamma texture test (#10856) e9b6d8a64e [`03d90e2`](https://github.com/rive-app/rive-wasm/commit/03d90e289021c31e68be3d33e31e213e877d736f)
- feat(Android): Multitouch and pointer exit support (#10848) 9bcc4a6d11 [`f9112cf`](https://github.com/rive-app/rive-wasm/commit/f9112cfe2fe551fa68bc48f1d3ce98096108b11d)
- chore(wasm): verbose release-it (#10874) 49f0bc989d [`e56cc7b`](https://github.com/rive-app/rive-wasm/commit/e56cc7bd1cbdcad9c6377fe1181ed5f020a3ada0)
- fix(gl): Fix a PLS regression on Oppo & Vivo (#10861) 33c9ac9f95 [`dc1da11`](https://github.com/rive-app/rive-wasm/commit/dc1da118a714261399cb25dc12db3e160fef3cf8)
- chore: add support for assigning dynamically loaded images from listeners (#10857) 8df6209168 [`30149f0`](https://github.com/rive-app/rive-wasm/commit/30149f04396e9bb2c668ebb72c9f03d764ee092e)
- feat: Merge fragment shaders for atlas blits & image meshes (#10852) 9794d81296 [`d45c41a`](https://github.com/rive-app/rive-wasm/commit/d45c41a6f1f56405e873579ef9e0b7b6df3d3044)
- add drag event type support (#10807) 2f4ec0a570 [`75b627f`](https://github.com/rive-app/rive-wasm/commit/75b627f6186313060460351930f5816f5469ba74)
- fix(build): Correct tracking of intended target OS in premake (#10853) c7a0379ab3 [`d794dec`](https://github.com/rive-app/rive-wasm/commit/d794dec3dbb0a9f44a9047f0b60fb9ed860d821f)
- fix(vk, android) Workaround for Vulkan driver pipeline linking issues (#10756) 39741ac0c8 [`73da592`](https://github.com/rive-app/rive-wasm/commit/73da592b2b2c105fafd3e0adddb12e0400d6d3f8)
- fix(runtime): Address issues requiring double advance (#10842) 5dd872763b [`945382b`](https://github.com/rive-app/rive-wasm/commit/945382bf2b652de2055e355fbee824adcf71cdd7)
- Fix path extraction (#10823) 76a19909c5 [`c208c05`](https://github.com/rive-app/rive-wasm/commit/c208c05f50c86d378a7c3c497db7714b073ce440)
- feature: add support for pausing nested artboards (#10833) 0a3cb5ac3e [`1029040`](https://github.com/rive-app/rive-wasm/commit/10290400d35773815c87603f5a5c87b4257f6da0)
- feat: Scripted Enum (#10829) 650a980d41 [`a50ba10`](https://github.com/rive-app/rive-wasm/commit/a50ba1027ee2e3bfe8fa3bb824e436f7b82087ec)
- refactor(renderer): Generalize fixedFunctionColorOutput (#10813) 396c65832e [`e2d5ba9`](https://github.com/rive-app/rive-wasm/commit/e2d5ba9ce9d9b4b3f2028c4d4280d4472b65aad1)
- feature: add scroll threshold (#10824) 284c801953 [`5a08317`](https://github.com/rive-app/rive-wasm/commit/5a08317e9f8f2c0d7367ab401ae223efac887647)
- fix(renderer): Fix outputs in the shader Makefile (#10822) 53bc4a7cbb [`ffa1054`](https://github.com/rive-app/rive-wasm/commit/ffa105473b3e3568547b210ff551f360837c9059)
- feat: Scripted Boolean (#10804) cb93fbb138 [`56926d8`](https://github.com/rive-app/rive-wasm/commit/56926d8185b4f4c0a8a4f498a768efe34ce8d183)
- ci(web): remove venv and premake (#10800) 5b86ea1c60 [`e1711b9`](https://github.com/rive-app/rive-wasm/commit/e1711b96ccf5ffaa0c2741505061c8208d389674)
- feat: Add PLS backings to the RenderContext resource manager (#10793) 2fe0021c07 [`d413096`](https://github.com/rive-app/rive-wasm/commit/d413096e522453e997f4da37343d26567d075073)
- chore(web): update wasm build to fix broken github action (#10797) 1345647810 [`c61ce0b`](https://github.com/rive-app/rive-wasm/commit/c61ce0b48e89aa5857809f54fc04f55fa6cdb0b6)
- feature: add support for artboards as conditions (#10788) dd59b347fb [`05883e0`](https://github.com/rive-app/rive-wasm/commit/05883e03ad6a406fc104b6f0558c861845076330)
- fix: add dirt to data bind after being used on listener (#10789) 4149563244 [`017750b`](https://github.com/rive-app/rive-wasm/commit/017750b507187df194f31ccaac5682e910b93f3b)
- Get the Linux unit tests building and running in the GitHub workflow (#10761) a0b890f273 [`16ca7ec`](https://github.com/rive-app/rive-wasm/commit/16ca7ecafb8e08fbe8ced587fb8e3b95f1efebdb)
- Scripting support in CPP (#10685) a34d1ffe15 [`819b2c3`](https://github.com/rive-app/rive-wasm/commit/819b2c32ffb936a8423d01c840da2717d20e3403)
- chore: automatically bind view model trees to dependents when any of … (#10782) ae01b2a8c3 [`7888310`](https://github.com/rive-app/rive-wasm/commit/78883108d887c7607d0f86726a292654c2d9a25b)
- fix(runtime): Font weight layout measure fix (#10766) 0ae985862d [`9713cae`](https://github.com/rive-app/rive-wasm/commit/9713cae9c8e53e38a163ed3015b9f19479f78d23)
- fix: interpolator in cpp runtime (#10752) 01c1b43af9 [`3a6e7a0`](https://github.com/rive-app/rive-wasm/commit/3a6e7a0ffcd27c7523f1497d28fce9939699e052)
- feat(gl): Add scissor to GLState (#10748) a3f6433c00 [`e6fa754`](https://github.com/rive-app/rive-wasm/commit/e6fa754e63e6c07989f2daecc35dc3188a320012)
- fix(rive_native): front called on empty vector (#10706) 35953858c3 [`d82936f`](https://github.com/rive-app/rive-wasm/commit/d82936f7cd3791bba9c0e90406ea88803b797f14)
- feature: scripted converters (#10711) a40f07ee54 [`fb33af1`](https://github.com/rive-app/rive-wasm/commit/fb33af10551541bfbac0e45b03baaf4974da1674)
- feat(Unreal) Mac RHI Atomics (#10753) 50e69c8fde [`8dd9cee`](https://github.com/rive-app/rive-wasm/commit/8dd9cee9128a11888fcc82aae8e2e2d45790f13b)
- fix: handle duplicate data binds on export and on clone (#10751) cd11dd2e60 [`b5b32c6`](https://github.com/rive-app/rive-wasm/commit/b5b32c684856bb48ea692cd02a3289f680218432)
- fix(unreal): Sometimes would draw black when should be transparent. (#10747) 64f8da473b [`8b89b90`](https://github.com/rive-app/rive-wasm/commit/8b89b90a2c771a78a7a79f755db59f37302d2a89)
- unifying on emscripten 3.1.61 (#10735) 6c39d2e553 [`3fa4e6d`](https://github.com/rive-app/rive-wasm/commit/3fa4e6d695fdba320a3d91e475be844baf20c45e)
- fix(runtime): Invalidate stroke effects on ForegroundLayoutDrawable (#10733) 2f7bed5eb1 [`3816348`](https://github.com/rive-app/rive-wasm/commit/38163487f4579ee140fdeb59928e1eb684537dfb)
- fix: keep unprocessed data binds until they are consumed (#10732) f4b36c2d03 [`ecb3d93`](https://github.com/rive-app/rive-wasm/commit/ecb3d9387484e6801abb0741883beef5940ad327)
- refactor: Start splitting shaders into separate files (#10698) b73733a052 [`5f55779`](https://github.com/rive-app/rive-wasm/commit/5f55779c3db9d8e60dc3bfc81b333f0e74149a74)
- feat: Add a mechanism to select the integrated GPU on Windows (#10713) 986c92af9a [`96e0083`](https://github.com/rive-app/rive-wasm/commit/96e00832cf6b37cb78d6207b4587137f17112d2a)
- Add mip map lod bias and bilinear types (#10701) 608fb2781f [`1fa5155`](https://github.com/rive-app/rive-wasm/commit/1fa5155d1f4bedd18f150d5e6f9b92cc6ea4ed7a)
- Restructure Vulkan bootstrapping (#10721) 9c66afdd2a [`cf56d28`](https://github.com/rive-app/rive-wasm/commit/cf56d2877e41b7d85c076fc9fb34269ea2ec55a6)
- cpp(fix): Update scroll friction at edges (#10719) 36a2a4b4db [`337ed67`](https://github.com/rive-app/rive-wasm/commit/337ed67ecad50f59b9ee020a85420297a3d7c78f)
- fix: cache and reset pointer events (#10707) fd286173b1 [`d7ac72d`](https://github.com/rive-app/rive-wasm/commit/d7ac72de4d009b0db78e1bd38e6c859470f9dcf8)
- fix: Check for nullptr in Axis::offsetChanged (#10708) d79a44ba26 [`64b67cf`](https://github.com/rive-app/rive-wasm/commit/64b67cf230935248f1a92520b9ce471b4f6c55cc)
- Ue fixes (#10705) e6ba6e329a [`5ee4219`](https://github.com/rive-app/rive-wasm/commit/5ee4219cc8dda603394aec9f98ba7668664cf4de)
- fix(vulkan): Correctly support Vulkan 1.0 on Android (#10679) 8e0fadf978 [`148dc21`](https://github.com/rive-app/rive-wasm/commit/148dc21b220df6e71448ef2e5fac52ca213ea25a)
- chore: Rename draw_clockwise_* shaders to draw_clockwise_atomic_* (#10689) 7e676124de [`29bec41`](https://github.com/rive-app/rive-wasm/commit/29bec41b64d497fb5a2d44f62fcb857ce5169b13)
- Feature: add support for multitouch (#9581) 12764e9a3b [`4df0b9d`](https://github.com/rive-app/rive-wasm/commit/4df0b9dbd20ee1dda170d7a79cc004b9ce02c619)
- feature: add toggle to make scroll constraint not interactive (#10680) 0b069a9936 [`116b659`](https://github.com/rive-app/rive-wasm/commit/116b659478461ab7f43311580fa95a45e96f69d8)
- chore: improve iteration of data bound list (#10625) 8385ec62ed [`6a455dc`](https://github.com/rive-app/rive-wasm/commit/6a455dced6beb51d62a8dc0593f0a1dc1abb58cb)
- data bind artboards rcp file (#10214) c542b9b7ac [`1ad85ad`](https://github.com/rive-app/rive-wasm/commit/1ad85ad1ea104f4f214cabe703ad54fd0282217c)
- test: Add an android_gms_vulkan run to browserstack (#10669) f7613dbf35 [`a4270bf`](https://github.com/rive-app/rive-wasm/commit/a4270bf485f0921cf9fffb38f775b06dcf3916e1)
- fix(vk): Properly preserve render targets when using MSAA (#10630) 5df1a42463 [`00d8830`](https://github.com/rive-app/rive-wasm/commit/00d8830b49fd0f20d21ce97914d32b28c112847c)
- fix(vk, d3d12): Properly apply draw batch barriers on pipeline failures (#10667) 5efb71a88a [`45d7fb6`](https://github.com/rive-app/rive-wasm/commit/45d7fb6abb4a12b433bfa2e9f502c8d51f3fe772)
- chore: add pointer exit support (#10595) d999d6a22c [`cb4d43a`](https://github.com/rive-app/rive-wasm/commit/cb4d43ab75deef25ba46f6f700cf91c1f426ccc7)
- scripting: color and string view model property (#10663) 3acbdfcba7 [`543c8fb`](https://github.com/rive-app/rive-wasm/commit/543c8fb722bacba5c9139e705273bddc8815dd4d)
- feat: Integrate glfw into the premake build (#10656) 653c8c6040 [`3a34c95`](https://github.com/rive-app/rive-wasm/commit/3a34c95ec894c13b050a1c1e9329b8306254d7a0)
- Fix MSVC toolchain path_fiddle builds (#10661) 0f0d7c5f81 [`5f9845c`](https://github.com/rive-app/rive-wasm/commit/5f9845c39f45666117cb9119261ab7935e6af31e)
- Add loop option to GM (#10649) 0121fd0174 [`30c4d31`](https://github.com/rive-app/rive-wasm/commit/30c4d31935aad0371ca65aa962491831581e3549)
- Fix dangling pointer in pathfiddle (#10654) 439848a8d9 [`015e247`](https://github.com/rive-app/rive-wasm/commit/015e2475b09025377dcb7d33c2545331b2435edb)
- feat: Web/android testing tweaks and features (#10621) 8cd4d40440 [`269bb09`](https://github.com/rive-app/rive-wasm/commit/269bb09ab3115e18480e1f63008e9d01732d551e)
- fix(vulkan): get MSAA working on systems without ClipDistance support (#10624) d1c02a29aa [`a0f387f`](https://github.com/rive-app/rive-wasm/commit/a0f387f6a5a8a86fd38e546687af8622027de3ea)
- chore(deps-dev): bump form-data from 4.0.1 to 4.0.4 in /packages/runtime_wasm/js (#10646) eac22c61a4 [`ee8e535`](https://github.com/rive-app/rive-wasm/commit/ee8e5355a668a2f70069141a6fa5af560cdd2513)
- fix: path_fiddle now shuts down without crashing on Vulkan (#10631) 4d3770866f [`44f401c`](https://github.com/rive-app/rive-wasm/commit/44f401c55e753b83d77b746bd77575012abb2ec3)
- Use markHostTransformDirty instead of markHostingLayoutDirty when appropriate (#10632) af3f673d77 [`aefceed`](https://github.com/rive-app/rive-wasm/commit/aefceed84d7e1c86c0bc754c1e1d938f5d34749d)
- feature: make override properties bindable (#10627) 540fab92b6 [`27c480f`](https://github.com/rive-app/rive-wasm/commit/27c480f29ca4ec99b07dbd6481fe21e1142e9726)
- fix(webgpu): Fix Y orientation on GL zero and nonzero FBOs (#10623) 454b0d2db1 [`36b8c8f`](https://github.com/rive-app/rive-wasm/commit/36b8c8f24d21f8689d4d0f80e787abd9e29d3af7)
- Add `--core` command-line option to path_fiddle (#10619) ec8b00c206 [`325bf40`](https://github.com/rive-app/rive-wasm/commit/325bf405f23d62bdce36ab30e4797bc14d64d036)
- fix: link rml and then rive for rml cli (#10620) 48b39fe42e [`e9c8cda`](https://github.com/rive-app/rive-wasm/commit/e9c8cdab8381486145ff5730e093cc657c43da0f)
- (fix): Artboard list item hit order (#10618) f95ef8fdc5 [`b692d87`](https://github.com/rive-app/rive-wasm/commit/b692d8786dd36f677fa679852aef44b555b31882)
- Add asynchronous shader and pipeline creation to Vulkan renderer (#10591) 3b6e2b6bc4 [`d030455`](https://github.com/rive-app/rive-wasm/commit/d030455774192c24cef05566de460057b607de5c)
- chore: Add start/end/offset properties to List follow path (#10606) b2aed6839d [`c006ca4`](https://github.com/rive-app/rive-wasm/commit/c006ca4c30a481772cfc041da9eb782aa7c25fc5)
- fix(UAT): listener with triggers work correctly (#10614) c42858eb74 [`4836824`](https://github.com/rive-app/rive-wasm/commit/483682402663c4dce0abe93b8bec2c44d05eb250)
- feature(scripting): artboard:advance should return boolean (#10582) 665b84f01d [`dc0520d`](https://github.com/rive-app/rive-wasm/commit/dc0520df592bd6602991f502c4a1ccb59b92a1e0)
- Add silvers for follow path (previously rive_flutter goldens) (#10611) 67f20bfc31 [`92d361a`](https://github.com/rive-app/rive-wasm/commit/92d361aa05c46a99a07740c49acf0d30d5569470)
- Exclude items from scroll snap if hidden (#10602) 0704ed0f7e [`2e3db4a`](https://github.com/rive-app/rive-wasm/commit/2e3db4ab9c7d628def1959ad327da87cc25e08d0)
- chore: compare previous list to new list (#10604) 9072781123 [`3a76fea`](https://github.com/rive-app/rive-wasm/commit/3a76feafacabc4e989d2853596286ff752c7353e)
- feature: prioritize viewmodel direction from flag (#10514) 4d8e0a9719 [`f86807a`](https://github.com/rive-app/rive-wasm/commit/f86807ab4bf3349435c5f5fee6e3ae9290f221cf)
- feat(webgpu): Wagyu 39 (#10603) 7ac418480c [`6c44f5e`](https://github.com/rive-app/rive-wasm/commit/6c44f5effa3b4d7c3ae3d3c17c3bfcebb68a235b)
- feat(wgpu): Add a wgpu backend to the test suite (#10586) 48bb6538bd [`f2e1576`](https://github.com/rive-app/rive-wasm/commit/f2e1576f132a63e86f38950edf41c1bbc1411fd3)
- fix: Vulkan validation on desktop (#10600) 7220599bb1 [`6dad34f`](https://github.com/rive-app/rive-wasm/commit/6dad34f2fe69eeaf8087c6f5bd825eb87c296c1d)
- Add profiler Tag macro (#10593) 859d6283c9 [`abf9f70`](https://github.com/rive-app/rive-wasm/commit/abf9f70b023307be8cfb4e3aa00e12bf7ead367e)
- Some vulkan testing fixes (#10597) 21af6591da [`e8cb6cf`](https://github.com/rive-app/rive-wasm/commit/e8cb6cfd75ef5f3d0d311d981fec7ecff5388670)
- fix: target to source converter (#10584) 9366e9acea [`497fe9b`](https://github.com/rive-app/rive-wasm/commit/497fe9b05c6423510dd8075bd0779f693383863c)
- fix(webgpu): Revert the pls2 workaround for PowerVR 1.10 (#10585) fa6ac73d94 [`9b8af9f`](https://github.com/rive-app/rive-wasm/commit/9b8af9f21f04e5193c7492819c2a599d2620f1ac)
- fix(gl): Apply ANGLE workarounds in WebGL as well (#10581) 1931264636 [`1a78ec4`](https://github.com/rive-app/rive-wasm/commit/1a78ec403fb462d0fc835ace8b69478f0b0f70de)
- feature: add support for color interpolation in converter (#10545) b0f6516eec [`a853bd5`](https://github.com/rive-app/rive-wasm/commit/a853bd5d735e95430156d4d4ebe71c9cd2b14dd7)
- Fix D3D warning (#10580) a3e22e1322 [`dc1216d`](https://github.com/rive-app/rive-wasm/commit/dc1216d71ad7748776bd490aa387d83653413b75)
- feature: scripting prevent infinite exec (#10570) 3afebf3d4f [`4059090`](https://github.com/rive-app/rive-wasm/commit/405909045db4e98584d805724f11214be5149f80)
- fix(gl): Only do memory barrier workarounds on Mali (#10575) 8494dda792 [`d0eabad`](https://github.com/rive-app/rive-wasm/commit/d0eabadc0bbf52b6304c6ec4c0c2455745d08586)
- Fix endcap flickering bug (#10547) 1421e05aaa [`e3945e6`](https://github.com/rive-app/rive-wasm/commit/e3945e69b41b63aa2b6e07cd985d83a30b8c50bf)
- fix(gl): Re-enable pls on ARM (#10569) 8f9cdd5cec [`0f72c0b`](https://github.com/rive-app/rive-wasm/commit/0f72c0b17ece3c20947ce36b9e9875d9b66abaf7)
- fix(gl): Add missing barriers for feathering with image atomics (#10565) 7e8588484d [`c0a0d4c`](https://github.com/rive-app/rive-wasm/commit/c0a0d4ca717f2444a5349642877c36e63291c825)
- fix(gl): Workaround an ARM MSAA synchronization issue (#10568) 848415ed2f [`7d1aa32`](https://github.com/rive-app/rive-wasm/commit/7d1aa320a0215640c5acaadf58be4babadca90e6)
- fix(apple): better release and null checking on fallback fonts (#10562) e0baf4e1fa [`43ea284`](https://github.com/rive-app/rive-wasm/commit/43ea284f2d70fede7d68e47b7b8cfb585315b40b)
- editor(fix): Fix children collapsed issue when showing/hiding layout (#10566) 15a6eedc71 [`c3890f9`](https://github.com/rive-app/rive-wasm/commit/c3890f9b5710f9a850f7a4ff0aa50af463ecfac0)
- fix(gl): Drop EXT_shader_pixel_local_storage (#10556) 8df4ac1a56 [`b232a8e`](https://github.com/rive-app/rive-wasm/commit/b232a8ec89a7a350b2103662282836179ebe0aff)
- Add high level shader debugging for RenderDoc debugging (#10550) 46e6f66b94 [`7845e27`](https://github.com/rive-app/rive-wasm/commit/7845e2772a2ed3c5896b963779439618685c9cd0)
- fix(Unreal): Updated UE plugin to no longer do deprecated things (#10555) c799a27dfd [`6ecac81`](https://github.com/rive-app/rive-wasm/commit/6ecac8122defb3d98d31ad5f8892af1e346d9f50)
- Add keyboard toggle to PathFiddle to run updates at fixed 120fps or unlocked (#10548) 576b235996 [`25592be`](https://github.com/rive-app/rive-wasm/commit/25592bea970e18edfdd37ef930ec811b10961975)
- Expose localBounds in CPP (#10537) 0ed12de980 [`8ca9aa5`](https://github.com/rive-app/rive-wasm/commit/8ca9aa5210ce5c6b61de6897533d54ed2f3cff86)
- More profiling markers to runtime (#10549) e58f44d5ec [`b98937d`](https://github.com/rive-app/rive-wasm/commit/b98937d6a1ee3033a79dcff12ece84e5b94038d8)
- feature: Scripting Revision Manager (#10474) 3cdbce02cb [`3149108`](https://github.com/rive-app/rive-wasm/commit/3149108a81f854a479f84237e64dc1945b52bd49)
- fix: GL async shader compilation improvements/fixes (#10544) 2d7b1b788f [`0d09f9b`](https://github.com/rive-app/rive-wasm/commit/0d09f9b40f7d88502e9c105e0d56e12c0185e485)
- fix(gl): Reinstate the pls2 workaround for PowerVR drivers &lt; 1.13 (#10524) dd4dd9f326 [`63271a6`](https://github.com/rive-app/rive-wasm/commit/63271a6c80d4d483d4d6242c42188629b85772fc)
- feature: add support for different random modes (#10538) dab3b5994d [`c54d737`](https://github.com/rive-app/rive-wasm/commit/c54d7377fc4812ff804f1810ce14d901420c44a3)
- fix(ios):fix a metal API validation error on iOS simulator. (#10539) 5d0cf127b2 [`91424a5`](https://github.com/rive-app/rive-wasm/commit/91424a5ef6a187f96715f4cf3e720aac1f88d400)
- Rml initial work (#10542) 199af78f1e [`23de9b9`](https://github.com/rive-app/rive-wasm/commit/23de9b9dddbfa788d81fe9a48019ed3d1d918af9)
- fix(runtime): force keep going on 0 advanceAndApply (#10504) 0152183944 [`50f2e7b`](https://github.com/rive-app/rive-wasm/commit/50f2e7b3213977320e4a97b4bfb6c655708c84b9)
- WebGPU: Added way to pass WGPUCommandEncoder to RenderContextWebGPUImpl::flush() function (#10530) b5a50b8118 [`98263ab`](https://github.com/rive-app/rive-wasm/commit/98263ab0547c5cd1b05c66429f2058a74fee15eb)
- fix: Update image texture usages for wagyu mipmap generation (#10529) 65829bc47a [`53b657b`](https://github.com/rive-app/rive-wasm/commit/53b657b230a26d407ff5cf7ce9a61dad906edbdf)
- wagyu 38 (#10528) f03e236489 [`e753596`](https://github.com/rive-app/rive-wasm/commit/e7535969d5ccb9773cda1071512d52d19589993c)
- fix(gl): Validate GL extension functions load before using them (#10526) 300809d5bf [`41d72ac`](https://github.com/rive-app/rive-wasm/commit/41d72ac9a09b7e74c8f279fdf37269afd895afab)
- fix(gl): Limit the tess/grad instance counts on Mali/PowerVR (#10520) b0646c5c97 [`cd0524f`](https://github.com/rive-app/rive-wasm/commit/cd0524fde720719423edd75fc6c809a4012580a6)
- restore skipping data bind values (#10516) 049120501f [`1bc7254`](https://github.com/rive-app/rive-wasm/commit/1bc72543cb5529e95e101ce54a015b10b008619e)
- fix(gl): Remove EXT_shader_pixel_local_storage2 workarounds (#10519) 84075d7989 [`5effe5c`](https://github.com/rive-app/rive-wasm/commit/5effe5c4e89a4ee4e179f37bd748e196b7df7048)
- fix: Work around a PowerVR GLSL compiler bug (#10518) 6062012b6a [`2d68d1d`](https://github.com/rive-app/rive-wasm/commit/2d68d1d0dda0c3eedcf46fd02042e221a47c2eb0)

## [2.31.5](https://github.com/rive-app/rive-wasm/compare/2.31.4...2.31.5) - 2025-09-04

### Commits

- chore: tag 2.31.5 [`d7a7b7e`](https://github.com/rive-app/rive-wasm/commit/d7a7b7ef73c531d8fb884c4c505e7002c8dc9772)
- fix: Tag RIVE in NSLogs (#10510) ce87aac5e0 [`7a0a171`](https://github.com/rive-app/rive-wasm/commit/7a0a171c2182910e6d5fa9bebeea989c01c378f2)
- fix: revert skipping collapsed data bound properties (#10507) fba405c288 [`1c676be`](https://github.com/rive-app/rive-wasm/commit/1c676be5de377ab515289bfb636a3ab4b38b7566)
- fix: add missing data types (#10509) 303dbf32a9 [`528c142`](https://github.com/rive-app/rive-wasm/commit/528c142195d35002e9586547fdad20e7623a7724)
- fix(ios): Don't call abort when the unexpected happens. (#10472) 1adc508ecd [`52c2654`](https://github.com/rive-app/rive-wasm/commit/52c26541d5042f197176fad65a33f5975d07fa52)

## [2.31.4](https://github.com/rive-app/rive-wasm/compare/2.31.3...2.31.4) - 2025-09-04

### Commits

- chore: tag 2.31.4 [`cd01e80`](https://github.com/rive-app/rive-wasm/commit/cd01e80e6a35ab5f099ab80455c56aaa87abdd90)
- fix(web): put FinalizableTarget type definition in types file (#10502) 839944f8f4 [`b8942e8`](https://github.com/rive-app/rive-wasm/commit/b8942e8bc9bc5982d1f956c1c1553204d3498440)

## [2.31.3](https://github.com/rive-app/rive-wasm/compare/2.31.2...2.31.3) - 2025-09-04

### Commits

- chore: tag 2.31.3 [`2b98fcd`](https://github.com/rive-app/rive-wasm/commit/2b98fcdbc5858e04fd0b0bbd000422730ea8cb95)
- feature: console entry can be clicked to open script file (#10484) b555c57747 [`2ba9fc0`](https://github.com/rive-app/rive-wasm/commit/2ba9fc0420914db420ad204443863a6ef017f59c)
- fix: advance paused state machine after load event has fired (#10493) 55417abff8 [`88d5af6`](https://github.com/rive-app/rive-wasm/commit/88d5af6087aa842367880ec441fbbec22e9f862b)
- feat: Add fallback AtlasTypes that don't need float color buffers (#10475) 5e6f683b9e [`8548498`](https://github.com/rive-app/rive-wasm/commit/8548498e78f567848e249f982e85e4738996cef3)
- skip collapsed objects from running data bound values (#10476) 7868b2bb71 [`0409832`](https://github.com/rive-app/rive-wasm/commit/04098320487dff43d601b201360fde3db5cd1e16)
- Improve Layout display handling incorporating it with isCollapsed (#10473) 0389f47d3d [`3840d1e`](https://github.com/rive-app/rive-wasm/commit/3840d1e7bf8b71c4a2bcf80d039a4dadf3f7ae25)
- chore: add collapse and solo test (#10471) c903296458 [`59ce14e`](https://github.com/rive-app/rive-wasm/commit/59ce14ecb1e268d187c081d01dc7eefe5238b5ce)
- Work around the Galaxy S22 rendering issue (#10468) 3dcdb47683 [`8945980`](https://github.com/rive-app/rive-wasm/commit/8945980c6b2e782d2f33c01de590aaa3e0c9ba02)
- fix: create a copy of the events list to avoid clearing immediately a… (#10461) 70108fd1a6 [`17f7de4`](https://github.com/rive-app/rive-wasm/commit/17f7de4f796aca9f91bcab47d295792f3695702d)
- refactor(UnrealPlugin): Unreal Rewrite Tech Preview (#10382) d4a7f91ee5 [`cf469e8`](https://github.com/rive-app/rive-wasm/commit/cf469e86b9bfb9fbfc1a794f59e0ed18787b290f)
- feature: add auto generated state machine on artboard initialization (#10420) 6c147cb33f [`a94a424`](https://github.com/rive-app/rive-wasm/commit/a94a424e837426d1f355d94e83b3df9eaae7239a)
- feat: Re-enable GL_KHR_parallel_shader_compile on ANGLE (#10465) 7bf33dc199 [`b181046`](https://github.com/rive-app/rive-wasm/commit/b181046a4c419ee4cd36a0b51b2101bf833b726f)
- feature: adding scripted list property (#10457) 5c83e3cd4a [`a01dcd0`](https://github.com/rive-app/rive-wasm/commit/a01dcd0ca76f6412fc836f4820b8c43e35f265cc)
- fix: Disable KHR_parallel_shader_compile on ANGLE (#10458) bac33a5808 [`46fbf2d`](https://github.com/rive-app/rive-wasm/commit/46fbf2d69f644c5de04e700ff968508cf8971cbb)
- feat: Update goldens and player to deploy in the browser (#10453) 827077b899 [`d1ac236`](https://github.com/rive-app/rive-wasm/commit/d1ac236367ef0e101dcf4ac00a9dec41bf07263c)
- Update our renderer premake vulkan version to 1.4.321 (plus another build fix) (#10452) c26e82adc9 [`e59205d`](https://github.com/rive-app/rive-wasm/commit/e59205d421fb9e7ae8635d7b880ba0138642fa8e)
- Scripted artboard inputs (#10449) 4a7bec6316 [`d057392`](https://github.com/rive-app/rive-wasm/commit/d05739274a3ad02a34c46e8d27394303740ae4c9)
- add support for property multiplier on vertices (#10436) 500cb42240 [`d78a235`](https://github.com/rive-app/rive-wasm/commit/d78a2352e285e888c8511bfadd7e84517cf9114f)
- Improve handling of Yoga exceptions in editor (#10438) b39218b476 [`61970cd`](https://github.com/rive-app/rive-wasm/commit/61970cd26d7e651fdf14906730f41e693549b290)
- Nnnnn skip properties from recording to journal (#10437) 036b51345e [`6ff4301`](https://github.com/rive-app/rive-wasm/commit/6ff4301ad1f0fb5d6733acb7d82fdde276a8a2d5)
- feat: add support to format numbers with commas (#10445) cf47b03e54 [`b573fad`](https://github.com/rive-app/rive-wasm/commit/b573fad89f4148ddd8a70701902fe0bd053e1256)
- Don't perform shape AABB hit tests when walking up parent tree (#10444) d8beb0c4ea [`9ba5f67`](https://github.com/rive-app/rive-wasm/commit/9ba5f67232566ad9beffc6d5c1729eff2f7d44f0)
- chore: unwrap rive::File for rive_native (#10442) 1fa625f5c9 [`53dcc87`](https://github.com/rive-app/rive-wasm/commit/53dcc87bebcfd413584239a67c72d083a480f647)
- feature: making rive::File rcp (#10439) 213f07ec13 [`122604e`](https://github.com/rive-app/rive-wasm/commit/122604ed6738e395ecae2faeb4ec10735be1c848)
- Add background draw shader loading to GL, D3D11, and D3D12 (#10388) c681049169 [`7d666a7`](https://github.com/rive-app/rive-wasm/commit/7d666a7b7496864b5cf9f917e5291efcc4680129)
- Add shaders to SLN for renderer (#10435) 5188bbb7b1 [`bfd49e9`](https://github.com/rive-app/rive-wasm/commit/bfd49e92985d4c0a570ed2fd0040a4086d75eccc)
- Add headers to premake lua files (#10434) b7038e078d [`734ec83`](https://github.com/rive-app/rive-wasm/commit/734ec839e81170289e4734853b215c223acad00d)
- feat(webgpu): Add support for the webgpu2 API (#10423) f27cb54942 [`fe899bf`](https://github.com/rive-app/rive-wasm/commit/fe899bf4f17ff3af959f051541ac4bd37dc9531e)
- Artboard List items follow path (#10417) 68a608cfad [`df8f776`](https://github.com/rive-app/rive-wasm/commit/df8f77670f05f5e81c04fbc2ba98d4cdac138829)
- feature: add support for list based paths (#10409) fb374dcad4 [`5467efa`](https://github.com/rive-app/rive-wasm/commit/5467efaa0baa7b233e44cec96b3a0e554e43aa7e)
- fix: skip pad conversion if text is empty (#10418) b00368b1c4 [`0aa79f8`](https://github.com/rive-app/rive-wasm/commit/0aa79f82954a1cb20a8bd4b4daf74c77c48c6509)
- feat(unreal android): Get build settings and goldens to build for unreal (#10413) 625123dbae [`1403341`](https://github.com/rive-app/rive-wasm/commit/1403341274c094d6dfa23093ef85a031ceaf105f)
- Runtime profiler base (#10391) 4171e09f80 [`d27e7e3`](https://github.com/rive-app/rive-wasm/commit/d27e7e34d0cf164283991e5b4b59afda6206689f)
- feature: hydrogen search improvements (#10412) f6d5d55b26 [`90d1d18`](https://github.com/rive-app/rive-wasm/commit/90d1d18e855c2f3d27b5b26405430f9430a46a63)
- feature: add support for trigger properties from scripted viewmodels (#10399) ec342c1e4d [`6d21aca`](https://github.com/rive-app/rive-wasm/commit/6d21acac52ffa8fdc7eee0d1ab4e567b5ee1970d)
- feat(gl): Start using the EXT_shader_pixel_local_storage2 API (#10410) b16a5e5d70 [`c242b33`](https://github.com/rive-app/rive-wasm/commit/c242b33324d4826fa21e795accd54755ad9e24a3)
- Respect hug with all nested artboard and artboard list types (#10403) 7f3ed82d57 [`c291f11`](https://github.com/rive-app/rive-wasm/commit/c291f11710cacb91ea27ae7b5ba6a6d88bd1ef52)
- fix(webgpu): Make sure PLS resolve triangles don't get culled (#10397) ef5760d69c [`967d48c`](https://github.com/rive-app/rive-wasm/commit/967d48cef3af1fbe28b0d6479ee64afb3676f729)
- feature: ability to unload/unregister a module (#10395) 9e2f6211d7 [`b52eb6e`](https://github.com/rive-app/rive-wasm/commit/b52eb6e3a479175732538b46e9f26ded7654f411)
- Add support for non-layout constrained Artboard Lists (#10384) 520e01a0f2 [`4fbcbc6`](https://github.com/rive-app/rive-wasm/commit/4fbcbc6ea75c69aa1ec0f98fe406e93990cc418b)
- feat: add to number converter (#10390) 4d835a3637 [`e263bbf`](https://github.com/rive-app/rive-wasm/commit/e263bbf70f536cd19c8a7c5e6b542492f6c0eabd)
- Feature: print statements + console (#10375) 81ddf4d6ee [`e5185a5`](https://github.com/rive-app/rive-wasm/commit/e5185a5068bdabb663dc6849a46d824a6a68147a)
- fix: use word joiner instead of line separator for breaks (#10381) cd13ab364d [`5769c97`](https://github.com/rive-app/rive-wasm/commit/5769c97eb9fe6dad687bbf4e4be31023e19abb2d)
- make value bindable for rounded numbers (#10379) 891f1f5d81 [`0395a31`](https://github.com/rive-app/rive-wasm/commit/0395a314af1b14f17539ff55248978e10712d41b)
- fix: trigger adds dirt to listeners only when it is not reset (#10377) 760472b069 [`eeeadb9`](https://github.com/rive-app/rive-wasm/commit/eeeadb9331f60edc599151a87cc26caa85a9e48c)
- fix: Always use WGPUWagyuShaderLanguage_GLSLRAW on Wagyu/GLES (#10372) 0cc0b7e63c [`5821485`](https://github.com/rive-app/rive-wasm/commit/58214859404825074c62ba2241539d6185255769)
- feature: add support for vertical alignment on text with ellipsis (#10365) 33ec7249cd [`75cc88b`](https://github.com/rive-app/rive-wasm/commit/75cc88bdf471a0db5618a507f91ac865d9813a98)

## [2.31.2](https://github.com/rive-app/rive-wasm/compare/2.31.1...2.31.2) - 2025-08-13

### Commits

- chore: tag 2.31.2 [`54d039f`](https://github.com/rive-app/rive-wasm/commit/54d039f306abd7a4661f945527d4e2c8479013c2)
- Nnnnn add datatypes to viewmodel instances (#10357) 3b0e14f50f [`80683fb`](https://github.com/rive-app/rive-wasm/commit/80683fbb470e85a84d0e62b3e048d6a74e87e947)
- Fix race condition in Metal background shader compiler (#10355) 92de3f0a1a [`6906025`](https://github.com/rive-app/rive-wasm/commit/69060253488b2a7e315ff4ba872cde08a936b2ee)
- feat(RiveRenderer): Gamma Space Conversion (#10361) a61202f1c4 [`8070cbb`](https://github.com/rive-app/rive-wasm/commit/8070cbb9b223e16281e24034e909d400edfba64c)
- Guard against percent margins on top level artboards (#10356) aef45767df [`fc5a609`](https://github.com/rive-app/rive-wasm/commit/fc5a60958e05a7b1df28c351a359ba8f744dbf25)
- Feature: scripted data inputs (#10339) 8693175cee [`ec6737d`](https://github.com/rive-app/rive-wasm/commit/ec6737de693b51d5130acccc90a2f121587a92ce)
- make more constraint values bindable (#10351) 9674376769 [`7bda289`](https://github.com/rive-app/rive-wasm/commit/7bda289290791f5d5c607a536b76fb6c05d4eb17)
- feature: add support for custom enum properties (#10345) 21b8ce84f4 [`c130e7d`](https://github.com/rive-app/rive-wasm/commit/c130e7da5b1e6110cbb08946eacbdc7cb6937a57)

## [2.31.1](https://github.com/rive-app/rive-wasm/compare/2.31.0...2.31.1) - 2025-08-08

### Commits

- chore: tag 2.31.1 [`e023696`](https://github.com/rive-app/rive-wasm/commit/e0236961cbe05d533cc462cab855422ff9680efc)
- fix: Work around a bug in the Mali T720 compiler (#10340) 59aa55b5d0 [`c2a2267`](https://github.com/rive-app/rive-wasm/commit/c2a226707d58ab1bf833a8f20f3c50a6e11bd362)
- fix: treat artboard as layout for hit testing inheritance (#10341) 583274d7b9 [`bff5932`](https://github.com/rive-app/rive-wasm/commit/bff5932b11f5f409e71bf54b9632929d04cb669f)

## [2.31.0](https://github.com/rive-app/rive-wasm/compare/2.30.4...2.31.0) - 2025-08-08

### Commits

- chore: tag 2.31.0 [`2f4ba8e`](https://github.com/rive-app/rive-wasm/commit/2f4ba8e4aad35193176f7f7ac4ac435b9e7e0f49)
- feature: add support for firing triggers on state transitions (#10329) cc34f96631 [`1ee1eb8`](https://github.com/rive-app/rive-wasm/commit/1ee1eb8ae6cd7cec9e9ea85d14335d958eedd759)
- add support to data bind solos by index and name (#10337) 64f828c9a2 [`6f5e959`](https://github.com/rive-app/rive-wasm/commit/6f5e9596bca5b2eb1a53aae04d584159eb474cae)
- Support for Triggers in Custom property groups (#10322) 9af6af0361 [`e44eb12`](https://github.com/rive-app/rive-wasm/commit/e44eb12722816ea0861aed5736def0aee7939cd5)
- Update unit test build/run scripts to use build_rive.sh (#10320) 4bd8c63b93 [`3962b48`](https://github.com/rive-app/rive-wasm/commit/3962b48fbd139f639a98e41a66aebd125e0eaa37)
- fix nested events conflicting with parent events (#10326) 51f1f66e31 [`bb0a932`](https://github.com/rive-app/rive-wasm/commit/bb0a932a19f37a37819b4c54c42df2c0a583e6f4)
- add support for view model trigger based listeners (#10323) e7ef71b568 [`775b187`](https://github.com/rive-app/rive-wasm/commit/775b187a358e1e046f8d3ca27105a292230f88b7)
- add advanced phase to render loop (#10318) af18705be2 [`5df6de7`](https://github.com/rive-app/rive-wasm/commit/5df6de78ac88d6dc3fff6eda2a1e9b155a9417ae)
- support setting bindable artboard from data bind (#10317) 559f237078 [`fe0379f`](https://github.com/rive-app/rive-wasm/commit/fe0379f42ca2545691438243497079e02826e245)
- Prevent pointer events when interacting with scroll view (#10251) 40592c7963 [`0268122`](https://github.com/rive-app/rive-wasm/commit/0268122d9d4066125f39c800841380fc4204525e)
- fix: WebGPU housekeeping (#10313) 210c1fd176 [`0f3747f`](https://github.com/rive-app/rive-wasm/commit/0f3747f445aa5ba278e518636dfb18e896b07369)
- chore: Update rive_native to use build_rive.sh (#10290) 5d511c6c4c [`d7547aa`](https://github.com/rive-app/rive-wasm/commit/d7547aa64709519aeb63cbcac8b81cf382c4a3c7)
- feature: ViewModel scripted definitions (#10301) 5678d967c7 [`de831b2`](https://github.com/rive-app/rive-wasm/commit/de831b2d1abd1f09efcf00e76384f4d08903adaf)
- chore: Update audio_preview_generator to use build_rive.sh (#10285) fba1987016 [`102eb6a`](https://github.com/rive-app/rive-wasm/commit/102eb6a7ca105271a38869c96c62d15687bbf988)
- build: Fix premake5 build on macOS Sequoia (#10263) b4298b861b [`7c0dd47`](https://github.com/rive-app/rive-wasm/commit/7c0dd474dca88f8724a827ef1e73a79f1438de19)
- fix(apple): copy symbolic traits when using core text fallback (#10260) f9b4941afd [`04892be`](https://github.com/rive-app/rive-wasm/commit/04892be893b7b44375b1c96ddd8f85ab9bf4bca6)
- feature: script inputs (#10267) 3d15aeda55 [`831a9a6`](https://github.com/rive-app/rive-wasm/commit/831a9a687b97ab0b27c73ca05e8fca0d9221df69)
- build: Clone dependencies with git instead of downloading a zip (#10271) a2e64c0505 [`ebfafe5`](https://github.com/rive-app/rive-wasm/commit/ebfafe54a50bfe7195ef980a1b294bad0224f65d)
- Fix silver test (#10272) 45e1b18c68 [`38338d8`](https://github.com/rive-app/rive-wasm/commit/38338d8ca7b7b650b9fffe98b942490de04d752c)
- feat: add support for computed root transform values (#10257) 375455bd73 [`2d92a14`](https://github.com/rive-app/rive-wasm/commit/2d92a14468d9cc1343df05c83ab78084ba75fae3)
- library: support databinding images, list, list index, and artboards (#10252) fc868b380b [`9bd6483`](https://github.com/rive-app/rive-wasm/commit/9bd6483abc98c9ce61bf874f78dceca4e9e310eb)
- add support to clear data bound artboard by setting the value to null (#10254) a5a679a966 [`8394f46`](https://github.com/rive-app/rive-wasm/commit/8394f4649be7d0912e37b96971a80fe313a5fa77)
- feat: add support for artboard style overrides in lists (#10212) ca58369fb6 [`3c690c1`](https://github.com/rive-app/rive-wasm/commit/3c690c12dea324a18f174c67ab3cc00799d0d894)
- chore: refactor scripting api (#10218) 85aa06d5db [`a7a0579`](https://github.com/rive-app/rive-wasm/commit/a7a05791d4143aefd0ebd9521cdf553913159c33)
- feat(CommandQueue): Several small additions (#10215) c508ec1d15 [`5fc509c`](https://github.com/rive-app/rive-wasm/commit/5fc509c7bf875c90881f029173c4824b8ce9f53f)
- feature: add support for using event objects as targets for listeners (#10204) ac9841b38d [`9a7f58d`](https://github.com/rive-app/rive-wasm/commit/9a7f58da2cfcbd8f234b137902ab14615b44ee47)

## [2.30.4](https://github.com/rive-app/rive-wasm/compare/2.30.3...2.30.4) - 2025-07-18

### Commits

- chore: tag 2.30.4 [`fec652b`](https://github.com/rive-app/rive-wasm/commit/fec652bfb680eb5eeef824cc1c6257a1b155b216)
- chore: add extra info when state machine exceeds max iterations (#10201) 34883935ac [`015baab`](https://github.com/rive-app/rive-wasm/commit/015baab3b03100c2620f9fd013ecf255152de065)
- refactor(CommandQueue): Added more enum data (#10191) 1c9db764ea [`40b14bf`](https://github.com/rive-app/rive-wasm/commit/40b14bf61ec1e49ee8aa8303c9a87695bb9cb88b)
- fix:add missing break (#10192) 7b42c61c86 [`dcc1c84`](https://github.com/rive-app/rive-wasm/commit/dcc1c84ed895d7af3f0b190fb0cae4bff99da785)
- fix: recursively check whether an artboard is its ancestor before usi… (#10184) 53fb2577bc [`444941a`](https://github.com/rive-app/rive-wasm/commit/444941a103d806abde3957e5e0ce5c34ef384ff1)
- fix(wagyu): proper init of Wagyu Render Pass Inputs (#10175) ff8fc66bc4 [`d78eac8`](https://github.com/rive-app/rive-wasm/commit/d78eac898a5a7a6c311696df024d59f933822144)
- chore: update thumbnailer for new rive building set-up 9fd4961e9b [`7225d51`](https://github.com/rive-app/rive-wasm/commit/7225d5115c3216c6d2653f09bb8abfc52524ec08)

## [2.30.3](https://github.com/rive-app/rive-wasm/compare/2.30.2...2.30.3) - 2025-07-15

### Commits

- chore: tag 2.30.3 [`f2c21dd`](https://github.com/rive-app/rive-wasm/commit/f2c21dd5f98c990c709e88a657ca83aea04120e4)
- List virtualization hit testing 3 (#10157) 8b7aa84704 [`d89424c`](https://github.com/rive-app/rive-wasm/commit/d89424c65af695f063b8e8332b3b96b7ad9785af)

## [2.30.2](https://github.com/rive-app/rive-wasm/compare/2.30.1...2.30.2) - 2025-07-14

### Commits

- chore: tag 2.30.2 [`747e7bc`](https://github.com/rive-app/rive-wasm/commit/747e7bc6f8b9eaf61ac54d4e9f3012abb24f2a77)
- Fix bug with Artboard ScaleType in Lists (#10159) 8251f1b259 [`57d8236`](https://github.com/rive-app/rive-wasm/commit/57d823620f632458becae16b44345254fb55ff6a)
- List fixes 2 (#10153) 8749deb70a [`bc78e33`](https://github.com/rive-app/rive-wasm/commit/bc78e3384e875f714470734959c98acc08c26c84)
- fix: only shape text with modifiers if the shapes are not empty (#10147) 95bf14f49b [`749ae0e`](https://github.com/rive-app/rive-wasm/commit/749ae0eecd578b99bcb9a8f92413439061a77d72)
- fix: include missing header for randomization (#10126) 099266fec8 [`0983bf2`](https://github.com/rive-app/rive-wasm/commit/0983bf2e4135994520c1a1043b69b4b0100a0573)
- fix: change keys to rcp to avoid memory issues (#10146) 11042e5b4c [`6d2808e`](https://github.com/rive-app/rive-wasm/commit/6d2808e2502725c960aa8627d4315764b66802b2)
- List virtualization fixes (#10143) bf3b33a30a [`05bc84b`](https://github.com/rive-app/rive-wasm/commit/05bc84bfa2624d709bbc3a25d8b09dc66e27be74)
- Nnnn data biinding artboard fixes (#10139) e54d2ba962 [`6abc231`](https://github.com/rive-app/rive-wasm/commit/6abc2311c9b4a3c7fb183df9d75448225059e9fe)
- feature: scripting require (#10133) 496fa2b490 [`3eecbce`](https://github.com/rive-app/rive-wasm/commit/3eecbce29a83344e159c174959da06bc746f0af2)
- List Virtualization & Scroll Carousel (#9965) d973e8c253 [`5ac5456`](https://github.com/rive-app/rive-wasm/commit/5ac5456f089829a76959d8f364581440a0a9e32b)
- feat(apple): add support for data binding list properties (#9936) d2997eeef4 [`e742c5d`](https://github.com/rive-app/rive-wasm/commit/e742c5d727fc7cd0fda06cae0c0f04a59b732022)
- feat: nested artboards -&gt; components (#10082) 7379bdd49f [`0a78249`](https://github.com/rive-app/rive-wasm/commit/0a7824961e8e9f20d8a8bf9f47dc2caa583989e4)
- feature: scripting in editor (#10086) 7be3a0fe02 [`4c70d40`](https://github.com/rive-app/rive-wasm/commit/4c70d404a2e66f22da673edae27e424be0962f5d)
- feat(webgpu): Finish input attachments for "subpassLoad" mode (#10115) f838e94a95 [`0c12104`](https://github.com/rive-app/rive-wasm/commit/0c121043e449e1fcf822d3dc78f8186010af0c7c)
- fix: release nested artboard animation resources when clearing (#10116) e3a68dff11 [`dcc65cb`](https://github.com/rive-app/rive-wasm/commit/dcc65cb1a8b29cc532a1050db8f26dd89aece3e3)
- chore(webgpu): Update Wagyu names (#10114) cc9f175c5e [`2e914ae`](https://github.com/rive-app/rive-wasm/commit/2e914ae005fbe4d2f1d27115ca91d1f3612b347e)
- Disable timestamp with scroll physics (#10111) d8197feca5 [`b47f0d1`](https://github.com/rive-app/rive-wasm/commit/b47f0d16102b27abeb175b349db8957ed2d6d617)
- feature: add image based conditions (#10108) 247b3b00e8 [`42782ef`](https://github.com/rive-app/rive-wasm/commit/42782ef7b6fa2d624641b4c557c470fb7d7d4b17)
- reafactor(CommandQueue): added dependency map between files-&gt;artboards-&gt;statemachines (#10106) 1d45c6418d [`985d986`](https://github.com/rive-app/rive-wasm/commit/985d98636dadecb715da63d5826b3e77029439da)
- feat(CommandQueue): Several needed features (#10097) cf63e43d70 [`10a334b`](https://github.com/rive-app/rive-wasm/commit/10a334bdb0832d5c6714b76aae5795c5b1c24fc4)
- runtime: get rid of the HitTextRun destructor (#10092) fc5abebaec [`658c465`](https://github.com/rive-app/rive-wasm/commit/658c4657b81387ec932d8325e9f659fe09b70ba6)
- fix: get text fallback to use clustered unicode points too (#10078) 4d5037b42d [`e7fe7f7`](https://github.com/rive-app/rive-wasm/commit/e7fe7f7c7cbee540fff918f7bf1cd0db810dac5a)
- test: Render android/vulkan goldens to the device display (#10074) f6623687a8 [`a28508a`](https://github.com/rive-app/rive-wasm/commit/a28508a2cfeb877d286753423eb6e6b48b317211)
- chore(ci): Turn on ASAN for some golden tests (#10019) 4a81463748 [`2708532`](https://github.com/rive-app/rive-wasm/commit/27085321eb099cffb0b01d641fbeaae21cadaf7f)
- chore: Simplify testing configs (#10072) b1793e755e [`79c8844`](https://github.com/rive-app/rive-wasm/commit/79c8844a072a5506138f0fba41febb4ca330e7e6)
- Nnnn data bind artboards 4 (#10038) 32f0d6d0a0 [`77633a2`](https://github.com/rive-app/rive-wasm/commit/77633a2d2f5228052834e4759e0aa2ee9b7721be)
- feat(gl): Use KHR_blend_equation_advanced (#10067) 308480cf12 [`44abace`](https://github.com/rive-app/rive-wasm/commit/44abacec48f6c6f88086c98791eb12b4db3b471c)
- fix(gl): Make the clip-plane ban on ANGLE drivers more comprehensive (#10066) d3e42c99b7 [`f490d2a`](https://github.com/rive-app/rive-wasm/commit/f490d2ae8f74742d1b48b2e4cf4b7b2fa8b8fd27)
- test: More comprehensive testing for offscreen gms (#10055) 05d64b548f [`f775de8`](https://github.com/rive-app/rive-wasm/commit/f775de8eb1a8aedf4e9d7991320aa219e4728781)
- fix: rive_native plugin isolation (#10062) ded9340fad [`cd4dd56`](https://github.com/rive-app/rive-wasm/commit/cd4dd56ff4a2d6d451a25e7e8da89453fe8138d5)
- fix: use reverse iterator (#10057) 4fd30da275 [`93dc58a`](https://github.com/rive-app/rive-wasm/commit/93dc58aa6b4078c703bcc09a98951aae7ae8efc4)

## [2.30.1](https://github.com/rive-app/rive-wasm/compare/2.30.0...2.30.1) - 2025-06-25

### Commits

- chore: tag 2.30.1 [`1eb3710`](https://github.com/rive-app/rive-wasm/commit/1eb37107d8aa00ff4b53c5cc55565a3908232a40)
- fix: bump version back [`0665895`](https://github.com/rive-app/rive-wasm/commit/06658957683c41234ceaa3fb05d187c7ae7ca581)
- docs: Remove Skia from the runtime readme (#10043) 092566581a [`6e614ef`](https://github.com/rive-app/rive-wasm/commit/6e614ef7a6974bb94d9bb44270adf2b2e57cfebe)
- fix: add token to our release workflow (#10054) c5de1aa5d8 [`f59da73`](https://github.com/rive-app/rive-wasm/commit/f59da7395ae88191ac2c1d6a68b36271651aa28a)
- featt(CommandQueue): Added internal file asset loader (#10040) d13f8c2bf6 [`5f2faac`](https://github.com/rive-app/rive-wasm/commit/5f2faacba0c13eec09c670aa38ee07bbd339da32)
- chore: update list related classes to use RCP (#10032) 23c446feb4 [`c48c91c`](https://github.com/rive-app/rive-wasm/commit/c48c91cef915ef471bc458c3c5d0fc14f959abd4)
- featue: add artboard data bind support (#9996) be0b691d9b [`9bf6cc3`](https://github.com/rive-app/rive-wasm/commit/9bf6cc3298d125bdb211519ac7ff62e23bb730a8)
- fix: a few leftover dependencies (#10036) 32c5a2eebb [`0cedfc8`](https://github.com/rive-app/rive-wasm/commit/0cedfc8a268d7317a515239eb2afdbff146e816a)
- feat(CommandQueue): Added error messages for each type of error that could happen (#10020) 9af17212ca [`dca957e`](https://github.com/rive-app/rive-wasm/commit/dca957e7723e404d579415596f001c9cd0e6a639)
- Nnnn js module fixes (#10021) 803e7d1134 [`573ca88`](https://github.com/rive-app/rive-wasm/commit/573ca880f4eb7639d118780e7380cf0ee64038e8)
- feature(CommandQueue): View Model Properties finished (#9993) 1d144e0d61 [`f8f696e`](https://github.com/rive-app/rive-wasm/commit/f8f696ec8969abe19e1413f4703ef75c2355c32b)
- feat: add hash to rcp&lt;T&gt; (#10018) 22e314a8df [`bd86d8c`](https://github.com/rive-app/rive-wasm/commit/bd86d8ccebb57700ea2c218c6d8d2ba2c187335f)
- Nnnn separate clear and unbind (#9888) f22462bd78 [`9bcf52f`](https://github.com/rive-app/rive-wasm/commit/9bcf52f63587238c2f83ebfc8c841ca59a51d60f)
- second batch of fixes (#10014) 3c09bb1e7f [`09d96e8`](https://github.com/rive-app/rive-wasm/commit/09d96e8f53a04b0901d595181552a8db8e7bbd1b)
- rcp file assets (#10016) ecdf58f54b [`c1b0c92`](https://github.com/rive-app/rive-wasm/commit/c1b0c924e73259327bb62637981e590c9f49e126)
- feature: add support for comparing with self (#9984) f0da7e9f27 [`98402bb`](https://github.com/rive-app/rive-wasm/commit/98402bb79a8056344217cc376d4b7d8fee6484cd)
- fix: rectangles to contour heap use after free (#10005) 67811c029d [`cbdbaf4`](https://github.com/rive-app/rive-wasm/commit/cbdbaf48f16d5d630e6fd992b31d15e35c218964)
- fix memory issues with data binding (#10002) ca0963da48 [`68ff9ac`](https://github.com/rive-app/rive-wasm/commit/68ff9ac38f9ae0af6576658aeaf34cc42dea2feb)
- fix: recursively duplicate instances when creating view models from a… (#9995) 8cf21b7fee [`07903c0`](https://github.com/rive-app/rive-wasm/commit/07903c07bd0df2d79b12bce9e5acbd656de4c35f)
- Initialize pointer to nullptr (#9989) e35082ebdc [`7d59261`](https://github.com/rive-app/rive-wasm/commit/7d59261ac38816da185ae62a6e2656bf0dd3c152)
- Fix scroll continued acceleration (#9994) 7e9d2b610f [`6202ede`](https://github.com/rive-app/rive-wasm/commit/6202ede9973c377aa1d441b4e4807c9b544b2270)
- chore(webgpu): Replace JS bindings with Wagyu (#9986) c05ef4daaa [`776899a`](https://github.com/rive-app/rive-wasm/commit/776899a59c0c37b3b8f217af730ab8d60d4b731e)
- add color custom property (#9181) de384615b2 [`ea496e0`](https://github.com/rive-app/rive-wasm/commit/ea496e08c4666a69ee7d49a48633ef3f7ac01cf0)
- fix: Fix WebGPU sampler bindings (#9976) 6e3a82253a [`9078531`](https://github.com/rive-app/rive-wasm/commit/9078531c286886a0f0e61b78228a975a444dc36b)
- chore: remove line (#9979) 528d3b1cb8 [`ae42f65`](https://github.com/rive-app/rive-wasm/commit/ae42f65eb29ee23b62ecaa28484cfa22bd6e2c0c)
- fix: version number match [`d1d3c59`](https://github.com/rive-app/rive-wasm/commit/d1d3c59dbdd012604a3610fd62dca7fb318d07e4)
- fix: update how we use release-it to push updates back to our repros (#9967) 5e3cb6d3ce [`cecb374`](https://github.com/rive-app/rive-wasm/commit/cecb3744653142141cd2d193cf9228cc3c1f530c)
- chore: refactor databind update cycle (#9863) 891f65794c [`4fc722a`](https://github.com/rive-app/rive-wasm/commit/4fc722a994bb718d823fac3ac40de8139626d8c5)
- fix: use a specific token to checkout our repo (#9962) 2557c848cd [`efa4fb8`](https://github.com/rive-app/rive-wasm/commit/efa4fb8ee32a63612f132747bc38da2c7caf7c90)
- chore: fix versions [`5d032f2`](https://github.com/rive-app/rive-wasm/commit/5d032f22a997a83bebe2df3e8aeacc224a349535)
- chore: test that we can increment the number [`a6a716d`](https://github.com/rive-app/rive-wasm/commit/a6a716db9ea4989188900de8bb968f6fb295d9c8)
- chore: updated fix, its master not main, and we only need to increment once... [`48ca4b8`](https://github.com/rive-app/rive-wasm/commit/48ca4b8b5f1623a6a2c8372f4d106df26ad524a3)
- chore: add a test for github permissions [`e210689`](https://github.com/rive-app/rive-wasm/commit/e210689edadf216512e79353ba55829b8acf304f)

## [2.30.0](https://github.com/rive-app/rive-wasm/compare/2.29.4...2.30.0) - 2025-06-10

### Commits

- update keys (#9949) 88befa489b [`9641fc4`](https://github.com/rive-app/rive-wasm/commit/9641fc44c241bbacf10428ced5e965487b95992d)

## [2.29.4](https://github.com/rive-app/rive-wasm/compare/2.29.3...2.29.4) - 2025-06-10

### Commits

- Fix feathering assertion from padding double cusps (#9940) d5140c06b9 [`927811c`](https://github.com/rive-app/rive-wasm/commit/927811c63273cded9f723bb9bdddf2fc6b1ff27c)
- add list to length converter (#9930) 3d3767270c [`aa5a1c4`](https://github.com/rive-app/rive-wasm/commit/aa5a1c4b88fed1c5f86558a1a12d946148474544)
- test: Update fuzzer to support real GPU backends (#9931) 6734d748c8 [`658b600`](https://github.com/rive-app/rive-wasm/commit/658b600d9c8ba46fa4dbed385c6c3a479e874217)
- pass unordered map by reference (#9945) c793892950 [`caff316`](https://github.com/rive-app/rive-wasm/commit/caff316c3565060fad72669207b4a777ac7309dd)

## [2.29.3](https://github.com/rive-app/rive-wasm/compare/2.29.2...2.29.3) - 2025-06-08

### Commits

- chore: tag 2.29.3 [`3aaed6c`](https://github.com/rive-app/rive-wasm/commit/3aaed6cf04bb42fcf7fc582354150c159de39e1f)
- Nnnn data binding images and lists updates (#9932) 8363df8fb6 [`d075575`](https://github.com/rive-app/rive-wasm/commit/d075575711ffa0f49cbef1190c60540d4861f14b)
- feat(CommandQueue) Get / Set Basic Properties (#9929) 6d8f034217 [`c284c05`](https://github.com/rive-app/rive-wasm/commit/c284c0566baf6b3740ff89773af8a7bb61c6782d)
- fix: crash with active title (#9928) 5a1a0b5637 [`539e3d5`](https://github.com/rive-app/rive-wasm/commit/539e3d5b5e82bd10e8e0662e65c2b8a5c312f977)
- Fix: tess renderer & nuke old viewer (#9927) c2ec689eb6 [`68aee35`](https://github.com/rive-app/rive-wasm/commit/68aee357e3fc3bffa5fba0c7617b1af1e6c32a84)
- feat(CommandQueue)Server side Cursor Math (#9916) 8bf9682caa [`ca45c1a`](https://github.com/rive-app/rive-wasm/commit/ca45c1a9e0c0156df5846c48117885b0a5579ddf)
- feat(CommandQueue)  View Models and View Model Instances (#9908) f4960cff48 [`1019732`](https://github.com/rive-app/rive-wasm/commit/1019732a7c0f82eb2014d1764c4722a050b67044)
- fix: static analysis fixes (#9918) c71be9b1a2 [`1414901`](https://github.com/rive-app/rive-wasm/commit/1414901978de3a67caf0bc1e9a77ba2943140cb3)
- Nnnn data bind images updates (#9911) 3aa5b93199 [`64a1783`](https://github.com/rive-app/rive-wasm/commit/64a178381d71fe52b86499729b78d73adf02639c)
- fix(webgpu): Don't allocate unnecessary textures (#9909) dde1897bb7 [`e38beb3`](https://github.com/rive-app/rive-wasm/commit/e38beb39a2f0c10f7d59efbc89d907b300945386)

## [2.29.2](https://github.com/rive-app/rive-wasm/compare/2.29.1...2.29.2) - 2025-06-05

### Commits

- chore: tag 2.29.2 [`d633bdd`](https://github.com/rive-app/rive-wasm/commit/d633bdd7b78d2115f076a11a1a84964aafd26dad)
- fix: crash when text is in a solo (#9915) 747c3ea77a [`e34c22c`](https://github.com/rive-app/rive-wasm/commit/e34c22c485bf6e53046251838c32359c5f5c1c2c)

## [2.29.1](https://github.com/rive-app/rive-wasm/compare/2.29.0...2.29.1) - 2025-06-05

### Commits

- chore: tag 2.29.1 [`1055105`](https://github.com/rive-app/rive-wasm/commit/10551056c52a479a21c7469186539ee5a70ec56e)
- fix: check for empty id when exporting data binds (#9912) 7293b15461 [`a808292`](https://github.com/rive-app/rive-wasm/commit/a808292a6348a8146b8b313585c2259832f2a93e)
- fix: apply fix to patch release failure [`7da438a`](https://github.com/rive-app/rive-wasm/commit/7da438a1ad26a03b32698a6c8b3869d95fe49a64)
- fix crash on unset listener change (#9907) 8edd84d2a3 [`c20a31f`](https://github.com/rive-app/rive-wasm/commit/c20a31feab8318fcc7cae578dbbda26980250bf2)
- fix: isTargetOpaque override (#9901) 7c8352ad63 [`35027ae`](https://github.com/rive-app/rive-wasm/commit/35027aeaa490b8499de605ca9a542eaa51624754)
- library: allow passing view model instances of a nested library to a library artboard (#9878) 052a4984ef [`c48ee66`](https://github.com/rive-app/rive-wasm/commit/c48ee669ec4837e49413070870cc02666e5e4f5e)
- fix: Scroll index not considering gap (#9889) aca08e662c [`f6e4db1`](https://github.com/rive-app/rive-wasm/commit/f6e4db1ef2fe7e9c6bbdb008b27088a56bb4387c)
- data bind fixes 16 ffe3a20c95 [`5bd2085`](https://github.com/rive-app/rive-wasm/commit/5bd20851ce447105013305f150f6783e583bb70b)
- feat(Command Queue): Pointer Events (#9881) ab11082212 [`1953ce3`](https://github.com/rive-app/rive-wasm/commit/1953ce39bcbeb1ef6f5871f341180e57a8ee8237)
- refactor(CommandQueue) removed erase in `processMessage` to avoid double erase (#9887) e296e14c35 [`104a0d4`](https://github.com/rive-app/rive-wasm/commit/104a0d4888d18601336015f6f3941b333384c09f)
- fix(editor): add additional index checks for Lists (#9870) 89ffb92b57 [`365d063`](https://github.com/rive-app/rive-wasm/commit/365d063620478354e799dab3895eee31ab326423)
- refactor(vk): Add a vkutil::Texture2D class (#9862) 5779effa92 [`d19c4e3`](https://github.com/rive-app/rive-wasm/commit/d19c4e352e7d0f17bf03d1946119617fe27f72bd)
- runtime list updates (#9855) f660dea549 [`f2ee1e2`](https://github.com/rive-app/rive-wasm/commit/f2ee1e2c4408a221ac7c03457f65c2e795799145)
- removed generation of reqeust ids (#9859) b8bfaaf5e7 [`6d3f233`](https://github.com/rive-app/rive-wasm/commit/6d3f2335fc5b19ac4ea00fdc40877299905f7842)
- added advance state machine and settle callback (#9857) 58ece530ef [`8c8772d`](https://github.com/rive-app/rive-wasm/commit/8c8772d222813fb5d5b01cb939516363557ac3e6)
- Add gate for modifying dirty layouts set (#9856) 465d37f48e [`687e5aa`](https://github.com/rive-app/rive-wasm/commit/687e5aa7a3f91586872a47de9e580d0f26040db0)
- fix(renderer): Gracefully handle compilation failures (#9755) c09b771645 [`c528615`](https://github.com/rive-app/rive-wasm/commit/c528615ec47b1511ed31c19a2bab5b176af20dc7)
- fix(CommandQueue)  (#9845) 6582d5bf02 [`a8f9bd9`](https://github.com/rive-app/rive-wasm/commit/a8f9bd90561e2010317ed7fa233d709bc9a8e93d)
- feat(CommandQueue)File asset loader (#9799) 77172ea62b [`3138998`](https://github.com/rive-app/rive-wasm/commit/3138998afab4fd717092ffd1482dc4fc0058bb5d)
- Revert "bad driver detection for clip planes (#9714)" (#9775) c62bdb256e [`3ca5905`](https://github.com/rive-app/rive-wasm/commit/3ca5905215918376b32f3717274e36490bd30199)
- feat(Image sampler filters) Adds Image filter options for rendering images (#9309) 930facea3f [`2378fb2`](https://github.com/rive-app/rive-wasm/commit/2378fb25324a51ac7bb6acbd09e5d5783889adeb)
- chore: add data binding set of tests (#9821) 6a3aa2cbfd [`101ed9f`](https://github.com/rive-app/rive-wasm/commit/101ed9f3e05756e8a3e6ed05faaa40e53acb9a77)
- feat(apple): add mac catalyst support (#9759) e6b052eed9 [`4291c2a`](https://github.com/rive-app/rive-wasm/commit/4291c2a733b1744c7f28db0aede158bd703f7ee7)

## [2.29.0](https://github.com/rive-app/rive-wasm/compare/2.28.0...2.29.0) - 2025-06-05

### Commits

- fix: add missing symbol property when creating view model instance (#9827) 3277968b6d [`d3ee58f`](https://github.com/rive-app/rive-wasm/commit/d3ee58f5ef8025ecc7c92b4712bf9b5177b27ded)
- fix: extend unbinding to data bind dependencies (#9817) 0e1fce36c3 [`85ca8db`](https://github.com/rive-app/rive-wasm/commit/85ca8dbb6cc0f58772e2fd2f8c2b448abcd2cf67)
- Nnnn enable data bind images ff early access (#9808) f91f517f32 [`2fdad08`](https://github.com/rive-app/rive-wasm/commit/2fdad0861dee1ebd74272245970fb6ebbb2850fa)
- add tests (#9807) b21cda7564 [`b7f1715`](https://github.com/rive-app/rive-wasm/commit/b7f1715b6887b550d80c281c582d742907df4b5e)

## [2.28.0](https://github.com/rive-app/rive-wasm/compare/2.27.5...2.28.0) - 2025-05-23

### Commits

- chore: tag 2.28.0 [`908eb74`](https://github.com/rive-app/rive-wasm/commit/908eb74c7163654b442e985e772869ead7dc115f)
- feature(CommandQeue)  Message Queue (#9704) 5b253d0b0b [`80b94a4`](https://github.com/rive-app/rive-wasm/commit/80b94a4b3d4ba92e5409bd7fbdbe056323c548fd)
- fix(wasm): catch RiveFile initialization errors in callback (#9685) a78784d5e6 [`dd97ec4`](https://github.com/rive-app/rive-wasm/commit/dd97ec45c7e6a47fc85c17983fcde125cd0908db)

## [2.27.5](https://github.com/rive-app/rive-wasm/compare/2.27.4...2.27.5) - 2025-05-22

### Commits

- chore: tag 2.27.5 [`3f88d64`](https://github.com/rive-app/rive-wasm/commit/3f88d64a44265d308adfabb55cb2b03f0d1ebcac)
- fix: js module (#9768) c346c8ffe1 [`48010ee`](https://github.com/rive-app/rive-wasm/commit/48010ee78a2189d0f29d9bdbfd56784a063c0b29)

## [2.27.4](https://github.com/rive-app/rive-wasm/compare/2.27.3...2.27.4) - 2025-05-22

### Commits

- chore: tag 2.27.4 [`f134b8b`](https://github.com/rive-app/rive-wasm/commit/f134b8bdf4aa0b0be683584812f66dc33969c595)
- fix: cpp modulo to match dart (#9757) 6c03dca01d [`4cefc37`](https://github.com/rive-app/rive-wasm/commit/4cefc37274fa55149ccabf5e2c0163d5275b2135)
- fix: skia loses the fill type after a rewind (#9741) 8f5a30ac7c [`bfd6635`](https://github.com/rive-app/rive-wasm/commit/bfd6635d9ce9dc40901266743b27c7f74a8ac085)
- fix: Make bad driver detection more specific for clip planes (#9714) 3ab91e096d [`7fea40f`](https://github.com/rive-app/rive-wasm/commit/7fea40f35b46df8b49618efa26948fe723377170)
- fix(gl): Fix a memory leak in TextureGLImpl (#9663) 9e3db1f98f [`95ea161`](https://github.com/rive-app/rive-wasm/commit/95ea161087ef927d8edc9eb28cd9fc4f41687d07)
- fix: Memory issues in TrivialObjectStream (#9731) 5661461ca8 [`bcfb992`](https://github.com/rive-app/rive-wasm/commit/bcfb992746fb59d3c4705503cd89043faf41d593)
- do not throw when the file was cleaned up during initialization (#9737) 4092a064f2 [`2e4934c`](https://github.com/rive-app/rive-wasm/commit/2e4934cb491c6a544fa0446f4a2e87b6dd8a8012)
- fix: Find a workaround to compiler bug on Pixel 3 (#9729) 5ed9258760 [`291b3bd`](https://github.com/rive-app/rive-wasm/commit/291b3bd52be601d96c568299b99fa05b8b7172fb)
- fix: ensure data bind refs and unrefs its source when binding and unb… (#9738) 0d0f9cd7d9 [`700f26d`](https://github.com/rive-app/rive-wasm/commit/700f26d19a668f03eec9a920545ef3f0418ec081)
- fix: scrollIndex on Lists (#9732) d46676d8d1 [`fe19e67`](https://github.com/rive-app/rive-wasm/commit/fe19e67ab8f055a60456c8372fe93e5a3a9f4102)
- feat: List Artboard Reuse (#9691) 74188ce8cc [`d30c26e`](https://github.com/rive-app/rive-wasm/commit/d30c26e80bc5711f1be20d2a73c6afc02d96cdb7)
- refactor(CommandQueue) moved drawloop to be driven from commandQueue rather than from the server (#9692) 203b35111d [`5410754`](https://github.com/rive-app/rive-wasm/commit/54107542ac125fa9a5f075dce8e8b6194d1db721)
- fix(unreal):missing decoders (#9637) b46446c172 [`67949c8`](https://github.com/rive-app/rive-wasm/commit/67949c81b6cfd1dd61f7e99b584ce4991454fa0b)
- fix: get rid of unused build.sh (#9710) 6be784f0dc [`8f62b43`](https://github.com/rive-app/rive-wasm/commit/8f62b43cf03360606201431e38fedadf72249d6e)
- test: Add a threshold parameter to check_golds.sh (#9670) 4c2a6633c1 [`c1ac529`](https://github.com/rive-app/rive-wasm/commit/c1ac5298559f1054f52cadd4c41d32d766c669db)
- update riv to reflect the new core ids (#9711) e2e4f1e226 [`0cf4a65`](https://github.com/rive-app/rive-wasm/commit/0cf4a65aa52bead027ae6e445fb685f965405fd9)
- Nnnn data bind assets bkp 2 (#9705) e6782a6bfb [`c96c12e`](https://github.com/rive-app/rive-wasm/commit/c96c12e2b4203cdd84ee851dc0c21c32ebdb1119)
- library: remove references to LibraryStateMachineInput (#9701) 5f34d5e684 [`c9f344e`](https://github.com/rive-app/rive-wasm/commit/c9f344e932123a57d94a5ead92b907447c2aa762)
- fix: ViewModelInstanceListItem memory leak (#9699) e399210e17 [`6330f78`](https://github.com/rive-app/rive-wasm/commit/6330f787b1c28138b3cecdb469be3a7fa689b30a)
- fix unit test make (#9698) 2e0c905455 [`9c481d8`](https://github.com/rive-app/rive-wasm/commit/9c481d8258b9b65fa2784b847633896790be27a0)
- library: make sure host artboards always get exported first (#9686) 7c7035d035 [`a40f2f4`](https://github.com/rive-app/rive-wasm/commit/a40f2f409e4be546b8682f6c7aa457f76a775e2d)
- chore: fix clang-17 compiler (#9666) 8a1f3286b9 [`66492bf`](https://github.com/rive-app/rive-wasm/commit/66492bfbd0577ff171cddb6deb2b93e3cc9e79bc)

## [2.27.3](https://github.com/rive-app/rive-wasm/compare/2.27.2...2.27.3) - 2025-05-14

### Fixed

- fix(gl): Fix uninitialized pixel local storage (#9638) fac712cc41 [`#279`](https://github.com/rive-app/rive-react-native/issues/279)

### Commits

- chore: tag 2.27.3 [`131fe37`](https://github.com/rive-app/rive-wasm/commit/131fe3770cead1d7b286ac81e0315615cfa11b6e)
- refactor(TestHarness) Test harness stacktrace's (#9642) c0844f01b5 [`f1d94b2`](https://github.com/rive-app/rive-wasm/commit/f1d94b2fe77f13df4ef59ce8c5873511d515d159)
- library: view model support (#9630) 16c30e956a [`5c9c9f6`](https://github.com/rive-app/rive-wasm/commit/5c9c9f683c18cfbe177666c49ab08a98421a6bec)
- add support for symbol index for formula and operation converters (#9655) fbbd128426 [`5a184b1`](https://github.com/rive-app/rive-wasm/commit/5a184b1ba164c2a420902fbdf77f301a33254fb1)
- feat: Editor text input (#9644) 4aefd8c646 [`8daf604`](https://github.com/rive-app/rive-wasm/commit/8daf6046e76e49677a353f6df7483f95cd59f2df)
- feat: Support js arch in build_rive.sh (#9617) 9763df3872 [`686480d`](https://github.com/rive-app/rive-wasm/commit/686480d650c6dd0f66a96b20d20120b85afdbb4c)
- refactor(webgpu): Delete write_texture and write_buffer helpers (#9640) 527fb53e7f [`270f78b`](https://github.com/rive-app/rive-wasm/commit/270f78b899247c5b1ea404bdac1022a42e8e06dd)
- Number to List Converter (#9622) 3a43815502 [`75c0d4e`](https://github.com/rive-app/rive-wasm/commit/75c0d4eccb919d48292cd18fbfc7269fe8a0059b)
- refactor(tvos): fallback to libwebp if cg fails (#9534) d3b61cf628 [`8b474b1`](https://github.com/rive-app/rive-wasm/commit/8b474b1ff0eb5f802a043c6477fac3207735305c)
- chore: wrap layout nodes for editor (#9641) 6af68fed8b [`af1c78a`](https://github.com/rive-app/rive-wasm/commit/af1c78a81d9f79b93083ade1f150b532a0a3d527)
- feature: add list index symbol for view model lists (#9643) 2b1a85fa6f [`bbcd027`](https://github.com/rive-app/rive-wasm/commit/bbcd0277fde1842924e29b56b85ec9bd68f0c2ca)
- Fix Artboard List crash when layout siblings come before it (#9633) 18c9402bc3 [`2bddcc6`](https://github.com/rive-app/rive-wasm/commit/2bddcc69a56842ecec32ef3be06ceab610968a52)
- feat: First draft of a CommandQueue (#9620) 18dc7c390b [`c60ce41`](https://github.com/rive-app/rive-wasm/commit/c60ce41fb8bf73c28e20d95fd996e7b9bacd688b)

## [2.27.2](https://github.com/rive-app/rive-wasm/compare/2.27.1...2.27.2) - 2025-05-08

### Commits

- chore: tag 2.27.2 [`9a72a3e`](https://github.com/rive-app/rive-wasm/commit/9a72a3e907cdae8ecc0f74f740ccf911e9881da9)
- fix(webgl): Work around a crash on Chrome 136 (#9623) 82c66ee251 [`8ce314f`](https://github.com/rive-app/rive-wasm/commit/8ce314f68f22aada00fd42c52c20853fd91c2303)
- Remove artboardId & useLinkedArtboard props from List Items (#9605) 99534c2749 [`b9785d1`](https://github.com/rive-app/rive-wasm/commit/b9785d155b8df7c0f00a6919291b91371a67ff80)
- fix: do not clone converters at resolve time (#9616) ade06e3c79 [`f1756dd`](https://github.com/rive-app/rive-wasm/commit/f1756ddf78a63d7c78585d7fc9fdf69037a8facd)
- fix(renderer): Gracefully handle null image textures (#9600) 7dd9f91b4a [`7c62ea4`](https://github.com/rive-app/rive-wasm/commit/7c62ea43a3e53c658497d11504e9bf3a24495fef)
- editor: DataEnum in library (#9603) 3df92e66a4 [`486fa54`](https://github.com/rive-app/rive-wasm/commit/486fa5434144645bd2144f3da3dd3672e62dc3f0)
- Component list refactor pt1 (#9595) 126c53a0f5 [`b06b5f8`](https://github.com/rive-app/rive-wasm/commit/b06b5f87b8786ea86fb0419d048f6b1e70a1da2e)
- fix(scripts)Fixes down stream dirs (#9601) 343f00ae33 [`767acf4`](https://github.com/rive-app/rive-wasm/commit/767acf4d6ef2e2ee67a98a8b1b057d33d57b1043)
- feature: support bindable position units (#9598) 0cadb00a87 [`43eb547`](https://github.com/rive-app/rive-wasm/commit/43eb547f32a21ddf1565b58c16c0c46552af8cc0)
- test(unreal) added tests and build scripts for unreal static build anylysis (#9553) 7a9da23d19 [`beae429`](https://github.com/rive-app/rive-wasm/commit/beae4299f7e2910988e2cfa6ceb393e9e2374586)
- Fix clamped scroll drag accumulation (#9596) a596ba0966 [`6f7d8fc`](https://github.com/rive-app/rive-wasm/commit/6f7d8fcc9a0942c89aea6cdf99c89e3dded76e37)
- fix(rive-runtime)moved scripts to be in downstream (#9593) e9fce7bba1 [`95d345f`](https://github.com/rive-app/rive-wasm/commit/95d345f87c77f93b078257adea522406ae2d4486)
- Component list js runtime ca744236fb [`d1c3464`](https://github.com/rive-app/rive-wasm/commit/d1c3464721160ca8915522c178760ae0b1795605)
- feat: Move the alpha portion of MSAA blend modes to the blend unit (#9576) 4f9625183f [`c64de9c`](https://github.com/rive-app/rive-wasm/commit/c64de9ca979614d30ce9a6d9d0c9acc8c183462f)
- refactor(build scripts) updated setup_windows_dev.bat to act like the ps1 variant (#9577) 7051d2685f [`2cd4de0`](https://github.com/rive-app/rive-wasm/commit/2cd4de06d0a6f09dab0c1a5f4da5b66befc66f9b)
- fix: downstream rive-cpp tests (#9575) 32041efdc7 [`cb02b5c`](https://github.com/rive-app/rive-wasm/commit/cb02b5c2d8a40798e4c25d8c6782c9281e859dee)
- fix: do not draw fully transparent shape paints (#9573) 6082e56f65 [`dd03bc1`](https://github.com/rive-app/rive-wasm/commit/dd03bc1d78ff6ca751eab2d82bc9cf078081e18b)
- feat: RawTextInput in rive_native (#9564) 5adbd3311d [`bb9c438`](https://github.com/rive-app/rive-wasm/commit/bb9c4380751b6b5f96a551b2e932e7d7e5bba9f0)
- Expose Transforms for DataBinding (#9538) cc09ee1983 [`8c9677d`](https://github.com/rive-app/rive-wasm/commit/8c9677d80e54a88dd66f0464f9f1188fad3faa4c)
- Add Layout scale type to System Enums (#9560) 4ba64bae05 [`697eaf3`](https://github.com/rive-app/rive-wasm/commit/697eaf3aa763f2f94ca9f817c4b1490ea2763aa0)
- feature(Dx12 backend) (#9520) b4a317b254 [`1231d98`](https://github.com/rive-app/rive-wasm/commit/1231d98573174e78bbb6808a3947d95c075d1a73)
- fix: pass correct data context to state machine (#9545) 68262f2f3f [`5a3425c`](https://github.com/rive-app/rive-wasm/commit/5a3425cfad1b99f4b8a5207a3ec6557c49eaa08a)
- RawTextInput (#9540) 85e8a5681f [`84d3167`](https://github.com/rive-app/rive-wasm/commit/84d3167b39f826b8b74f8d712ab43f41d730a0a0)
- feat(vulkan_unity): adding vulkan support to unity (#9544) 38d5ae8571 [`84fa77c`](https://github.com/rive-app/rive-wasm/commit/84fa77c00a238b17a715e0d07924ce11099fa042)
- feat(vulkan): Support all render target formats (#9527) 1014fd7fa4 [`e1779f3`](https://github.com/rive-app/rive-wasm/commit/e1779f3ad71b266e15dfca3daf9838b54f596b3e)
- Fix layout alignment space between (#9526) 59b55d281f [`93055ff`](https://github.com/rive-app/rive-wasm/commit/93055ff9bcb1e476db233b2eb5fac454cb738516)

## [2.27.1](https://github.com/rive-app/rive-wasm/compare/2.27.0...2.27.1) - 2025-04-23

### Commits

- chore: tag 2.27.1 [`d79cbd0`](https://github.com/rive-app/rive-wasm/commit/d79cbd01637175feb363dd53344618d9c70c5eb1)
- fix(vulkan): Fix input attachmens on AMD (#9513) e5dc0b989c [`5f68f1d`](https://github.com/rive-app/rive-wasm/commit/5f68f1d3aaf6b551e978f208991f7290c02e835d)
- refactor(vulkan): Move shaders to a different cpp file [`4767fca`](https://github.com/rive-app/rive-wasm/commit/4767fcafba82732865b941677d723c3260f78654)
- feat(vulkan): Implement coalesced resolve [`2b0ca72`](https://github.com/rive-app/rive-wasm/commit/2b0ca727db47576c0194e12b9dd4903d4a1e66ae)
- fix: update data binds when events from children are notified [`e682268`](https://github.com/rive-app/rive-wasm/commit/e6822681d37942e1fc89677db565e949762f3ecd)
- Component List in CPP [`e5551c1`](https://github.com/rive-app/rive-wasm/commit/e5551c1577f47bcae7914a5f8c698b5df1caab9c)
- feat(vulkan): Use VK_IMAGE_LAYOUT_COLOR_ATTACHMENT_OPTIMAL [`e1fa494`](https://github.com/rive-app/rive-wasm/commit/e1fa494d023a9b87e4838b7a22a35f548d0ef5ba)
- refactor(vulkan): Make RenderTargetVulkan more generic [`6404809`](https://github.com/rive-app/rive-wasm/commit/6404809c2ecacb532e7cd0721f1125f552ec5738)
- fix: 32-bit Vulkan builds on Android [`edc1deb`](https://github.com/rive-app/rive-wasm/commit/edc1debb7159b4574681d04b4f12ea27ea4a550f)
- fix: Fix release build [`da86fc6`](https://github.com/rive-app/rive-wasm/commit/da86fc60d11b35ccce8e99ddd1bb51ee912be114)
- refactor: Put blend state in PipelineState [`081c949`](https://github.com/rive-app/rive-wasm/commit/081c9494616e278ac86234ba68aaaedd0b8c854d)
- library: allow loading library that uses another library [`d532bbb`](https://github.com/rive-app/rive-wasm/commit/d532bbb2fbe9a5c782264438d444d7c1f853bf72)

## [2.27.0](https://github.com/rive-app/rive-wasm/compare/2.26.9...2.27.0) - 2025-04-16

### Fixed

- libraries: serialize library artboards as local artboards [`#9324`](https://github.com/rive-app/rive/issues/9324)

### Commits

- chore: tag 2.27.0 [`b391663`](https://github.com/rive-app/rive-wasm/commit/b391663baab45b058ecbaf501d84ec003606ec6d)
- refactor: Work out low level barriers at the RenderContext level [`e929b59`](https://github.com/rive-app/rive-wasm/commit/e929b59db20d07eac953239ce776afb5fd7bb5ce)
- docs: update community links [`b95afe8`](https://github.com/rive-app/rive-wasm/commit/b95afe80ef77b72acc85033d65ae8e330cb07c89)
- remove cache for build js [`752de29`](https://github.com/rive-app/rive-wasm/commit/752de29b11b2438514dbd7da528bf6b2c4b9b58f)
- fix: data converter range mapper argument order [`94a6092`](https://github.com/rive-app/rive-wasm/commit/94a6092d3bc8cabfc10c0520eeab3c7a48a139b6)
- fix: access enums data [`ba0d064`](https://github.com/rive-app/rive-wasm/commit/ba0d06441dafe39771368c007adc5770fc33e5e8)
- fix: stroke effects not updating with text modifiers [`b37a672`](https://github.com/rive-app/rive-wasm/commit/b37a672a738a84988cb606ad59fc8558b6632267)
- refactor(renderer): pulled out decodeImage from context helper and made it platform decode [`523c6c8`](https://github.com/rive-app/rive-wasm/commit/523c6c8c45d063502a92135f619ad1b773179c18)
- fix: contour bugs with new RectanglesToContour [`0f626e5`](https://github.com/rive-app/rive-wasm/commit/0f626e5c39299be173f406437d3395996c127e58)
- fix crash if operation stack is 0 in a malformed formula [`27e5c84`](https://github.com/rive-app/rive-wasm/commit/27e5c844347caa96874eb0c7c291ac77d95ded95)
- Make RectanglesToContour more memory efficient (particularly for re-runs). [`b4ed26e`](https://github.com/rive-app/rive-wasm/commit/b4ed26edf01ba261a8a2c88df4e7484c9394be10)
- adds a text listener silver [`d99f4f5`](https://github.com/rive-app/rive-wasm/commit/d99f4f5bbdcc99b5fdffa2ce51cfdfdb5e0c0839)
- fix coverage reports [`f081b93`](https://github.com/rive-app/rive-wasm/commit/f081b93d3f553ba8e62e67da45cb99af28dcff32)
- refactor(renderer): Consolidate MSAA depth/stencil settings [`d2ef4dd`](https://github.com/rive-app/rive-wasm/commit/d2ef4dd04df55e680a56b8590f6c3e881b746db9)
- log error with missing components [`6c38d65`](https://github.com/rive-app/rive-wasm/commit/6c38d6500a479417fa6b97bb8f512006ed61061c)

## [2.26.9](https://github.com/rive-app/rive-wasm/compare/2.26.8...2.26.9) - 2025-04-11

### Commits

- chore: tag 2.26.9 [`201f01b`](https://github.com/rive-app/rive-wasm/commit/201f01b8fddf8fb80270400b4fab950091e42373)
- chore: flush rive runtime change [`7b9604f`](https://github.com/rive-app/rive-wasm/commit/7b9604f2c7291c7ef96638004f8cb15ef99b66d5)

## [2.26.8](https://github.com/rive-app/rive-wasm/compare/2.26.7...2.26.8) - 2025-04-09

### Commits

- chore: tag 2.26.8 [`1c2423a`](https://github.com/rive-app/rive-wasm/commit/1c2423a9eda589c32e39c1fef86f5ac27105f55d)
- Fix GL buffer race condition [`cffce0b`](https://github.com/rive-app/rive-wasm/commit/cffce0bd31a07a93a227cea528d309862abd25b5)
- Fix rendering corruption from nested clipIDs [`32f2d67`](https://github.com/rive-app/rive-wasm/commit/32f2d67c58c0e7679556c869ae4a8db2d566c330)
- add support for joystick time based dependents [`ff0c058`](https://github.com/rive-app/rive-wasm/commit/ff0c0583f42eee2deda30ef303e44f4ab68a2046)
- Switch image textures to premultiplied alpha [`c459f8b`](https://github.com/rive-app/rive-wasm/commit/c459f8b9d727b40aa9ee9e4e90e6515bd662a5a9)
- rive-runtime pull silver rivs [`80d698b`](https://github.com/rive-app/rive-wasm/commit/80d698b8d857f3d24d965ccbe67f553f01831885)
- Fix glfw working path [`afebe86`](https://github.com/rive-app/rive-wasm/commit/afebe86bb7c4f4b32b0de4e551aa2d803e000613)
- Fix Rive-runtime tests [`682230d`](https://github.com/rive-app/rive-wasm/commit/682230dc7e9056980454c60c6dd2743c786e3a79)
- Nnnn conditionnally export images and artboards [`0d551eb`](https://github.com/rive-app/rive-wasm/commit/0d551eb3e12c1cffbd6a48a769d7cf3a49f5316e)
- Component Lists (Dart) [`609752c`](https://github.com/rive-app/rive-wasm/commit/609752caf7ec5ef0483e75787b438d78b8c577ba)
- check for msbuild so we know if we need to load the vs environment [`7560c2d`](https://github.com/rive-app/rive-wasm/commit/7560c2da312bbaebbd7ee03830100efa946d2cd0)
- Update ANGLE_shader_pixel_local_storage usage [`400a833`](https://github.com/rive-app/rive-wasm/commit/400a833fb90872f29e29b68570e23ff7fe2beae9)
- Libraries [`8283125`](https://github.com/rive-app/rive-wasm/commit/8283125292e6c398579796ddf547795c5823b112)

## [2.26.7](https://github.com/rive-app/rive-wasm/compare/2.26.6...2.26.7) - 2025-04-03

### Commits

- chore: tag 2.26.7 [`44e5ccd`](https://github.com/rive-app/rive-wasm/commit/44e5ccd4330641ba4f5804f9c8813546a9db6375)
- feat: return string reference from vm instance runtime name [`6aa5884`](https://github.com/rive-app/rive-wasm/commit/6aa588457c1bf6f766f6770a7d5f60b5c1d93045)
- Listener Silver and How to make a Silver [`f9e160d`](https://github.com/rive-app/rive-wasm/commit/f9e160defde06de5227cd9e0095c2da37f672c9c)
- Revisit numeric stability for colordodge and colorburn [`d980de4`](https://github.com/rive-app/rive-wasm/commit/d980de4ca74cdaa91f7f48db47ea41f7786cd228)
- Nnnn viewmodel runtime updates [`04d0289`](https://github.com/rive-app/rive-wasm/commit/04d02890e48521cd93078a9fb78a104f1a90e481)
- Nnnn data bind fixes 9 [`e465dd2`](https://github.com/rive-app/rive-wasm/commit/e465dd24d42d8dbfb6af59da876d0fd989e34a6d)
- Silvers [`7516a96`](https://github.com/rive-app/rive-wasm/commit/7516a961a3b0767dfb6785617fd52e9aa9a57f8f)
- Remove a spurious print from WebGPU mipmap generation [`b785d37`](https://github.com/rive-app/rive-wasm/commit/b785d3774250c6a513b3603c10e6a10e20a92d4c)
- Make elastic scroll properties bindable [`bc7cb6f`](https://github.com/rive-app/rive-wasm/commit/bc7cb6fa54d9ac8ed1ddf86b3ca8a9a21b19cb26)
- More WebGPU fixups [`c150414`](https://github.com/rive-app/rive-wasm/commit/c1504145859c6e70934e23aaea9c49d02717de64)
- Nnnn data bind mode design [`9d22aa4`](https://github.com/rive-app/rive-wasm/commit/9d22aa4b87351f0a9ff9db3f6f5aaed291de11cd)
- Implement mipmaps in WebGPU [`1e21d48`](https://github.com/rive-app/rive-wasm/commit/1e21d48b4f96de7da24ea9b5326025ec12a2a34a)

## [2.26.6](https://github.com/rive-app/rive-wasm/compare/2.26.5...2.26.6) - 2025-03-28

### Commits

- chore: tag 2.26.6 [`a11796d`](https://github.com/rive-app/rive-wasm/commit/a11796df55350f9712ed0568de1f4933f8893445)
- Fix for layoutstyle dirt continually being added in nested artboards [`2b374ed`](https://github.com/rive-app/rive-wasm/commit/2b374ed61f156a9b493f0f59a4df4a52e9de30e3)
- Improve numeric stability of blend modes [`7d66f8d`](https://github.com/rive-app/rive-wasm/commit/7d66f8d5d3eb2a19531edafe2f6c8582ff8a2a48)
- Fix Layout issue with image when N-slice applied [`6ac3ea6`](https://github.com/rive-app/rive-wasm/commit/6ac3ea6d9451e3803e074250495eeb6f5b93ffce)
- Accept a raw VkImageView in the Vulkan renderTarget [`b77de73`](https://github.com/rive-app/rive-wasm/commit/b77de735c43b4438eb7636395eeaeb8d04125bb9)
- Only call gms_build_registry() once [`8635692`](https://github.com/rive-app/rive-wasm/commit/86356926a6cc87a2bb15d39b63bf90d4de51aaa3)
- Overhaul Vulkan synchronization [`13803e1`](https://github.com/rive-app/rive-wasm/commit/13803e16bd9decc5b1d8efb1a62199a71c142530)
- Begin rework of Vulkan synchronization [`527c69a`](https://github.com/rive-app/rive-wasm/commit/527c69a264dbd691fa5a62955ee304dcafb25842)

## [2.26.5](https://github.com/rive-app/rive-wasm/compare/2.26.4...2.26.5) - 2025-03-24

### Commits

- chore: tag 2.26.5 [`b81ee8c`](https://github.com/rive-app/rive-wasm/commit/b81ee8c7c63d58275676b4073d725c2e467f44c2)
- resolve frame on draw [`5ad1b6c`](https://github.com/rive-app/rive-wasm/commit/5ad1b6c58b41b7e64e6e1f5a0a6d6583cbeebe76)
- More cleanups for Vulkan bootstrapping [`7f5399a`](https://github.com/rive-app/rive-wasm/commit/7f5399aca416c5f256f49f7bbacb32164f6f5ad4)
- Reduce the # of arguments required for Vulkan context creation [`96606a3`](https://github.com/rive-app/rive-wasm/commit/96606a37ff86e27e567aae1b48255f52788dafd3)
- Supporting binding of Layout enums [`6000648`](https://github.com/rive-app/rive-wasm/commit/6000648bf3f0a9a42bf3f0eb015f12d8d6977a6c)
- editor: fix using feather with opacity in a text modifier [`367a56a`](https://github.com/rive-app/rive-wasm/commit/367a56af5e679893deb8de12148b811539686bb1)
- Nnnn data bind fixes 8 [`62f9a5e`](https://github.com/rive-app/rive-wasm/commit/62f9a5e5358f6b449a97c50c0d5fadf85d7dc1eb)
- More Build Options [`7d3b400`](https://github.com/rive-app/rive-wasm/commit/7d3b400e09bb30a4d78b775c3b206bedcd0551ef)
- define rive::math::pi to be the same as m_pi [`3465b89`](https://github.com/rive-app/rive-wasm/commit/3465b891248aef3382e5c64ecf342b23425843bb)
- fix lists and viewmodel instances [`f2d2199`](https://github.com/rive-app/rive-wasm/commit/f2d2199b177fcc052e9dba9e77c8d33e2316d691)
- Nnnn data bind tests [`31ae52a`](https://github.com/rive-app/rive-wasm/commit/31ae52a7b99dd70bd884860ee682a8896c7e002f)
- add support for replacing view model instances and improve memory man… [`b9bd47b`](https://github.com/rive-app/rive-wasm/commit/b9bd47b8a597e27a3e35ccb96f96b37b5ee2b06d)
- fix: include artboard data bindings when cloning an artboard instance [`f565d1d`](https://github.com/rive-app/rive-wasm/commit/f565d1dc05de06f90844a07bee4d162b4a324385)
- Fix layout isDisplayHidden check in CPP [`c2cadaa`](https://github.com/rive-app/rive-wasm/commit/c2cadaa2e51d5d338c4fc2f4387c66e05eefa6a6)
- Split up subpass from resource allocation for draw. Move draw limit check to before resource allocation occurs (and can fail) [`f5195eb`](https://github.com/rive-app/rive-wasm/commit/f5195eb3ce65f478eea5e621c9e6dec52f8fb408)
- Vulkan - Atlas texture barrier fix [`491e34a`](https://github.com/rive-app/rive-wasm/commit/491e34a12f8e3846394a05f27da2fd70f89508f4)
- make slicer width and height bindable [`47f78fe`](https://github.com/rive-app/rive-wasm/commit/47f78fe42c420e23d6567d0576b178ac692dee1d)
- n-slicing: update path when removing n-slicing [`b647e7b`](https://github.com/rive-app/rive-wasm/commit/b647e7b785d0d68545bd33a956b946ee7c0eb175)
- Layout Direction Left/Right Logical Properties [`35989f0`](https://github.com/rive-app/rive-wasm/commit/35989f008c5e3b3739c933a1dc96da604aaffe0d)
- clear bindable property when used [`65a4bc7`](https://github.com/rive-app/rive-wasm/commit/65a4bc753a8b0f48104d59126917fe57aa675ba2)
- runtime golden: add support for databinding [`aad74ec`](https://github.com/rive-app/rive-wasm/commit/aad74ecd66d153014287cb5d214c20cd38704542)
- fix warnings reported by a client [`7aadd46`](https://github.com/rive-app/rive-wasm/commit/7aadd4600f76ac24eab204730853bbfca0cd5e7d)
- Fix bit rotting in WebGPU [`ae0af10`](https://github.com/rive-app/rive-wasm/commit/ae0af101cbfdd92b55ac7c439878b579e374461b)
- editor+runtime: text follow path orient, strength, and trim path props [`645bcd6`](https://github.com/rive-app/rive-wasm/commit/645bcd67a5f12ac0063fb8238e6f9250954ae22c)
- Nnnn data binding api part 2 [`f058ef4`](https://github.com/rive-app/rive-wasm/commit/f058ef4b34ca47d9ff004f1b6636f4221b96ddf3)
- fix: inner feather did not update when path changed [`c71f7b4`](https://github.com/rive-app/rive-wasm/commit/c71f7b47c2b956d8750df118af7c02944377e3b7)
- Layout Direction [`25600e7`](https://github.com/rive-app/rive-wasm/commit/25600e72da81f5b57bd63b41180d162ad67daaa0)
- Remove stray depth res creation [`cf7b1ef`](https://github.com/rive-app/rive-wasm/commit/cf7b1ef7bbd4f6cc3e29886fdc50aef5f61be958)
- update range mapper [`c2c0427`](https://github.com/rive-app/rive-wasm/commit/c2c0427ab93fea7454edc46af4c04964627ca38f)
- editor+runtime: expose Shape length via databinding [`0afd743`](https://github.com/rive-app/rive-wasm/commit/0afd74334715d5a3aacbbd955113fc8f7b0711e6)
- core_generator: avoid empty switch statements [`c46b014`](https://github.com/rive-app/rive-wasm/commit/c46b0146d9a5f80e2ccc5e31cf5743ec2c6a36cf)
- fix dat converter formula crash [`e902a2d`](https://github.com/rive-app/rive-wasm/commit/e902a2da90f59b24c70681e746e6fbbc6d9d4f6f)
- Add RenderText to rive_native [`a9b4dfb`](https://github.com/rive-app/rive-wasm/commit/a9b4dfb3642e9adbe49be18e0eb90036e270eebd)
- Tighter RHI integration, extra build options [`5768eae`](https://github.com/rive-app/rive-wasm/commit/5768eae2b8dc1d905328c12c62dd7008abf3f538)
- testing check [`8b77f22`](https://github.com/rive-app/rive-wasm/commit/8b77f22f1154aa5e10a5d09c21b9e33952832bc3)
- do not delete data context from state machine instance [`24a0319`](https://github.com/rive-app/rive-wasm/commit/24a031915448d7b0817fffe1ae5f377a873e766a)
- delete instances when objects are destructed [`a89bfad`](https://github.com/rive-app/rive-wasm/commit/a89bfadfba73dd99b68a1de09d99352c0bf0e237)
- Custom property group [`fe7b8a8`](https://github.com/rive-app/rive-wasm/commit/fe7b8a8d4429953e2b7078d4200394f436d7df42)
- Renderer depth stencil resource [`145d113`](https://github.com/rive-app/rive-wasm/commit/145d1130080d4613029cbc8b7ad9d8877811681f)
- send runtime size report to supabase [`fb81e5f`](https://github.com/rive-app/rive-wasm/commit/fb81e5f8063847c9609090f0979e21dacd33bee7)
- editor+runtime: support text follow path with position [`2115445`](https://github.com/rive-app/rive-wasm/commit/2115445d429953c742a8752c2553e3cf7f82bbc9)
- Implement the feather atlas on Vulkan [`43ef634`](https://github.com/rive-app/rive-wasm/commit/43ef6340b842c638c9beec1eb3db8aa68db4835f)
- fixed for unreal [`dbe1500`](https://github.com/rive-app/rive-wasm/commit/dbe1500570a38903c9d1442a0a834c537dbd517d)
- Rhi feather [`ca4ddfc`](https://github.com/rive-app/rive-wasm/commit/ca4ddfc00134f68b4016fc16fe996e48beebd935)

## [2.26.4](https://github.com/rive-app/rive-wasm/compare/2.26.3...2.26.4) - 2025-02-28

### Commits

- chore: tag 2.26.4 [`3cd7b0b`](https://github.com/rive-app/rive-wasm/commit/3cd7b0b2b45075528ca761ed84a935c40515fdbb)
- invalidate stroke effects when path changes [`d3ec52e`](https://github.com/rive-app/rive-wasm/commit/d3ec52eff648ed1be08c394dd24e33eedef741ba)
- testing codecov [`8291c08`](https://github.com/rive-app/rive-wasm/commit/8291c08646be6dedfefbb515bf2faa790c90ee1d)
- Move curve softening math for feathers to the GPU [`5601f68`](https://github.com/rive-app/rive-wasm/commit/5601f68e77d290e5d4335d7f5047f3f08e736104)
- Adding more layout unit tests [`8f22fd8`](https://github.com/rive-app/rive-wasm/commit/8f22fd860a2e3102d8751b54ea7aa696c3d654f5)
- test actual amplitude computation [`f8fe65e`](https://github.com/rive-app/rive-wasm/commit/f8fe65eea93a69ba055356a26f39a339c2963034)
- Infra fixups [`ea2d457`](https://github.com/rive-app/rive-wasm/commit/ea2d457e36c02898e81831253a26862f80e1e175)
- Report runtime test coverage [`916df5e`](https://github.com/rive-app/rive-wasm/commit/916df5e3c9aa07e46ec89c3f635fc10f49b75bd0)
- Rename gold/ to zzzgold/ [`dfabbe0`](https://github.com/rive-app/rive-wasm/commit/dfabbe02d33d54713986e3018486d34bedfcd7b6)
- Move feather join tessellation to the draw shader [`bba50d6`](https://github.com/rive-app/rive-wasm/commit/bba50d65b44fa1e2651f69566569c9b5d9a3a232)
- Nnnn listeners export fixes [`a2c2410`](https://github.com/rive-app/rive-wasm/commit/a2c2410c923b1ee996a8726b39963549a82e6ac8)
- editor+runtime: allow setting tolerance to path measure [`48033a2`](https://github.com/rive-app/rive-wasm/commit/48033a2d22481b6f9f779ea0bfab23620180f7cf)
- resort glyphs to compensate core text auto sorting [`779f0c7`](https://github.com/rive-app/rive-wasm/commit/779f0c709ca642e0d4b547a70ea31b41d7c5752c)
- Simplify the GMs registry [`d298bc0`](https://github.com/rive-app/rive-wasm/commit/d298bc07a04b9140d4c6554633f4a6c5a3567c23)
- Unify Vulkan descriptor set layouts [`7b6597f`](https://github.com/rive-app/rive-wasm/commit/7b6597fe8588643ccf1d04dffbd08bf8a55dc158)
- use quadToCubic instead of quadTo [`afc73ee`](https://github.com/rive-app/rive-wasm/commit/afc73eeb07ce26f6e0825b8e3350501f43cab7c5)
- runtime: text follow path using text modifiers [`20efb55`](https://github.com/rive-app/rive-wasm/commit/20efb55d03a3459341721b5ba4162be2ee1c0927)
- Gm no static registry [`d1c7f32`](https://github.com/rive-app/rive-wasm/commit/d1c7f32788571b334fa78fb39197d5dd94f58ca0)
- Fix Layout Style CPP callbacks [`8648138`](https://github.com/rive-app/rive-wasm/commit/86481389aedf4631cf2f63cf5ed48ea1ed9547a6)
- cherry pick stack vector use in vulkan impl [`f3fc3bc`](https://github.com/rive-app/rive-wasm/commit/f3fc3bca27b2e69d6e6503884705e66470505798)
- add converters support in conditions state machines [`be9e356`](https://github.com/rive-app/rive-wasm/commit/be9e35617ee7d80946024159e7fc90832e4eafab)
- Change Scroll DraggableProxy to use drawProxy [`e8ad32b`](https://github.com/rive-app/rive-wasm/commit/e8ad32b4149ea800c90d011cc33b9a981fe5dcbb)
- Turn off android file logging by default [`73f6164`](https://github.com/rive-app/rive-wasm/commit/73f616411a7deff1d0d856c1707782d3a3fb6c1f)
- Renderer shader hotloading [`9d21d1e`](https://github.com/rive-app/rive-wasm/commit/9d21d1e04cb5c95face3786cd66ca60fb2a5cefb)
- Fix a crash on Galaxy A10 (Mali-G71) [`e2fc399`](https://github.com/rive-app/rive-wasm/commit/e2fc39994c06db8b8448a6f50309023551929803)
- Math formula converter [`e63796c`](https://github.com/rive-app/rive-wasm/commit/e63796c48eab7c7f8271652d57d21a6087280d1e)
- skip draw calls if artboard has been deleted [`6148920`](https://github.com/rive-app/rive-wasm/commit/61489207d0596cadc5d8307091112a1933e14182)
- Fix up android browserstack gms [`53d5f01`](https://github.com/rive-app/rive-wasm/commit/53d5f01191e5c2bde08b700120c9a84ecda590b6)
- runtime: refactor text.buildRenderStyles [`658390b`](https://github.com/rive-app/rive-wasm/commit/658390b6ac902254c6dfe45c82b91df200d89473)
- Nnnn duplicate state layers [`55be6b0`](https://github.com/rive-app/rive-wasm/commit/55be6b0d6f728fc80c44d64949b424fcf8d1ee86)
- Nnnn apply target to source on change [`5b60eef`](https://github.com/rive-app/rive-wasm/commit/5b60eefa5826fc7e53ffb71613b78c58e5bf94c3)
- Convert the feather texture to a texture1d array [`84a1061`](https://github.com/rive-app/rive-wasm/commit/84a10610cbe650b9425089746655e4bf975ecde8)
- feat: add webgl2 fallback wasm [`00bf54c`](https://github.com/rive-app/rive-wasm/commit/00bf54c410afec63b5958174439ea5e0e3f122b7)
- Nnnn add blend mode text support [`428c237`](https://github.com/rive-app/rive-wasm/commit/428c23719f7270bfee04f4da48f16e1539953f2f)
- Fix layout update on font load [`a7fd388`](https://github.com/rive-app/rive-wasm/commit/a7fd3880d9524970ca5c1d8b747062d90523a81a)

## [2.26.3](https://github.com/rive-app/rive-wasm/compare/2.26.2...2.26.3) - 2025-02-17

### Commits

- chore: tag 2.26.3 [`ccd1fa9`](https://github.com/rive-app/rive-wasm/commit/ccd1fa9cb6e3a70a38e3cff32459b2b11fca057b)
- Only use GL_R32F for the atlas if EXT_float_blend is supported [`6740fb7`](https://github.com/rive-app/rive-wasm/commit/6740fb70cde672fe961938c2303450c5de27d9f1)

## [2.26.2](https://github.com/rive-app/rive-wasm/compare/2.26.1...2.26.2) - 2025-02-15

### Commits

- chore: tag 2.26.2 [`9e93415`](https://github.com/rive-app/rive-wasm/commit/9e9341515f4d16d233d31a7f0b2c0ac36c2271b9)
- fix dash with world path [`a162559`](https://github.com/rive-app/rive-wasm/commit/a16255963b4b0c62d760b5dd9bcbc84ce223351b)
- Add RenderPath::addRawPath [`623cde3`](https://github.com/rive-app/rive-wasm/commit/623cde378c6d5d020c383c0f48a77b21ccea16d6)
- only cleanup rive file if an instance of the file has been loaded [`31944b1`](https://github.com/rive-app/rive-wasm/commit/31944b1abf9904c664ab755b6226e4634ceaa722)
- add support for paths as holes [`351e8b7`](https://github.com/rive-app/rive-wasm/commit/351e8b7f3810d2b56824e6fcea7994ef1795f12c)
- Revert checks when using percent margin [`7ea17e5`](https://github.com/rive-app/rive-wasm/commit/7ea17e54f09719021a43871b0676e009d3c18747)
- add support for negative corner radius [`12084bd`](https://github.com/rive-app/rive-wasm/commit/12084bda60f0ef66bd80654c87620cab529be625)
- invalidate parent paint when dash is invalidated [`0166094`](https://github.com/rive-app/rive-wasm/commit/0166094876db532d9f0deef96bb6aa8c5cad98b1)
- Update premake to use latest patched Yoga [`9e02015`](https://github.com/rive-app/rive-wasm/commit/9e0201598c5923368b786dbd816cbfe29e2e509a)
- make decodeFont and decodeAudio non virtual [`8216582`](https://github.com/rive-app/rive-wasm/commit/82165829b7dc64b73107e350ecd718ecee299475)
- Use hardware textureGather on hlsl [`eeec66c`](https://github.com/rive-app/rive-wasm/commit/eeec66c75207bea051a9e64f84751c72c1104820)

## [2.26.1](https://github.com/rive-app/rive-wasm/compare/2.26.0...2.26.1) - 2025-02-11

### Commits

- chore: tag 2.26.1 [`b95ac36`](https://github.com/rive-app/rive-wasm/commit/b95ac36b638fa5d510f942d6207a533f373c4243)
- Draw large feathers at lower resolution [`cbc7e66`](https://github.com/rive-app/rive-wasm/commit/cbc7e66e170b4d83e11db8b7de562e5cef9be1a3)

## [2.26.0](https://github.com/rive-app/rive-wasm/compare/2.25.7...2.26.0) - 2025-02-11

### Commits

- chore: tag 2.26.0 [`53a3706`](https://github.com/rive-app/rive-wasm/commit/53a37065fd64548f4619961a9c8a810ca331cf02)
- Fix Yoga crash with percent margin [`7aaccaf`](https://github.com/rive-app/rive-wasm/commit/7aaccaf123b6388905084d7acbb83f576dd7c70d)
- Make the segmentation of feathered curves more uniform [`599f3c2`](https://github.com/rive-app/rive-wasm/commit/599f3c28d28cbc01bb4ae5da2f6783b1b636b45f)
- Add some .rivs with feathering to golden tests [`d69c474`](https://github.com/rive-app/rive-wasm/commit/d69c474c2c20cc271c79da515efc46e3c7c90a8e)
- add support for non exportable view model instances [`e8d69a0`](https://github.com/rive-app/rive-wasm/commit/e8d69a0fcd4ac059ce5dc9c6f29b93a48b576fe8)
- Nnnn feather fixes 2 [`60ab2bc`](https://github.com/rive-app/rive-wasm/commit/60ab2bccc9cda2f9d43b218dd2f2b0ee99e1a03d)
- Implement a feather atlas for msaa [`0934ed7`](https://github.com/rive-app/rive-wasm/commit/0934ed7fe7365a9b88266ff5484593fa496d5f8c)
- change lerp [`5dc8ea2`](https://github.com/rive-app/rive-wasm/commit/5dc8ea23c9256162527a6994f44b7033487553d3)
- Update layout display before propagating to children [`66fc897`](https://github.com/rive-app/rive-wasm/commit/66fc897a620cf833bfaaef0e6273a9a79962e3ef)
- Nnnn data bind fixes 5 [`9ceb6c9`](https://github.com/rive-app/rive-wasm/commit/9ceb6c99ea5db2f409778c0c58e0d17b2d6cdfff)
- Delete the draw cache [`8d89434`](https://github.com/rive-app/rive-wasm/commit/8d894346681b772303f5edfe1d85e8fe30ee3ffd)
- remove custom device pixel ratio [`488c4e9`](https://github.com/rive-app/rive-wasm/commit/488c4e9595003875520cbe1a73d6a9545dea6780)
- Fix NestedArtboardLeaf render when parent is a group [`9edc36e`](https://github.com/rive-app/rive-wasm/commit/9edc36e91e55eabbf96b5121862aaadeedcaf66f)
- add support for uint properties [`6b811a2`](https://github.com/rive-app/rive-wasm/commit/6b811a27b93f22352de00a0fe424f7e6d502f25f)
- Adapt ScrollConstraint to work with NestedArtboardLayouts [`fbfb052`](https://github.com/rive-app/rive-wasm/commit/fbfb052181b21b463e3f3619650beb91ec58e013)
- Foreground fill fix [`e750efc`](https://github.com/rive-app/rive-wasm/commit/e750efcb6487f135484a32f0a2a57d0b54ef74d0)
- fix backwards path with multiple segments [`1f7d8d6`](https://github.com/rive-app/rive-wasm/commit/1f7d8d67b0b31e9c648bc6292c462cee4f64e72a)
- fix gap in trim paths [`0731cc9`](https://github.com/rive-app/rive-wasm/commit/0731cc98b921be345297f9038e30ca3776f3d5d4)
- Fix MSAA stencil settings for clockwise paths [`8f6767a`](https://github.com/rive-app/rive-wasm/commit/8f6767ab19dd8422994db484b4f6300a2347ff67)
- use clockwise flag at runtime [`8674d5b`](https://github.com/rive-app/rive-wasm/commit/8674d5b1bd191bd7b1e723ffe775af2d2a1688c9)
- Fix webgpu defines for image meshes [`b4c0c22`](https://github.com/rive-app/rive-wasm/commit/b4c0c22f259ce4cc1204d7a715d0bf9867e6aa1d)
- Simplify the feather integral calculations [`02a7f5b`](https://github.com/rive-app/rive-wasm/commit/02a7f5bc897bd9fb527bd4dfcf9a2929ff4b4796)
- Improve feathered curve chopping [`e4655df`](https://github.com/rive-app/rive-wasm/commit/e4655dfad92f6a3d137c4912ebc3e8a1efb16d69)
- extend string converter [`1cd9bee`](https://github.com/rive-app/rive-wasm/commit/1cd9beede50d3a7c0fb51d2e184fc203ad5354dd)
- Update to 5 5 [`8b45668`](https://github.com/rive-app/rive-wasm/commit/8b45668d7a5578a45b86962cd330a368fd3916d8)
- Nnnn fix js memory leak 2 [`e13ae01`](https://github.com/rive-app/rive-wasm/commit/e13ae015f714c783bb97a67a161035beaabc2bdd)
- run code generators to fix outdated values [`24083c0`](https://github.com/rive-app/rive-wasm/commit/24083c00d082de232f41ef730113aa99ae6d2bfa)
- fix sync with state machine triggers [`6961eb3`](https://github.com/rive-app/rive-wasm/commit/6961eb3273d61d1f8bad55e1e13511676a0ee94e)
- Improve layout display change handling [`d799963`](https://github.com/rive-app/rive-wasm/commit/d7999634b37b7628314c9de97a2f298711521a21)
- add support to round decimals in to string converter [`8e4e39b`](https://github.com/rive-app/rive-wasm/commit/8e4e39b3b95999aeb2cd4776c1dc599648b38861)
- Fix feathered corners [`9bd4cc6`](https://github.com/rive-app/rive-wasm/commit/9bd4cc6e3cafa39e70b8df433a91413dc6877587)
- Implementing ScrollPercent and ScrollIndex properties [`54cf936`](https://github.com/rive-app/rive-wasm/commit/54cf936bd92f909390a20cec2cd0534737c8f914)
- Remove Skia from android runtime [`8cb1c6c`](https://github.com/rive-app/rive-wasm/commit/8cb1c6c000e9129522a6a30c2e71a100136d1a85)
- Turn storage buffers back on for Android ANGLE [`38e656d`](https://github.com/rive-app/rive-wasm/commit/38e656d0dd9c3754f9e85adefb9c1aaae8474074)
- Player mouse events [`312cde2`](https://github.com/rive-app/rive-wasm/commit/312cde2a50d75697e0c9071b48b61cf95738a637)
- add time based converter interpolator [`0f67412`](https://github.com/rive-app/rive-wasm/commit/0f674126f32ba9bb22c295c11068413da99ac3de)
- make opacity bindable [`8888dc8`](https://github.com/rive-app/rive-wasm/commit/8888dc874ca8aa4a49b0ce6c765e8bddcdf13ae0)
- fix bad property in animation at load [`5831a06`](https://github.com/rive-app/rive-wasm/commit/5831a0610f0d4aa8bb0f3de87ab1112a4ecdb0bf)
- Fix for Windows android builds. [`d85ba0e`](https://github.com/rive-app/rive-wasm/commit/d85ba0e6491707a99cab89bb91bf2f2dd06fabe7)
- Get hug working with text autoHeight [`b074534`](https://github.com/rive-app/rive-wasm/commit/b074534e72df0f7982ea8df46df61c8c093600ec)
- change inherit blend mode default value to 127 [`eba94e3`](https://github.com/rive-app/rive-wasm/commit/eba94e3c575ecdd2e61e449de8a2678e50098907)
- Nnnn feather fixes [`583325f`](https://github.com/rive-app/rive-wasm/commit/583325f8f6507b9ec22d7245c96dc845c09aa376)
- Nnnn fix invalid viewmodel properties [`df7b8cd`](https://github.com/rive-app/rive-wasm/commit/df7b8cdbb687b366bd4c43808c96b837fbf1f2d4)
- use transition only when it has been selected [`aad4b69`](https://github.com/rive-app/rive-wasm/commit/aad4b6947bc8b9a51f8082d5f5eab6e856335841)
- add support to disable layers in state machines [`33de4d3`](https://github.com/rive-app/rive-wasm/commit/33de4d3f89caf622dc0ffeb7b245a68ca0c2d346)
- resize canvas when visible [`55e8cc3`](https://github.com/rive-app/rive-wasm/commit/55e8cc3381b98bc1b0ed436847160eea17ea784d)
- check whether state can change before evaluating conditions [`085a75d`](https://github.com/rive-app/rive-wasm/commit/085a75d4393b5466af4450968774f9e53322e2b9)
- Which way is up? [`e0ba592`](https://github.com/rive-app/rive-wasm/commit/e0ba592f62f6e9d23538864451abc530b38713fc)
- Editor + Runtime Feathers! [`0d94e21`](https://github.com/rive-app/rive-wasm/commit/0d94e217e5244524dabd2fe9eceaa911bae76051)
- Fix the notorious pnglibconf.h error for v2 [`bb9fd3b`](https://github.com/rive-app/rive-wasm/commit/bb9fd3bd683a6d95739c3d546883d81542c24114)

## [2.25.7](https://github.com/rive-app/rive-wasm/compare/2.25.6...2.25.7) - 2025-01-27

### Commits

- chore: tag 2.25.7 [`3480319`](https://github.com/rive-app/rive-wasm/commit/3480319fa2e3a6f83e71c7e1e4d333587d6685c2)
- update submodule [`4a117d5`](https://github.com/rive-app/rive-wasm/commit/4a117d5743f990bb9ddf8d3f113b61491002f89e)

## [2.25.6](https://github.com/rive-app/rive-wasm/compare/2.25.4...2.25.6) - 2025-01-24

### Commits

- chore: tag 2.25.6 [`254b8a8`](https://github.com/rive-app/rive-wasm/commit/254b8a84df37c84adb46fc04342bc5986fd52e6c)
- update version [`6f56d08`](https://github.com/rive-app/rive-wasm/commit/6f56d0834bcbcc32a660c5597860eca769f2756f)
- update submodule [`09bb67a`](https://github.com/rive-app/rive-wasm/commit/09bb67abe5f1c9a8fdd1bc8fea27e6d87c141e4a)
- Propagate layout's display to children in runtime [`3d72627`](https://github.com/rive-app/rive-wasm/commit/3d726274b3e96a597809c1223c6258126b89b5fe)
- editor+runtime: fix slow hit-testing [`974c871`](https://github.com/rive-app/rive-wasm/commit/974c871372fc83f44d054d57080f1f2674057f00)
- Fix more bit rotting in webgpu_player [`28b9a36`](https://github.com/rive-app/rive-wasm/commit/28b9a366377859e57b485ce9df540038cf26b5e5)
- Work around Android GL driver bugs that surfaced with the feather change [`4da0ca1`](https://github.com/rive-app/rive-wasm/commit/4da0ca14a03c75cf5e3fd60c6dee28c6392fa0cb)
- Require Android NDK r27c from premake [`f3ea5a7`](https://github.com/rive-app/rive-wasm/commit/f3ea5a71fe93e63887a310d451b1a07d895269f7)
- Add an android_api option for premake [`ed98921`](https://github.com/rive-app/rive-wasm/commit/ed98921fd29815252e0db06a11374d0618125f42)
- Converter inspectors Part 1 [`1d15fb0`](https://github.com/rive-app/rive-wasm/commit/1d15fb019f6fd5325d956b8b11d8a44c9124ed89)
- feather v1 [`e09ce3a`](https://github.com/rive-app/rive-wasm/commit/e09ce3a8a021a67d734fc58e635f2849db0e61aa)
- Update the atan2 definition in shaders [`53a0c4d`](https://github.com/rive-app/rive-wasm/commit/53a0c4d663bf9e493a60d0b637b88cd9b276852e)
- Nnnn add extra functionality to string converter [`a105c3e`](https://github.com/rive-app/rive-wasm/commit/a105c3ef216a71a7899142959728c6a6bf527f58)
- add atan2 [`5d5b660`](https://github.com/rive-app/rive-wasm/commit/5d5b660672192caf371cac759583d44617169921)
- Fix layout animation repeat [`eeb74d5`](https://github.com/rive-app/rive-wasm/commit/eeb74d5086b7b7efb4775348b69cf17ee96275e8)
- initial work for testing data binding in the editor [`af9a1f3`](https://github.com/rive-app/rive-wasm/commit/af9a1f30a9e51e2b790d502f20e94b8984cd5340)
- only reset state change on new frame [`487a8f2`](https://github.com/rive-app/rive-wasm/commit/487a8f26ffc39127c415b2d25a0b0b40fb9a9259)
- export data enum names [`8d0dee9`](https://github.com/rive-app/rive-wasm/commit/8d0dee9667c7bc4ba15991ab2acd145527fc28ea)
- Vulkan Support ! [`005d0c8`](https://github.com/rive-app/rive-wasm/commit/005d0c8f2c23bafbb73e3c9352c489ce69b5c834)
- use triggers per state machine layer [`447fcfe`](https://github.com/rive-app/rive-wasm/commit/447fcfeda7a03b98e97082180838e4d2f78b21d2)
- More Android GL fixes [`0b0477a`](https://github.com/rive-app/rive-wasm/commit/0b0477ae79534ac3d8c40bf2bb2d46b74812fc21)
- add more arithmetic operations [`a7aec29`](https://github.com/rive-app/rive-wasm/commit/a7aec299b631d833d3988d14eb4109e85c7d57b2)
- Fix premake tag [`6809244`](https://github.com/rive-app/rive-wasm/commit/680924479e094cc27dd8f982b82a67b5739112d3)

## [2.25.4](https://github.com/rive-app/rive-wasm/compare/2.25.3...2.25.4) - 2025-01-14

### Fixed

- fix crash calling delete on offscreen canvas [`#382`](https://github.com/rive-app/rive-wasm/issues/382)

### Commits

- chore: tag 2.25.4 [`d287dec`](https://github.com/rive-app/rive-wasm/commit/d287dece001d4c82da2450a1a736eb0488bac889)
- Runtime fix for image scale with mesh [`9511360`](https://github.com/rive-app/rive-wasm/commit/9511360b5a13cf2ca272b80b80052f1b219b5478)
- editor+runtime: fix text hit-testing on a locally transformed text [`5ec2d7a`](https://github.com/rive-app/rive-wasm/commit/5ec2d7aac097ef3d6d54ef23e75f451085113976)
- Reduce the number of GradientSpans [`f16d673`](https://github.com/rive-app/rive-wasm/commit/f16d6739c49d3ffcc220ff267a9388282ce82b4a)
- Update webgpu/glsl permutation #defines to "true" [`6476d8b`](https://github.com/rive-app/rive-wasm/commit/6476d8b32fd6a55a648f1f63a821726cc603c1ea)
- Delete the simple gradient texture transfer [`d1c16ea`](https://github.com/rive-app/rive-wasm/commit/d1c16eac6fe93ec0348a5745ad1b17dc7dcbb91f)
- Security warnings [`8f84708`](https://github.com/rive-app/rive-wasm/commit/8f84708403e91e34c670c20298682ec0a8471725)
- add histogram arg to check golds to pass thru to diff.py [`05ad8f2`](https://github.com/rive-app/rive-wasm/commit/05ad8f204b6e8ec8f15c2a030c009bcf680b51ab)
- move advanced call after update [`8b29800`](https://github.com/rive-app/rive-wasm/commit/8b29800034a96687cd69b45f7b515cae015f143c)
- Reset scroll constraint when state machine not running [`2f8a762`](https://github.com/rive-app/rive-wasm/commit/2f8a762589e2f91cd3ae716a8efc977aea7f53fb)

## [2.25.3](https://github.com/rive-app/rive-wasm/compare/2.25.2...2.25.3) - 2024-12-24

### Commits

- chore: tag 2.25.3 [`33215f3`](https://github.com/rive-app/rive-wasm/commit/33215f3ccd1dfe6a20f46af9bbe2c2587885ff9e)
- Merge path_utils.hpp and eval_cubic.hpp into the core runtime [`7d9839b`](https://github.com/rive-app/rive-wasm/commit/7d9839b8ff90ac32bb93011f83616c14b44905fa)
- Ensure child layouts mark dirty when flex direction changes [`4119aee`](https://github.com/rive-app/rive-wasm/commit/4119aeecc3b54d79f071d5074165cc9690ff744f)
- Fix straight lines being detected as cusps [`07d25f4`](https://github.com/rive-app/rive-wasm/commit/07d25f4bcf7e05d17335bf133914c4c8b5917998)
- Add FillRule::clockwise to the runtime [`fce78ad`](https://github.com/rive-app/rive-wasm/commit/fce78adadcdc082677157839741bb90c34d9275a)
- add bind once support [`150ac04`](https://github.com/rive-app/rive-wasm/commit/150ac04d3892083b813f0dfd9b8f02211e016cad)
- do not use frameOrigin to validate if artboard has its origin translated [`f860745`](https://github.com/rive-app/rive-wasm/commit/f860745006a82513ead8fa0c4c2a59e106ef505b)
- editor: minor text fixes [`fce3945`](https://github.com/rive-app/rive-wasm/commit/fce39459d6328309a3532dd176a27de9498d2bd1)
- Replace Swiftshader with Nvidia gpu runner [`7e07b9f`](https://github.com/rive-app/rive-wasm/commit/7e07b9fcdd23fe48883482611b05622437c96201)
- improve error reporting if exe in deploy script does not exist [`f6776b6`](https://github.com/rive-app/rive-wasm/commit/f6776b649e47a1418cb97369f600e4f06d1598ff)
- Set supportsRasterOrdering in the webgpu backend [`900e120`](https://github.com/rive-app/rive-wasm/commit/900e12077f48cfa1f37524a8e78e2d5f98462295)
- editor: allow hit testing over text and text runs [`d221331`](https://github.com/rive-app/rive-wasm/commit/d22133100cbfe16555ba8ac0c61b6f63544fe284)
- rename property to avoid conflict with code generation [`52b62a9`](https://github.com/rive-app/rive-wasm/commit/52b62a91a0c9e0756fc905650d25637e807450f5)

## [2.25.2](https://github.com/rive-app/rive-wasm/compare/2.25.1...2.25.2) - 2024-12-17

### Commits

- chore: tag 2.25.2 [`9e8c50c`](https://github.com/rive-app/rive-wasm/commit/9e8c50cfb1c8decea154af3f6081dcd32d1bfeb2)
- do not exclude proxies from drawables list [`2c7bedb`](https://github.com/rive-app/rive-wasm/commit/2c7bedbd3345a0f3a981ad67f8adc457406927c4)
- Scripting begins! [`bcddcd6`](https://github.com/rive-app/rive-wasm/commit/bcddcd673d79e3f728415acbcab65fe9dbfef19d)
- GL MSAA tweaks [`1f8f6ac`](https://github.com/rive-app/rive-wasm/commit/1f8f6ac2ed4d22e3839112d6edc5d96d79a229a2)
- More android tuning for PowerVR [`67b9730`](https://github.com/rive-app/rive-wasm/commit/67b973012bf6e06bd10c655efd3b46175bd2a4d8)
- Work around gradient sync issues on Oppo Reno 3 Pro [`353a88e`](https://github.com/rive-app/rive-wasm/commit/353a88e6f7d134f7d5c498b0a395d9cf9e5b1a8f)

## [2.25.1](https://github.com/rive-app/rive-wasm/compare/2.25.0...2.25.1) - 2024-12-13

### Commits

- chore: tag 2.25.1 [`97b914b`](https://github.com/rive-app/rive-wasm/commit/97b914bb94645b7f11a32b628995d409b9b6c7d3)
- fix artboard origin offset [`6990ba0`](https://github.com/rive-app/rive-wasm/commit/6990ba03dc3bb3f4c2d9e598d701c07fe5e18e56)
- Convert unity builds to use build_rive.sh [`95b463b`](https://github.com/rive-app/rive-wasm/commit/95b463b55aaa7392ee86bad5528c144f1d81e220)
- Tag custom premake builds on v5.0.0-beta3 [`903837f`](https://github.com/rive-app/rive-wasm/commit/903837f9efdefd658445a0abb909ebce47340afd)
- Fix layout display issues [`87e5ace`](https://github.com/rive-app/rive-wasm/commit/87e5aced153df152f2c7612225134108ecbddbc0)
- Add visionOS and tvOS support to Apple runtime [`6e6c5a6`](https://github.com/rive-app/rive-wasm/commit/6e6c5a6bd2ac90c7df35632d5eec80326ba89567)
- fix triggers reset [`ed12347`](https://github.com/rive-app/rive-wasm/commit/ed1234735120ac24e2dd83313faabe760d108130)
- Prevent negative layout size [`8e579e6`](https://github.com/rive-app/rive-wasm/commit/8e579e63b04ed2626a6b38ca6118494d71318aca)
- Nnnn use advance and apply in js runtime [`e5cbb51`](https://github.com/rive-app/rive-wasm/commit/e5cbb5143440f0c8377fe81f3cd16a2ac041cb14)
- add data binding blend states support [`fec7d19`](https://github.com/rive-app/rive-wasm/commit/fec7d1991b53b1a0e7f01f7260e89e4592b8b389)
- Nnnn instance data converters part 3 [`c4094a4`](https://github.com/rive-app/rive-wasm/commit/c4094a4aee18405f748cdd26067cc9cfbbe7c498)

## [2.25.0](https://github.com/rive-app/rive-wasm/compare/2.24.1...2.25.0) - 2024-12-11

### Commits

- chore: tag 2.25.0 [`6e748fd`](https://github.com/rive-app/rive-wasm/commit/6e748fdd87dd6c333e23d98e8a234f12c5156843)
- Nnnn fix js runtime listeners check [`ffe2b72`](https://github.com/rive-app/rive-wasm/commit/ffe2b7225286d18aafd65d2222604866484a478d)
- added missing_goldens and missing_candidates to diff.py result [`f2862ca`](https://github.com/rive-app/rive-wasm/commit/f2862caa3492b8c718ae2f44af6217ff8fcfb28e)

## [2.24.1](https://github.com/rive-app/rive-wasm/compare/2.24.0...2.24.1) - 2024-12-11

### Commits

- chore: tag 2.24.1 [`c2292e7`](https://github.com/rive-app/rive-wasm/commit/c2292e71ead5de04dae841a6b06287b2b6fc8e7d)
- call delete methods on cleanup [`0cc2564`](https://github.com/rive-app/rive-wasm/commit/0cc2564123f7c745550f38a628565a45ccd2b0e8)
- Nnnn system data enums part 3 [`3fd3825`](https://github.com/rive-app/rive-wasm/commit/3fd3825e1bdc86a8f9db5e1992d4684dbe7ca250)
- diff.py updates [`de52e49`](https://github.com/rive-app/rive-wasm/commit/de52e4915e5cb992fe1b026e5dc87aa50353a840)
- Allow $JAVA_HOME without java installed in deploy_tests.py [`c8b5d31`](https://github.com/rive-app/rive-wasm/commit/c8b5d31dcd2f4713313d358fd1b9b71e7ec0ba75)

## [2.24.0](https://github.com/rive-app/rive-wasm/compare/2.23.11...2.24.0) - 2024-12-10

### Commits

- chore: tag 2.24.0 [`e9fd61a`](https://github.com/rive-app/rive-wasm/commit/e9fd61a7ac4e622fa3062edc1f4a40945d264af6)
- call syncStyleChanges on update [`f3dad6c`](https://github.com/rive-app/rive-wasm/commit/f3dad6c42dcc3d22534b7ea12f4544cd3b45b05c)
- Override layoutcomponent x/y using layoutX/Y [`4d22301`](https://github.com/rive-app/rive-wasm/commit/4d22301354a04ae2c5c79caf498ed4ffdfcd2537)
- Nnnn data bind fixes part 3 [`44cbbab`](https://github.com/rive-app/rive-wasm/commit/44cbbab8f6e3fa9ab41b2fa9df6938feb79f104c)
- Instance data converters when attached to data binding objects [`6b7b0e0`](https://github.com/rive-app/rive-wasm/commit/6b7b0e048e9f814b443d24aed43291048ba0eb00)
- Snap verycomplexgrad gm stops to pixel boundaries [`f8a670b`](https://github.com/rive-app/rive-wasm/commit/f8a670b0cda39b65ec66766b56c6d26131145d31)
- ScrollBar constraint autosize toggle [`0402232`](https://github.com/rive-app/rive-wasm/commit/0402232be54e62de1799b6726c2b5e0a4af74e97)
- Don't use GL_PIXEL_UNPACK_BUFFER [`2ce84e1`](https://github.com/rive-app/rive-wasm/commit/2ce84e163e0d11a7220483c45458145b9395b238)
- Add "no_rive_jpeg" and "no_rive_png" build options [`2d24da1`](https://github.com/rive-app/rive-wasm/commit/2d24da1e7d9c745e8cfad1d9704ccd0eae18e58b)
- Improve scroll time precision on web [`2af3d4a`](https://github.com/rive-app/rive-wasm/commit/2af3d4abca07db495677d9ab11450cd14420f3de)
- Scroll fixes [`bfbd505`](https://github.com/rive-app/rive-wasm/commit/bfbd505b82fcfba1f197c04344688e01cb99c0d2)
- re add clean to diff [`0030752`](https://github.com/rive-app/rive-wasm/commit/0030752dc493c29cb22286a00f915ad0ef3f361d)
- do not break when component is found [`97dd12b`](https://github.com/rive-app/rive-wasm/commit/97dd12b14932ac2fcfd1699ece42984305a91f2c)
- Add yoga renames to non-v2 lua build scripts [`27b1cc2`](https://github.com/rive-app/rive-wasm/commit/27b1cc23db26f5e199c8beb474adc6b5f6186124)
- Fix integer precision issues with pathID in vertex shaders [`6c95555`](https://github.com/rive-app/rive-wasm/commit/6c955553be1e0e4fc428550eed505c61ba92d6ef)
- use draw proxy for scroll bar draggables [`d779b42`](https://github.com/rive-app/rive-wasm/commit/d779b422661e17dd86840cfaf5d30dccb061dbd2)
- GL fixes for Imagination PowerVR GPUs [`f422181`](https://github.com/rive-app/rive-wasm/commit/f4221818ce195a53b4f99f2612fe425310ff49c4)
- Fix scrollbar thumb offset [`de3ed1a`](https://github.com/rive-app/rive-wasm/commit/de3ed1ad1851b8364ea6d917298b79a725c67ca5)
- Sort by % diff pixels in diff.py when histogram is equal [`d93862d`](https://github.com/rive-app/rive-wasm/commit/d93862dd46ead201a57ba89e191e3dc74a63a19c)
- fix sorting hittable components [`b7ac41e`](https://github.com/rive-app/rive-wasm/commit/b7ac41ee7a6644e76f815bef940720fd95ca2251)
- fix crash when dividing by 0 [`afa4319`](https://github.com/rive-app/rive-wasm/commit/afa4319aa27c97cd4b2d89c8db547b87d5e0879f)
- Nnnn scrolling override poc part 2 [`6c3957b`](https://github.com/rive-app/rive-wasm/commit/6c3957b8e106f0c5dd7c1e6614c1fcc38e49719c)
- Small Scroll fixes [`6f021c1`](https://github.com/rive-app/rive-wasm/commit/6f021c117596c4a43c264eb5cbc5211faf9ad5cf)
- Make scroll physics core objects [`8994905`](https://github.com/rive-app/rive-wasm/commit/8994905aba92d210c97c462a679586acd7cfd922)
- made compatable with python 9_9 [`39315d5`](https://github.com/rive-app/rive-wasm/commit/39315d5dd14042e6f1c8b0a428870d647fbff5f0)
- diff.py: don't count identicals as differences [`c1b772c`](https://github.com/rive-app/rive-wasm/commit/c1b772c643d9e196013bf6c08b260daf22cb0688)
- added some changes to make building easier for unreal [`be92419`](https://github.com/rive-app/rive-wasm/commit/be92419931630d4b5e88c471d6dcb32475ff6836)
- use actual sizes for calculating position offset [`9a64a15`](https://github.com/rive-app/rive-wasm/commit/9a64a15fb996ede0f463f9dcbee660a0b59536f1)
- skip object on animation reset if it is null [`d6b1a38`](https://github.com/rive-app/rive-wasm/commit/d6b1a38b434f6741c5fde224057635a42f19c5ea)
- remove letter spacing subtraction [`c3cab24`](https://github.com/rive-app/rive-wasm/commit/c3cab24237cb21817979ccb218c7c0017833d4c6)
- fix fatal warnings compiler flag to use latest version [`b576768`](https://github.com/rive-app/rive-wasm/commit/b576768a5085de5266843aa3789f5856b939e8f6)
- Draggables (aka scrolling) [`c8aaac2`](https://github.com/rive-app/rive-wasm/commit/c8aaac279b54bace2745b7b039a793e7d033cd12)
- Nnnn data bind fixes part 2 [`7597a9b`](https://github.com/rive-app/rive-wasm/commit/7597a9b2307e1f6bb334469aa6810cef2d306599)
- make nested animation properties bindable [`02f3c3d`](https://github.com/rive-app/rive-wasm/commit/02f3c3dd02f82ffd096738a28fd1291dab0d3a9c)
- Layout display & animation duration keyable [`699c53f`](https://github.com/rive-app/rive-wasm/commit/699c53fc320268053614beefb5645294227f3471)
- Add Android Gold checks [`5216d40`](https://github.com/rive-app/rive-wasm/commit/5216d40d501a126ba721cec9f2d70f0527255c07)

## [2.23.11](https://github.com/rive-app/rive-wasm/compare/2.23.10...2.23.11) - 2024-11-27

### Commits

- chore: tag 2.23.11 [`d8f45bc`](https://github.com/rive-app/rive-wasm/commit/d8f45bc36dfb415e1b148d559ccaf8b9e40b3d60)
- Re-upload webgl texture data if context changes. [`a76c5aa`](https://github.com/rive-app/rive-wasm/commit/a76c5aa01c543cd3cdd92f7b9bdf8efecb2a365b)
- Support supplying mobile fallback fonts by style with caching [`b0b8382`](https://github.com/rive-app/rive-wasm/commit/b0b838266d48463c4d6643d1539292c21a47ac43)
- fixed url for canddiates and goldens in not pack mode [`50e5f75`](https://github.com/rive-app/rive-wasm/commit/50e5f750cafc23b7c464bb7f70028a7db47af366)
- Fix flicker on webgl2 runtime [`84a6e9b`](https://github.com/rive-app/rive-wasm/commit/84a6e9b9be2cec7b1025110435b1bcb607aa6c0b)
- treat remapped animations as always settled [`1d31192`](https://github.com/rive-app/rive-wasm/commit/1d3119229c18c208cc20c69b470e665a7ff16083)
- update measure function to use its text wrap and max size [`01c8bc6`](https://github.com/rive-app/rive-wasm/commit/01c8bc6b7920a85cc728a9d332ac0cbf6fb10c5e)
- add support for standalone custom properties to bind values to [`11392cd`](https://github.com/rive-app/rive-wasm/commit/11392cdb43e298089dce7013deaf6d29eb7f9576)
- Dx11 support [`9031503`](https://github.com/rive-app/rive-wasm/commit/9031503e2b2951d7e513056ee00b1f17928f3625)
- support wrapping text in auto width inside a layout [`f200b48`](https://github.com/rive-app/rive-wasm/commit/f200b483f96b643413ec152bd8825cbcdadbae76)
- fixed workflow stuff [`df9e923`](https://github.com/rive-app/rive-wasm/commit/df9e923f701562dc6b0c847b4e15ca76e81ddabf)
- updates to diff.py [`442fd8f`](https://github.com/rive-app/rive-wasm/commit/442fd8f155730399865d71df0cc3a98c5cbe47cb)

## [2.23.10](https://github.com/rive-app/rive-wasm/compare/2.23.9...2.23.10) - 2024-11-21

### Merged

- bug: check for animator before running animator.stop [`#378`](https://github.com/rive-app/rive-wasm/pull/378)

### Commits

- chore: tag 2.23.10 [`b0a9ad1`](https://github.com/rive-app/rive-wasm/commit/b0a9ad1999a616ba5ada3c948876b63c2eabe27b)
- Fix bug in draw key [`4489228`](https://github.com/rive-app/rive-wasm/commit/4489228c853628c9ab56ceb91da88208cbc2c916)

## [2.23.9](https://github.com/rive-app/rive-wasm/compare/2.23.8...2.23.9) - 2024-11-21

### Commits

- chore: tag 2.23.9 [`91ce4bf`](https://github.com/rive-app/rive-wasm/commit/91ce4bf47529a05e89da5361d035ea76c1cc6f95)
- fix for incorrect android build option [`7f68602`](https://github.com/rive-app/rive-wasm/commit/7f686021521c3a16eec97f29fa72505def6de4d6)
- Switch from preferLowPowerToHighPerformance to powerPreference [`219dd45`](https://github.com/rive-app/rive-wasm/commit/219dd45ec2091dd9b84e7fb30ac7c10c3fad3f57)
- Update linear animation advanceAndApply to return if more animation remains [`6180cc0`](https://github.com/rive-app/rive-wasm/commit/6180cc001dc681eedffa7dd545479e72b52fddef)
- Add check to TextModifierGroup to prevent out of bounds access [`1b07a2e`](https://github.com/rive-app/rive-wasm/commit/1b07a2e3dd60c5a693237e74f10b6ee174a8d1ec)
- editor: update the repeat limit for n-slicing [`afb039c`](https://github.com/rive-app/rive-wasm/commit/afb039c575e569b48cee6f787b4312fa78b7e860)
- CoreText fallback shaper ex [`137ed73`](https://github.com/rive-app/rive-wasm/commit/137ed73f78932dc249d5bf693e8acf2ac7fd5b05)
- image diff hiistogram mode [`2375384`](https://github.com/rive-app/rive-wasm/commit/237538427ab71cf9f3d2e0b22eaa7c5780035a49)
- feat: expose hit test to runtimes [`1682660`](https://github.com/rive-app/rive-wasm/commit/1682660764a0ae5f2333b2ae35d98fccd8b51832)
- Fixup android_gms_browserstack [`3e048e4`](https://github.com/rive-app/rive-wasm/commit/3e048e4866310d0f890481f071290e4807cecf32)
- Nnnn range data converter [`4cf0b41`](https://github.com/rive-app/rive-wasm/commit/4cf0b4198fd415a0c39e36db3f7be3d963164876)
- Normalize GM tests [`ed4feae`](https://github.com/rive-app/rive-wasm/commit/ed4feaeb7d43195b9dac44cdeaba0ecb15a47da5)
- Rename USING_DEPTH_STENCIL to RENDERING_MODE_MSAA [`28e9f3c`](https://github.com/rive-app/rive-wasm/commit/28e9f3c4e50680cd24e1cecec7e8a97b8a1cb3ce)
- Fix invalid memory access [`82de4ad`](https://github.com/rive-app/rive-wasm/commit/82de4add012b939714aa8e66d50228453e4a43b8)
- Fix clip planes on S22/Xclipse/ANGLE [`8c0b53c`](https://github.com/rive-app/rive-wasm/commit/8c0b53ce55407090b64a3be07d4c9eb278a83359)
- Add an android_gms job to browserstack [`9dda5c8`](https://github.com/rive-app/rive-wasm/commit/9dda5c8889a3ee5e88f014327ef59ce87d38eac8)
- editor: be more mindful of sending dirt recursively when n-slicing [`f7b5a23`](https://github.com/rive-app/rive-wasm/commit/f7b5a23a31b954cb865b598175490e254e0a37e1)
- Fix NestedAnimation skipping export too late [`f13a928`](https://github.com/rive-app/rive-wasm/commit/f13a928651f3ecd7583833b77e7a519fcf8c6e44)

## [2.23.8](https://github.com/rive-app/rive-wasm/compare/2.23.7...2.23.8) - 2024-11-15

### Commits

- chore: tag 2.23.8 [`9900b9d`](https://github.com/rive-app/rive-wasm/commit/9900b9d68cbf09639c79ff9425edf10826393531)
- Dart bump to 3.5.0 [`e942590`](https://github.com/rive-app/rive-wasm/commit/e94259088f28bf7aa5d067f0492340e39f7e76be)
- Nnnn joystick not advancing [`256f69c`](https://github.com/rive-app/rive-wasm/commit/256f69c929e266f22e78ca833054b52f6b1033c6)
- Add a skeleton workflow for android gms on browserstack [`2e4dde2`](https://github.com/rive-app/rive-wasm/commit/2e4dde2000900a211a4d77e5aa9200ff2bb84b05)
- Render gms to the screen when the test app is launched without a harness [`19345b2`](https://github.com/rive-app/rive-wasm/commit/19345b2c5d1dd5dcb5900645c5450cc36785268a)
- return keep going when a state machine has changed its state [`891de52`](https://github.com/rive-app/rive-wasm/commit/891de52cc9a3f64585d3ac42b38c1b74a471a3fe)

## [2.23.7](https://github.com/rive-app/rive-wasm/compare/2.23.6...2.23.7) - 2024-11-14

### Commits

- chore: tag 2.23.7 [`087e7f4`](https://github.com/rive-app/rive-wasm/commit/087e7f41f306f853a0aa12918d4b6fd8e7d4983e)
- accept constraints without targets [`b0c82e9`](https://github.com/rive-app/rive-wasm/commit/b0c82e97690b71517932eda1c55419bf3d391159)

## [2.23.6](https://github.com/rive-app/rive-wasm/compare/2.23.5...2.23.6) - 2024-11-13

### Commits

- chore: tag 2.23.6 [`0b685c7`](https://github.com/rive-app/rive-wasm/commit/0b685c774d513a3a69badc21ddd9cf2f7be98a40)
- Work around Galaxy S22 compiler bugs [`a8e812b`](https://github.com/rive-app/rive-wasm/commit/a8e812b16d5b8bd3278dc2b09164a0201ed4680d)
- invert order of advance between parent and child [`25bd2da`](https://github.com/rive-app/rive-wasm/commit/25bd2da9f020d13c2f10d08b22c31979d8c1c443)
- Prevent NestedArtboard advance when not playing [`ac99796`](https://github.com/rive-app/rive-wasm/commit/ac9979647e5dc79231de6734243958a5537a2307)
- Rhi typeless uav support [`14aae87`](https://github.com/rive-app/rive-wasm/commit/14aae87a10c8d2c5486aea0a9e2f8484c75ca0f9)
- Remove web console spam [`2245c55`](https://github.com/rive-app/rive-wasm/commit/2245c55a86c9e5832a8362e7d214d89f52387edc)

## [2.23.5](https://github.com/rive-app/rive-wasm/compare/2.23.4...2.23.5) - 2024-11-12

### Commits

- chore: tag 2.23.5 [`e357815`](https://github.com/rive-app/rive-wasm/commit/e3578154b08990be4011ce91509cd6503c0c7010)
- new arithmetic data converter that uses a viewmodel as input [`4760ce0`](https://github.com/rive-app/rive-wasm/commit/4760ce00a65a1223529079640fd9e57983eff019)
- Unreal build use build rive.sh [`d011659`](https://github.com/rive-app/rive-wasm/commit/d0116592f35fc9e68d97dbe08e65d3dad9310136)
- default data converters runtime [`77506e1`](https://github.com/rive-app/rive-wasm/commit/77506e1792c6dc2b8506f41755cdee93ecb0c7f9)
- LayoutComponent updates properly when scaleType changes [`a29740e`](https://github.com/rive-app/rive-wasm/commit/a29740e716d530aebc41096cb43de8185526aa22)
- fix data enum importer [`8cf5f53`](https://github.com/rive-app/rive-wasm/commit/8cf5f539cbb2356d2f2e40131f3ea5fe0f1d94cc)
- Fix marking nested artboard layout dirty [`3f0b159`](https://github.com/rive-app/rive-wasm/commit/3f0b159518ac1eef91700ed05aa5e04ebaea6f9b)
- add feather property [`332d4d9`](https://github.com/rive-app/rive-wasm/commit/332d4d938fab1bae1f9a53ffdd095a726c204f99)
- Pass scaleType down to sizeable children [`4ec459b`](https://github.com/rive-app/rive-wasm/commit/4ec459b41556c23bd5748c44b52c8186a12c6ede)
- don't expose yoga includes [`2b61bf0`](https://github.com/rive-app/rive-wasm/commit/2b61bf0dc7791c1f1e7e69a07c499aea73b74f56)
- Nnnn render update fixes [`ef56e95`](https://github.com/rive-app/rive-wasm/commit/ef56e958c0d47003e83857a4ecd910b9f6539cc0)
- editor and runtime: fix vector n-slicer hit area [`d19e19a`](https://github.com/rive-app/rive-wasm/commit/d19e19a2f8394310be5aab6accd358fac7b9413c)
- Rename "atlas" -&gt; "coverage" in the clockwise shader [`2b97cb3`](https://github.com/rive-app/rive-wasm/commit/2b97cb373a9f048b2c2b4ca9c982ee6122d91e88)
- Fix bidi [`8b171cc`](https://github.com/rive-app/rive-wasm/commit/8b171cc1b5165c00a880a2b435bcd7ba320fd9c1)
- conditionnally  add dirt and advance [`4592ea6`](https://github.com/rive-app/rive-wasm/commit/4592ea6eb341e7103d0a4f21851d6746a615a61b)
- Updates to AdvanceFlags [`a8533d1`](https://github.com/rive-app/rive-wasm/commit/a8533d1aa1446cddfa4a884b94fcd60cce2430c6)
- Add AdvanceFlags [`a61e482`](https://github.com/rive-app/rive-wasm/commit/a61e4826f7083204228e1ad171bf97abdbfc0d18)
- Fix for layout shape paint bug [`3ffb67a`](https://github.com/rive-app/rive-wasm/commit/3ffb67afff632aa8f1be9ea21e9d2d0e32c8a43c)
- editor and runtime: allow vertices in a vector nslicer to be out of bounds [`9138225`](https://github.com/rive-app/rive-wasm/commit/9138225b8667d11fd492ff59039074b77f0c21f7)
- add data bind support for vertex properties [`4fc1131`](https://github.com/rive-app/rive-wasm/commit/4fc1131b031c477db0e68a8646f06e0e2658704b)
- Nnnn merge fills and strokes [`37478e7`](https://github.com/rive-app/rive-wasm/commit/37478e766e61a13aae5d0d2ddf3ad57529ec3302)
- Use renderImage size to scale images in layouts [`4b88f4f`](https://github.com/rive-app/rive-wasm/commit/4b88f4f933180f9677d2684d726b9f3092065fac)
- editor: NSlicer should not clamp children [`f933f68`](https://github.com/rive-app/rive-wasm/commit/f933f689e748312b187e1513c87775cf51168c15)
- web: decode image on demand, not render [`eaa5ae8`](https://github.com/rive-app/rive-wasm/commit/eaa5ae8bf5e4e1a3d78e47abee0bd946d49325e8)
- Working on option C for update cycle [`1a877b8`](https://github.com/rive-app/rive-wasm/commit/1a877b833531fab116963c08824d8e3b071e0c2a)

## [2.23.4](https://github.com/rive-app/rive-wasm/compare/2.23.3...2.23.4) - 2024-11-05

### Commits

- chore: tag 2.23.4 [`52a43b2`](https://github.com/rive-app/rive-wasm/commit/52a43b287fd4a2ef45052a57bfbd6a5a80ff8ca0)
- Layout Fixes [`85f3ba1`](https://github.com/rive-app/rive-wasm/commit/85f3ba1068fe988fb3cf8ab162252330f8579fb4)
- Use imageAsset size for layout [`99eb5ae`](https://github.com/rive-app/rive-wasm/commit/99eb5ae893b038460802aea6584f0f0189ddaf6a)
- Fix inconsistent layout overflow behavior [`207bbd1`](https://github.com/rive-app/rive-wasm/commit/207bbd1395c68bb46e9726e4879d8ab599c4ac16)
- Artboard object validation [`f3d7484`](https://github.com/rive-app/rive-wasm/commit/f3d7484dcb3f5f835bdcc185cff6dc988333c890)
- search for ios sysroot only when necessary [`aa6b70e`](https://github.com/rive-app/rive-wasm/commit/aa6b70e9e9894ec9cecf03fb6d1e8b9346e201b3)

## [2.23.3](https://github.com/rive-app/rive-wasm/compare/2.23.2...2.23.3) - 2024-11-01

### Commits

- chore: tag 2.23.3 [`a435dfb`](https://github.com/rive-app/rive-wasm/commit/a435dfb28841c3d78481d9b98d7e8a84eb9ce50e)
- refactor: remove undefined for get artboard width and height [`6b49f3f`](https://github.com/rive-app/rive-wasm/commit/6b49f3fc65e6bd5561ce7cb9b3ef338aa81d0e19)
- runtime: add support for gradients in vector n-slicer [`6baef86`](https://github.com/rive-app/rive-wasm/commit/6baef864408bf114d1ba348ca6f31afc9a6f5785)
- Add an experimental "clockwiseAtomic" rendering mode [`2b824d7`](https://github.com/rive-app/rive-wasm/commit/2b824d7a8dec41efb5fbab35f638c1c6968623aa)

## [2.23.2](https://github.com/rive-app/rive-wasm/compare/2.23.1...2.23.2) - 2024-11-01

### Commits

- chore: tag 2.23.2 [`b6fa9d2`](https://github.com/rive-app/rive-wasm/commit/b6fa9d29fc1dd89751453c5ccc3a1b47c157fee0)
- chore: wasm expanded error messages [`0d113ce`](https://github.com/rive-app/rive-wasm/commit/0d113cea516d8c3a7949c212524ad2fbef712aa4)

## [2.23.1](https://github.com/rive-app/rive-wasm/compare/2.23.0...2.23.1) - 2024-11-01

### Commits

- chore: tag 2.23.1 [`781cfb4`](https://github.com/rive-app/rive-wasm/commit/781cfb4dce8acb1b5456a5980277fc702af32387)
- TypeScript missing layout type declarations [`4756b75`](https://github.com/rive-app/rive-wasm/commit/4756b75328900e575c0f9e0264eff65608bca39e)
- Ensure LayoutComponent doesnt try to access bg path if layout not compiled in [`5b0fb1e`](https://github.com/rive-app/rive-wasm/commit/5b0fb1e83a229376b33afc9e8c0fee0a2ecd9e1a)
- Updating to latest harfbuzz for coretext issue [`176a24c`](https://github.com/rive-app/rive-wasm/commit/176a24cb65b416ea7e2a9079352b51e6fba3398f)

## [2.23.0](https://github.com/rive-app/rive-wasm/compare/2.22.0...2.23.0) - 2024-10-31

### Merged

- chore: tag 2.22.0 [`#372`](https://github.com/rive-app/rive-wasm/pull/372)

### Commits

- chore: tag 2.23.0 [`9531669`](https://github.com/rive-app/rive-wasm/commit/953166978370a84571b0f8210a2cc0c40ff43bf1)
- feat: add responsive layout properties and other fixes [`e9364ca`](https://github.com/rive-app/rive-wasm/commit/e9364cacc2e221b22a1772690daaf18a85271f12)
- add viewmodel and data enum system core objects [`0f38187`](https://github.com/rive-app/rive-wasm/commit/0f38187682960dd3ea2fdb08718f9242c52a43aa)
- editor: bug fixes for image n-slicing [`39c7e39`](https://github.com/rive-app/rive-wasm/commit/39c7e3986032a4cfc5836a3121b7e43149c2bf3a)
- Nnnn fix layout hittest order [`d3624f3`](https://github.com/rive-app/rive-wasm/commit/d3624f3f55b971b7abdd3b38409496e1626c0626)
- editor: vector n-slicer should clamp all shapes contained [`bacab18`](https://github.com/rive-app/rive-wasm/commit/bacab18e8d0a7c7f1ff7e60adca780a8f2fae218)
- fix for image_diff not correctly outputting newline in status file [`93b28a1`](https://github.com/rive-app/rive-wasm/commit/93b28a1bde63ebb78aca1f87d3ec5e128a96a86d)
- Expose RenderContext methods for allocating tessellation vertices [`41edba5`](https://github.com/rive-app/rive-wasm/commit/41edba5a5323c3e25cb69b06c45900fd63a6fe79)

## [2.22.0](https://github.com/rive-app/rive-wasm/compare/2.21.7...2.22.0) - 2024-10-30

### Commits

- chore: tag 2.22.0 [`dd1acc1`](https://github.com/rive-app/rive-wasm/commit/dd1acc146224477bab80c96bba107c728cf17073)
- feat: add runtime layout fit type for ios, android, web [`7e555bb`](https://github.com/rive-app/rive-wasm/commit/7e555bb61e05b74e00d2eace61af74d8bf7db83d)
- Make build script work on mac [`a2836ae`](https://github.com/rive-app/rive-wasm/commit/a2836aee735bf237f362051191bdfd4a8a3b61e6)
- fix for imagediff avrg being wrong [`b5a6323`](https://github.com/rive-app/rive-wasm/commit/b5a6323f7dc6c05e07cd3c27e1da3edfef2794af)

## [2.21.7](https://github.com/rive-app/rive-wasm/compare/2.21.6...2.21.7) - 2024-10-29

### Commits

- chore: tag 2.21.7 [`3482d32`](https://github.com/rive-app/rive-wasm/commit/3482d3211ff6a6bee303fa6fdc26474531357bf8)
- Fix resources getting deleted prematurely in vkutil::ResourcePool [`b2b910b`](https://github.com/rive-app/rive-wasm/commit/b2b910b68f173a4b4fc5d2c63885e3ab2ffbd502)
- Upgrade legacy artboards to work with layouts [`90dec32`](https://github.com/rive-app/rive-wasm/commit/90dec32b2c254eb713709a04d8f469a5a3fe89e7)
- Layout fractional sizes & flexBasis [`48eb586`](https://github.com/rive-app/rive-wasm/commit/48eb5860c59f0e1c42158427fc771e7a437115f9)
- imagediff -&gt; opencv [`3b0d06c`](https://github.com/rive-app/rive-wasm/commit/3b0d06c8047a092bd6e815b0989b7b78b07b0890)
- Fix crash on controlSize when image not yet available [`61f1f7c`](https://github.com/rive-app/rive-wasm/commit/61f1f7c40db4fdb43493f52bccb4b9f9d992362f)
- Fix layout size propagation [`98180b8`](https://github.com/rive-app/rive-wasm/commit/98180b8111fd27578fa50758bd24eef775932b6d)
- Fix for layouts alignment bug when created with fill type [`1bb93d9`](https://github.com/rive-app/rive-wasm/commit/1bb93d967cc28809cf9ad99bf8f582d068e6ff26)
- Call updateLayoutBounds on NestedArtboardLayout [`2da0f02`](https://github.com/rive-app/rive-wasm/commit/2da0f0271678bd0d5017c8344664b1b2e86394f8)
- editor: support vector n-slicing in runtime [`25b9319`](https://github.com/rive-app/rive-wasm/commit/25b93198c0f592b643fbca7e6bb8a63ef8067a75)
- Nnnn text alignment and fit [`dd778a3`](https://github.com/rive-app/rive-wasm/commit/dd778a3d6a2b9b4a3b097322f40fa1a1916ad82d)
- hierarchical updates to layout [`ee83d7d`](https://github.com/rive-app/rive-wasm/commit/ee83d7d24b8a335de2b21ee2630839b08896ca4f)
- Do not load files with invalid paint mutators. [`c97600b`](https://github.com/rive-app/rive-wasm/commit/c97600b27b8ed22a93fa293556a253c7b860741f)
- testing animation smoothing [`0773a72`](https://github.com/rive-app/rive-wasm/commit/0773a7271d3f8a1d74e21fbadadf999a47c7acf8)
- NestedArtboardLayout marks its parent artboard layoutNodeDirty [`507580b`](https://github.com/rive-app/rive-wasm/commit/507580b59ef1e259f76a4fc2e5d7cf1d5f103f3d)
- Nnnn system data enums [`9a34d99`](https://github.com/rive-app/rive-wasm/commit/9a34d995f9199f524c45d6f171fdcf740dbb8d16)
- LayoutComponent clip defaults to false. [`c52014a`](https://github.com/rive-app/rive-wasm/commit/c52014a74e231c66940c8e53abb0257227820c35)
- Add AdvancingComponent & animate flag to advance() [`9e03bb5`](https://github.com/rive-app/rive-wasm/commit/9e03bb5a0245c981d4648b889b30ff29567c54cb)
- use worldBounds for hittesting [`8c711a6`](https://github.com/rive-app/rive-wasm/commit/8c711a6c577ca91336c9b860071fc82743208f3e)
- Deterministic lite rtti [`0944238`](https://github.com/rive-app/rive-wasm/commit/09442383ef96874164fc23b1272ea58fc6c46bf0)
- audio engine: fix order of uninit of context and engine [`3e57e8e`](https://github.com/rive-app/rive-wasm/commit/3e57e8edfa14a3b086a71e4ec6693c9c19c5d519)
- reset effects when path changes [`f3c317f`](https://github.com/rive-app/rive-wasm/commit/f3c317f5d3109af11963b130f46a32389c9e3cff)
- Add a clockwise fill experiment [`779dfce`](https://github.com/rive-app/rive-wasm/commit/779dfce1d23302ced8424bf0024237ee48396b6d)
- Batch interior triangulation draws [`99c580f`](https://github.com/rive-app/rive-wasm/commit/99c580f3019c2bc01c186ccd9986ab37a08587b8)
- Fix layout animation runtime [`ff2973b`](https://github.com/rive-app/rive-wasm/commit/ff2973b3162697a45dff2762c36eefa381577657)

## [2.21.6](https://github.com/rive-app/rive-wasm/compare/2.21.5...2.21.6) - 2024-10-15

### Commits

- chore: tag 2.21.6 [`3d8c81a`](https://github.com/rive-app/rive-wasm/commit/3d8c81a6982de6a5c2b786ffaa8cd4e32734565d)
- Make layout position type and scale type keyable [`dc4ed3c`](https://github.com/rive-app/rive-wasm/commit/dc4ed3c0c3b0be3cd246e5850ec9b2c1c91c659e)
- Improve batching for interior triangulation draws [`0807424`](https://github.com/rive-app/rive-wasm/commit/0807424df93036db92525c1129d002f4c4a0806c)
- Unreal Runtime into Mono [`d5590d9`](https://github.com/rive-app/rive-wasm/commit/d5590d9b38a098d41e267959b927c03795c40f8a)
- Fix runtime joystick with layout position [`7837780`](https://github.com/rive-app/rive-wasm/commit/783778005af743153e79a160b8bd10560ed95897)
- add bones and joystick bindable properties [`6c4de3f`](https://github.com/rive-app/rive-wasm/commit/6c4de3f2b75b42a70160f000fff210c704e620b7)
- fix missing data bind path crash [`088da28`](https://github.com/rive-app/rive-wasm/commit/088da28cb387574a810542da5e7f11bff3e79611)
- Drop the ColumnLimit to 80 for clang-format [`6a08a8f`](https://github.com/rive-app/rive-wasm/commit/6a08a8f2c249547a0f846856b466c190822d58d1)
- add support for listeners on layout components [`58f66ff`](https://github.com/rive-app/rive-wasm/commit/58f66ff3a03c761708391f527b487589bd2c0367)
- Optimize atomic rendering for input attachments [`c53b66b`](https://github.com/rive-app/rive-wasm/commit/c53b66b71108ccc3a87914236c5e5ef47bd98840)
- Prep for rhi [`3042d4a`](https://github.com/rive-app/rive-wasm/commit/3042d4a5bbfb608bc7ac2b3272219e6acc1b9464)
- Nnnn fix databind state machine shared data context [`84e58b3`](https://github.com/rive-app/rive-wasm/commit/84e58b3a89a2b7628a70487fd342dfef29dba76b)
- Implement isHidden in DrawableProxy [`4f2ebca`](https://github.com/rive-app/rive-wasm/commit/4f2ebcab3ae7e136c409c5abba5d0c2e82db8113)
- use shared data context between artboard and state machine [`d6a7da3`](https://github.com/rive-app/rive-wasm/commit/d6a7da3e42b9df118393dd447ecb68e9204a687e)
- Fix Apple runtime crashes on Macs with non-Apple-Silicon GPUs [`e7dc892`](https://github.com/rive-app/rive-wasm/commit/e7dc892b85acd4bbabf78a0392bc8d70766ad4f7)
- Drag and drop into layouts without Cmd modifier [`dca198c`](https://github.com/rive-app/rive-wasm/commit/dca198c8977e1cc72cdc7ebfac9711096d0974dd)
- Layout misc fixes [`df3d71d`](https://github.com/rive-app/rive-wasm/commit/df3d71d1b184c137f92852934c29228b21b4465a)
- Download python-ply inside of premake [`0a429da`](https://github.com/rive-app/rive-wasm/commit/0a429da09ff7d45b2f6b8626d38c82510e0a1b10)
- enable all viewmodels as source for a condition [`f24231e`](https://github.com/rive-app/rive-wasm/commit/f24231ecbc4c48e6ed071624ac384bd444d657f4)
- Calculate LOD ahead of time for image paints [`8249f08`](https://github.com/rive-app/rive-wasm/commit/8249f085a889a9cf12bb392ba168ce2718b02900)
- Premultiply clear colors [`4dbec87`](https://github.com/rive-app/rive-wasm/commit/4dbec87a7dd6aa7f56be929bca96f630be71969a)
- add enum bind core property [`0bfd6fc`](https://github.com/rive-app/rive-wasm/commit/0bfd6fcb47070ce1e672a34ca34ac077b67e4c26)
- Rename InterlockMode::depthStencil to InterlockMode::msaa [`7ee3b0f`](https://github.com/rive-app/rive-wasm/commit/7ee3b0fc15c16d31037ab0581addb3919be75779)
- add missing dirty flags [`8473774`](https://github.com/rive-app/rive-wasm/commit/84737747362c93bff2b0e7ede422b49b162ef0c4)
- Fix layout animation not cascading [`8e25224`](https://github.com/rive-app/rive-wasm/commit/8e252240555fce325cc376075b436809a8cb39d3)

## [2.21.5](https://github.com/rive-app/rive-wasm/compare/2.21.4...2.21.5) - 2024-10-02

### Commits

- chore: tag 2.21.5 [`35a620d`](https://github.com/rive-app/rive-wasm/commit/35a620dcf8635c84c804ad2cf96725f7b1c06124)
- fix uninitialized font features [`2a15ba7`](https://github.com/rive-app/rive-wasm/commit/2a15ba730f5fad00ea9d41b65dfb545bdf4cef37)
- add text bindable properties [`7b190d2`](https://github.com/rive-app/rive-wasm/commit/7b190d22383743fb2b27ef5ab7f43340c2a5026b)
- added #ifdef where it was missing [`8ffb7d7`](https://github.com/rive-app/rive-wasm/commit/8ffb7d7fc7b6c75a87e927407ebe224eebe9ea0b)

## [2.21.4](https://github.com/rive-app/rive-wasm/compare/2.21.3...2.21.4) - 2024-10-01

### Commits

- chore: tag 2.21.4 [`ef2138a`](https://github.com/rive-app/rive-wasm/commit/ef2138a21af380c65490abfb0c408d9203c7a042)
- apt install python3-ply [`855d356`](https://github.com/rive-app/rive-wasm/commit/855d356271fed75fa35580697300c28c149a10be)
- Clone draw for cache optimizations [`209fdcf`](https://github.com/rive-app/rive-wasm/commit/209fdcf7983c63e7c888b4176bd76698cf40873d)
- Fix layout drag/drop offset [`332c739`](https://github.com/rive-app/rive-wasm/commit/332c739fcbe89493b44b1f9ec7e847edd834268c)
- fix text origin offset [`6c6da44`](https://github.com/rive-app/rive-wasm/commit/6c6da4460e9663c26996f8c9c349ab03e5e91d47)
- change dash formula precision [`b39c47f`](https://github.com/rive-app/rive-wasm/commit/b39c47f8bd2d5c6edde1b81e9162113112c46fdd)
- add bindable layout properties [`bfa9c99`](https://github.com/rive-app/rive-wasm/commit/bfa9c9964693e60a1e62abd7cf47245c42ad607d)
- add new properties to data bind [`e31c4ff`](https://github.com/rive-app/rive-wasm/commit/e31c4ff398a624243c678045c7b25ef9a6e51dfd)
- Layout text size fix [`1b63b5d`](https://github.com/rive-app/rive-wasm/commit/1b63b5d1178f8465e1bba1ae50dbcc0f468d3b5e)
- Add linux build step for rive_native changes [`ecfb8a0`](https://github.com/rive-app/rive-wasm/commit/ecfb8a0f50dc075e7029e238ed8f5d12dcb918a6)

## [2.21.3](https://github.com/rive-app/rive-wasm/compare/2.21.2...2.21.3) - 2024-09-23

### Fixed

- advance iterator until distance does not equal 0 [`#8164`](https://github.com/rive-app/rive-wasm/issues/8164)

### Commits

- chore: tag 2.21.3 [`c8069cb`](https://github.com/rive-app/rive-wasm/commit/c8069cbdc8913ac5e9e17a7316bc4c9f69d8759d)
- runtime dashing! [`2843d2e`](https://github.com/rive-app/rive-wasm/commit/2843d2e173d9b8a8328dd8af84774e229935757d)
- fix dash glitch [`a43a70a`](https://github.com/rive-app/rive-wasm/commit/a43a70a7600f408c7c10bd323e0e0aa53c858487)

## [2.21.2](https://github.com/rive-app/rive-wasm/compare/2.21.1...2.21.2) - 2024-09-20

### Commits

- chore: tag 2.21.2 [`1794f74`](https://github.com/rive-app/rive-wasm/commit/1794f744ea9f667953da945398da428e1dd613c4)
- Dashing (through the snow) [`033672c`](https://github.com/rive-app/rive-wasm/commit/033672c81fb21e6c963780b8a28ddd59ab97e1af)
- Update player to run without the python server [`12b6f54`](https://github.com/rive-app/rive-wasm/commit/12b6f54685865e23a707ee69287406a403bbf675)
- Rename gpuAtomicResolve -&gt; atomicResolve, et. al. [`9aa2941`](https://github.com/rive-app/rive-wasm/commit/9aa29416ea12ad6d3cb2a43f6354d6bc4d6ced19)
- Overhaul Vulkan synchronization [`aa03eb3`](https://github.com/rive-app/rive-wasm/commit/aa03eb378be6d33865a9132bf8d98b2b57214698)
- Remove Skia from ios_tests and quit building it on many runners [`7a15466`](https://github.com/rive-app/rive-wasm/commit/7a154664fb2361197cbf9f7e973ed3865e2047a3)
- Nnnn data context fixes [`fce9bb5`](https://github.com/rive-app/rive-wasm/commit/fce9bb5c9e41a93e87b1465dba196c3d174ad097)
- Colinear and bounds ffi [`6b2dfa8`](https://github.com/rive-app/rive-wasm/commit/6b2dfa83ce5b655a6859b62c03f35931c53d09e9)

## [2.21.1](https://github.com/rive-app/rive-wasm/compare/2.21.0...2.21.1) - 2024-09-17

### Commits

- chore: tag 2.21.1 [`9ab43ef`](https://github.com/rive-app/rive-wasm/commit/9ab43ef8ae21a457cac535e0e91405cc9d11c7a8)
- add support for elastic interpolation [`ec68c1d`](https://github.com/rive-app/rive-wasm/commit/ec68c1d7df18ae51d95161de4799bcbaab040130)
- editor: Stage UI for N-Slicing [`dbbc1cc`](https://github.com/rive-app/rive-wasm/commit/dbbc1cc035d771bb0e46e5e8fda1f8a5e03b5fbd)
- Add contour measure to Rive Native [`5ccc8d5`](https://github.com/rive-app/rive-wasm/commit/5ccc8d5e4adb34a9def780ff1cf42bb964b4f69b)
- adding length getter to dash path effect [`7011fea`](https://github.com/rive-app/rive-wasm/commit/7011feaa2e247c6036f11f82b1f28ecc114ce75f)
- Add NestedArtboardLayout hug [`12ffd5a`](https://github.com/rive-app/rive-wasm/commit/12ffd5af8095a6d501fcd945312b31b12ce2f403)
- Initial refactor to simplfigy class structure [`edbce23`](https://github.com/rive-app/rive-wasm/commit/edbce235e9488adb000e6bd6f9dea843abc8fbc4)
- d3d11 simplifications [`e03e06f`](https://github.com/rive-app/rive-wasm/commit/e03e06f12e639533ba239271ff9a937f2e735294)
- Optimize draw to avoid creating when clip is empty [`45109b7`](https://github.com/rive-app/rive-wasm/commit/45109b77d70cf8adf361e5b617c98be5c1f20673)

## [2.21.0](https://github.com/rive-app/rive-wasm/compare/2.20.2...2.21.0) - 2024-09-13

### Commits

- chore: tag 2.21.0 [`5fe0aa1`](https://github.com/rive-app/rive-wasm/commit/5fe0aa132d408528946f679ad9410616728b00da)
- feat: web nested text runs [`bbd3415`](https://github.com/rive-app/rive-wasm/commit/bbd3415543c6bc7e400401f883d42669a514d534)
- Updates to layout hug [`e3a66c1`](https://github.com/rive-app/rive-wasm/commit/e3a66c1c7076729778f488128ce03f9b7fe342d3)
- revisit sync between flutter and c++ runtime [`2c22da4`](https://github.com/rive-app/rive-wasm/commit/2c22da4e1f1006493ba1ad4e9a2c91260f61a7b0)

## [2.20.2](https://github.com/rive-app/rive-wasm/compare/2.20.1...2.20.2) - 2024-09-12

### Commits

- chore: tag 2.20.2 [`c821ea2`](https://github.com/rive-app/rive-wasm/commit/c821ea2711e61f7acbf23684a6c43dbc5a2e5443)
- Fix intrinsically sizeable bug [`73d0744`](https://github.com/rive-app/rive-wasm/commit/73d0744012c1aac6fa317619a156a73b3ae50c75)
- bump premake [`db37894`](https://github.com/rive-app/rive-wasm/commit/db378946923e727c774a3a4baf5e2a0883c12f51)
- Fix default target id for ListenerAlignTarget [`abff70b`](https://github.com/rive-app/rive-wasm/commit/abff70bb5d091c2c9124b1fcebc256a826359240)
- Add fallback font support for iOS and macOS [`9c668be`](https://github.com/rive-app/rive-wasm/commit/9c668be8a13b0e8b96dfa0d83e1217369420b581)

## [2.20.1](https://github.com/rive-app/rive-wasm/compare/2.20.0...2.20.1) - 2024-09-10

### Merged

- Fixed rive-cpp to rive-runtime [`#367`](https://github.com/rive-app/rive-wasm/pull/367)

### Fixed

- Dance around a driver issue that generates garbage pixels [`#7423`](https://github.com/rive-app/rive-wasm/issues/7423)

### Commits

- chore: tag 2.20.1 [`ddbf59e`](https://github.com/rive-app/rive-wasm/commit/ddbf59ec9399f48082498ce4719fa316ec7f7c32)
- Fix dstreadshuffle gm [`5685bac`](https://github.com/rive-app/rive-wasm/commit/5685bac40355c474b588b0a37ad8b0c9a6518fa4)
- add fixes and code improvements [`6e683b4`](https://github.com/rive-app/rive-wasm/commit/6e683b40c651a2bac4e49bedf6ddbc0ffb4bed3d)
- Next set skia strip [`bd34bcd`](https://github.com/rive-app/rive-wasm/commit/bd34bcd9eed9624a94459a1656d5b39d5362ebd2)
- Fix startup freeze on certain Macs [`cef0b02`](https://github.com/rive-app/rive-wasm/commit/cef0b0250179909a6b7059386d0a219394a24b18)
- skia removal [`04378e0`](https://github.com/rive-app/rive-wasm/commit/04378e086cbe45c879ef4b2afed047f32356391b)
- add viewmodel trigger support for c++ runtime [`079468b`](https://github.com/rive-app/rive-wasm/commit/079468b6f96187de86867431e6734913992fa4f2)
- add text vertical alignment [`609d6cd`](https://github.com/rive-app/rive-wasm/commit/609d6cdf21351e613de3dbfbebfa3b587c186e1a)
- Port to remove skia [`9599c59`](https://github.com/rive-app/rive-wasm/commit/9599c5954261240b0f24e58dd5a9ce1f14f928df)
- SkChop party! mandoline and cubicpaths [`8a5d84c`](https://github.com/rive-app/rive-wasm/commit/8a5d84cee03a2324e0da8d3b6f41f4c670213bf6)
- pass wrap separately to support alignments [`9a59693`](https://github.com/rive-app/rive-wasm/commit/9a5969368c937ad896ea87562c4efd9fb6f5c904)
- removed skia from a few gms [`5a56b0e`](https://github.com/rive-app/rive-wasm/commit/5a56b0eb128b4b185ff019ee13389c1b516d6e61)
- Remove skia from labyrinth gm [`aec4b42`](https://github.com/rive-app/rive-wasm/commit/aec4b42e2a4673c5cc81f296776f9e0ff61426f8)
- Remove skia dependencies from strokedlines [`25c76e7`](https://github.com/rive-app/rive-wasm/commit/25c76e7f38dbbf49d671a88207bdea263b629bf2)
- Add android unit tests and remove running tests in platform testing [`bda1b38`](https://github.com/rive-app/rive-wasm/commit/bda1b387e99f20448561ef1b2ddb52376e7ecb2d)
- Implement keystrokes for the player test [`9210373`](https://github.com/rive-app/rive-wasm/commit/9210373110694a7dc25f5efc998b5f80a08a479c)
- rename ios and android tools to tests [`395fd11`](https://github.com/rive-app/rive-wasm/commit/395fd1147490f24f3bf5c8368ac2dd7a07f9272c)
- Add a mechanism to skip flaky golden tests [`712cf6e`](https://github.com/rive-app/rive-wasm/commit/712cf6e592d99a7ed3cdf8053171b98da3e70a73)
- Fix glmsaa on Desktop GL drivers [`fd90a29`](https://github.com/rive-app/rive-wasm/commit/fd90a29a6269185bf382cd7022aa11dc097a112f)
- Update RiveRenderBuffer to support multiple maps per frame [`fd93520`](https://github.com/rive-app/rive-wasm/commit/fd9352033cb972a604ce0874e612aed6641fd17c)
- inputs ref state machines and components ref artboards [`516bbdf`](https://github.com/rive-app/rive-wasm/commit/516bbdf8f44dd53bc82652bdf1d993c7f8d55f36)
- fix playback mode and other small fixes [`0922dd8`](https://github.com/rive-app/rive-wasm/commit/0922dd8dda6551e118d686b9a546a103067fb40a)
- docs: update links [`9e10cae`](https://github.com/rive-app/rive-wasm/commit/9e10cae67e1d69fa359b286b984384ff82f72e77)
- Add data converters to flutter runtime [`fd6ff86`](https://github.com/rive-app/rive-wasm/commit/fd6ff862e91eadcabfce2a98b22c362965860e5f)
- Opensource (tools) tests as part of runtime [`45e6540`](https://github.com/rive-app/rive-wasm/commit/45e6540b711de9a9d99ed300a17c7621645873d2)
- 8020 text fit to box [`759713f`](https://github.com/rive-app/rive-wasm/commit/759713fd3d900b1ab06a1e73994cabfe99303176)
- Fix dash increment [`7af4040`](https://github.com/rive-app/rive-wasm/commit/7af40405dce8c3bfc7e61687b632491fd6285797)
- Fixing tool drawing [`f4f8019`](https://github.com/rive-app/rive-wasm/commit/f4f8019b1176c71965a9f19bf9d0999486f93f73)
- Fix WASM submodule yaml script to use correct branch and repo [`6284221`](https://github.com/rive-app/rive-wasm/commit/6284221716ceee6b5053cadd994f6a3a7a23978a)
- Update submodule_check.yaml [`8f4a6ea`](https://github.com/rive-app/rive-wasm/commit/8f4a6ea665cbb42dc55cd9f074a7467549aefee9)
- Update submodule_check.yaml [`cde090e`](https://github.com/rive-app/rive-wasm/commit/cde090ea0b36ed29404e57277feb1b5743b20ab8)
- Add submodules again [`feb9d00`](https://github.com/rive-app/rive-wasm/commit/feb9d009a9bdc486456c217d0b50048a3528d480)
- Remove submodules [`15d4cd9`](https://github.com/rive-app/rive-wasm/commit/15d4cd9e4ee65ffd3fd4292a3ef33c6cc6a327d1)
- Update submodule_check.yaml [`17bf8ca`](https://github.com/rive-app/rive-wasm/commit/17bf8caabf1dc219a2f03f4a1aa10b0787e87f8d)
- Update .gitmodules [`bd0b77e`](https://github.com/rive-app/rive-wasm/commit/bd0b77e3bbf58b8d57468dc9f62895b057c94cf7)
- Update .gitmodules [`b14206a`](https://github.com/rive-app/rive-wasm/commit/b14206ad610375220aeb56346e4d29f1007e5850)
- Update submodule_check.yaml [`1008e71`](https://github.com/rive-app/rive-wasm/commit/1008e71e8ddaf3a254f835396826a03b3cee1df0)
- Update submodule_check.yaml [`ff521f0`](https://github.com/rive-app/rive-wasm/commit/ff521f066996c4ba1430797504371f1c2f20e21f)
- Tooling tweaks [`3d5a316`](https://github.com/rive-app/rive-wasm/commit/3d5a316a61b279574a1c4fe316eb0d1a8b25a6c6)
- Better support for BGRA in D3D [`887e77a`](https://github.com/rive-app/rive-wasm/commit/887e77a8880c59e53f99881938486d332f4b60b3)
- Namespace corrections to rive instead of gpu [`a0d37e0`](https://github.com/rive-app/rive-wasm/commit/a0d37e0e20bc3b3fe9bafcc5a2eeb220910fd64e)
- Parallelize SPIRV compilation [`f836caa`](https://github.com/rive-app/rive-wasm/commit/f836caa7d467aa2cef3cdd9b5631eb8ffd813841)
- Add a "player" app to the tools [`6edb9d7`](https://github.com/rive-app/rive-wasm/commit/6edb9d75dfe262beec2045500af7e892b2ff24a2)
- Unlink skia from goldens [`3621bd6`](https://github.com/rive-app/rive-wasm/commit/3621bd6baf263759120d0fc7e58146ce901c821c)
- Rename to remove unneeded pls in variable names [`93b7d09`](https://github.com/rive-app/rive-wasm/commit/93b7d092fe387018c47ca29f9cd6565569a51a48)
- Support Vulkan on Android [`fb4c788`](https://github.com/rive-app/rive-wasm/commit/fb4c788ab5cc0b88aafce510ed016f3e1017eb01)
- Change class names to strip PLS [`504f418`](https://github.com/rive-app/rive-wasm/commit/504f41818923faf7c42eb4f45ee8752eb48cc146)
- Convert rive-cpp to rive-runtime for runtime_wasm [`a78d3e3`](https://github.com/rive-app/rive-wasm/commit/a78d3e309010dafb2c00ead89f0261a234aaf6c5)
- Layout joysticks runtime [`2746206`](https://github.com/rive-app/rive-wasm/commit/27462064b0ebb8e8f268a947aba5788ae30040c0)
- runtime: add tiling to n-slicing [`5185a21`](https://github.com/rive-app/rive-wasm/commit/5185a211ff1f850b5c58ce4e2ab7ddfd047d9cf0)
- Revive the WebGL backend [`45760de`](https://github.com/rive-app/rive-wasm/commit/45760de5a761eaad01386551d5bfb94c4972e487)
- Nnnn data binding editor native runtime [`6bd3173`](https://github.com/rive-app/rive-wasm/commit/6bd3173049e3b6b3b2cfc27cbc72cbd2d56d7624)
- fix for syntax issue [`9fb5748`](https://github.com/rive-app/rive-wasm/commit/9fb574876be65227e14835d20f9e139d7dee3c9d)
- windows editor: fix format check and use raster ordering disabled [`ae9f820`](https://github.com/rive-app/rive-wasm/commit/ae9f820b764ba6621263c6e210e5fcea20fc1741)
- Fix viewer tess builds [`8767874`](https://github.com/rive-app/rive-wasm/commit/876787428e4062eace44d134fc61e636381e26fd)
- Update rive cpp for submodules [`fd4d8ad`](https://github.com/rive-app/rive-wasm/commit/fd4d8ad86464ae357df988f7af954ef50aee1f1c)
- mark dirty when constraint changes [`518494d`](https://github.com/rive-app/rive-wasm/commit/518494d90646dac10188c85180a6dea97d15ac8e)
- Fix Android goldens [`03b5241`](https://github.com/rive-app/rive-wasm/commit/03b5241db44c22dbeaffb3890d949b462ab3b121)
- Improve Vulkan loading and organization [`f58a1e7`](https://github.com/rive-app/rive-wasm/commit/f58a1e7c1faa746a2702d87f0b837de185b57a7d)
- Add webp decoder. [`ad61939`](https://github.com/rive-app/rive-wasm/commit/ad61939a7c79dd6744ec02ce7cde86a033e93052)
- iOS images unpremult SIMD support [`ad0f6a8`](https://github.com/rive-app/rive-wasm/commit/ad0f6a8b821a92df315c5f18360c14e3cf8795cc)

## [2.20.0](https://github.com/rive-app/rive-wasm/compare/2.19.7...2.20.0) - 2024-08-20

### Fixed

- fix hovered state of group listeners [`#7838`](https://github.com/rive-app/rive-wasm/issues/7838)

### Commits

- chore: tag 2.20.0 [`9677ba8`](https://github.com/rive-app/rive-wasm/commit/9677ba80e78d20e27693b27681b61614d11f6c44)
- add arithmetic operation and group converters [`dc326a8`](https://github.com/rive-app/rive-wasm/commit/dc326a8df76fe1baf6bb1e323f92d158e6aee4a9)
- editor: setting up the update callbacks for n-slicing [`8aae14a`](https://github.com/rive-app/rive-wasm/commit/8aae14a7f6aa421caacc6dd7c6facee602968c3f)
- Fix for bug in Runtime LayoutComponent proxy [`a845058`](https://github.com/rive-app/rive-wasm/commit/a8450582439477109e876184e526fcb810c492f0)
- Use artboard properties as transition conditions [`989c2f7`](https://github.com/rive-app/rive-wasm/commit/989c2f78ef5785dee8e11f2dc9dba3f13d7d39a6)
- Init NestedAnimation's nestedArtboard as nullptr [`3d8a511`](https://github.com/rive-app/rive-wasm/commit/3d8a5118d972c439b750e0582e1fd3c54297550e)
- added some simple windows build scripts to make building on windows from powershell or command prompt easier [`9da17d4`](https://github.com/rive-app/rive-wasm/commit/9da17d48075274dd533b66727a23e070b0387cee)
- editor: nine-slicing core data type definitions [`2b463b6`](https://github.com/rive-app/rive-wasm/commit/2b463b624d516485fc4e9e7d7f85612b3d8133d0)
- Update version to macosx 11 for runtime. [`86d0a9e`](https://github.com/rive-app/rive-wasm/commit/86d0a9e6a99e47d02e96e250241274efc2c8c943)
- feat: add nested text run getters and setters in Unity [`c5ddfb5`](https://github.com/rive-app/rive-wasm/commit/c5ddfb5c1f94404d27a3058b14eeebfee0dddc33)
- add two data converters [`9bc6ea7`](https://github.com/rive-app/rive-wasm/commit/9bc6ea7485b919970f0a930c4ad96d2e521e286b)

## [2.19.7](https://github.com/rive-app/rive-wasm/compare/2.19.6...2.19.7) - 2024-08-09

### Commits

- chore: tag 2.19.7 [`12eab45`](https://github.com/rive-app/rive-wasm/commit/12eab45e59cfc71c408e20e6ca82d942f4280a6f)
- added a blt command for render targets that do not support VK_IMAGE_USAGE_INPUT_ATTACHMENT_BIT [`8e884d5`](https://github.com/rive-app/rive-wasm/commit/8e884d581df99a79d7626f4c257c18a7ca098356)
- Better premake support for Visual Studio [`10f8181`](https://github.com/rive-app/rive-wasm/commit/10f81817abd5a1b695063b6428af18b15d716b7e)
- Add Xcode support to build_rive.sh [`0076aa5`](https://github.com/rive-app/rive-wasm/commit/0076aa51f2deda0c3e0c696dbd57bead27cde3d5)
- Added support for xcode builds [`17b85dc`](https://github.com/rive-app/rive-wasm/commit/17b85dc9743e5bdadd0d72941eb8f83019b582cf)
- Add width/height overrides for NestedArtboardLayout [`fbb7a53`](https://github.com/rive-app/rive-wasm/commit/fbb7a53a07a8ff8c9b08d4cfd2ec1cd8b461bbac)
- refactor conditions [`cea2df5`](https://github.com/rive-app/rive-wasm/commit/cea2df5473e4af527056b0fc2e6084a566e442ff)
- Fix layout shape hug in CPP [`2ff19ff`](https://github.com/rive-app/rive-wasm/commit/2ff19ff6ed2c9a9ed6bf188a3151b02f7c57ff0b)
- Add a premake message when Xcode command line tools isn't installed [`ef75208`](https://github.com/rive-app/rive-wasm/commit/ef7520853ec791d22109afe51f8f697677b03978)
- add data converter and data types for conversion [`44b164b`](https://github.com/rive-app/rive-wasm/commit/44b164b462f68bd0683b66b3de08e67d40cafd49)
- add listener actions support for databind [`8b0b239`](https://github.com/rive-app/rive-wasm/commit/8b0b239d446e372fcd87c665679e1b5994c7d5a2)
- Fix alignment when flex wrap enabled [`98844f6`](https://github.com/rive-app/rive-wasm/commit/98844f639c572f8f36c9bcd76094f433c8033b98)
- Buildsystem fixes for build_rive.sh and PLS shaders [`d72fea6`](https://github.com/rive-app/rive-wasm/commit/d72fea66c21528e2d136870822ed89d0ab263889)
- add click event support [`f926888`](https://github.com/rive-app/rive-wasm/commit/f92688880fb72767aeeb9cc90ff847ab07c789d7)
- Improve layout animation [`b1ef533`](https://github.com/rive-app/rive-wasm/commit/b1ef533879f1534fb1b39aad05d233c4658d4e4f)

## [2.19.6](https://github.com/rive-app/rive-wasm/compare/2.19.5...2.19.6) - 2024-07-27

### Commits

- chore: tag 2.19.6 [`c74c5a7`](https://github.com/rive-app/rive-wasm/commit/c74c5a7953042e24725f3aae1b80107d6758a17a)
- Simple procedural text rendering API [`0ca3dd8`](https://github.com/rive-app/rive-wasm/commit/0ca3dd888343c5730f9ce96425bdc530755ad160)
- Add a test for nested events triggering listener in parent [`70513cd`](https://github.com/rive-app/rive-wasm/commit/70513cd7ee9015482fdd1ec8abf3831c45e0204f)
- Fix for nested events in CPP [`3f0f52f`](https://github.com/rive-app/rive-wasm/commit/3f0f52f4bd5374579226cfba84c7678deeee4451)
- Add a build_rive.sh script to unify the premake5 build process [`f0a38ea`](https://github.com/rive-app/rive-wasm/commit/f0a38eab8c6c2737a1fd9f0156fa1bdae7f8f403)
- viewmodel transitions runtime [`e6a9401`](https://github.com/rive-app/rive-wasm/commit/e6a9401bd19bdfb786f40660d5c55e5d58a3bd24)
- Implement layout scale type in CPP runtime [`a4f5b39`](https://github.com/rive-app/rive-wasm/commit/a4f5b39e3d547bef7ce78d2a1bf5c8291998a4aa)

## [2.19.5](https://github.com/rive-app/rive-wasm/compare/2.19.4...2.19.5) - 2024-07-25

### Fixed

- skip custom events when creating hitshapes [`#7651`](https://github.com/rive-app/rive-wasm/issues/7651)

### Commits

- chore: tag 2.19.5 [`e5afac9`](https://github.com/rive-app/rive-wasm/commit/e5afac99ec0b1be58ab568f620404b50113bdb05)
- Make an HBFont from a CTFontRef. [`24cd21b`](https://github.com/rive-app/rive-wasm/commit/24cd21b6b21cc8a783a38ae351835d5249143078)
- Nested artboard types: node, leaf, layout [`011f67f`](https://github.com/rive-app/rive-wasm/commit/011f67f80456af61b1b41b9556ec0ead7be287fa)
- Fix: canvas's context2d property update timing [`0509735`](https://github.com/rive-app/rive-wasm/commit/0509735de630d3184e56fc89bae1b6f9b96522b5)
- Xxxx improve hittest performance [`4de4f7f`](https://github.com/rive-app/rive-wasm/commit/4de4f7fa6c66be7025762da0cadcae41e78f596d)
- Makeshadersinpremake [`581863f`](https://github.com/rive-app/rive-wasm/commit/581863fbabfa19275ef7be5aa3dd32a1f1c3d678)
- Layout drawable [`60d7e46`](https://github.com/rive-app/rive-wasm/commit/60d7e4653995de01277e436f8821db9708cfd140)
- add bindable properties for state machines [`215b81f`](https://github.com/rive-app/rive-wasm/commit/215b81fc249377b7954563384adb5a6891564008)
- fix spilled time for animations with speed applied to them [`2101454`](https://github.com/rive-app/rive-wasm/commit/210145410ca245abb10eda50dc19b153d0179490)
- update data bind mode to flags [`2cad929`](https://github.com/rive-app/rive-wasm/commit/2cad929c47491a1a338ccac0c10a592685bf8aa0)
- Only set Core Audio session category for iOS targets [`57aed5a`](https://github.com/rive-app/rive-wasm/commit/57aed5a218079f671e5072e839549915aa2b0a56)
- Run tests, bench, gms, & goldens on a physical Pixel 8 on CI [`1c92a83`](https://github.com/rive-app/rive-wasm/commit/1c92a832ff2034a178629ca3354aaf10320046de)
- Set audio to mix on for iOS (simulator) and Catalyst [`0aee2fc`](https://github.com/rive-app/rive-wasm/commit/0aee2fc68e28b82d1092bccaa7882b736e3b8743)
- Vulkan! [`bd2869b`](https://github.com/rive-app/rive-wasm/commit/bd2869b77db89d944746c29e05f20917ac5610f4)

## [2.19.4](https://github.com/rive-app/rive-wasm/compare/2.19.3...2.19.4) - 2024-07-16

### Fixed

- Fix crash when skinnable isn’t found. [`#7317`](https://github.com/rive-app/rive/issues/7317)

### Commits

- chore: tag 2.19.4 [`1e53875`](https://github.com/rive-app/rive-wasm/commit/1e53875d82165957afb91b16da056d9ead1cff37)
- Use "python3" in make_viewer_skia.sh (instead of "python") [`a40411f`](https://github.com/rive-app/rive-wasm/commit/a40411f2082461a2a4f91b5d74eec2a892544e05)
- Fix build on web. [`1397eb5`](https://github.com/rive-app/rive-wasm/commit/1397eb5975e544593808dcd12769083a0c02f9a0)
- fix: synthetic browser events [`8136940`](https://github.com/rive-app/rive-wasm/commit/8136940830cd92b83b447255bf4c230c1c09a76e)
- explicit linux arch [`1389579`](https://github.com/rive-app/rive-wasm/commit/138957923e0f44336ed31388d255e6ea1ab2ce33)
- handle linux warnings [`c9b4bc2`](https://github.com/rive-app/rive-wasm/commit/c9b4bc2fdb76362b20ed946684758e6ac503baa6)
- add pic [`6de1c20`](https://github.com/rive-app/rive-wasm/commit/6de1c200a68367ea6a756bce4c70bcaad1ef350a)
- Fixing windows build with rive_native. [`c6eed70`](https://github.com/rive-app/rive-wasm/commit/c6eed70d0fb6587384524ddd5ac639aad63dbc05)
- Renderer in editor [`289946e`](https://github.com/rive-app/rive-wasm/commit/289946e39f8f145810b4d41b5765b267650e39d3)

## [2.19.3](https://github.com/rive-app/rive-wasm/compare/2.19.2...2.19.3) - 2024-07-10

### Commits

- chore: tag 2.19.3 [`60ffb77`](https://github.com/rive-app/rive-wasm/commit/60ffb774acb7854b861cd2157c59ddbe5a8ebbcb)
- change how forAll iterates over children [`caacb99`](https://github.com/rive-app/rive-wasm/commit/caacb99a5b503d3fa56e8e921af2a7015478851c)
- Fix jpeg and png decode overflows and error handling. [`cf8d1c2`](https://github.com/rive-app/rive-wasm/commit/cf8d1c20074dd12f575e69ecfc7139e25d12fd17)

## [2.19.2](https://github.com/rive-app/rive-wasm/compare/2.19.1...2.19.2) - 2024-07-05

### Fixed

- add missing validations [`#7531`](https://github.com/rive-app/rive-wasm/issues/7531)

### Commits

- chore: tag 2.19.2 [`7df7c79`](https://github.com/rive-app/rive-wasm/commit/7df7c79bfbad820a0c07683aebab185185003d7d)

## [2.19.1](https://github.com/rive-app/rive-wasm/compare/2.19.0...2.19.1) - 2024-07-03

### Fixed

- disable fallback font during artboard rendering [`#7479`](https://github.com/rive-app/rive-wasm/issues/7479)

### Commits

- chore: tag 2.19.1 [`7020b01`](https://github.com/rive-app/rive-wasm/commit/7020b01470db40ef300a58aab1a15c75770115a7)
- use varuint for writing/reading objectid, total properties and property key in animation reset [`79fab15`](https://github.com/rive-app/rive-wasm/commit/79fab15d9c7579419683301044d5836d4d77b785)
- Xxxx transitions with base virtual animation [`e39f0ca`](https://github.com/rive-app/rive-wasm/commit/e39f0ca0eb1a557c29edf7f28a7d8fcb6dedd5ef)
- Layout bitfield to props with keying [`68818df`](https://github.com/rive-app/rive-wasm/commit/68818df7ad8e42441db1fcb59a10085027698991)

## [2.19.0](https://github.com/rive-app/rive-wasm/compare/2.18.0...2.19.0) - 2024-06-28

### Commits

- chore: tag 2.19.0 [`92dffd6`](https://github.com/rive-app/rive-wasm/commit/92dffd60ed5553dfae588edd684180962094bff0)
- Miscellaneous Layout UX Fixes [`a13658d`](https://github.com/rive-app/rive-wasm/commit/a13658d0c3285e27011a6f2e6d5b907b133ecc41)
- Add yoga to thumbnail generator build [`530b19e`](https://github.com/rive-app/rive-wasm/commit/530b19e92538f137844dba0da0c8bcafbe79b2c9)
- change how viewmodel instances target their viewmodel [`f4b4723`](https://github.com/rive-app/rive-wasm/commit/f4b472382f5080e41c7bba6ebb0ca3d953810659)
- Xxxx databinding add boolean [`6d5cd89`](https://github.com/rive-app/rive-wasm/commit/6d5cd8909a635184f156be03d1f32d5ceb4025fc)
- Xxxx data binding data context [`eba2028`](https://github.com/rive-app/rive-wasm/commit/eba2028df0e288baed12bab254dc178b620ec8a0)
- Animation for Layouts [`7e10a4b`](https://github.com/rive-app/rive-wasm/commit/7e10a4b3d142861e64e21b2568373141e7ed4936)
- chore: community contribution wasm refactor nested module [`fa1319e`](https://github.com/rive-app/rive-wasm/commit/fa1319ef2d3d83556465adddb0a3c4d83ac9be22)
- Renames for Yoga and libjpeg [`2890cdf`](https://github.com/rive-app/rive-wasm/commit/2890cdf0e5d77d198ec6d8c8a58dd775bb2b0bc1)
- Update LayoutComponentStyle bitfields to be compatible with older C++ versions [`00af817`](https://github.com/rive-app/rive-wasm/commit/00af817a8c9f3d938e8d112e73208689baac6414)
- databinding [`2acc463`](https://github.com/rive-app/rive-wasm/commit/2acc463040091499172466006836d9ef6b5f5fe4)

## [2.18.0](https://github.com/rive-app/rive-wasm/compare/2.17.3...2.18.0) - 2024-06-18

### Commits

- chore: tag 2.18.0 [`f787a83`](https://github.com/rive-app/rive-wasm/commit/f787a83593b7cc853e9793d2831c243944aa4631)
- Remove redundant "BreakBeforeBraces" in runtime_wasm/.clang-format [`55691eb`](https://github.com/rive-app/rive-wasm/commit/55691eb4893e3056f2d5096fbc3f2e58142e8d79)
- Optimize image encoding/decoding in debug builds [`4939500`](https://github.com/rive-app/rive-wasm/commit/49395002dc12a8914b90a446c62527b278d666f6)
- Replace computeIntrinsicSize with measureLayout [`df9107b`](https://github.com/rive-app/rive-wasm/commit/df9107b07ab7d4374f7893f267de61a2b32b5536)
- Yoga layout runtimes [`6a27ab6`](https://github.com/rive-app/rive-wasm/commit/6a27ab6752903663ff6cfed2debf1e3895ca5684)
- Nested linear animations report events up to parent artboards [`294546f`](https://github.com/rive-app/rive-wasm/commit/294546f2aa9fdbb040018e486ef309970a6ad81c)
- more renames for harfbuzz [`4a2ee4c`](https://github.com/rive-app/rive-wasm/commit/4a2ee4ce766e50d9a34384c84e97212b531b8cd2)

## [2.17.3](https://github.com/rive-app/rive-wasm/compare/2.17.2...2.17.3) - 2024-06-08

### Commits

- chore: tag 2.17.3 [`df65156`](https://github.com/rive-app/rive-wasm/commit/df65156fa2177e9caeb760b16beec34943f39aa7)
- mark shape as dirty after flagged as target [`758f278`](https://github.com/rive-app/rive-wasm/commit/758f27874f88f21dbd9fee2ff14e25d35a6578bb)
- don’t defer updates when a shape/path is used for hit detect [`aee181f`](https://github.com/rive-app/rive-wasm/commit/aee181f49bb9d2bb096078e9031382fb585d3f35)
- Get rid of MetricsPath. [`e105f85`](https://github.com/rive-app/rive-wasm/commit/e105f85776ea9549bb3a082796edcb7975dc5459)

## [2.17.2](https://github.com/rive-app/rive-wasm/compare/2.17.1...2.17.2) - 2024-06-07

### Commits

- chore: tag 2.17.2 [`c5f9a58`](https://github.com/rive-app/rive-wasm/commit/c5f9a58c8691ebefc1ab53f3f081e7e4a8452f2f)
- fix bounds calculation ahead of time [`c4b8395`](https://github.com/rive-app/rive-wasm/commit/c4b8395a58fa8a02b6f109b3f2e8ff14f1bb9f80)

## [2.17.1](https://github.com/rive-app/rive-wasm/compare/2.17.0...2.17.1) - 2024-06-06

### Commits

- chore: tag 2.17.1 [`a75c0d8`](https://github.com/rive-app/rive-wasm/commit/a75c0d81ee1d02cface65ad905a15ac4f4bbd240)

## [2.17.0](https://github.com/rive-app/rive-wasm/compare/2.16.0...2.17.0) - 2024-06-05

### Commits

- chore: tag 2.17.0 [`3491fba`](https://github.com/rive-app/rive-wasm/commit/3491fbaaf2eb140d5d1bf39af03562f6e4f3e4c6)
- Fix libjpg on Mac Sonoma [`24d5d7b`](https://github.com/rive-app/rive-wasm/commit/24d5d7bbb02fe12c899f40317480deed4c81d362)

## [2.16.0](https://github.com/rive-app/rive-wasm/compare/2.15.6...2.16.0) - 2024-05-27

### Fixed

- fix for unexpected triggered events [`#7226`](https://github.com/rive-app/rive-wasm/issues/7226)
- use world bounds for coarse grained collision test [`#7286`](https://github.com/rive-app/rive-wasm/issues/7286)
- check before using artboard [`#7261`](https://github.com/rive-app/rive-wasm/issues/7261)

### Commits

- chore: tag 2.16.0 [`5025113`](https://github.com/rive-app/rive-wasm/commit/5025113ea58988b9347b3cd9e7db2f9d1a2eff7e)
- Use unique_ptr in import stack. [`734470c`](https://github.com/rive-app/rive-wasm/commit/734470cd5b1c0287435323828d4fc039117b1183)
- Xxxx expose rive file to js api [`005e68f`](https://github.com/rive-app/rive-wasm/commit/005e68f2ecea8bf59305dd5f59a260691b2ed68e)
- Fail early with bad blend modes. [`06db3db`](https://github.com/rive-app/rive-wasm/commit/06db3db4810cc809ac917598e20ce8558ae2e53a)
- Fix warnings about invalid toolsets [`6037650`](https://github.com/rive-app/rive-wasm/commit/60376507389f5eedf449079e1ccaf299436a76e3)
- validating core objects property keys on load [`87069a5`](https://github.com/rive-app/rive-wasm/commit/87069a5ba33a5143ea433479751c03646e9dde8d)
- Make ContourMeasure more robust [`911ea4c`](https://github.com/rive-app/rive-wasm/commit/911ea4ce235455a0c7298ad63372809725b9358d)
- initialize seed with chrono [`7fd2ab0`](https://github.com/rive-app/rive-wasm/commit/7fd2ab094489a5dbace26500391d859c0a1073b7)
- Simple libjpeg [`e3e7266`](https://github.com/rive-app/rive-wasm/commit/e3e7266123584a8078edbc6affc4bfe1fb6b4c99)
- 7261 crash on state machine names [`488eefb`](https://github.com/rive-app/rive-wasm/commit/488eefb007dba22b2081fe910c3326d6e9ad6e03)

## [2.15.6](https://github.com/rive-app/rive-wasm/compare/2.15.5...2.15.6) - 2024-05-10

### Commits

- chore: tag 2.15.6 [`ca24465`](https://github.com/rive-app/rive-wasm/commit/ca24465d03c4c66ad8f0bf6ab5ba43a5f28a2d82)
- fix advancing nested animations [`34289df`](https://github.com/rive-app/rive-wasm/commit/34289dfe7fa6bdecef713ea9fe3fb66fe4c7fe76)

## [2.15.5](https://github.com/rive-app/rive-wasm/compare/2.15.4...2.15.5) - 2024-05-09

### Fixed

- Fix an assert in contour_measure.cpp [`#7210`](https://github.com/rive-app/rive-wasm/issues/7210)

### Commits

- chore: tag 2.15.5 [`85a1e05`](https://github.com/rive-app/rive-wasm/commit/85a1e05356c13a54c22d0c8b967ea1275b4a4c14)
- remove harfbuzz flag [`b462cef`](https://github.com/rive-app/rive-wasm/commit/b462cefaafa900d6719323568799eddc87c912d3)
- Don't defer path update if Shape has a dependent skin [`7a70b1f`](https://github.com/rive-app/rive-wasm/commit/7a70b1fc54d1dac156ae43001a15d27d43a18df0)
- Add strokes, gradients, and blend modes to path_fuzz [`dfcb2e3`](https://github.com/rive-app/rive-wasm/commit/dfcb2e3d766f69c2c40289d6a5af06690db5cbd3)

## [2.15.4](https://github.com/rive-app/rive-wasm/compare/2.15.3...2.15.4) - 2024-05-08

### Commits

- chore: tag 2.15.4 [`70e26b2`](https://github.com/rive-app/rive-wasm/commit/70e26b2a5a3b763288320f9b448ee5250ab83d1f)
- Wasm fallback and min safari version [`4e47118`](https://github.com/rive-app/rive-wasm/commit/4e471182c73f3db5c10726ac4d4b46cdd75b9d1d)

## [2.15.3](https://github.com/rive-app/rive-wasm/compare/2.15.2...2.15.3) - 2024-05-08

### Commits

- chore: tag 2.15.3 [`bab22e6`](https://github.com/rive-app/rive-wasm/commit/bab22e63dc955508bfdc3a33b116075a7f3bd736)
- Add a "path_fuzz" mode to the PLS fuzzer [`8d2a799`](https://github.com/rive-app/rive-wasm/commit/8d2a7997610c92aa5c030527cb55e61468cff80c)
- Fix ios analyzer [`104f088`](https://github.com/rive-app/rive-wasm/commit/104f088d8800d9d16dedfdf4071711f544ea763c)
- Add static/dynamic runtime config based on actual target config. [`dd97a36`](https://github.com/rive-app/rive-wasm/commit/dd97a36c091faa2ca0b5f7064509b96304900870)
- fix state machine advanceAndApply [`d747731`](https://github.com/rive-app/rive-wasm/commit/d74773114d2e078d810b9ab7aad21cb2ed0bfa3c)
- Xxxx support target align from position [`3f2bab1`](https://github.com/rive-app/rive-wasm/commit/3f2bab14b7ce33077c8313356bf83d0b0434b19c)
- Handle NaN in PLS paths and transforms [`3bd7b0b`](https://github.com/rive-app/rive-wasm/commit/3bd7b0ba18fa3b27607946ae447d78bf64899e82)

## [2.15.2](https://github.com/rive-app/rive-wasm/compare/2.15.1...2.15.2) - 2024-04-30

### Commits

- chore: tag 2.15.2 [`e47beb4`](https://github.com/rive-app/rive-wasm/commit/e47beb4cb8e3aa80d980fe320f1729e08f8be7e4)
- add observer polyfill [`67e826a`](https://github.com/rive-app/rive-wasm/commit/67e826adec0dbf6df33890bd06739c9f1200d9ce)

## [2.15.1](https://github.com/rive-app/rive-wasm/compare/2.15.0...2.15.1) - 2024-04-30

### Fixed

- fix follow path not working with path as target and shape with 0 opacity [`#7155`](https://github.com/rive-app/rive-wasm/issues/7155)

### Commits

- chore: tag 2.15.1 [`7a30128`](https://github.com/rive-app/rive-wasm/commit/7a301282472a3a14679db3e2dfa5909d4a659555)
- GameKit on Windows [`dcf28ad`](https://github.com/rive-app/rive-wasm/commit/dcf28addd6e04a5702004615260a8a5a30659799)
- add resize observer for rive instances [`1904dfa`](https://github.com/rive-app/rive-wasm/commit/1904dfabe3d4845388b0609b33643dd73e743b3e)
- initialize audio manager only if an instance needs it [`759dc45`](https://github.com/rive-app/rive-wasm/commit/759dc4542dc926c7cd9772f309e081f9ba3d59a0)

## [2.15.0](https://github.com/rive-app/rive-wasm/compare/2.14.4...2.15.0) - 2024-04-24

### Commits

- chore: tag 2.15.0 [`f69b6d3`](https://github.com/rive-app/rive-wasm/commit/f69b6d3ecd70d498430401accd0e0143afa96343)
- fix version numbers [`97ff287`](https://github.com/rive-app/rive-wasm/commit/97ff287bbc1c3eb078793a9981d8c80d9ea6b659)
- Pushing merge, resolved using upstream.\n\n message=feat: add wasm audio out of band [`d169023`](https://github.com/rive-app/rive-wasm/commit/d169023ea28785ccba683836ab7fc8b90112ed8a)

## [2.14.4](https://github.com/rive-app/rive-wasm/compare/2.14.3...2.14.4) - 2024-04-23

### Commits

- chore: tag 2.14.4 [`c0faf89`](https://github.com/rive-app/rive-wasm/commit/c0faf890c187562aaa04f27cbd702777923f504d)
- Fix audio instances [`79aa41d`](https://github.com/rive-app/rive-wasm/commit/79aa41df6bbf32a07fc47467f8369137f593c8dc)
- add out of band audio support ios - abstracted audio! [`924b938`](https://github.com/rive-app/rive-wasm/commit/924b938d8a8e941ca5a4ac08d1dbff055d64dd78)
- Xxxx randomization updates part 2 [`433965d`](https://github.com/rive-app/rive-wasm/commit/433965d0dedf0d1d055c43b5bc98e136f5378f36)
- Xxxx support random transitions [`66a1d4d`](https://github.com/rive-app/rive-wasm/commit/66a1d4de84e99f845acd4b93055a2890b474f6ce)
- support randomizing transitions [`0868fb3`](https://github.com/rive-app/rive-wasm/commit/0868fb3ed787b45860c21fac73c6dbb4d59225ee)

## [2.14.3](https://github.com/rive-app/rive-wasm/compare/2.14.2...2.14.3) - 2024-04-18

### Commits

- chore: tag 2.14.3 [`4c1d046`](https://github.com/rive-app/rive-wasm/commit/4c1d0468fb478720d5b5310db13dc66734590891)
- propagate volume to nested artboards [`9268272`](https://github.com/rive-app/rive-wasm/commit/926827232dfbad8aff639ae4575963860c60be50)

## [2.14.2](https://github.com/rive-app/rive-wasm/compare/2.14.1...2.14.2) - 2024-04-17

### Commits

- chore: tag 2.14.2 [`afb1465`](https://github.com/rive-app/rive-wasm/commit/afb1465d761c6b7c11210cba46eb91ea2c38f808)
- update listener to use pointerdown [`91a1b90`](https://github.com/rive-app/rive-wasm/commit/91a1b9087b13db84721e6d0201c4a3b494246348)
- update audio manager to also listen to user interaction [`bf18c67`](https://github.com/rive-app/rive-wasm/commit/bf18c6728a91acd5e88659c595091994897b5ff4)
- Stop audio in iOS when backgrounded. [`9345879`](https://github.com/rive-app/rive-wasm/commit/9345879d0b9bc9870eee09336d0b1a6bae8b90aa)
- add audio manager to handle audio context in browser [`9aa89a0`](https://github.com/rive-app/rive-wasm/commit/9aa89a0a39fa2a1efc88382956dc0dfc356da1a6)

## [2.14.1](https://github.com/rive-app/rive-wasm/compare/2.14.0...2.14.1) - 2024-04-11

### Commits

- chore: tag 2.14.1 [`d352873`](https://github.com/rive-app/rive-wasm/commit/d35287366eac2be8236eb1c5d3f0b5c3798d099e)
- add definition [`0c10fc3`](https://github.com/rive-app/rive-wasm/commit/0c10fc3a48eb40b83bc71af61a15d2298027a22e)
- Exposing artboard volume [`aa84e1a`](https://github.com/rive-app/rive-wasm/commit/aa84e1a83e23be184e1f0fb4b1ff600b98f51cd2)

## [2.14.0](https://github.com/rive-app/rive-wasm/compare/2.13.2...2.14.0) - 2024-04-10

### Commits

- chore: tag 2.14.0 [`4110fd5`](https://github.com/rive-app/rive-wasm/commit/4110fd5a8e0ece9fc0562f19cbc073ccb01f8c37)
- Fixing audio runtimes. [`2f8daa8`](https://github.com/rive-app/rive-wasm/commit/2f8daa8283d6e0c805d7643506817126c66ba33c)

## [2.13.2](https://github.com/rive-app/rive-wasm/compare/2.13.0...2.13.2) - 2024-04-09

### Merged

- update version manually to 2.13.1 [`#353`](https://github.com/rive-app/rive-wasm/pull/353)

### Commits

- chore: tag 2.13.2 [`f6be9f7`](https://github.com/rive-app/rive-wasm/commit/f6be9f750e87c6f20b12ef2041d87096b2b6cff7)
- Fix WASM audio MP3 [`0db549c`](https://github.com/rive-app/rive-wasm/commit/0db549c5503fbf17b956b7c71bd57b87a7fdeea2)
- chore: tag 2.12.2 [`ade65fc`](https://github.com/rive-app/rive-wasm/commit/ade65fc2d7c472fcaa373d0cf0f4988bc1090e0d)
- negative speed fix [`789cbe7`](https://github.com/rive-app/rive-wasm/commit/789cbe759b94ff929ca36e184d7a32089bb048a9)
- feat: add APIs to configure Rive Listener setup for allowing touch scroll behavior on the canvas [`7488d1c`](https://github.com/rive-app/rive-wasm/commit/7488d1c92a7c6ae66657486d3baef98f215ae2fe)

## [2.13.0](https://github.com/rive-app/rive-wasm/compare/2.12.2...2.13.0) - 2024-04-08

### Commits

- chore: tag 2.13.0 [`96b873b`](https://github.com/rive-app/rive-wasm/commit/96b873b521815124a348cb1da153b4837972c80f)

## [2.12.2](https://github.com/rive-app/rive-wasm/compare/2.12.1...2.12.2) - 2024-04-08

### Fixed

- treat cubic curve as quad when control point equals endpoint [`#6969`](https://github.com/rive-app/rive-wasm/issues/6969)

### Commits

- chore: tag 2.12.2 [`ade65fc`](https://github.com/rive-app/rive-wasm/commit/ade65fc2d7c472fcaa373d0cf0f4988bc1090e0d)
- negative speed fix [`789cbe7`](https://github.com/rive-app/rive-wasm/commit/789cbe759b94ff929ca36e184d7a32089bb048a9)
- feat: add APIs to configure Rive Listener setup for allowing touch scroll behavior on the canvas [`7488d1c`](https://github.com/rive-app/rive-wasm/commit/7488d1c92a7c6ae66657486d3baef98f215ae2fe)
- Audio asset volume + VU [`e1011f4`](https://github.com/rive-app/rive-wasm/commit/e1011f45382156e022257e98353aba41bc78db22)

## [2.12.1](https://github.com/rive-app/rive-wasm/compare/2.12.0...2.12.1) - 2024-03-29

### Commits

- chore: tag 2.12.1 [`baeb09c`](https://github.com/rive-app/rive-wasm/commit/baeb09cdb42b7d2da651b45faa5c9bdbe1c9174e)
- Export proxy and testing at runtime. [`22eea55`](https://github.com/rive-app/rive-wasm/commit/22eea554abc0771eb8da9eb93c44b581094fe2ab)
- Export audio clip [`41ba537`](https://github.com/rive-app/rive-wasm/commit/41ba5377427a8656a2eacfbfa8f226e05f4a397f)
- propagate parent input change to nested input [`72096d2`](https://github.com/rive-app/rive-wasm/commit/72096d270f16ee59096f9233d582a232a2f55425)

## [2.12.0](https://github.com/rive-app/rive-wasm/compare/2.11.0...2.12.0) - 2024-03-27

### Commits

- chore: tag 2.12.0 [`0e2ef60`](https://github.com/rive-app/rive-wasm/commit/0e2ef60038c542ee88a2eef48644ae3684909436)
- install ply on downstream wasm CI [`def3f13`](https://github.com/rive-app/rive-wasm/commit/def3f13d66a4091cba8d41f45f36f6bbef0c39c7)
- Get wasm sizes back down. [`e5977a6`](https://github.com/rive-app/rive-wasm/commit/e5977a6287ede942d77c355e98ccdfdd38c98bd0)
- No simd canvas [`2a9cd21`](https://github.com/rive-app/rive-wasm/commit/2a9cd2156d019d84dedf0d1db08a6746e08d431f)
- More LTO tweaks [`48a16a6`](https://github.com/rive-app/rive-wasm/commit/48a16a611ff6746588531f838a41acc006b40195)
- rename to rive-renderer and add readme [`bd349b5`](https://github.com/rive-app/rive-wasm/commit/bd349b51096de16349a7e483a7e69d43a5a9664f)
- fix: remove premake flag [`27ed464`](https://github.com/rive-app/rive-wasm/commit/27ed4643728b72b95a10df163134c583fbc2d1b6)

## [2.11.0](https://github.com/rive-app/rive-wasm/compare/2.10.4...2.11.0) - 2024-03-19

### Commits

- chore: tag 2.11.0 [`f256e80`](https://github.com/rive-app/rive-wasm/commit/f256e80a23a1e753237668d715e8e20889824276)
- Fix checkout of rive-pls in rive-wasm [`5fba0aa`](https://github.com/rive-app/rive-wasm/commit/5fba0aa8d6231eaf88085a9e703730fa26d11292)
- Add a @rive-app/webgl2 package that uses PLS [`98b3cd4`](https://github.com/rive-app/rive-wasm/commit/98b3cd437f851cbd518c6a1816cd7c573abf32dd)
- remove stale examples from rive-wasm [`172f212`](https://github.com/rive-app/rive-wasm/commit/172f212ef008746196c2785795947d24acc7e1ca)
- Fix flush() to balance clear() in parcel_example [`58b88f0`](https://github.com/rive-app/rive-wasm/commit/58b88f05edaee0985c974c24a4041b29979b925c)
- Move cleaning up renderer into its own API outside of cleanup [`9318ac6`](https://github.com/rive-app/rive-wasm/commit/9318ac6f8cdf194485fd90da5fa3326f3e8fe5a1)
- Remove the Queue from Metal PLS [`3dfe454`](https://github.com/rive-app/rive-wasm/commit/3dfe4545bd4561d10ffbb35ba34d523bad160ff2)
- support for interrupting transitions on state change [`e825a13`](https://github.com/rive-app/rive-wasm/commit/e825a135ed2b5ed5c99218d52ed2fec2bf92e532)
- Update README.md [`0ec0835`](https://github.com/rive-app/rive-wasm/commit/0ec0835960d31cdf0f7a281e20ddbf5b84e9c341)
- chore: update README [`54a4bd9`](https://github.com/rive-app/rive-wasm/commit/54a4bd92f3050b745317a5f4c5fa7338dd190ea0)

## [2.10.4](https://github.com/rive-app/rive-wasm/compare/2.10.3...2.10.4) - 2024-03-11

### Commits

- chore: tag 2.10.4 [`f6e2211`](https://github.com/rive-app/rive-wasm/commit/f6e22110d5db34fd7cac5c859a25fff79e625b37)
- Unity webgl! [`e3c0033`](https://github.com/rive-app/rive-wasm/commit/e3c00339d7787df030764643a26128407c99c40a)
- Always decode 3 or 4 channel PNG images. [`f23e5f3`](https://github.com/rive-app/rive-wasm/commit/f23e5f367de5242489cd8e16cdd5fced48ac8dc8)
- Upgrade rive_wasm to the new premake system [`4c4b5b4`](https://github.com/rive-app/rive-wasm/commit/4c4b5b430ea707c37c57add4dc0c55968d577141)
- Generate WASM sizes only when necesary [`a20794b`](https://github.com/rive-app/rive-wasm/commit/a20794b8d032ddeae1dc947ca0e90bc7a1d14bdb)
- slim down harfbuzz [`55ddabd`](https://github.com/rive-app/rive-wasm/commit/55ddabddd5fd053b3010711fd790cebf4b77f490)
- Implement an MSAA fallback for PLS [`2e787a1`](https://github.com/rive-app/rive-wasm/commit/2e787a191ad5c662acc5156e1923a050b9de88e2)

## [2.10.3](https://github.com/rive-app/rive-wasm/compare/2.10.2...2.10.3) - 2024-02-26

### Commits

- chore: tag 2.10.3 [`f58c17a`](https://github.com/rive-app/rive-wasm/commit/f58c17aa0c6bed2da79c2fb5c776727b8d5d88bf)
- trigger change when text modifier updates [`e5c0750`](https://github.com/rive-app/rive-wasm/commit/e5c0750c3a9e29f5c0b8f2e8e9bdbfef9fe8855b)
- add support for text feature in runtime [`62f995d`](https://github.com/rive-app/rive-wasm/commit/62f995df33593ef8f5aee8bff1137ad2cbe6c544)

## [2.10.2](https://github.com/rive-app/rive-wasm/compare/2.10.1...2.10.2) - 2024-02-21

### Commits

- chore: tag 2.10.2 [`e8c4dfd`](https://github.com/rive-app/rive-wasm/commit/e8c4dfdd74e51b5d14aeb1b51c1298ce57dedb4f)
- sort hit shapes when draw order changes and stop propagation on hit s… [`c377c99`](https://github.com/rive-app/rive-wasm/commit/c377c992a653b16cece635ecd37001abe4a06fd0)
- Updating harfbuzz to 8.3.0 [`8165f23`](https://github.com/rive-app/rive-wasm/commit/8165f2351b59e36f3b047f1477faf8d1ba7ee7ea)
- Unity compute bounds [`4c7ed1e`](https://github.com/rive-app/rive-wasm/commit/4c7ed1e4c085a6887fafb378c0f2adbdd193dfe7)
- Fix path for downstream runtime. [`21105bd`](https://github.com/rive-app/rive-wasm/commit/21105bd0eb58ec313dfc9490d2f70050056428a5)
- Fix downstream cpp tests [`4a39e95`](https://github.com/rive-app/rive-wasm/commit/4a39e954362de1a0151e06ca7dda7f99e1dd2c56)
- Single test script for windows and mac. [`d5a58bb`](https://github.com/rive-app/rive-wasm/commit/d5a58bbd4d17323cc26d5204f460e6079bd12e31)
- Fix tests to use harfbuzz renames. [`7a63a40`](https://github.com/rive-app/rive-wasm/commit/7a63a40f70574f4d6ece7b41d3c3623c5a91a4a1)
- make a change to force a mono flush [`f7a048f`](https://github.com/rive-app/rive-wasm/commit/f7a048f9cc23f791a8f6e1cb905de699769157dc)
- Audio out of band in Unity! [`65f2cef`](https://github.com/rive-app/rive-wasm/commit/65f2cefdab79411dfcaf1396b1cb7efa9a7f1fdd)
- Audio for Unity [`ec73b95`](https://github.com/rive-app/rive-wasm/commit/ec73b951390b3e37780e75479337b33348bfd18d)
- fix cast [`e1e4d96`](https://github.com/rive-app/rive-wasm/commit/e1e4d96cb894d49dfc79d262f79d4253c8efbbce)
- Add audio preview generator. [`a322457`](https://github.com/rive-app/rive-wasm/commit/a322457676fe2e6a8f81afce555821cd5b78ffb3)

## [2.10.1](https://github.com/rive-app/rive-wasm/compare/2.10.0...2.10.1) - 2024-02-08

### Commits

- chore: tag 2.10.1 [`52fca8d`](https://github.com/rive-app/rive-wasm/commit/52fca8dee50f4ea2b9fddc408b0e797611639c72)
- text modifier length calculation fix [`4228eb0`](https://github.com/rive-app/rive-wasm/commit/4228eb0e49f37a5f580da455f3f6aea216a6d294)

## [2.10.0](https://github.com/rive-app/rive-wasm/compare/2.9.3...2.10.0) - 2024-02-05

### Commits

- chore: tag 2.10.0 [`d386ef6`](https://github.com/rive-app/rive-wasm/commit/d386ef6965bf6884989deda1678fad43db8591b9)
- Rework text/event count/at. [`94dab1f`](https://github.com/rive-app/rive-wasm/commit/94dab1f09d4bfaf86504166f9cf7a74d48aa92db)
- fix ./build_viewer.sh run [`7a2fc03`](https://github.com/rive-app/rive-wasm/commit/7a2fc03885bdd5b2bebf01a36709cda96af82457)
- Update goldens [`02dadf3`](https://github.com/rive-app/rive-wasm/commit/02dadf360f291fc4379f31412dc56edeebfa6449)
- apply current state update before changing states [`ea2a2f4`](https://github.com/rive-app/rive-wasm/commit/ea2a2f4c11ad655a8e77341bc3c142a5876b8be4)
- Clean up emscripten build [`a69f708`](https://github.com/rive-app/rive-wasm/commit/a69f7085e8f73c4d8f8a5ac95552f61006117b1c)
- make sure we force embedded assets when exporting for cloud renderer … [`9915108`](https://github.com/rive-app/rive-wasm/commit/99151082319ee4eba5523b3203426a9b920b4903)
- Fix GL rendering with URP. [`3778cd3`](https://github.com/rive-app/rive-wasm/commit/3778cd3bbdc77deb7dac046d47a74e350c14e044)
- Unity with new Premake scripts! [`776f931`](https://github.com/rive-app/rive-wasm/commit/776f93136406835fa63026f9dc3cb6060f11aa3c)
- Unity Android & C# style updates [`3bca997`](https://github.com/rive-app/rive-wasm/commit/3bca9970d49c0ad58dbb003bd1ded5af5978363d)
- fix listener resolving to different event [`e08a6c4`](https://github.com/rive-app/rive-wasm/commit/e08a6c4556b64a1dc132707ca3da5e8625537beb)
- Tests use new premake system [`7c57d54`](https://github.com/rive-app/rive-wasm/commit/7c57d54bf32abc0d4e79d9cb51bdb17ce2865cbc)
- fix viewer build [`77695f6`](https://github.com/rive-app/rive-wasm/commit/77695f6ed7ad8cbf9053585ffb17439c3c3c3b0f)
- Lua formatter [`d5ffcb9`](https://github.com/rive-app/rive-wasm/commit/d5ffcb9e41fea196498b53a2b53c6ad7a3c8e050)
- Reorganize premake [`dc9c662`](https://github.com/rive-app/rive-wasm/commit/dc9c662f45e3d24dbd33d0c51c797f1a1f94509c)
- Build Android deps with audio [`cbc5cee`](https://github.com/rive-app/rive-wasm/commit/cbc5cee3c41efc34b2be563fb71b21fd5522ac9e)
- PLS external framebuffer optimizations [`bf25bfa`](https://github.com/rive-app/rive-wasm/commit/bf25bfae22c7a55c7b91bba47a98e071fcac910d)
- Properly generate an android_ndk toolset [`c472135`](https://github.com/rive-app/rive-wasm/commit/c4721359fb3462c98cfa0d9620848ac8753a1585)
- Audio engine [`2a644b8`](https://github.com/rive-app/rive-wasm/commit/2a644b848d4aee8c18f15146a22391bab7a5650e)
- poc for adding "flush" [`3b48f12`](https://github.com/rive-app/rive-wasm/commit/3b48f12e93f95d10dc47f72085ec488d2ac48a62)
- IntersectionBoard optimizations [`0332745`](https://github.com/rive-app/rive-wasm/commit/0332745fc153a44ea606d7d562f5cf967c410f61)
- IntersectionBoard cleanups [`13dfbd0`](https://github.com/rive-app/rive-wasm/commit/13dfbd043aeb8198d7fd04d11d2d418960a74d90)

## [2.9.3](https://github.com/rive-app/rive-wasm/compare/2.9.2...2.9.3) - 2024-01-18

### Fixed

- fix elastic interpolator crash with period 0 [`#6422`](https://github.com/rive-app/rive-wasm/issues/6422)

### Commits

- chore: tag 2.9.3 [`5de8515`](https://github.com/rive-app/rive-wasm/commit/5de8515751a6999b1ed967ac80c520a2f378b32b)
- Unify storage buffers for atomic mode and normal [`07055fe`](https://github.com/rive-app/rive-wasm/commit/07055fe644a0b7bf819e332c152022082133b3eb)
- default to skia branch for commit hash in cache helper [`88846e5`](https://github.com/rive-app/rive-wasm/commit/88846e541e46576c3e5a10c45668df3e6ef14543)
- Implement re-ordering for PLS atomic draws [`391108d`](https://github.com/rive-app/rive-wasm/commit/391108d4d084741968abc66a651cf65ce5df40d5)

## [2.9.2](https://github.com/rive-app/rive-wasm/compare/2.9.1...2.9.2) - 2024-01-08

### Commits

- chore: tag 2.9.2 [`7d028e9`](https://github.com/rive-app/rive-wasm/commit/7d028e969e2aed543381ed15aed65fa2b44c1054)
- add optional param for method resizeDrawingSurfaceToCanvas [`f251f5e`](https://github.com/rive-app/rive-wasm/commit/f251f5e97b223f8f5fd453ce87dd97ed86223fc6)
- add support for self clipping shape [`b3f9097`](https://github.com/rive-app/rive-wasm/commit/b3f9097dbf77621dbf618ace61a0a78733b45b95)
- clone metrics path when a path is added [`40a2201`](https://github.com/rive-app/rive-wasm/commit/40a2201d662b8209e55d45759d5b42886e0bf87b)
- Defer PLS writes to GPU resources until flush [`a6c451d`](https://github.com/rive-app/rive-wasm/commit/a6c451dbf29b3b2858e0c95c110826d2366f7d89)

## [2.9.1](https://github.com/rive-app/rive-wasm/compare/2.9.0...2.9.1) - 2024-01-03

### Commits

- chore: tag 2.9.1 [`73780e2`](https://github.com/rive-app/rive-wasm/commit/73780e29976d05c17ca3bda64f21c61bfeaaa543)
- Fix: Include types declaration in webgl advanced packages [`d356ab5`](https://github.com/rive-app/rive-wasm/commit/d356ab5e7026ef0f2528ea3c090c75232dc9e318)
- Refactor PLSRenderer into draw objects [`cd59415`](https://github.com/rive-app/rive-wasm/commit/cd5941536333f9cec21978d20948e149d442a2f1)
- Convert RenderPath/CommandPath and RenderPaint to refcounted objects [`1dffe23`](https://github.com/rive-app/rive-wasm/commit/1dffe231bb54317804c4895419d352e492fc4e10)
- Delete the Vec2D default constructor [`efc3bd5`](https://github.com/rive-app/rive-wasm/commit/efc3bd5bfbdff9dadbf8b5759a64136e36847441)

## [2.9.0](https://github.com/rive-app/rive-wasm/compare/2.8.3...2.9.0) - 2023-12-21

### Commits

- chore: tag 2.9.0 [`11ed0c3`](https://github.com/rive-app/rive-wasm/commit/11ed0c3d6385ef1294019dda2d1c097f6378f860)
- use skia directly from skia repository for recorder [`c7b8ff3`](https://github.com/rive-app/rive-wasm/commit/c7b8ff3bc1b59dd2e16986f7a9971c55dcfc976b)
- feat: only use webgl instead of webgl2 in iOS browsers to try and prevent crashing on iOS Safari [`35df9e0`](https://github.com/rive-app/rive-wasm/commit/35df9e0d5ca064ecaf7dd5e696ca90e40e91038e)
- add support for svg export [`63bb2f6`](https://github.com/rive-app/rive-wasm/commit/63bb2f66542b5ab75aa3a6cc7889edea94856dab)
- fix off color interpolation [`e2da9c7`](https://github.com/rive-app/rive-wasm/commit/e2da9c781ef25f603d46efe6971c1e8d9e03fd19)

## [2.8.3](https://github.com/rive-app/rive-wasm/compare/2.8.2...2.8.3) - 2023-12-15

### Commits

- chore: tag 2.8.3 [`b6e3d60`](https://github.com/rive-app/rive-wasm/commit/b6e3d60d65e219cf719c9921752234dc4a250676)
- fix: add back in the image texture delete action [`af46a7b`](https://github.com/rive-app/rive-wasm/commit/af46a7be364beed1c177932f9764e3cba4b4229b)

## [2.8.2](https://github.com/rive-app/rive-wasm/compare/2.8.1...2.8.2) - 2023-12-15

### Commits

- chore: tag 2.8.2 [`02e4a80`](https://github.com/rive-app/rive-wasm/commit/02e4a8052b213d39ed10e3e5ab2557cc1b507259)
- remove optional chaining added in renderer.js [`bb3ba22`](https://github.com/rive-app/rive-wasm/commit/bb3ba220610c3091e41ae334c12ebe160816c373)

## [2.8.1](https://github.com/rive-app/rive-wasm/compare/2.8.0...2.8.1) - 2023-12-15

### Commits

- chore: tag 2.8.1 [`dc898a0`](https://github.com/rive-app/rive-wasm/commit/dc898a02f23a871cea6d0b6013ba46442274165a)
- Adding more proxy checks on rendering mesh and stop drawing images if we cant render it [`4acd184`](https://github.com/rive-app/rive-wasm/commit/4acd184e7e2cd587b93206f8e494cf60f0a5ce60)

## [2.8.0](https://github.com/rive-app/rive-wasm/compare/2.7.9...2.8.0) - 2023-12-15

### Commits

- chore: tag 2.8.0 [`96f4c2a`](https://github.com/rive-app/rive-wasm/commit/96f4c2ad4e2414644c89b5b070d02b291a72d7c1)
- fix: revert image texture destructor for testing binding issues [`8c7b72c`](https://github.com/rive-app/rive-wasm/commit/8c7b72cf9fcbe60d8ec7502b526cd50ebcb888a6)

## [2.7.9](https://github.com/rive-app/rive-wasm/compare/2.7.8...2.7.9) - 2023-12-15

### Commits

- chore: tag 2.7.9 [`efb2e47`](https://github.com/rive-app/rive-wasm/commit/efb2e4757b216dcc661695956d8e805c7e409471)
- fix: try wrapping the webgl context as a proxy and erroring out early if context is lost [`df1977e`](https://github.com/rive-app/rive-wasm/commit/df1977eae6d279d49b4ffc9fc37ab817e37ff420)

## [2.7.8](https://github.com/rive-app/rive-wasm/compare/2.7.7...2.7.8) - 2023-12-14

### Commits

- chore: tag 2.7.8 [`97563b3`](https://github.com/rive-app/rive-wasm/commit/97563b3c6e460a3cfd0da497a071864155449047)
- chore: fix broken docs link [`85ff798`](https://github.com/rive-app/rive-wasm/commit/85ff79809ec019e27574ee9761c4df3953543b81)

## [2.7.7](https://github.com/rive-app/rive-wasm/compare/2.7.6...2.7.7) - 2023-12-11

### Commits

- chore: tag 2.7.7 [`70a9564`](https://github.com/rive-app/rive-wasm/commit/70a956474d8992ce8dc989b367a3ee8183349996)
- Add a "lite_rtti" utility and use it with Render objects [`a94902e`](https://github.com/rive-app/rive-wasm/commit/a94902ef0b45a50fd372cc3aaee13bc3fae323be)
- fix: exaggerate pointer exit listener on mouseout to account for hitareas too close to the artboard border [`b831f39`](https://github.com/rive-app/rive-wasm/commit/b831f394fbc77c556bf3d8e475971c53d27ba759)
- Make tess compile again [`64c935e`](https://github.com/rive-app/rive-wasm/commit/64c935e2bfb9f36c8ee9c4745b9f0da7888c8043)
- Ios out of band [`b3fa7de`](https://github.com/rive-app/rive-wasm/commit/b3fa7de777c84ba15bbbaa9f7637e87e60bbf015)

## [2.7.6](https://github.com/rive-app/rive-wasm/compare/2.7.5...2.7.6) - 2023-11-30

### Commits

- chore: tag 2.7.6 [`7c93bc0`](https://github.com/rive-app/rive-wasm/commit/7c93bc0f05e1b6477bce25a46da3986c67218fa5)
- skip constraints in editor when target is collapsed [`1468503`](https://github.com/rive-app/rive-wasm/commit/1468503d5832c6f06d0bf7806df68b3455eab969)

## [2.7.5](https://github.com/rive-app/rive-wasm/compare/2.7.4...2.7.5) - 2023-11-29

### Commits

- chore: tag 2.7.5 [`ced1772`](https://github.com/rive-app/rive-wasm/commit/ced1772ff494d268880161830a10dbe78ca8c153)
- ignore paths that are inactive in solos when calculating hit test [`d1ad646`](https://github.com/rive-app/rive-wasm/commit/d1ad64672bafd5e75d512b9cdf5159cf1cd519bf)
- generate drawing rules in the correct order [`fc49a2d`](https://github.com/rive-app/rive-wasm/commit/fc49a2dfcc2f561891738c515104872d52cf7138)
- Xxxx hidden paths runtime render fixes solos [`da6146d`](https://github.com/rive-app/rive-wasm/commit/da6146d2b8ae2ccc783d59f109b576ff0dabb2e5)

## [2.7.4](https://github.com/rive-app/rive-wasm/compare/2.7.3...2.7.4) - 2023-11-21

### Commits

- chore: tag 2.7.4 [`0cdde88`](https://github.com/rive-app/rive-wasm/commit/0cdde883a01dbefffb9380df1d0c30acfe0a05b7)
- tendon crash fix [`529e597`](https://github.com/rive-app/rive-wasm/commit/529e5972a90998f7293bcdc587a8aff70500c036)
- patch: Only clean up the Renderer object if it is a CanvasRenderer, as WebGL Renderer does not need to be deleted [`2df6145`](https://github.com/rive-app/rive-wasm/commit/2df61459386cd9f43ed35661dda325656402662b)
- Disable d3d blend state during PLS flush [`33e5609`](https://github.com/rive-app/rive-wasm/commit/33e560953fe3ae4ede9b079ba653afd9bb76e53a)
- add clipResult enum and render clips to copy the editor behavior [`b8c029c`](https://github.com/rive-app/rive-wasm/commit/b8c029cf36d008b604400db7e6999e09de7ba194)
- Unity [`da338c3`](https://github.com/rive-app/rive-wasm/commit/da338c3e65815e0a690d14dbc46f06e65fdadd9f)

## [2.7.3](https://github.com/rive-app/rive-wasm/compare/2.7.2...2.7.3) - 2023-11-09

### Commits

- chore: tag 2.7.3 [`f6e5255`](https://github.com/rive-app/rive-wasm/commit/f6e525559f27b1bda296ce85313f2da6b05f6ff4)
- Delete assets after artboards to fix race condition with FileAssetReferencers. [`f7e6924`](https://github.com/rive-app/rive-wasm/commit/f7e69246a4c9c64f747ff0da979a7f28cb336dc7)

## [2.7.2](https://github.com/rive-app/rive-wasm/compare/2.7.1...2.7.2) - 2023-11-08

### Commits

- chore: tag 2.7.2 [`9fd1e94`](https://github.com/rive-app/rive-wasm/commit/9fd1e94106ddb827670e0f323d7dfd23c11d74c4)
- Fix validation for listeners to validate with nested inputs [`3062170`](https://github.com/rive-app/rive-wasm/commit/306217049c3303aeeb5fd0e367f0b7922db5a200)

## [2.7.1](https://github.com/rive-app/rive-wasm/compare/2.7.0...2.7.1) - 2023-11-07

### Fixed

- Fix follow path 6070 [`#6070`](https://github.com/rive-app/rive-wasm/issues/6070)

### Commits

- chore: tag 2.7.1 [`1319fa9`](https://github.com/rive-app/rive-wasm/commit/1319fa9de57dfffb5cdae2f6977cb28ef26d9d24)
- Add types for ImageAsset and FontAsset [`9e54b20`](https://github.com/rive-app/rive-wasm/commit/9e54b205091d8da141046fe485d1407a63a0b218)
- compute parameters when cubic values change [`bddcd7b`](https://github.com/rive-app/rive-wasm/commit/bddcd7bbd39db5ae3471bc0b68e7c502214539cd)
- fix: Made default and copy constructors explicit. [`37aef15`](https://github.com/rive-app/rive-wasm/commit/37aef15f19022568695f29f763059b183a7d4643)
- Fix: change cdnUuid export type from boolean to string [`506e2e7`](https://github.com/rive-app/rive-wasm/commit/506e2e774c9d21a46d1baaf01b677df049893d06)
- add support for rendering static scene [`9f527b2`](https://github.com/rive-app/rive-wasm/commit/9f527b28a4372510e51759f4b6c9ce94ad8b25e3)

## [2.7.0](https://github.com/rive-app/rive-wasm/compare/2.6.1...2.7.0) - 2023-10-26

### Commits

- chore: tag 2.7.0 [`6f053d9`](https://github.com/rive-app/rive-wasm/commit/6f053d916be27987f669761ab6a1790521c6fa14)
- Outofbandcache [`0bef370`](https://github.com/rive-app/rive-wasm/commit/0bef37078b8f669da33abab0b15cbb899aa7ec30)
- Fix for FollowPathConstraint position at distance multiples of 100% [`2fef572`](https://github.com/rive-app/rive-wasm/commit/2fef572a5620021c4a997cea634a5688863cb54b)
- Apply NestedInput initial values [`61ed529`](https://github.com/rive-app/rive-wasm/commit/61ed529a415b385102e27fdf28ae4c535362402b)
- feat: add neostream events sample [`5047460`](https://github.com/rive-app/rive-wasm/commit/504746034be96841914365286b6b754f833af5ff)
- Elastic easing [`4afb492`](https://github.com/rive-app/rive-wasm/commit/4afb49268a4b50d9b3e22ee9a5d86bc50c310991)
- Add options to build with rtti and exceptions [`d9ca38d`](https://github.com/rive-app/rive-wasm/commit/d9ca38d3a9b40e7e62a6d28ff5f8a7469f37b7df)
- Fix clang format error [`0de34e9`](https://github.com/rive-app/rive-wasm/commit/0de34e92b53a75cae0e69420f59f9b5286719036)
- fix version merge conflict [`694e8c3`](https://github.com/rive-app/rive-wasm/commit/694e8c3e738ef7fbbd4d107a520d8ac6049baec6)
- merge conflicts... [`3046c92`](https://github.com/rive-app/rive-wasm/commit/3046c92d4b30b9f2f93be129d1b2d7664a2b97b3)
- add isCollapsed validation on nested artboard advance method [`4b44437`](https://github.com/rive-app/rive-wasm/commit/4b44437edebebeca2b4505fa90b8e463a6fefa8a)
- Fixed clang check. [`9bc2f99`](https://github.com/rive-app/rive-wasm/commit/9bc2f9924ce96ef9e2e58dafd5a0f3992cf53c60)

## [2.6.1](https://github.com/rive-app/rive-wasm/compare/2.6.0...2.6.1) - 2023-10-19

### Commits

- chore: tag 2.6.1 [`e137799`](https://github.com/rive-app/rive-wasm/commit/e137799ca55a56f55cd07f356a6f65d17f1ee040)
- Add a canvas-lite and canvas-advanced-lite package for the web runtime [`f5da1b4`](https://github.com/rive-app/rive-wasm/commit/f5da1b495e1bcf0f514dcec81dc600fd638b04d9)
- Show NestedInputs in the Inputs panel of the parent artboard [`67fb4b5`](https://github.com/rive-app/rive-wasm/commit/67fb4b51a81261713c55766bfad8b0e81a943217)
- Move vello [`e3ed3fc`](https://github.com/rive-app/rive-wasm/commit/e3ed3fcb57a10398d49f3e61175a5d81a6d667c3)
- Added by-name instantiation. [`fd7c440`](https://github.com/rive-app/rive-wasm/commit/fd7c440b4f89a5ff30a6584e79445dcb69517fff)
- add ability to attach callbacks when resolving file asset listeners [`575845a`](https://github.com/rive-app/rive-wasm/commit/575845a5156bfd06443ea2c7e00238fb3a172ce5)
- patch up division by zero issue on normalizing Length [`9f516f2`](https://github.com/rive-app/rive-wasm/commit/9f516f28f3dfdf6475b290140a341e16e042f4a7)
- Android Out of Band Assets [`0dbf437`](https://github.com/rive-app/rive-wasm/commit/0dbf437cda25ce664c2aee201b56df64da259ee6)
- Removed single-threaded counter. [`aa6b968`](https://github.com/rive-app/rive-wasm/commit/aa6b9688a57549b705188fd1ae21436fbb87daa5)
- Removed Cargo workspace dependencies. [`d37449a`](https://github.com/rive-app/rive-wasm/commit/d37449a7bcedc8b676a34762d5e538a5ef068f5a)
- Fission the CG and Skia renderers [`4911796`](https://github.com/rive-app/rive-wasm/commit/49117961953fd19c209a291794b526d1332d63a5)
- Nested Inputs [`012c8dc`](https://github.com/rive-app/rive-wasm/commit/012c8dc353303c8eac2d02b384675190214859b9)
- Add support to Listeners for events from nested artboards [`7c83e01`](https://github.com/rive-app/rive-wasm/commit/7c83e019a7453006b004389f46b3ea8628263103)
- Added a Rust runtime. [`ed539e8`](https://github.com/rive-app/rive-wasm/commit/ed539e888621040ca5458dcb4b6cf632e9e12d2e)

## [2.6.0](https://github.com/rive-app/rive-wasm/compare/2.5.0...2.6.0) - 2023-10-10

### Commits

- chore: tag 2.6.0 [`a884bca`](https://github.com/rive-app/rive-wasm/commit/a884bca3bc3bd817c03aa0fbc80589f7752a2cac)
- feat: add count and query APIs for events and text runs at the Artboard level, and expose in WASM [`9d6316f`](https://github.com/rive-app/rive-wasm/commit/9d6316f15832fa5ab7ba8ff0200ee61895556c2e)

## [2.5.0](https://github.com/rive-app/rive-wasm/compare/2.4.4...2.5.0) - 2023-10-06

### Fixed

- separate animation and state machines initialization [`#4983`](https://github.com/rive-app/rive-wasm/issues/4983)

### Commits

- chore: tag 2.5.0 [`4a014ba`](https://github.com/rive-app/rive-wasm/commit/4a014bacbbfd5f854579608e05cbeede2d412e43)
- Add out of band loading to rive-wasm [`0eaf42d`](https://github.com/rive-app/rive-wasm/commit/0eaf42d69bd986225251f51a78052a4526cad9bd)

## [2.4.4](https://github.com/rive-app/rive-wasm/compare/2.4.3...2.4.4) - 2023-10-03

### Fixed

- 6041 follow path with 0 opacity [`#6041`](https://github.com/rive-app/rive-wasm/issues/6041)

### Commits

- chore: tag 2.4.4 [`8eee059`](https://github.com/rive-app/rive-wasm/commit/8eee059a79e7c5ce1010907970e6844c98383614)
- Add a math::round_up_to_multiple_of&lt;N&gt;() utility [`a210381`](https://github.com/rive-app/rive-wasm/commit/a210381dc854a6477694c8c5d4072efc6cb578e9)
- Clamping color stops. [`eb0e47e`](https://github.com/rive-app/rive-wasm/commit/eb0e47efe83044227613b145cf454f45a8e61268)
- Add a WebGPU mode that uses EXT_shader_pixel_local_storage [`f942f41`](https://github.com/rive-app/rive-wasm/commit/f942f418e89dfea2440736f37c620cccbfefea12)
- update runtime with file asset cdn information [`553ce90`](https://github.com/rive-app/rive-wasm/commit/553ce90e902c990617a7a8279de4f087e71246be)
- Add volume level support and clean up the music player project [`da5a497`](https://github.com/rive-app/rive-wasm/commit/da5a49797d0541771c7f0033bd1547596fc677db)

## [2.4.3](https://github.com/rive-app/rive-wasm/compare/2.4.2...2.4.3) - 2023-09-20

### Commits

- chore: tag 2.4.3 [`136c105`](https://github.com/rive-app/rive-wasm/commit/136c105d8d60a7103f576d5ee464865b073444cf)
- patch: add URL sanitization on open URL events [`c4accb9`](https://github.com/rive-app/rive-wasm/commit/c4accb9657372d1826c051043318ad1d73c0cf00)

## [2.4.2](https://github.com/rive-app/rive-wasm/compare/2.4.1...2.4.2) - 2023-09-19

### Commits

- chore: tag 2.4.2 [`a5aa9f4`](https://github.com/rive-app/rive-wasm/commit/a5aa9f4e9f9cd094de3e09722dacb9b56b29e539)
- Fix issue with timeline events on first frame [`127a7d4`](https://github.com/rive-app/rive-wasm/commit/127a7d49841d3798c8c22eff3f214d40e5250a58)

## [2.4.1](https://github.com/rive-app/rive-wasm/compare/2.4.0...2.4.1) - 2023-09-18

### Commits

- chore: tag 2.4.1 [`e6c9e8e`](https://github.com/rive-app/rive-wasm/commit/e6c9e8ef2b940137f47a8f283d2cb24f73347185)
- patch: specifically add changelog at project root level before releaseit commits [`b62d01e`](https://github.com/rive-app/rive-wasm/commit/b62d01e5993ab23dff945959b2e76cf6821f8732)
- Event fixes [`5284de1`](https://github.com/rive-app/rive-wasm/commit/5284de1237cf0dfbdc58c0309a2f78d2f92c48d6)
- Bump the iOS minimum version to 13 on native builds [`524177f`](https://github.com/rive-app/rive-wasm/commit/524177f70df43c9b38a13b369b28bf3e22ae4218)

## [2.4.0](https://github.com/rive-app/rive-wasm/compare/2.3.1...2.4.0) - 2023-09-12

### Fixed

- Read passed any empty runs when iterating glyphs. [`#5973`](https://github.com/rive-app/rive/issues/5973)

### Commits

- chore: tag 2.4.0 [`68b6d7d`](https://github.com/rive-app/rive-wasm/commit/68b6d7d1442699fee8cd107c50d9dd453255b8eb)
- feature: Add high-level API support for manually subscribing to Rive Events [`3479035`](https://github.com/rive-app/rive-wasm/commit/3479035b161a494b8e55e24cd3ce415e2d8ae7a9)
- add artboards shapes to updates when RenderOpacity has dirt [`28d4378`](https://github.com/rive-app/rive-wasm/commit/28d437832a344c366dbf838be1a28bf4aa1fb74a)
- Don't apply id keyframes when mix value is 0 [`a5f3094`](https://github.com/rive-app/rive-wasm/commit/a5f30946b18fbf6df9ccb24127b552bbcb785480)
- Timeline Events for runtime [`019d8a7`](https://github.com/rive-app/rive-wasm/commit/019d8a7368db6adbabf46a48bbaa71855be49971)

## [2.3.1](https://github.com/rive-app/rive-wasm/compare/2.3.0...2.3.1) - 2023-09-06

### Commits

- chore: tag 2.3.1 [`4e6e933`](https://github.com/rive-app/rive-wasm/commit/4e6e933c398fb646b2eadceca6bac82a2cd1d810)
- Fix a regression in WASM image meshes [`e909f91`](https://github.com/rive-app/rive-wasm/commit/e909f91b410968aff02df157b95f69c3a3c8a180)

## [2.3.0](https://github.com/rive-app/rive-wasm/compare/2.2.2...2.3.0) - 2023-09-01

### Commits

- chore: tag 2.3.0 [`541fd78`](https://github.com/rive-app/rive-wasm/commit/541fd7805d06fd637da1568b32c8dcf9a0a13f8d)
- Fix keepGoing when a work area is used. [`9eb468b`](https://github.com/rive-app/rive-wasm/commit/9eb468b72791b744e560613e78abf946f2cb8b70)
- Make Mat2D constructors constexpr [`d655bb8`](https://github.com/rive-app/rive-wasm/commit/d655bb8602b7ccae0259c0387770d0dcd922d81d)
- Fixed runtime to compile with gcc. [`5ce034d`](https://github.com/rive-app/rive-wasm/commit/5ce034d7a458d1cdc67ca7030790017f86ac8f1b)
- Allow setting text to completely empty. [`28fe4b9`](https://github.com/rive-app/rive-wasm/commit/28fe4b9856a974137743f743f45a66448fd06b59)
- Make RenderBuffer mappable [`9ae1356`](https://github.com/rive-app/rive-wasm/commit/9ae13560779f08698c8548ce01bcb93e463cad4a)
- Add a macro to create bitsets from enums [`282ba71`](https://github.com/rive-app/rive-wasm/commit/282ba715dec31bea36eb8f492e44070871eebc17)
- Add some joystick flag tests. [`56a6d85`](https://github.com/rive-app/rive-wasm/commit/56a6d8512655a7372ffea9e5c3b739d0acd6d57f)
- Delete the copy constructor from Mat2D [`ed0b0d9`](https://github.com/rive-app/rive-wasm/commit/ed0b0d90a555932f9175afc624ceec709ca63082)

## [2.2.2](https://github.com/rive-app/rive-wasm/compare/2.2.1...2.2.2) - 2023-08-26

### Commits

- chore: tag 2.2.2 [`766038d`](https://github.com/rive-app/rive-wasm/commit/766038d5e718535ce5b7ac4a4b0afc777ceabe40)
- Treat all Constraints and ClippingShapes differently than children when propagating collapse [`499bcae`](https://github.com/rive-app/rive-wasm/commit/499bcae1d9b155da928c984ea095443eedbf067d)

## [2.2.1](https://github.com/rive-app/rive-wasm/compare/2.2.0...2.2.1) - 2023-08-25

### Commits

- chore: tag 2.2.1 [`a9100e2`](https://github.com/rive-app/rive-wasm/commit/a9100e2dcb9c9ad48f24eff7b29d01e23a06137f)
- Improve collapse propagation for solo. [`d02fb10`](https://github.com/rive-app/rive-wasm/commit/d02fb1082251b0132632b75517154a0b87faa632)
- early out of advance if we are not going to keep goign [`8db282a`](https://github.com/rive-app/rive-wasm/commit/8db282aa62a45b2052956c14f75ae2d0baaa8aad)
- Don't collapse child constraints of Solos [`91000a1`](https://github.com/rive-app/rive-wasm/commit/91000a1e76c5bda347565717e112cdba823fda1f)
- patch: fix the version for emsdk download [`741e252`](https://github.com/rive-app/rive-wasm/commit/741e25285314c702f05a0e155b34e481a0d25199)
- Fix follow path contention with MetricsPath [`22994d1`](https://github.com/rive-app/rive-wasm/commit/22994d1e8430de1f3c27f44c91cf79c80015982a)
- Events API for WASM [`d93b18a`](https://github.com/rive-app/rive-wasm/commit/d93b18ab1c2cf571d251ff3e4971c9cb978e09c0)
- Choose events to fire on State and Transition start/end. [`079f744`](https://github.com/rive-app/rive-wasm/commit/079f74462b69bdd3f1029c7cf1b2fa2c371cddc3)
- Added a Vello back-end with a custom winit viewer. [`71ee3d0`](https://github.com/rive-app/rive-wasm/commit/71ee3d0fd9218d612c4b1a36ed06339f3d479e6f)

## [2.2.0](https://github.com/rive-app/rive-wasm/compare/2.1.5...2.2.0) - 2023-08-17

### Commits

- chore: tag 2.2.0 [`d1dc3f5`](https://github.com/rive-app/rive-wasm/commit/d1dc3f5f2e820d0e35c605e904ad95789e729d2c)
- feature: wrap renderer in a Proxy to expose Canvas2d context [`780e9a5`](https://github.com/rive-app/rive-wasm/commit/780e9a51ec4b11ffe972e69116d5f51a39618c4d)
- Implement drawImage() in PLS [`d47e6de`](https://github.com/rive-app/rive-wasm/commit/d47e6de06904df35ad2beb90e1b836bdaf95cd89)
- Event triggering [`2d34998`](https://github.com/rive-app/rive-wasm/commit/2d34998c312cc052688cabfa94e3557db9ee0b3c)

## [2.1.5](https://github.com/rive-app/rive-wasm/compare/2.1.4...2.1.5) - 2023-08-14

### Commits

- chore: tag 2.1.5 [`71a0361`](https://github.com/rive-app/rive-wasm/commit/71a0361cc95bafb43f8a930daadb56bd54e714c4)
- Fix issue with nested artboards not updating follow path constraints. [`3f09529`](https://github.com/rive-app/rive-wasm/commit/3f09529e0884d9ed66cee4e84ddeb57affa2a681)

## [2.1.4](https://github.com/rive-app/rive-wasm/compare/2.1.3...2.1.4) - 2023-08-11

### Commits

- chore: tag 2.1.4 [`7d56931`](https://github.com/rive-app/rive-wasm/commit/7d569311de4fa795f7a59ea674b57825962312f2)
- fix: move up one directory before release-it commits and pushes and tags [`bea14ed`](https://github.com/rive-app/rive-wasm/commit/bea14ed0cc8d5afdf6ac80fa8128e0662a7f087b)

## [2.1.3](https://github.com/rive-app/rive-wasm/compare/2.1.2...2.1.3) - 2023-08-10

### Commits

- chore: tag 2.1.3 [`da97468`](https://github.com/rive-app/rive-wasm/commit/da97468136a0f3ef523a48ac5dbfbd0526a56bbf)
- patch: provide a backup source to load WASM from in case unpkg goes down [`1e016e4`](https://github.com/rive-app/rive-wasm/commit/1e016e438f271a74c4f099e70d82fa175fb99490)
- Add rive::math::msb() [`98c7c90`](https://github.com/rive-app/rive-wasm/commit/98c7c903807a951b2e93a42111cbc8456416b78c)
- Add a Bitmap::detachBytes method [`a3576f4`](https://github.com/rive-app/rive-wasm/commit/a3576f4046b90ac04950547a92773dd48af23d9f)
- Letter spacing! [`1310202`](https://github.com/rive-app/rive-wasm/commit/131020261617ee4e4c57b16f0036d0f17deaccca)
- Run editor tests on hosted runner. [`4863d33`](https://github.com/rive-app/rive-wasm/commit/4863d33fc7c7884a837345a536abe9f9bd577395)

## [2.1.2](https://github.com/rive-app/rive-wasm/compare/2.1.1...2.1.2) - 2023-08-05

### Commits

- chore: tag 2.1.2 [`ec3d979`](https://github.com/rive-app/rive-wasm/commit/ec3d979b1fe2ab635aa07a7f04f3de3ec8222c56)
- fix leak in move operator= on SimpleArray [`f5fde28`](https://github.com/rive-app/rive-wasm/commit/f5fde28dc1b553e9683f1e2f24b354c82c605174)
- Make rive_decoders compile on Windows [`bad4e70`](https://github.com/rive-app/rive-wasm/commit/bad4e70461ea592291bdc6b00b3b7f5ce17e5851)

## [2.1.1](https://github.com/rive-app/rive-wasm/compare/2.1.0...2.1.1) - 2023-08-03

### Fixed

- Clipping and baseline [`#5732`](https://github.com/rive-app/rive-wasm/issues/5732)

### Commits

- chore: tag 2.1.1 [`e1fc83e`](https://github.com/rive-app/rive-wasm/commit/e1fc83e9ed3e6291ed4e52793f89c7972b11c647)
- Enable animation for Text Run style prop [`5602552`](https://github.com/rive-app/rive-wasm/commit/5602552cea4c319739594d38587982bda0dcd333)
- Lift tess decoders into a static lib [`88c6213`](https://github.com/rive-app/rive-wasm/commit/88c621336e03a06b119fd648573666b53d153a11)

## [2.1.0](https://github.com/rive-app/rive-wasm/compare/2.0.0...2.1.0) - 2023-07-31

### Commits

- chore: tag 2.1.0 [`24c3146`](https://github.com/rive-app/rive-wasm/commit/24c3146f12b812dad17c30399323a744bccfdc3b)
- Fix crash when no Follow path target specified [`da74f29`](https://github.com/rive-app/rive-wasm/commit/da74f29fef46c490a4410e3a83ece58eb4c41808)
- feature: Adding high-level API for querying a text run from an artboard [`98585ab`](https://github.com/rive-app/rive-wasm/commit/98585ab8b399b6c4998870e6e3325fe9c73aa754)
- Update text render styles when origin changes. [`7b51fa8`](https://github.com/rive-app/rive-wasm/commit/7b51fa82f4743249e1f4d501e88bdfbe60c990af)
- Text fixes [`b486eda`](https://github.com/rive-app/rive-wasm/commit/b486eda45df006f1b11b113b710703961ade59ce)
- Add originX and originY support to images [`cbd2840`](https://github.com/rive-app/rive-wasm/commit/cbd2840591b5680528a36a7befd1530050f02f61)
- Fix text alignment in cpp based runtimes [`1039cba`](https://github.com/rive-app/rive-wasm/commit/1039cbadf75416f1ef3dca36c484ca1b120f3291)
- Replace broken hero image on runtime READMEs [`f8d4ea8`](https://github.com/rive-app/rive-wasm/commit/f8d4ea84311b518dd87d972abb0f2f9061fdc206)
- Build with rive_text from Android Studio [`7e70479`](https://github.com/rive-app/rive-wasm/commit/7e70479d3e418de12c6dd8e994bb42b51786a543)
- update thumbnailer for text [`43ac9de`](https://github.com/rive-app/rive-wasm/commit/43ac9deab30ea2d4b0a4d66b28a841cf9bbe53c6)

## [2.0.0](https://github.com/rive-app/rive-wasm/compare/1.2.4...2.0.0) - 2023-07-26

### Commits

- chore: tag 2.0.0 [`93b51e9`](https://github.com/rive-app/rive-wasm/commit/93b51e9240ad650e651f7c2cdde51869c3ae856d)
- build wasm text! [`41a9102`](https://github.com/rive-app/rive-wasm/commit/41a9102e6d50bb66ec43281d265bef0ccfc7d41d)
- Adding run targeting to text value ranges! [`b9dbd47`](https://github.com/rive-app/rive-wasm/commit/b9dbd475406ebe2e32e21bdb2d9d91fd87d26988)
- Follow path distance support all values & fix scaling issue. [`2d699cf`](https://github.com/rive-app/rive-wasm/commit/2d699cfa8d216d16a0bb39ac584b15f3db12c56d)
- Rive Text for iOS and Android! [`d139aa1`](https://github.com/rive-app/rive-wasm/commit/d139aa18fb6f98b3435a1f750c855d2ccb2ba500)
- Fix small bugs caught by JC (and Alex). [`9eb46a4`](https://github.com/rive-app/rive-wasm/commit/9eb46a4b5a365543bcaa2ba2d4d51d34b08b2fde)

## [1.2.4](https://github.com/rive-app/rive-wasm/compare/1.2.3...1.2.4) - 2023-07-22

### Commits

- chore: tag 1.2.4 [`fbb6b46`](https://github.com/rive-app/rive-wasm/commit/fbb6b4667d27ab41303c9958d81693441d2b1421)
- Add dependencies folder to wasm gitignore [`245afe2`](https://github.com/rive-app/rive-wasm/commit/245afe288b7dd4bb3a9fe1f276cc1c87bd53729f)
- temporarily stripping text capability [`58ca638`](https://github.com/rive-app/rive-wasm/commit/58ca63861baf70da3809e17a6f44be297914448b)
- FollowPathConstraint to extend TransformSpaceConstraint [`3eb2072`](https://github.com/rive-app/rive-wasm/commit/3eb2072daeb0c31a026460887f6ab08b22230b82)
- Fix conflict. [`877a91f`](https://github.com/rive-app/rive-wasm/commit/877a91f30088dce89d82c0de5f78feeee308038d)
- merge conflicts... [`0c46ba0`](https://github.com/rive-app/rive-wasm/commit/0c46ba03a3c95104882827537cea74d7495cf87c)
- Don't use the '-g' buildoption in premake [`c14ddd4`](https://github.com/rive-app/rive-wasm/commit/c14ddd4277b3b01dd42373c3aad94dd9d0bd669f)
- Fixing modifier ranges not updating on the right frame. [`7273e1a`](https://github.com/rive-app/rive-wasm/commit/7273e1a67b1aaf0e599410ffe9aa3b7708d7dcfc)

## [1.2.3](https://github.com/rive-app/rive-wasm/compare/1.2.2...1.2.3) - 2023-07-19

### Commits

- chore: tag 1.2.3 [`b693cd0`](https://github.com/rive-app/rive-wasm/commit/b693cd0d73d1f648c3945ba60ba7b7d616ad1969)
- Deprecating 'unsubscribe' in favor of 'off' in JS API [`b9cb46a`](https://github.com/rive-app/rive-wasm/commit/b9cb46a6580f6f84457e9f8caf003851b9658dd7)

## [1.2.2](https://github.com/rive-app/rive-wasm/compare/1.2.1...1.2.2) - 2023-07-19

### Commits

- chore: tag 1.2.2 [`4240298`](https://github.com/rive-app/rive-wasm/commit/42402983157bf235eaef07e8f53f75bcc1434bda)
- Fix dependency order issues for Follow Path [`2e7add2`](https://github.com/rive-app/rive-wasm/commit/2e7add24620e75a167b45a6ee87539d2464ce028)
- Baseline Origin [`3116f9b`](https://github.com/rive-app/rive-wasm/commit/3116f9bde004250487dde9bb9cc3352454f03b75)
- Add option to quantize time to whole frames of framerate. [`a1394cf`](https://github.com/rive-app/rive-wasm/commit/a1394cf7b3cc36c1065b9d357f1805d9247ce271)
- Follow path should respect constrained component rotation if orient is off [`f9edab7`](https://github.com/rive-app/rive-wasm/commit/f9edab7fe9f4114d3e2131b64cab8fd9b299a487)
- feature: Add onAdvance hook into render loop to report advancing has occurred [`b55e640`](https://github.com/rive-app/rive-wasm/commit/b55e64003761c3ae2047a880a795df00c6d5c9eb)
- Code generator fixes alternative [`60f0a9f`](https://github.com/rive-app/rive-wasm/commit/60f0a9f4d933e4e81906c0525edc0dc0bfede64e)
- Adding target origin to transform constraint. [`0693364`](https://github.com/rive-app/rive-wasm/commit/0693364c6fcad544c97494ef36f43316c4074d08)
- Stop automatically pruning empty segments in RawPath [`7a97a03`](https://github.com/rive-app/rive-wasm/commit/7a97a0318c3105d48fbcd869af8de12b49bad56f)
- Line Height & Paragraph Spacing [`385b582`](https://github.com/rive-app/rive-wasm/commit/385b5822b1d17d9242b4011a88f43ead3276c177)
- Runtime modifiers [`9bb60e9`](https://github.com/rive-app/rive-wasm/commit/9bb60e900f3dcdcef0c8b6314fc3698a316a0c84)
- Get more compiling on MSVC [`17baa4e`](https://github.com/rive-app/rive-wasm/commit/17baa4ea396487ce35040763059cddc655e6a752)
- Swap propertyKeys between follow path and text core defs [`f9ff1c8`](https://github.com/rive-app/rive-wasm/commit/f9ff1c875b1eee3c362259c3f08507e2531cee9c)
- Fix conflicting core key ids and set follow path offset to default false [`52234f0`](https://github.com/rive-app/rive-wasm/commit/52234f0ae0585f494e937406e7a1dad15ddbaf2a)
- Follow Path Constraint (Editor & CPP Runtime) [`7813939`](https://github.com/rive-app/rive-wasm/commit/7813939f692a71ee772bb5e7f97702b51d675c85)
- Adding origin to text. [`11f11e8`](https://github.com/rive-app/rive-wasm/commit/11f11e8a2aca1d271bd0d32f4a176b8a2ac30325)
- Add CMake support for building Android and Catch2 Tests [`0d40a56`](https://github.com/rive-app/rive-wasm/commit/0d40a5656505996d1b190d9f0df87ecd15e73287)
- Increases the margin for the approx call to some of the wangs formula… [`c670345`](https://github.com/rive-app/rive-wasm/commit/c670345e7f76acf44a9f9ee8653abb1fe0eb61cb)
- Runtime ellipsis [`ef7dedf`](https://github.com/rive-app/rive-wasm/commit/ef7dedfee44bc24d5f252cb4e82e11f2b7c0d1e0)
- fix viewer build [`7d2b93d`](https://github.com/rive-app/rive-wasm/commit/7d2b93d80576611e296e570cfbea7597094e6e55)

## [1.2.1](https://github.com/rive-app/rive-wasm/compare/1.2.0...1.2.1) - 2023-06-26

### Commits

- chore: tag 1.2.1 [`22aafe2`](https://github.com/rive-app/rive-wasm/commit/22aafe275d86cbb64ccc0fb8a8c30303c21103d7)
- Feature options on Fonts [`48991fd`](https://github.com/rive-app/rive-wasm/commit/48991fdbd138af9b33944316e818644b05357332)
- docs: update contributing docs [`893b916`](https://github.com/rive-app/rive-wasm/commit/893b91669a4417d8bc3e986732b2cdefabb20300)
- update rive head [`257dc7c`](https://github.com/rive-app/rive-wasm/commit/257dc7ce8fc2e7c14aadbe2b3dc16bb972546513)
- Add rive head file [`9b01be1`](https://github.com/rive-app/rive-wasm/commit/9b01be19e171164d7fd268099d0a8d5da6ed3e01)

## [1.2.0](https://github.com/rive-app/rive-wasm/compare/1.1.10...1.2.0) - 2023-06-09

### Commits

- chore: tag 1.2.0 [`a64baf9`](https://github.com/rive-app/rive-wasm/commit/a64baf97947a69c488c88809ac89738f880f6bda)
- fix: set fetch depth to 0 to grab tags [`ed12c69`](https://github.com/rive-app/rive-wasm/commit/ed12c69e78b66b2c248806357d1c68b6eaccdc3c)
- Feature: Add drawImage API to CanvasRenderer on low-level runtime and fix types [`031424b`](https://github.com/rive-app/rive-wasm/commit/031424b57569af231590c6344683f7c08344b318)

## [1.1.10](https://github.com/rive-app/rive-wasm/compare/1.1.9...1.1.10) - 2023-06-07

### Commits

- chore: tag 1.1.10 [`4b8904b`](https://github.com/rive-app/rive-wasm/commit/4b8904b3d5f3b0610a8a10d0bf4476a5da449f81)
- fix for loop over animatables without changing typescript target [`f44df26`](https://github.com/rive-app/rive-wasm/commit/f44df2685bdca033dcbfd68a209466f13e9a7669)
- Make sure Animator.add() is iterating only on own properties [`9dd2826`](https://github.com/rive-app/rive-wasm/commit/9dd282639d106d8182c51ee10523ad8c7d5f4ddc)
- add back old changelog, add deprecated note [`b0a15a3`](https://github.com/rive-app/rive-wasm/commit/b0a15a36aaa624ff8535787adb5228c109d2ef94)
- docs: add changelog step into release-it workflow [`f1ef10e`](https://github.com/rive-app/rive-wasm/commit/f1ef10eeb31e4c50eea29b3372d14b5348e400c5)

## [1.1.9](https://github.com/rive-app/rive-wasm/compare/1.1.8...1.1.9) - 2023-05-24

### Commits

- chore: tag 1.1.9 [`7d50049`](https://github.com/rive-app/rive-wasm/commit/7d50049924a2a28e209174e859a2d069285a5022)
- patch: bump cpp for further joystick support [`275c81a`](https://github.com/rive-app/rive-wasm/commit/275c81ad46c23918777a747492eb9eced1a23684)

## [1.1.8](https://github.com/rive-app/rive-wasm/compare/1.1.7...1.1.8) - 2023-05-22

### Commits

- chore: tag 1.1.8 [`d19e74f`](https://github.com/rive-app/rive-wasm/commit/d19e74f2250a290ca67148afac7a99433a585522)
- chore: bump rive-cpp for latest joystick updates [`72cf5e4`](https://github.com/rive-app/rive-wasm/commit/72cf5e47cd76f09bbd2b1dd47f95a21ae94ff9c1)

## [1.1.7](https://github.com/rive-app/rive-wasm/compare/1.1.6...1.1.7) - 2023-05-18

### Commits

- chore: tag 1.1.7 [`368bec0`](https://github.com/rive-app/rive-wasm/commit/368bec0ae2888392daf17c642852945a261f8646)
- feature: bump cpp to support joysticks [`5a58786`](https://github.com/rive-app/rive-wasm/commit/5a58786499b42638a42db73bfb680b16111e7f96)

## [1.1.6](https://github.com/rive-app/rive-wasm/compare/1.1.5...1.1.6) - 2023-05-12

### Commits

- chore: tag 1.1.6 [`14477c2`](https://github.com/rive-app/rive-wasm/commit/14477c2d003362f24cb90a68a705d0783137a0f6)
- fix: bump cpp to fix flicker issue [`cd31861`](https://github.com/rive-app/rive-wasm/commit/cd318617f8156d504b2997086bb5cff24ea5ae37)
- Create add_to_project.yml [`16a6fb6`](https://github.com/rive-app/rive-wasm/commit/16a6fb64e06bd2c5e38a96496124aa4d102b78da)

## [1.1.5](https://github.com/rive-app/rive-wasm/compare/1.1.4...1.1.5) - 2023-05-02

### Commits

- chore: tag 1.1.5 [`adb5f90`](https://github.com/rive-app/rive-wasm/commit/adb5f909f02d41aba7adf764b05d6dc4dac6b3a9)
- add test to detect listeners cleaned up on canvas after stop() is called [`ecb71f5`](https://github.com/rive-app/rive-wasm/commit/ecb71f551b2e4894e857d06884001eb14887eff1)
- add tests [`b62ddf0`](https://github.com/rive-app/rive-wasm/commit/b62ddf0c9de752f793b8c31fb5d1539efd764777)
- Ensure Rive listeners are setup when the play() method is called and torn down on stop() [`5cec907`](https://github.com/rive-app/rive-wasm/commit/5cec907e21bbc9c0aef4e8f43e98566299ca8d37)

## [1.1.4](https://github.com/rive-app/rive-wasm/compare/1.1.3...1.1.4) - 2023-04-20

### Commits

- chore: tag 1.1.4 [`43f9186`](https://github.com/rive-app/rive-wasm/commit/43f9186e73c42364f0198c16e895662d25b2cfd2)
- feature: Add high-level check if a state machine has listeners [`8f3ffa4`](https://github.com/rive-app/rive-wasm/commit/8f3ffa4f9de1dbb027d327919cb50bf3380c2fcd)
- feature: Add Rive parameter to disable listeners from being setup on the canvas [`3b2419e`](https://github.com/rive-app/rive-wasm/commit/3b2419ea3d96cc4865a4e01ec1ec8e31376f15f0)

## [1.1.3](https://github.com/rive-app/rive-wasm/compare/1.1.2...1.1.3) - 2023-04-14

### Commits

- chore: tag 1.1.3 [`6275ebe`](https://github.com/rive-app/rive-wasm/commit/6275ebe14500f9c82837170f44314193763b0f34)
- fix: bump cpp for path composer patch [`6f8f435`](https://github.com/rive-app/rive-wasm/commit/6f8f435617516f4c1e519f4433ea72b2a47f6bcc)

## [1.1.2](https://github.com/rive-app/rive-wasm/compare/1.1.1...1.1.2) - 2023-04-12

### Commits

- chore: tag 1.1.2 [`9ca2629`](https://github.com/rive-app/rive-wasm/commit/9ca2629b4104c8dd19064a9f3941403cbdf59447)
- fix: bump cpp for solo fix [`413c38e`](https://github.com/rive-app/rive-wasm/commit/413c38ea8a2340eecac40dade2c60cf242978612)

## [1.1.1](https://github.com/rive-app/rive-wasm/compare/1.1.0...1.1.1) - 2023-04-06

### Commits

- chore: tag 1.1.1 [`1df4d3d`](https://github.com/rive-app/rive-wasm/commit/1df4d3d974c3abb1ec34cb686972fb200452420e)
- patch: bump cpp dependency for direct blend state changes [`7a0e13f`](https://github.com/rive-app/rive-wasm/commit/7a0e13ffbf386d20cc5fa78389994195e7b3a4f0)
