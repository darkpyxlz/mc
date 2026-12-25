--!strict
-- Small helpers for making parts and colours.

local Parts = {}

local colors: { [number]: Color3 } = {}

-- 0xFF8800 -> Color3
function Parts.rgb(hex: number): Color3
	local color = colors[hex]
	if not color then
		color = Color3.fromRGB(hex // 65536 % 256, hex // 256 % 256, hex % 256)
		colors[hex] = color
	end
	return color
end

function Parts.mix(a: number, b: number, t: number): Color3
	return Parts.rgb(a):Lerp(Parts.rgb(b), t)
end

local MATERIAL: { [string]: Enum.Material } = {}
function Parts.material(name: string): Enum.Material
	local material = MATERIAL[name]
	if not material then
		material = (Enum.Material :: any)[name]
		MATERIAL[name] = material
	end
	return material
end

export type Options = { material: string?, transparency: number?, solid: boolean?, shadow: boolean?, name: string? }

-- shape: "Block", "Ball", "Cylinder" (lying along X), "Wedge" or "CornerWedge"
function Parts.make(parent: Instance?, shape: string, size: Vector3, cf: CFrame, color: Color3, options: Options?): Part
	local o: Options = options or {}
	local part = Instance.new("Part")
	if shape ~= "Block" then
		part.Shape = (Enum.PartType :: any)[shape]
	end
	part.Anchored = true
	part.CanCollide = o.solid == true
	part.CanTouch = false
	part.CanQuery = false
	part.CastShadow = o.shadow == true
	part.TopSurface = Enum.SurfaceType.Smooth
	part.BottomSurface = Enum.SurfaceType.Smooth
	part.Material = Parts.material(o.material or "SmoothPlastic")
	part.Color = color
	part.Transparency = o.transparency or 0
	part.Size = size
	part.CFrame = cf
	if o.name then
		part.Name = o.name
	end
	part.Parent = parent
	return part
end

Parts.UP = CFrame.Angles(0, 0, math.pi / 2) -- stands a cylinder upright

-- an upright cylinder
function Parts.disc(parent: Instance?, width: number, height: number, cf: CFrame, color: Color3, options: Options?): Part
	return Parts.make(parent, "Cylinder", Vector3.new(height, width, width), cf * Parts.UP, color, options)
end

function Parts.attachment(parent: BasePart, position: Vector3?): Attachment
	local attachment = Instance.new("Attachment")
	if position then
		attachment.Position = position
	end
	attachment.Parent = parent
	return attachment
end

return Parts
