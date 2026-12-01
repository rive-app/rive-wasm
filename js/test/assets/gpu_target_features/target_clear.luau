-- gpu-target-features: reads the GPU features in init, then clears Rive's own
-- render target (context:gpuTarget()) to green every frame. Green means both
-- worked; nothing drawn means init failed or the host hid the target.
type TargetClear = {
    target: GPUTarget?,
    ok: boolean,
}

local function init(self: TargetClear, context: Context): boolean
    self.ok = context:features().maxTextureSize2D > 0
    self.target = context:gpuTarget()
    return true
end

local function advance(self: TargetClear, seconds: number): boolean
    local target = self.target
    if self.ok and target ~= nil and target.view ~= nil then
        local pass = target:beginRenderPass({
            color = { { loadOp = 'clear', storeOp = 'store', clearColor = { 0, 0.8, 0.2, 1 } } },
        })
        pass:finish()
    end
    return true
end

local function draw(self: TargetClear, renderer: Renderer) end

return function(): Node<TargetClear>
    return { target = nil, ok = false, init = init, advance = advance, draw = draw }
end
