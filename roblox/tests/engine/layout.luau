--!nocheck
-- Works out where GUI objects end up on the screen, following Roblox's rules for the features
-- this game uses: sizes and positions, scaling, padding, lists, grids, automatic sizes,
-- scrolling and text. Letter widths come from fonts.json.
local fs = require("@lune/fs")
local roblox = require("@lune/roblox")
local serde = require("@lune/serde")

local V2 = roblox.Vector2
local Layout = {}

local FONTS = serde.decode("json", fs.readFile("tests/engine/fonts.json"))
-- Gotham itself is not measured here. It is this much wider than the open font Montserrat.
local FAMILY = {
	FredokaOne = { FONTS.FredokaOne, 1 },
	Gotham = { FONTS.Montserrat, 1.085 },
	GothamMedium = { FONTS.Montserrat, 1.085 },
	GothamBold = { FONTS.MontserratBold, 1.06 },
	GothamBlack = { FONTS.MontserratBold, 1.13 },
}
for _, row in FAMILY do
	row.line = (row[1].ascent + row[1].descent + row[1].gap) / 1000
end

-- Text ---------------------------------------------------------------------------------

-- the width of a text on one line. TextSize is the height of a line, so letters are smaller.
local function widthOf(text, font, size)
	local family = FAMILY[font] or FAMILY.GothamMedium
	local widths = family[1].widths
	local em = size / family.line
	local total = 0
	local joined = false
	for _, code in utf8.codes(text) do
		if code >= 32 and code < 127 then
			total += widths[code - 31] / 1000 * family[2]
		elseif code == 0x200D then
			joined = true
			continue
		elseif code == 0xFE0F or (code >= 0x1F3FB and code <= 0x1F3FF) or joined then
			-- part of the emoji before it
		elseif code >= 0x2190 then
			total += 1.18 -- emoji
		else
			total += 0.6
		end
		joined = false
	end
	return total * em
end
Layout.widthOf = widthOf

-- width, height and lines of a text that may wrap
local function measure(text, font, size, room)
	local widest, lines = 0, {}
	for _, paragraph in string.split(text, "\n") do
		local full = widthOf(paragraph, font, size)
		if not room or full <= room + 0.5 then
			table.insert(lines, paragraph)
			widest = math.max(widest, full)
		else
			local line = ""
			for _, word in string.split(paragraph, " ") do
				local try = if line == "" then word else line .. " " .. word
				if line ~= "" and widthOf(try, font, size) > room + 0.5 then
					table.insert(lines, line)
					widest = math.max(widest, widthOf(line, font, size))
					line = word
				else
					line = try
				end
			end
			table.insert(lines, line)
			widest = math.max(widest, widthOf(line, font, size))
		end
	end
	return widest, #lines * size, lines
end

-- Solving ----------------------------------------------------------------------------------

