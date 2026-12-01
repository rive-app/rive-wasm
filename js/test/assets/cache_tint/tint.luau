-- cache-tint: draws two copies of a white square artboard under a green
-- colour modulation, one plain and one cached as a bitmap. Both must be green.
type Tint = {
    plain: Input<Artboard<nil>>,
    cached: Input<Artboard<nil>>,
    plainInstance: Artboard<nil>?,
    cachedInstance: Artboard<nil>?,
}

local function init(self: Tint, context: Context): boolean
    self.plainInstance = self.plain:instance()
    self.cachedInstance = self.cached:instance()
    -- Lay out before the first draw, which can come before any advance.
    if self.plainInstance then
        self.plainInstance:advance(0)
    end
    if self.cachedInstance then
        self.cachedInstance:advance(0)
    end
    return true
end

-- Instances lay out and compute world transforms on advance.
local function advance(self: Tint, seconds: number): boolean
    if self.plainInstance then
        self.plainInstance:advance(seconds)
    end
    if self.cachedInstance then
        self.cachedInstance:advance(seconds)
    end
    return false
end

local function draw(self: Tint, renderer: Renderer)
    renderer:save()
    renderer:modulateColor(Color.rgba(0, 255, 0, 255))
    local plain = self.plainInstance
    if plain then
        renderer:save()
        renderer:transform(Mat2D.withTranslation(20, 20))
        plain:draw(renderer)
        renderer:restore()
    end
    local cached = self.cachedInstance
    if cached then
        renderer:save()
        renderer:transform(Mat2D.withTranslation(120, 20))
        cached:draw(renderer)
        renderer:restore()
    end
    renderer:restore()
end

return function(): Node<Tint>
    return {
        plain = late(),
        cached = late(),
        plainInstance = nil,
        cachedInstance = nil,
        init = init,
        advance = advance,
        draw = draw,
    }
end
