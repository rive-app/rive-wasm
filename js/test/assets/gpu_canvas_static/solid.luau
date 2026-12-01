-- gpu-canvas-static: GPU canvas cleared to one fixed orange every frame, so the
-- picture never changes while advance() keeps the GPU canvas recording.
type Solid = {
    canvas: GPUCanvas?,
}

local SIZE = 160

local function init(self: Solid, context: Context): boolean
    if self.canvas == nil then
        self.canvas = context:gpuCanvas({ width = SIZE, height = SIZE })
    end
    return true
end

local function advance(self: Solid, seconds: number): boolean
    local canvas = self.canvas
    if canvas ~= nil then
        local pass = canvas:beginRenderPass({
            color = { { loadOp = 'clear', storeOp = 'store', clearColor = { 0.9, 0.3, 0.1, 1 } } },
        })
        pass:finish()
    end
    return true
end

local function draw(self: Solid, renderer: Renderer)
    local canvas = self.canvas
    if canvas == nil then
        return
    end
    renderer:drawImage(canvas.image, ImageSampler('clamp', 'clamp', 'nearest'), 'srcOver', 1)
end

return function(): Node<Solid>
    return { canvas = nil, init = init, advance = advance, draw = draw }
end