function Layout.make(data)
	local solver = {}

	local function get(d, key)
		local v = d.props[key]
		if v == nil then
			local info = d.class.props[key]
			return if info then info.default else nil
		end
		return v
	end

	-- the helper objects inside a GUI object
	local function helpers(d)
		local h = {}
		for _, child in d.children do
			local c = data(child)
			local name = c.class.name
			if name == "UIScale" then
				h.scale = c
			elseif name == "UIPadding" then
				h.pad = c
			elseif name == "UIListLayout" then
				h.list = c
			elseif name == "UIGridLayout" then
				h.grid = c
			elseif name == "UITextSizeConstraint" then
				h.textLimit = c
			elseif name == "UIAspectRatioConstraint" then
				h.aspect = c
			elseif name == "UISizeConstraint" then
				h.limits = c
			end
		end
		return h
	end

	local function visibleChildren(d)
		local list = {}
		for i, child in d.children do
			local c = data(child)
			if c.class.isA.GuiObject and get(c, "Visible") ~= false then
				table.insert(list, { c, get(c, "LayoutOrder") or 0, i })
			end
		end
		return list
	end

	local isText = { TextLabel = true, TextButton = true, TextBox = true }

	local place

	-- size of an object in pixels. pw, ph = room in the parent, s = scale of everything above.
	local function sizeOf(d, pw, ph, s)
		local h = helpers(d)
		local k = if h.scale then get(h.scale, "Scale") else 1
		local size = get(d, "Size")
		local w = (size.X.Scale * pw + size.X.Offset * s) * k
		local t = (size.Y.Scale * ph + size.Y.Offset * s) * k
		if h.limits then
			local low, high = get(h.limits, "MinSize"), get(h.limits, "MaxSize")
			w, t = math.clamp(w, low.X * s, math.max(low.X * s, high.X * s)), math.clamp(t, low.Y * s, math.max(low.Y * s, high.Y * s))
		end
		if h.aspect then
			local ratio = get(h.aspect, "AspectRatio")
			w, t = math.min(w, t * ratio), math.min(t, w / ratio)
		end
		local own = s * k
		local auto = get(d, "AutomaticSize")
		if auto and auto.Name ~= "None" then
			local padX, padY = 0, 0
			if h.pad then
				padX = (get(h.pad, "PaddingLeft").Offset + get(h.pad, "PaddingRight").Offset) * own
				padY = (get(h.pad, "PaddingTop").Offset + get(h.pad, "PaddingBottom").Offset) * own
			end
			local growX, growY = auto.Name == "X" or auto.Name == "XY", auto.Name == "Y" or auto.Name == "XY"
			local cw, ch = 0, 0
			if isText[d.class.name] then
				local wrap = get(d, "TextWrapped")
				local room = if wrap and not growX then w - padX else nil
				cw, ch = measure(get(d, "Text") or "", (get(d, "Font") or { Name = "" }).Name, (get(d, "TextSize") or 8) * own, room)
			end
			local iw, ih = place(d, h, 0, 0, w, t, own, false)
			cw, ch = math.max(cw, iw), math.max(ch, ih)
			if growX then
				w = math.max(w, cw + padX)
			end
			if growY then
				t = math.max(t, ch + padY)
			end
		end
		return w, t, own, h
	end

	local solve

	-- Places the children of d in the box x, y, w, t. Returns how much room they need.
	-- final = false only measures.
	place = function(d, h, x, y, w, t, s, final)
		if h.pad then
			local left = get(h.pad, "PaddingLeft").Scale * w + get(h.pad, "PaddingLeft").Offset * s
			local right = get(h.pad, "PaddingRight").Scale * w + get(h.pad, "PaddingRight").Offset * s
			local top = get(h.pad, "PaddingTop").Scale * t + get(h.pad, "PaddingTop").Offset * s
			local bottom = get(h.pad, "PaddingBottom").Scale * t + get(h.pad, "PaddingBottom").Offset * s
			x, y, w, t = x + left, y + top, w - left - right, t - top - bottom
		end
		local list = visibleChildren(d)
		if #list == 0 then
			return 0, 0
		end
		local layout = h.list or h.grid
		if layout then
			if get(layout, "SortOrder").Name == "Name" then
				table.sort(list, function(a, b)
					return if a[1].name == b[1].name then a[3] < b[3] else a[1].name < b[1].name
				end)
			else
				table.sort(list, function(a, b)
					return if a[2] == b[2] then a[3] < b[3] else a[2] < b[2]
				end)
			end
		end
		local ALIGN = { Left = 0, Center = 0.5, Right = 1, Top = 0, Bottom = 1 }
		if h.list then
			local across = get(h.list, "FillDirection").Name == "Horizontal"
			local gap = get(h.list, "Padding")
			local ax, ay = ALIGN[get(h.list, "HorizontalAlignment").Name], ALIGN[get(h.list, "VerticalAlignment").Name]
			local space = gap.Scale * (if across then w else t) + gap.Offset * s
			local lines = { { size = 0, thick = 0 } }
			for _, row in list do
				local cw, ch, own, ch2 = sizeOf(row[1], w, t, s)
				local main, thick = if across then cw else ch, if across then ch else cw
				local line = lines[#lines]
				if get(h.list, "Wraps") and #line > 0 and line.size + space + main > (if across then w else t) + 0.5 then
					line = { size = 0, thick = 0 }
					table.insert(lines, line)
				end
				line.size += main + (if #line > 0 then space else 0)
				line.thick = math.max(line.thick, thick)
				table.insert(line, { row[1], cw, ch, own, ch2 })
			end
			local total, longest = (#lines - 1) * space, 0
			for _, line in lines do
				total += line.thick
				longest = math.max(longest, line.size)
			end
			if final then
				local cross = if across then y + (t - total) * ay else x + (w - total) * ax
				for _, line in lines do
					local at = if across then x + (w - line.size) * ax else y + (t - line.size) * ay
					for _, item in ipairs(line) do
						local cw, ch = item[2], item[3]
						if across then
							solve(item[1], at, cross + (line.thick - ch) * ay, cw, ch, item[4], item[5])
							at += cw + space
						else
							solve(item[1], cross + (line.thick - cw) * ax, at, cw, ch, item[4], item[5])
							at += ch + space
						end
					end
					cross += line.thick + space
				end
			end
			return if across then longest else total, if across then total else longest
		elseif h.grid then
			local cell, gap = get(h.grid, "CellSize"), get(h.grid, "CellPadding")
			local cw, ch = cell.X.Scale * w + cell.X.Offset * s, cell.Y.Scale * t + cell.Y.Offset * s
			local gx, gy = gap.X.Scale * w + gap.X.Offset * s, gap.Y.Scale * t + gap.Y.Offset * s
			local columns = math.max(1, math.floor((w + gx + 0.5) / (cw + gx)))
			local most = get(h.grid, "FillDirectionMaxCells")
			if most and most > 0 then
				columns = math.min(columns, most)
			end
			local rows = math.ceil(#list / columns)
			if final then
				local ax = ALIGN[get(h.grid, "HorizontalAlignment").Name]
				local ay = ALIGN[get(h.grid, "VerticalAlignment").Name]
				local high = rows * ch + (rows - 1) * gy
				for i, row in list do
					local r, c = (i - 1) // columns, (i - 1) % columns
					local inRow = math.min(columns, #list - r * columns)
					local wide = inRow * cw + (inRow - 1) * gx
					local hh = helpers(row[1])
					local k = if hh.scale then get(hh.scale, "Scale") else 1
					solve(row[1], x + (w - wide) * ax + c * (cw + gx), y + (t - high) * ay + r * (ch + gy), cw, ch, s * k, hh)
				end
			end
			return math.min(#list, columns) * (cw + gx) - gx, rows * (ch + gy) - gy
		end
		local right, bottom = 0, 0
		for _, row in list do
			local c = row[1]
			local cw, ch, own, hh = sizeOf(c, w, t, s)
			local pos, anchor = get(c, "Position"), get(c, "AnchorPoint")
			local cx = pos.X.Scale * w + pos.X.Offset * s - anchor.X * cw
			local cy = pos.Y.Scale * t + pos.Y.Offset * s - anchor.Y * ch
			right, bottom = math.max(right, cx + cw), math.max(bottom, cy + ch)
			if final then
				solve(c, x + cx, y + cy, cw, ch, own, hh)
			end
		end
		return right, bottom
	end

	solve = function(d, x, y, w, t, s, h)
		local rect = { x = x, y = y, w = w, h = t, s = s }
		d.rect = rect
		d.solved = solver.round
		if isText[d.class.name] then
			local font = (get(d, "Font") or { Name = "" }).Name
			local size = (get(d, "TextSize") or 8) * s
			local text = get(d, "Text") or ""
			if get(d, "RichText") then
				text = string.gsub(text, "<[^<>]+>", "") -- the tags take no room (their colors are not drawn)
			end
			if text == "" and d.class.name == "TextBox" then
				text = get(d, "PlaceholderText") or ""
			end
			local left, top, right, bottom = 0, 0, 0, 0
			if h.pad then
				left, right = get(h.pad, "PaddingLeft").Offset * s, get(h.pad, "PaddingRight").Offset * s
				top, bottom = get(h.pad, "PaddingTop").Offset * s, get(h.pad, "PaddingBottom").Offset * s
			end
			local rw, rh = w - left - right, t - top - bottom
			local wrap = get(d, "TextWrapped")
			if get(d, "TextScaled") then
				local limit = if h.textLimit then get(h.textLimit, "MaxTextSize") * s else 100 * s
				size = math.min(limit, rh)
				while size > 3 do
					local tw, th = measure(text, font, size, rw)
					if tw <= rw + 0.5 and th <= rh + 0.5 then
						break
					end
					size -= 0.5
				end
				wrap = true
			end
			local tw, th, lines = measure(text, font, size, if wrap then rw else nil)
			rect.text = { size = size, w = tw, h = th, lines = lines, x = x + left, y = y + top, rw = rw, rh = rh, font = font }
		end
		if d.class.name == "ScrollingFrame" then
			local canvas = get(d, "CanvasSize")
			local bar = get(d, "ScrollBarThickness") or 12
			local auto = (get(d, "AutomaticCanvasSize") or { Name = "None" }).Name
			local cw, ch = canvas.X.Scale * w + canvas.X.Offset * s, canvas.Y.Scale * t + canvas.Y.Offset * s
			local across = (get(d, "ScrollingDirection") or { Name = "XY" }).Name
			local iw = w
			for _ = 1, 2 do
				local nw, nh = place(d, h, 0, 0, iw, t, s, false)
				local padX, padY = 0, 0
				if h.pad then
					padX = (get(h.pad, "PaddingLeft").Offset + get(h.pad, "PaddingRight").Offset) * s
					padY = (get(h.pad, "PaddingTop").Offset + get(h.pad, "PaddingBottom").Offset) * s
				end
				if auto == "Y" or auto == "XY" then
					ch = math.max(ch, nh + padY)
				end
				if auto == "X" or auto == "XY" then
					cw = math.max(cw, nw + padX)
				end
				if ch > t + 0.5 and across ~= "X" and (get(d, "VerticalScrollBarInset") or { Name = "None" }).Name ~= "None" then
					iw = w - bar
				end
			end
			rect.canvasW, rect.canvasH = math.max(cw, iw), math.max(ch, t)
			rect.windowW = iw
			local at = get(d, "CanvasPosition")
			local px = math.clamp(at.X, 0, math.max(0, rect.canvasW - iw))
			local py = math.clamp(at.Y, 0, math.max(0, rect.canvasH - t))
			rect.scrollX, rect.scrollY = px, py
			place(d, h, x - px, y - py, if across == "Y" then iw else rect.canvasW, math.max(ch, t), s, true)
			return
		end
		place(d, h, x, y, w, t, s, true)
	end

	solver.round = 0

	-- Lays out a whole ScreenGui (or any other gui, when a size is given).
	function solver.run(gui, x, y, w, h)
		solver.round += 1
		local d = data(gui)
		d.rect = { x = x, y = y, w = w, h = h, s = 1 }
		d.solved = solver.round
		place(d, helpers(d), x, y, w, h, 1, true)
	end

	solver.get = get
	solver.measure = measure
	solver.helpers = helpers
	return solver
end

return Layout
