local Items = require("@game/ReplicatedStorage/Shared/Items")
local Recipes = require("@game/ReplicatedStorage/Shared/Recipes")
-- ore cost (pieces of raw solid) per item
local memo = {}
local function ore(id)
  if memo[id] then return memo[id] end
  local it = Items.byId[id]
  if it.raw then return it.fluid and 0.02 or 1 end
  local r = Recipes.byId[id]
  local s = 0
  for i,n in r.input do s += ore(i)*n end
  s /= r.output[id]
  memo[id]=s
  return s
end
for _, r in Recipes.list do
  local cost=0 local parts={}
  for i,n in r.input do cost += Items.byId[i].price*n table.insert(parts, n.." "..i) end
  local val = Items.byId[r.main].price*r.output[r.main]
  print(string.format("%-15s %-14s t=%-3d price %-9s  +%.1f/s  ore %.2f  $/ore %.1f   <- %s", r.id, r.machine, r.time, tostring(Items.byId[r.main].price), (val-cost)/r.time, ore(r.main), Items.byId[r.main].price/ore(r.main), table.concat(parts,", ")))
end
print(#Items.list, "items", #Recipes.list, "recipes")
