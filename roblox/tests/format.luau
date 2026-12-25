local F = require("@game/ReplicatedStorage/Shared/Format")
local cases = { {0,"0"},{5,"5"},{2.5,"2.5"},{999,"999"},{1234,"1,234"},{9999,"9,999"},{10000,"10.0K"},{56789,"56.7K"},{999999,"999K"},{1e6,"1.00M"},{3.2e9,"3.20B"},{-1500,"-1,500"},{1.5e15,"1.50Qa"},{1e36,"1.00aa"},{4.5e40,"45.0ab"},{2e114,"2.00ba"},{1e300,"1.00dk"},{0.1,"0.1"},{1e3,"1,000"} }
for _, c in cases do local got = F.short(c[1]) if got ~= c[2] then error(`short({c[1]}) = {got}, wanted {c[2]}`) end end
assert(F.time(75) == "1:15") assert(F.time(3700) == "1h 01m") assert(F.commas(1234567) == "1,234,567")
print("format ok")
