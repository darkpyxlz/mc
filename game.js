(()=>{var tt=["ULV","LV","MV","HV","EV","IV","LuV","ZPM","UV","UHV","UEV","UIV","UXV","OpV","MAX"],Un=tt.length,Dp=Object.fromEntries(tt.map((n,e)=>[n,e])),Rt=tt.map((n,e)=>8*4**e),Nt=["#8c8c8c","#d0d0d0","#55d6e0","#f2a93b","#b06ae0","#5070f0","#ee82ee","#ff5555","#2ac0c0","#c03030","#60e060","#30a030","#f0e640","#6080ff","#ff4040"],tc=n=>tt[n].toLowerCase();function De(n){let e=Math.abs(n);return e>=1e12?(n/1e12).toFixed(e>=1e13?0:1)+"T":e>=1e9?(n/1e9).toFixed(e>=1e10?0:1)+"G":e>=1e6?(n/1e6).toFixed(e>=1e7?0:1)+"M":e>=1e4?(n/1e3).toFixed(0)+"k":e>=1e3?(n/1e3).toFixed(1)+"k":String(Math.round(n))}var Re={};function ut(n,e,t,i,s={}){if(Re[n])throw new Error("duplicate item "+n);Re[n]={id:n,name:e,color:t,shape:i,...s}}var ba=[{id:"coal",name:"Coal",color:"#2e2e34",shape:"lump",tex:"ore",dist:0,w:10},{id:"iron_ore",name:"Iron Ore",color:"#d8a88a",shape:"ore",tex:"ore",dist:0,w:10},{id:"copper_ore",name:"Copper Ore",color:"#e5813e",shape:"ore",tex:"ore",dist:0,w:9},{id:"tin_ore",name:"Cassiterite",color:"#e8ecf4",shape:"ore",tex:"ore",dist:0,w:7},{id:"sand",name:"Sand",color:"#e6d59a",shape:"block",tex:"sand",dist:0,w:6},{id:"redstone_ore",name:"Redstone Ore",color:"#e02a2a",shape:"ore",tex:"ore",dist:0,w:5},{id:"rubber_log",name:"Rubber Log",color:"#7a5a35",shape:"block",tex:"log",dist:0,w:5},{id:"water",name:"Water",color:"#3a78e0",shape:"drop",tex:"water",dist:0,w:4,fluid:!0},{id:"salt_ore",name:"Rock Salt",color:"#f4f0ea",shape:"ore",tex:"ore",dist:24,w:5},{id:"galena_ore",name:"Galena",color:"#8a7fb0",shape:"ore",tex:"ore",dist:24,w:4},{id:"bauxite_ore",name:"Bauxite",color:"#c8603a",shape:"ore",tex:"ore",dist:24,w:6},{id:"pentlandite_ore",name:"Pentlandite",color:"#c8b45a",shape:"ore",tex:"ore",dist:30,w:5},{id:"chromite_ore",name:"Chromite",color:"#7a3a4a",shape:"ore",tex:"ore",dist:30,w:5},{id:"gold_ore",name:"Gold Ore",color:"#f8d838",shape:"ore",tex:"ore",dist:30,w:4},{id:"crude_oil",name:"Crude Oil",color:"#1c1a22",shape:"drop",tex:"oil",dist:30,w:5,fluid:!0},{id:"rutile_ore",name:"Rutile",color:"#c07048",shape:"ore",tex:"ore",dist:55,w:5},{id:"scheelite_ore",name:"Scheelite",color:"#e0c08a",shape:"ore",tex:"ore",dist:55,w:4},{id:"monazite_ore",name:"Monazite",color:"#4f9a62",shape:"ore",tex:"ore",dist:55,w:4},{id:"sheldonite_ore",name:"Sheldonite",color:"#e4e4b4",shape:"ore",tex:"ore",dist:85,w:4},{id:"uraninite_ore",name:"Uraninite",color:"#40c040",shape:"ore",tex:"ore",dist:85,w:3},{id:"vanadium_magnetite_ore",name:"Vanadium Magnetite",color:"#40406a",shape:"ore",tex:"ore",dist:85,w:3},{id:"barite_ore",name:"Barite",color:"#ece8d8",shape:"ore",tex:"ore",dist:85,w:3},{id:"naquadah_ore",name:"Naquadah Ore",color:"#1e5a2a",shape:"ore",tex:"ore",dist:120,w:3}],Ny=Object.fromEntries(ba.map(n=>[n.id,n]));for(let n of ba)ut(n.id,n.name,n.color,n.shape,{tex:n.tex,resource:!0,fluid:!!n.fluid});var Np={dust:n=>`${n} Dust`,ingot:n=>`${n} Ingot`,hot:n=>`Hot ${n} Ingot`,plate:n=>`${n} Plate`,rod:n=>`${n} Rod`,magnet:n=>`Magnetic ${n} Rod`,wire:n=>`${n} Wire`,cable:n=>`${n} Cable`},tn={};function Ue(n,e,t,i){tn[n]={id:n,name:e,color:t};for(let s of i)ut(`${n}_${s}`,Np[s](e),t,s,{mat:n})}Ue("iron","Iron","#cfcfd8",["dust","ingot","plate","rod","magnet"]);Ue("copper","Copper","#ec8a44",["dust","ingot","plate","wire","cable"]);Ue("tin","Tin","#eceff6",["dust","ingot","wire","cable"]);Ue("bronze","Bronze","#e0a444",["ingot","plate"]);Ue("red_alloy","Red Alloy","#d83434",["ingot","wire"]);Ue("steel","Steel","#8a909c",["dust","ingot","plate","rod","magnet"]);Ue("lead","Lead","#7a70a0",["dust","ingot","plate"]);Ue("gold","Gold","#fad43c",["dust","ingot","plate","wire","cable"]);Ue("nickel","Nickel","#d2d2a0",["dust"]);Ue("chrome","Chrome","#f0d4e6",["dust"]);Ue("cupronickel","Cupronickel","#e3b07a",["ingot","wire"]);Ue("kanthal","Kanthal","#c8d8a0",["dust","ingot","wire"]);Ue("nichrome","Nichrome","#dcc8dc",["dust","ingot","wire"]);Ue("aluminium","Aluminium","#a8d8f8",["dust","ingot","plate","rod","wire","cable"]);Ue("stainless_steel","Stainless Steel","#d4dcec",["dust","ingot","plate","rod"]);Ue("titanium","Titanium","#dcaee6",["hot","ingot","plate","rod"]);Ue("neodymium","Neodymium","#a2a2b2",["dust","ingot","rod","magnet"]);Ue("samarium","Samarium","#dada98",["dust","ingot","rod","magnet"]);Ue("tungsten","Tungsten","#45454f",["dust"]);Ue("tungstensteel","Tungstensteel","#5c5c84",["dust","hot","ingot","plate","rod","wire"]);Ue("platinum","Platinum","#f4f4cc",["dust","ingot","plate","wire","cable"]);Ue("palladium","Palladium","#c8c8a8",["dust"]);Ue("rhodium","Rhodium","#eabccc",["dust"]);Ue("iridium","Iridium","#eeeefa",["dust","ingot","wire","cable"]);Ue("rhodium_plated_palladium","Rhodium-Plated Palladium","#e6aac6",["dust","hot","ingot","plate","rod"]);Ue("naquadah","Naquadah","#2f5236",["dust"]);Ue("enriched_naquadah","Enriched Naquadah","#3e8a4a",["dust"]);Ue("naquadria","Naquadria","#1c2e1c",["dust"]);Ue("naquadah_alloy","Naquadah Alloy","#2c402e",["dust","hot","ingot","plate","rod","wire"]);Ue("vanadium","Vanadium","#62627a",["dust"]);Ue("gallium","Gallium","#dce4f4",["dust"]);Ue("vanadium_gallium","Vanadium-Gallium","#8484a8",["dust","hot","ingot","wire","cable"]);Ue("darmstadtium","Darmstadtium","#c8a454",["dust","hot","ingot","plate","rod","wire"]);Ue("yttrium","Yttrium","#cedece",["dust"]);Ue("barium","Barium","#acacbc",["dust"]);Ue("ybco","Yttrium Barium Cuprate","#8a668a",["dust","hot","ingot","wire","cable"]);Ue("europium","Europium","#eca6c6",["dust","ingot","wire","cable"]);Ue("plutonium","Plutonium","#f44a4a",["dust"]);Ue("americium","Americium","#cebef6",["dust"]);Ue("neutronium","Neutronium","#f4f4f4",["dust","hot","ingot","plate","rod","wire","cable"]);Ue("stellarium","Stellarium","#ffd860",["ingot","plate","rod","wire","cable"]);Ue("cosmium","Cosmium","#7a58f0",["ingot","plate","rod","wire","cable"]);Ue("chronium","Chronium","#44e6d6",["ingot","plate","rod","wire","cable"]);Ue("aetherium","Aetherium","#f2a6ff",["ingot","plate","rod","wire","cable"]);Ue("omnium","Omnium","#fffaf0",["ingot","plate","rod"]);var bt=(n,e,t)=>ut(n,e,t,"dust");bt("coal_dust","Coal Dust","#2a2a2e");bt("redstone","Redstone","#e82e2e");bt("wood_pulp","Wood Pulp","#b48a52");bt("raw_rubber","Raw Rubber Dust","#e8da8e");bt("salt_dust","Salt","#f4f4f0");bt("sodium_dust","Sodium Dust","#c8d0f8");bt("silicon_dust","Silicon Dust","#5a5a6e");bt("galena_dust","Galena Dust","#8a7fb0");bt("bauxite_dust","Bauxite Dust","#c8603a");bt("pentlandite_dust","Pentlandite Dust","#c8b45a");bt("chromite_dust","Chromite Dust","#7a3a4a");bt("rutile_dust","Rutile Dust","#c07048");bt("scheelite_dust","Scheelite Dust","#e0c08a");bt("tungstic_acid_dust","Tungstic Acid","#c8c040");bt("calcium_chloride_dust","Calcium Chloride","#f0f0f8");bt("monazite_dust","Monazite Dust","#4f9a62");bt("sheldonite_dust","Sheldonite Dust","#e4e4b4");bt("pgm_sludge","Platinum Group Sludge","#8a8a62");bt("uraninite_dust","Uraninite Dust","#40c040");bt("uranium235_dust","Uranium-235 Dust","#5af05a");bt("uranium238_dust","Uranium-238 Dust","#2e8a2e");bt("vanadium_magnetite_dust","Vanadium Magnetite Dust","#40406a");bt("barite_dust","Barite Dust","#ece8d8");bt("raw_naquadah_dust","Raw Naquadah Dust","#1e5a2a");var xi=(n,e,t)=>ut(n,e,t,"drop",{fluid:!0}),Pi=(n,e,t)=>ut(n,e,t,"gas",{fluid:!0});xi("diesel","Diesel","#e6c640");xi("naphtha","Naphtha","#ece676");Pi("refinery_gas","Refinery Gas","#c8c8e8");Pi("methane","Methane","#f2a6e6");Pi("air","Air","#b8e0f4");Pi("nitrogen","Nitrogen","#66c8e6");Pi("oxygen","Oxygen","#86b6ff");Pi("hydrogen","Hydrogen","#5a5aff");Pi("chlorine","Chlorine","#b6e050");Pi("ethylene","Ethylene","#c8c8d0");xi("benzene","Benzene","#5a4834");Pi("butadiene","Butadiene","#a6866a");xi("styrene","Styrene","#c6a686");Pi("ammonia","Ammonia","#4656a6");xi("nitric_acid","Nitric Acid","#d6e686");xi("hydrochloric_acid","Hydrochloric Acid","#a6c6a6");xi("aqua_regia","Aqua Regia","#e6a646");xi("titanium_tetrachloride","Titanium Tetrachloride","#d646d6");xi("cetane_diesel","Cetane-Boosted Diesel","#cee646");Pi("deuterium","Deuterium","#a6a6ff");Pi("tritium","Tritium","#ff6666");xi("growth_medium","Sterilized Growth Medium","#a6e666");xi("uu_matter","UU-Matter","#a626c6");xi("spacetime_condensate","Spacetime Condensate","#3626a6");xi("aether_flux","Aether Flux","#ffb6ff");var Ma=(n,e,t)=>ut(n,e,t,"plasma",{fluid:!0});Ma("helium_plasma","Helium Plasma","#ffe686");Ma("nickel_plasma","Nickel Plasma","#86ff86");Ma("americium_plasma","Americium Plasma","#c686ff");Ma("quark_gluon_plasma","Quark-Gluon Plasma","#ff4686");var ft=n=>!!(Re[n]&&Re[n].fluid),ws=(n,e,t)=>ut(n,e,t,"sheet");ws("rubber_sheet","Rubber Sheet","#2e2e34");ws("polyethylene_sheet","Polyethylene Sheet","#f0f0f0");ws("silicone_sheet","Silicone Rubber Sheet","#d4d4e0");ws("epoxy_sheet","Epoxy Sheet","#ceb466");ws("sbr_sheet","Styrene-Butadiene Rubber Sheet","#3e3424");ws("pbi_sheet","Polybenzimidazole Sheet","#56565a");ut("glass","Glass","#c6eaf4","block",{tex:"glass"});ut("glass_lens","Glass Lens","#c6eaf4","lens");ut("diamond","Diamond","#9af4ee","gem");ut("diamond_lens","Diamond Lens","#9af4ee","lens");ut("sapphire","Sapphire","#3456e6","gem");ut("sapphire_lens","Sapphire Lens","#3456e6","lens");ut("quantum_crystal","Quantum Crystal","#e646ff","gem");ut("quantum_lens","Quantum Lens","#e646ff","lens");ut("micro_singularity","Micro Singularity","#14121c","gem");ut("silicon_boule","Monocrystalline Silicon Boule","#56566a","boule");ut("silicon_wafer","Silicon Wafer","#6e6e86","wafer");ut("uranium_fuel_rod","Uranium Fuel Rod","#46d646","fuelrod");ut("depleted_fuel_rod","Depleted Fuel Rod","#5a6e5a","fuelrod");ut("naquadah_fuel_rod","Naquadah Fuel Rod","#2ec65a","fuelrod");ut("depleted_naquadah_rod","Depleted Naquadah Rod","#344634","fuelrod");var pn=[{M:"bronze",C:"red_alloy",circuit:"vacuum_tube",cname:"Vacuum Tube",gen:"coal_boiler"},{M:"steel",C:"tin",ins:"rubber_sheet",lens:"glass_lens",mag:"iron",circuit:"electronic_circuit",cname:"Electronic Circuit",board:"resin_board",bname:"Resin Circuit Board",chip:"resistor",chname:"Resistor",gen:"steam_turbine"},{M:"aluminium",C:"copper",ins:"rubber_sheet",lens:"glass_lens",mag:"steel",circuit:"good_circuit",cname:"Good Electronic Circuit",board:"phenolic_board",bname:"Phenolic Circuit Board",chip:"transistor",chname:"Transistor",gen:"combustion_generator"},{M:"stainless_steel",C:"gold",ins:"rubber_sheet",lens:"glass_lens",mag:"steel",circuit:"advanced_circuit",cname:"Advanced Circuit",board:"plastic_board",bname:"Plastic Circuit Board",chip:"logic_chip",chname:"Integrated Logic Chip",gen:"gas_turbine"},{M:"titanium",C:"aluminium",ins:"silicone_sheet",lens:"diamond_lens",mag:"neodymium",circuit:"nanoprocessor",cname:"Nanoprocessor",board:"epoxy_board",bname:"Epoxy Circuit Board",chip:"nano_cpu",chname:"Nano CPU Chip",gen:"large_combustion_engine"},{M:"tungstensteel",C:"platinum",ins:"silicone_sheet",lens:"diamond_lens",mag:"neodymium",circuit:"quantum_processor",cname:"Quantum Processor",board:"fiber_board",bname:"Fiber-Reinforced Board",chip:"qbit_cpu",chname:"QBit CPU Chip",gen:"nuclear_reactor"},{M:"rhodium_plated_palladium",C:"iridium",ins:"sbr_sheet",lens:"sapphire_lens",mag:"samarium",circuit:"crystal_processor",cname:"Crystal Processor",board:"multilayer_board",bname:"Multilayer Fiber Board",chip:"crystal_chip",chname:"Crystal CPU Chip",gen:"naquadah_reactor"},{M:"naquadah_alloy",C:"vanadium_gallium",ins:"sbr_sheet",lens:"sapphire_lens",mag:"samarium",circuit:"wetware_processor",cname:"Wetware Processor",board:"wetware_board",bname:"Wetware Circuit Board",chip:"neuro_unit",chname:"Neuro Processing Unit",gen:"plasma_turbine"},{M:"darmstadtium",C:"ybco",ins:"sbr_sheet",lens:"sapphire_lens",mag:"samarium",circuit:"bioware_processor",cname:"Bioware Processor",board:"bio_board",bname:"Bioware Circuit Board",chip:"bio_unit",chname:"Bio Processing Unit",gen:"large_plasma_turbine"},{M:"neutronium",C:"europium",ins:"pbi_sheet",lens:"quantum_lens",mag:"samarium",circuit:"optical_processor",cname:"Optical Processor",board:"optical_board",bname:"Optical Circuit Board",chip:"optical_soc",chname:"Optical SoC",gen:"hyper_plasma_turbine"},{M:"stellarium",C:"neutronium",ins:"pbi_sheet",lens:"quantum_lens",mag:"samarium",circuit:"stellar_processor",cname:"Stellar Processor",board:"stellar_board",bname:"Stellar Circuit Board",chip:"stellar_chip",chname:"Stellar Chip",gen:"quark_reactor",fuel:"quark_gluon_plasma"},{M:"cosmium",C:"stellarium",ins:"pbi_sheet",lens:"quantum_lens",mag:"samarium",circuit:"cosmic_processor",cname:"Cosmic Processor",board:"cosmic_board",bname:"Cosmic Circuit Board",chip:"cosmic_chip",chname:"Cosmic Chip",gen:"spacetime_engine",fuel:"spacetime_condensate"},{M:"chronium",C:"cosmium",ins:"pbi_sheet",lens:"quantum_lens",mag:"samarium",circuit:"chronal_processor",cname:"Chronal Processor",board:"chronal_board",bname:"Chronal Circuit Board",chip:"chronal_chip",chname:"Chronal Chip",gen:"singularity_engine",fuel:"micro_singularity"},{M:"aetherium",C:"chronium",ins:"pbi_sheet",lens:"quantum_lens",mag:"samarium",circuit:"aether_processor",cname:"Aether Processor",board:"aether_board",bname:"Aether Circuit Board",chip:"aether_chip",chname:"Aether Chip",gen:"aether_dynamo",fuel:"aether_flux"},{M:"omnium",C:"aetherium",ins:"pbi_sheet",lens:"quantum_lens",mag:"samarium",circuit:"omni_processor",cname:"Omni Processor",board:"omni_board",bname:"Omni Circuit Board",chip:"omni_chip",chname:"Omni Chip",gen:"eternity_core"}],fn=tt.map((n,e)=>`hull_${tc(e)}`),en=pn.map((n,e)=>e===0?"red_alloy_wire":`${n.C}_cable`),wa=pn.map(n=>n.circuit),Sa=pn.map(n=>`${n.M}_plate`),Bp=["motor","piston","pump","conveyor","robot_arm","emitter","field_gen"],Up={motor:"Electric Motor",piston:"Electric Piston",pump:"Electric Pump",conveyor:"Conveyor Module",robot_arm:"Robot Arm",emitter:"Emitter",field_gen:"Field Generator"},mh=(n,e)=>`${n}_${tc(e)}`,Fp=["","#8a5a2e","#c69a52","#3e8a3e","#c6b03e","#5a7a46","#3e6a6a","#6a3e8a","#8a3e5a","#3e5a8a","#b08a2e","#4a2e8a","#2e8a8a","#a64ea6","#e6e6e6"];for(let n=0;n<Un;n++){let e=pn[n],t=tt[n];if(ut(fn[n],`${t} Machine Hull`,tn[e.M].color,"hull",{tier:n}),n===0)ut(e.circuit,e.cname,"#c6eaf4","tube",{tier:0});else{ut(e.circuit,e.cname,Nt[n],"circuit",{tier:n}),ut(e.board,e.bname,Fp[n],"board",{tier:n}),ut(e.chip,e.chname,Nt[n],"chip",{tier:n});for(let i of Bp)ut(mh(i,n),`${t} ${Up[i]}`,Nt[n],i,{tier:n})}}var oi=[],ic=new Map;function Ql(n){let e={};if(!n)return e;for(let t of n.split("+")){let i=t.trim();if(!i)continue;let s=i.match(/^(\d+)(L?)\s+(\S+)$/),[r,a,o]=s?[+s[1],s[2],s[3]]:[1,"",i];e[o]=(e[o]||0)+(a||!ft(o)?r:r*1e3)}return e}function $(n,e,t,i,s,r,a){let o=typeof e=="number"?e:Dp[e],l={id:oi.length,key:`${n}:${s}>${r}`,m:n,tier:o,eut:Math.round(t),ticks:Math.max(1,Math.round(i*20)),i:Ql(s),o:Ql(r),c:a?Ql(a):null};return oi.push(l),ic.set(l.key,l),oi[oi.length-1]}var Li=(n,e)=>Math.max(2,Math.round(Rt[n]*e)),kp=[["iron_ore","2 iron_dust",0],["copper_ore","2 copper_dust",0],["tin_ore","2 tin_dust",0],["gold_ore","2 gold_dust",0],["redstone_ore","4 redstone",0],["coal","coal_dust",0],["rubber_log","4 wood_pulp",0],["salt_ore","2 salt_dust",0],["galena_ore","2 galena_dust",0],["bauxite_ore","2 bauxite_dust",0],["pentlandite_ore","2 pentlandite_dust",0],["chromite_ore","2 chromite_dust",0],["rutile_ore","2 rutile_dust",1],["scheelite_ore","2 scheelite_dust",1],["monazite_ore","2 monazite_dust",1],["sheldonite_ore","2 sheldonite_dust",2],["uraninite_ore","2 uraninite_dust",2],["vanadium_magnetite_ore","2 vanadium_magnetite_dust",2],["barite_ore","2 barite_dust",2],["naquadah_ore","2 raw_naquadah_dust",3],["steel_ingot","steel_dust",0],["copper_ingot","copper_dust",0]];for(let[n,e,t]of kp)$("macerator",t,t?Li(t,.25):2,2.5,n,e);for(let n of["iron","copper","tin","gold"])$("furnace",0,4,2,`${n}_ore`,`${n}_ingot`);for(let n of["iron","copper","tin","gold","lead"])$("furnace",0,4,1.5,`${n}_dust`,`${n}_ingot`);$("furnace",0,4,2,"sand","glass");$("alloy_smelter",0,4,3,"3 copper_ingot + tin_ingot","4 bronze_ingot");$("alloy_smelter",0,4,3,"3 copper_dust + tin_dust","4 bronze_ingot");$("alloy_smelter",0,4,2,"copper_ingot + 4 redstone","red_alloy_ingot");$("alloy_smelter",1,16,4,"copper_dust + nickel_dust","2 cupronickel_ingot");for(let n of["iron","copper","bronze","steel","lead","gold"])$("forge_hammer",0,4,2,`3 ${n}_ingot`,`2 ${n}_plate`);var zp=[["iron",0],["copper",0],["bronze",0],["steel",0],["lead",0],["gold",0],["aluminium",1],["stainless_steel",2],["titanium",3],["tungstensteel",4],["platinum",4],["rhodium_plated_palladium",5],["naquadah_alloy",6],["darmstadtium",7],["neutronium",8],["stellarium",9],["cosmium",10],["chronium",11],["aetherium",12],["omnium",13]];for(let[n,e]of zp)$("bender",e,e?Li(e,.25):4,1.5,`${n}_ingot`,`${n}_plate`);var Gp=[["iron",0],["steel",0],["aluminium",1],["stainless_steel",2],["titanium",3],["neodymium",3],["tungstensteel",4],["samarium",4],["rhodium_plated_palladium",5],["naquadah_alloy",6],["darmstadtium",7],["neutronium",8],["stellarium",9],["cosmium",10],["chronium",11],["aetherium",12],["omnium",13]];for(let[n,e]of Gp)$("lathe",e,e?Li(e,.25):4,2,`${n}_ingot`,`2 ${n}_rod`);$("lathe",0,4,3,"glass","glass_lens");$("lathe",3,Li(3,.25),4,"diamond","diamond_lens");$("lathe",5,Li(5,.25),4,"sapphire","sapphire_lens");$("lathe",7,Li(7,.25),4,"quantum_crystal","quantum_lens");var Hp=[["red_alloy",0],["copper",0],["tin",0],["gold",0],["aluminium",1],["platinum",4],["iridium",5],["vanadium_gallium",6],["ybco",7],["europium",8],["neutronium",8],["stellarium",9],["cosmium",10],["chronium",11],["aetherium",12],["cupronickel",1],["kanthal",2],["nichrome",3],["tungstensteel",4],["naquadah_alloy",6],["darmstadtium",7]];for(let[n,e]of Hp)$("wiremill",e,e?Li(e,.25):2,1.5,`${n}_ingot`,`2 ${n}_wire`);for(let[n,e]of[["iron",0],["steel",1],["neodymium",3],["samarium",5]])$("polarizer",e,e?Li(e,.25):4,2,`${n}_rod`,`${n}_magnet`);$("extractor",0,2,2,"rubber_log","2 raw_rubber");$("compressor",0,2,2,"2 raw_rubber","rubber_sheet");$("blast_furnace",0,0,8,"iron_ingot + 2 coal","steel_ingot");var Ht=(n,e,t,i,s,r)=>{$("ebf",n,e,t,i,s).heat=r};Ht(1,30,4,"iron_dust + oxygen","steel_ingot",1e3);Ht(1,30,8,"aluminium_dust","aluminium_ingot",1700);Ht(2,120,8,"stainless_steel_dust","stainless_steel_ingot",1700);Ht(2,120,15,"8 silicon_dust","silicon_boule",1700);Ht(2,120,6,"kanthal_dust","kanthal_ingot",1800);Ht(3,480,8,"nichrome_dust","nichrome_ingot",2700);Ht(3,480,10,"titanium_tetrachloride + 4 sodium_dust","titanium_hot + 4 salt_dust",1900);Ht(3,480,8,"neodymium_dust","neodymium_ingot",1300);Ht(4,1920,12,"tungstensteel_dust","tungstensteel_hot",3e3);Ht(4,1920,8,"platinum_dust","platinum_ingot",2e3);Ht(4,1920,8,"samarium_dust","samarium_ingot",1400);Ht(5,7680,12,"rhodium_plated_palladium_dust","rhodium_plated_palladium_hot",4500);Ht(5,7680,10,"iridium_dust","iridium_ingot",4400);Ht(6,30720,15,"naquadah_alloy_dust","naquadah_alloy_hot",5400);Ht(6,30720,15,"vanadium_gallium_dust","vanadium_gallium_hot",4500);Ht(7,122880,15,"darmstadtium_dust","darmstadtium_hot",7200);Ht(7,122880,15,"ybco_dust","ybco_hot",6e3);Ht(7,122880,10,"europium_dust","europium_ingot",5e3);Ht(8,491520,20,"neutronium_dust","neutronium_hot",9e3);var jt=[null,{mat:"cupronickel",heat:1800},{mat:"kanthal",heat:2700},{mat:"nichrome",heat:3600},{mat:"tungstensteel",heat:4500},{mat:"iridium",heat:5400},{mat:"naquadah_alloy",heat:7200},{mat:"darmstadtium",heat:9e3},{mat:"neutronium",heat:10800}];for(let[n,e]of[["titanium",3],["tungstensteel",4],["rhodium_plated_palladium",5],["naquadah_alloy",6],["vanadium_gallium",6],["darmstadtium",7],["ybco",7],["neutronium",8]])$("vacuum_freezer",e,Li(e,.25),5,`${n}_hot`,`${n}_ingot`);$("centrifuge",1,16,8,"5 air","4 nitrogen + oxygen");$("centrifuge",1,16,4,"refinery_gas","methane");$("centrifuge",1,16,6,"4 galena_dust","3 lead_dust");$("centrifuge",1,16,6,"2 pentlandite_dust","nickel_dust + iron_dust");$("centrifuge",3,120,10,"8 hydrogen","deuterium");$("centrifuge",3,120,8,"2 vanadium_magnetite_dust","vanadium_dust + iron_dust");$("centrifuge",4,480,10,"4 deuterium","tritium");$("centrifuge",4,480,10,"6 pgm_sludge","2 platinum_dust + 2 palladium_dust + rhodium_dust + iridium_dust");$("centrifuge",4,480,20,"4 uraninite_dust","uranium235_dust + 3 uranium238_dust");$("centrifuge",5,1920,15,"8 raw_naquadah_dust","4 naquadah_dust + 2 enriched_naquadah_dust + naquadria_dust");$("centrifuge",5,1920,10,"depleted_fuel_rod","plutonium_dust + lead_dust");$("centrifuge",6,7680,10,"depleted_naquadah_rod","naquadria_dust + tungstensteel_dust");$("electrolyzer",1,30,6,"4 sand","silicon_dust + oxygen");$("electrolyzer",1,30,4,"2 salt_dust","sodium_dust + chlorine");$("electrolyzer",1,30,4,"3 water","2 hydrogen + oxygen");$("electrolyzer",1,30,8,"6 bauxite_dust","3 aluminium_dust + gallium_dust + rutile_dust");$("electrolyzer",2,120,8,"3 chromite_dust","chrome_dust + iron_dust + oxygen");$("electrolyzer",3,480,10,"4 monazite_dust","neodymium_dust + samarium_dust + yttrium_dust + europium_dust");$("electrolyzer",3,120,6,"2 barite_dust","barium_dust");$("electrolyzer",4,480,8,"tungstic_acid_dust","tungsten_dust + oxygen");$("electrolyzer",4,480,4,"calcium_chloride_dust","chlorine");$("mixer",2,30,8,"4 iron_dust + nickel_dust + chrome_dust","6 stainless_steel_dust");$("mixer",2,120,6,"iron_dust + aluminium_dust + chrome_dust","3 kanthal_dust");$("mixer",3,480,6,"4 nickel_dust + chrome_dust","5 nichrome_dust");$("mixer",3,120,4,"2 diesel + nitric_acid","2 cetane_diesel");$("mixer",3,120,4,"nitric_acid + 3 hydrochloric_acid","2 aqua_regia");$("mixer",4,480,5,"tungsten_dust + steel_dust","2 tungstensteel_dust");$("mixer",5,1920,6,"3 palladium_dust + rhodium_dust","4 rhodium_plated_palladium_dust");$("mixer",6,7680,8,"2 naquadah_dust + iridium_dust","3 naquadah_alloy_dust");$("mixer",6,7680,8,"3 vanadium_dust + gallium_dust","4 vanadium_gallium_dust");$("mixer",7,30720,8,"yttrium_dust + 2 barium_dust + 3 copper_dust + oxygen","6 ybco_dust");$("chemical_reactor",1,30,5,"4 wood_pulp + coal_dust + copper_plate","phenolic_board");$("chemical_reactor",1,30,3,"hydrogen + chlorine","2 hydrochloric_acid");$("chemical_reactor",2,120,5,"2 naphtha + water","ethylene + benzene");$("chemical_reactor",2,120,4,"ethylene + oxygen","2 polyethylene_sheet");$("chemical_reactor",2,120,5,"polyethylene_sheet + 2 copper_plate","plastic_board");$("chemical_reactor",2,120,4,"nitrogen + 3 hydrogen","ammonia");$("chemical_reactor",2,120,4,"ammonia + 2 oxygen","nitric_acid");$("chemical_reactor",2,120,6,"silicon_dust + methane + chlorine","2 silicone_sheet");$("chemical_reactor",3,480,6,"benzene + chlorine + oxygen","epoxy_sheet");$("chemical_reactor",3,480,5,"epoxy_sheet + gold_plate","epoxy_board");$("chemical_reactor",3,480,8,"rutile_dust + 2 coal_dust + 4 chlorine","titanium_tetrachloride");$("chemical_reactor",3,480,5,"2 naphtha + hydrogen","butadiene + ethylene");$("chemical_reactor",3,480,5,"benzene + ethylene","styrene");$("chemical_reactor",4,1920,8,"2 scheelite_dust + 4 hydrochloric_acid","tungstic_acid_dust + calcium_chloride_dust");$("chemical_reactor",4,1920,8,"2 sheldonite_dust + aqua_regia","2 pgm_sludge + nickel_dust");$("chemical_reactor",4,1920,6,"styrene + 3 butadiene","2 sbr_sheet");$("chemical_reactor",5,7680,8,"4 wood_pulp + water + salt_dust","growth_medium");$("chemical_reactor",6,30720,8,"2 benzene + ammonia","pbi_sheet");$("distillery",1,30,8,"2 crude_oil","diesel + naphtha + refinery_gas");$("gas_collector",1,16,5,"","air");$("cutter",2,30,8,"silicon_boule","8 silicon_wafer");$("laser_engraver",2,120,6,"silicon_wafer","2 logic_chip","glass_lens");$("laser_engraver",3,480,6,"2 silicon_wafer","nano_cpu","diamond_lens");$("laser_engraver",4,1920,8,"2 silicon_wafer + gallium_dust","qbit_cpu","diamond_lens");$("laser_engraver",5,7680,8,"2 silicon_wafer + europium_dust","crystal_chip","sapphire_lens");$("laser_engraver",8,491520,10,"4 silicon_wafer + 2 europium_dust","optical_soc","quantum_lens");$("implosion_compressor",3,120,4,"4 coal_dust","diamond");$("implosion_compressor",5,1920,4,"2 aluminium_dust + 3 oxygen","sapphire");$("implosion_compressor",7,30720,6,"2 sapphire + naquadria_dust","quantum_crystal");$("assembler",0,4,4,"8 bronze_plate + 2 red_alloy_wire","hull_ulv");$("assembler",0,4,3,"glass + 2 copper_wire + red_alloy_wire","vacuum_tube");$("assembler",0,4,3,"2 wood_pulp + raw_rubber + copper_plate","resin_board");$("assembler",0,4,3,"coal_dust + 2 copper_wire + raw_rubber","2 resistor");$("assembler",1,16,3,"silicon_dust + 2 tin_wire","4 transistor");$("assembler",4,1920,6,"epoxy_board + 4 glass","fiber_board");$("assembler",4,1920,6,"uranium235_dust + 3 uranium238_dust + 2 lead_plate","uranium_fuel_rod");$("assembler",5,7680,8,"2 fiber_board + platinum_plate","multilayer_board");$("assembler",5,7680,8,"2 enriched_naquadah_dust + tungstensteel_plate","naquadah_fuel_rod");$("assembler",6,30720,8,"multilayer_board + 2 growth_medium","wetware_board");$("assembler",6,30720,10,"2 crystal_chip + 2 growth_medium","neuro_unit");$("assembler",7,122880,10,"wetware_board + 4 growth_medium + naquadah_alloy_plate","bio_board");$("assembler",7,122880,10,"2 neuro_unit + 2 growth_medium + naquadria_dust","bio_unit");$("assembler",8,491520,10,"bio_board + quantum_crystal + 8 glass","optical_board");$("assembler",0,8,6,"resin_board + 2 resistor + vacuum_tube + 2 tin_wire","electronic_circuit");$("assembler",1,30,8,"phenolic_board + 2 transistor + electronic_circuit + 2 copper_wire","good_circuit");$("assembler",2,120,8,"plastic_board + 2 logic_chip + good_circuit + 2 gold_wire","advanced_circuit");$("circuit_assembler",3,480,8,"epoxy_board + 2 nano_cpu + advanced_circuit + 2 aluminium_wire","nanoprocessor");$("circuit_assembler",4,1920,8,"fiber_board + 2 qbit_cpu + nanoprocessor + 2 platinum_wire","quantum_processor");$("circuit_assembler",5,7680,8,"multilayer_board + 2 crystal_chip + quantum_processor + 2 iridium_wire","crystal_processor");$("circuit_assembler",6,30720,10,"wetware_board + 2 neuro_unit + crystal_processor + 2 vanadium_gallium_wire","wetware_processor");$("circuit_assembler",7,122880,10,"bio_board + 2 bio_unit + wetware_processor + 2 ybco_wire","bioware_processor");$("circuit_assembler",8,491520,10,"optical_board + 2 optical_soc + bioware_processor + 2 europium_wire","optical_processor");$("fusion_reactor",6,30720,4,"deuterium + tritium","helium_plasma");$("fusion_reactor",7,61440,8,"nickel_dust + 2 deuterium","nickel_plasma");$("fusion_reactor",7,61440,8,"naquadria_dust + rhodium_dust","darmstadtium_dust");$("fusion_reactor",7,61440,8,"plutonium_dust + 4 deuterium","americium_dust");$("fusion_reactor",8,245760,10,"americium_dust + naquadria_dust","neutronium_dust");$("fusion_reactor",8,245760,8,"americium_dust + 2 tritium","americium_plasma");$("mass_fabricator",8,4e5,10,"","uu_matter");$("stellar_forge",9,15e5,10,"neutronium_ingot + 2 uu_matter + americium_plasma","stellarium_ingot");$("stellar_forge",9,15e5,10,"2 uu_matter + americium_plasma","quark_gluon_plasma");$("stellar_forge",10,6e6,10,"stellarium_ingot + 4 uu_matter + quark_gluon_plasma","cosmium_ingot");$("stellar_forge",10,6e6,10,"2 quark_gluon_plasma + 4 uu_matter","spacetime_condensate");$("stellar_forge",11,24e6,10,"cosmium_ingot + 8 uu_matter + spacetime_condensate","chronium_ingot");$("stellar_forge",11,24e6,10,"2 spacetime_condensate + 8 uu_matter","micro_singularity");$("stellar_forge",12,96e6,10,"chronium_ingot + 16 uu_matter + micro_singularity","aetherium_ingot");$("stellar_forge",12,96e6,10,"2 micro_singularity + 16 uu_matter","aether_flux");$("stellar_forge",13,384e6,10,"aetherium_ingot + 32 uu_matter + aether_flux","omnium_ingot");for(let n=1;n<Un;n++){let e=pn[n],t=n-1,i=Li(t,.5),s=tc(n),r=`${e.M}_plate`,a=`${e.M}_rod`,o=`${e.C}_wire`,l=en[n],c=`${e.mag}_magnet`;if($("assembler",t,i,1.5,`${o} + ${e.ins}`,l),$("assembler",t,i,5,`8 ${r} + 2 ${l}`,fn[n]),$("assembler",t,i,4,`2 ${a} + ${c} + 4 ${o} + 2 ${l}`,`motor_${s}`),$("assembler",t,i,4,`3 ${r} + 2 ${a} + motor_${s} + 2 ${l}`,`piston_${s}`),$("assembler",t,i,4,`motor_${s} + 2 ${r} + 2 ${e.ins} + ${l}`,`pump_${s}`),$("assembler",t,i,4,`2 motor_${s} + 6 ${e.ins} + ${l}`,`conveyor_${s}`),$("assembler",t,i,5,`2 motor_${s} + piston_${s} + ${e.circuit} + 2 ${a} + 3 ${l}`,`robot_arm_${s}`),$("assembler",t,i,5,`${e.lens} + 2 ${e.circuit} + 4 ${a} + 2 ${l}`,`emitter_${s}`),$("assembler",t,i,6,`2 emitter_${s} + 2 ${e.circuit} + 4 ${r} + 4 ${o}`,`field_gen_${s}`),n>=10){let u=pn[t];$("assembler",t,i,8,`${u.board} + 2 ${r} + uu_matter`,e.board),$("laser_engraver",t,Li(t,.75),8,`2 ${u.chip} + 2 uu_matter`,e.chip,"quantum_lens"),$("circuit_assembler",t,Li(t,.75),10,`${e.board} + 2 ${e.chip} + ${u.circuit} + 2 ${o}`,e.circuit)}}var Ts=[["coal_boiler","Coal Boiler"],["steam_turbine","Steam Turbine"],["combustion_generator","Combustion Generator"],["gas_turbine","Gas Turbine"],["large_combustion_engine","Large Combustion Engine"],["nuclear_reactor","Nuclear Reactor"],["naquadah_reactor","Naquadah Reactor"],["plasma_turbine","Plasma Turbine"],["large_plasma_turbine","Large Plasma Turbine"],["hyper_plasma_turbine","Hyper Plasma Turbine"],["quark_reactor","Quark Reactor"],["spacetime_engine","Spacetime Engine"],["singularity_engine","Singularity Engine"],["aether_dynamo","Aether Dynamo"],["eternity_core","Eternity Core"]];function Ot(n,e,t,i){let s=Ts.findIndex(r=>r[0]===n);$(n,s,-Rt[s],e,t,i||"")}Ot("coal_boiler",20,"coal");Ot("coal_boiler",8,"rubber_log");Ot("coal_boiler",10,"coal_dust");Ot("steam_turbine",12,"coal + water");Ot("combustion_generator",15,"diesel");Ot("combustion_generator",40,"cetane_diesel");Ot("gas_turbine",15,"methane");Ot("gas_turbine",4,"refinery_gas");Ot("large_combustion_engine",15,"cetane_diesel");Ot("large_combustion_engine",4,"diesel");Ot("nuclear_reactor",60,"uranium_fuel_rod","depleted_fuel_rod");Ot("naquadah_reactor",60,"naquadah_fuel_rod","depleted_naquadah_rod");Ot("plasma_turbine",15,"helium_plasma");Ot("large_plasma_turbine",15,"nickel_plasma");Ot("large_plasma_turbine",4,"helium_plasma");Ot("hyper_plasma_turbine",15,"americium_plasma");Ot("quark_reactor",20,"quark_gluon_plasma");Ot("spacetime_engine",20,"spacetime_condensate");Ot("singularity_engine",20,"micro_singularity");Ot("aether_dynamo",20,"aether_flux");Ot("eternity_core",1,"");var Ee={};function Bt(n,e){Ee[n]={type:n,...e}}Bt("belt",{name:"Conveyor Belt",cat:"logistics",kind:"belt",free:!0,desc:"Moves items forward instantly, like an item pipe: an item crosses the whole line in one tick. Accepts items from the back and both sides. If the end of the line is full, items wait there, with no limit. Drag to draw a line."});Bt("lift_up",{name:"Lift (Up)",cat:"logistics",kind:"lift",up:!0,free:!0,desc:"Takes items in on this layer and outputs them one layer up, in the arrow direction, instantly. 2 blocks tall."});Bt("lift_down",{name:"Lift (Down)",cat:"logistics",kind:"lift",up:!1,free:!0,desc:"Takes items in on this layer and outputs them one layer down, in the arrow direction, instantly. 2 blocks tall."});Bt("splitter",{name:"Splitter",cat:"logistics",kind:"splitter",free:!0,desc:"Takes items from the back and sends each one on at once, to the front, left or right: wherever it is needed most (a machine short of it, or the Hub until it holds a stack, then a machine with room for a reserve, then storage). Never sends an item down a branch that cannot use it."});Bt("filter",{name:"Filter",cat:"logistics",kind:"filter",free:!0,desc:"Items matching the filter go forward, everything else to whichever side needs it most. Click it (no tool selected) to choose the item."});Bt("trash",{name:"Trash Can",cat:"logistics",kind:"trash",free:!0,desc:"Voids every item it receives."});Bt("export_bus",{name:"Export Bus",cat:"logistics",kind:"bus_out",minTier:1,comps:{conveyor:1,robot_arm:1},circ:1,cab:1,desc:"Wirelessly pulls the chosen item out of Hub storage and pushes it forward. Set it to a fluid and it fills the pipes around it instead. Works anywhere. Needs power. Faster at higher tiers."});Bt("import_bus",{name:"Import Bus",cat:"logistics",kind:"bus_in",minTier:1,comps:{conveyor:1,field_gen:1},circ:1,cab:1,desc:"Wirelessly sends every item it receives, and the fluid in the pipes around it, into Hub storage. Works anywhere. Needs power."});Bt("cable",{name:"Cable",cat:"power",kind:"cable",minTier:0,desc:"Carries EU. Connects to cables and machines on all 6 sides, including the layers above and below. Burns if it carries a higher voltage than its tier."});Bt("transformer",{name:"Transformer",cat:"power",kind:"transformer",minTier:1,desc:"Step-down: takes tier power on every side and outputs one tier lower on the arrow side. Click it to switch to step-up."});Bt("battery_buffer",{name:"Battery Buffer",cat:"power",kind:"battery",minTier:0,desc:"Stores surplus EU and releases it when demand is higher than supply. Emits power at its own tier."});Bt("pipe",{name:"Pipe",cat:"fluids",kind:"pipe",minTier:0,tierName:n=>`${tn[pn[n].M].name} Pipe`,desc:"Carries one fluid. Connects to pipes, tanks, pumps and machines on all 6 sides, including the layers above and below. Higher tiers move more fluid per second. Pipes touching the Hub fill its storage."});Bt("fluid_tank",{name:"Fluid Tank",cat:"fluids",kind:"tank",minTier:0,desc:"Stores a large amount of one fluid. It joins the pipes and tanks it touches, so stacked tanks and pipes share their fluid."});var ec=[["drill","Drill","basic",0,{motor:1,piston:1},1,2,"Mines the resource below it (layer 1 only). ULV drills need no power; higher tiers need power but mine faster."],["furnace","Electric Furnace","basic",0,{},2,4],["macerator","Macerator","basic",0,{piston:1,motor:1},2,2],["alloy_smelter","Alloy Smelter","basic",0,{},2,4],["forge_hammer","Forge Hammer","basic",0,{piston:1},1,2],["compressor","Compressor","basic",0,{piston:2},1,2],["extractor","Extractor","basic",0,{piston:1,pump:1},1,2],["wiremill","Wiremill","basic",0,{motor:2},1,2],["assembler","Assembler","basic",0,{robot_arm:2,conveyor:2},2,2],["blast_furnace","Primitive Blast Furnace","basic",0,{},3,4,"Burns coal to turn iron ingots into steel. Needs no power. Hotter metals need the Electric Blast Furnace multiblock."],["bender","Bending Machine","basic",0,{piston:2,motor:2},2,2],["lathe","Lathe","basic",0,{motor:1,piston:1},1,2],["polarizer","Polarizer","basic",0,{},1,4],["centrifuge","Centrifuge","advanced",1,{motor:2},2,2],["electrolyzer","Electrolyzer","advanced",1,{},2,4],["mixer","Mixer","advanced",1,{motor:1},2,2],["chemical_reactor","Chemical Reactor","advanced",1,{motor:1,pump:1},2,2],["distillery","Distillation Tower","advanced",1,{pump:2},2,2],["gas_collector","Gas Collector","advanced",1,{pump:2},1,2,"Collects Air from the atmosphere. Needs no input."],["cutter","Cutting Machine","advanced",2,{motor:1,conveyor:1},2,2],["laser_engraver","Laser Engraver","advanced",2,{emitter:2,piston:2},2,2,"Lenses are catalysts: they stay inside and are not used up."],["circuit_assembler","Circuit Assembler","advanced",3,{robot_arm:2,emitter:1,conveyor:2},2,2],["vacuum_freezer","Vacuum Freezer","advanced",3,{pump:3},3,2],["implosion_compressor","Implosion Compressor","advanced",3,{piston:2},3,2],["fusion_reactor","Fusion Reactor","advanced",6,{field_gen:2,pump:2},4,4],["mass_fabricator","Mass Fabricator","advanced",8,{field_gen:2},4,4,"Condenses raw EU into UU-Matter."],["stellar_forge","Stellar Forge","advanced",9,{field_gen:4,emitter:2},4,4]];for(let[n,e,t,i,s,r,a,o]of ec)Bt(n,{name:e,cat:t,kind:n==="drill"?"drill":"machine",minTier:i,comps:s,circ:r,cab:a,desc:o||""});Ee.drill.ulvCost={hull_ulv:1,iron_plate:4,bronze_plate:2};Ee.drill.desc="Mines the ore below it (layer 1 only). Fluids need a Pump instead. ULV drills need no power; higher tiers need power but mine faster.";Object.assign(Ee.blast_furnace,{maxTier:0,nopower:!0});Bt("fluid_pump",{name:"Pump",cat:"fluids",kind:"pump",minTier:0,comps:{pump:1,motor:1},circ:1,cab:2,ulvCost:{hull_ulv:1,bronze_plate:4,glass:2},desc:"Pumps the fluid below it (Water or Crude Oil, layer 1 only) into the pipes around it. ULV pumps need no power; higher tiers need power but pump faster."});Bt("ebf",{name:"Electric Blast Furnace",cat:"multi",kind:"machine",multi:"ebf",minTier:1,comps:{},circ:3,cab:4,desc:"Multiblock. Needs a 3x3x3 structure behind it: Heat-Proof Casings on its own layer and two layers up, and a ring of 8 Heating Coils on the layer in between, with the centre left empty. The coils set its heat. Click it to see the structure and build what is missing."});Bt("heat_casing",{name:"Heat-Proof Casing",cat:"multi",kind:"casing",minTier:0,maxTier:0,desc:"Structure block for the Electric Blast Furnace (18 per furnace)."});Bt("coil",{name:"Heating Coil",cat:"multi",kind:"coil",minTier:1,maxTier:jt.length-1,tierName:n=>`${tn[jt[n].mat].name} Coil`,desc:"Structure block for the Electric Blast Furnace (8 per furnace). The furnace is as hot as its weakest coil."});var Vp=[{},{motor:2},{piston:2,motor:1},{motor:2},{piston:4,motor:2},{pump:4},{field_gen:1,pump:2},{motor:4,pump:2},{motor:4,pump:4},{motor:4,field_gen:2},{field_gen:4},{field_gen:4},{field_gen:4},{field_gen:4},{field_gen:8}];Ts.forEach(([n,e],t)=>Bt(n,{name:e,cat:"generators",kind:"generator",minTier:t,maxTier:t,comps:Vp[t],circ:t?Math.min(8,1+(t>>2)):0,cab:2,desc:t===14?"Endgame: produces MAX voltage power forever without fuel.":`Burns fuel to produce ${De(Rt[t])} EU/t at ${tt[t]}.`}));Ee.coal_boiler.ulvCost={hull_ulv:1,iron_plate:6};Bt("hub",{name:"Hub",cat:"none",kind:"hub",desc:"Central storage. Every item delivered here is stored, and you build with what is stored."});var nn=[{id:"logistics",name:"Logistics",types:["belt","lift_up","lift_down","splitter","filter","trash","export_bus","import_bus"]},{id:"fluids",name:"Fluids",types:["pipe","fluid_tank","fluid_pump"]},{id:"power",name:"Power",types:["cable","transformer","battery_buffer"]},{id:"basic",name:"Machines",types:ec.filter(n=>n[2]==="basic").map(n=>n[0])},{id:"advanced",name:"Advanced",types:ec.filter(n=>n[2]==="advanced").map(n=>n[0])},{id:"multi",name:"Multiblock",types:["ebf","heat_casing","coil"]},{id:"generators",name:"Generators",types:Ts.map(n=>n[0])}];function Ii(n){let e=Ee[n];return e.free?[0,0]:[e.minTier??0,e.maxTier??Un-1]}var Ta=n=>{let[e,t]=Ii(n);return t>e};function vi(n,e){let t=Ee[n];if(!t||t.free||t.kind==="hub")return{};if(t.kind==="cable")return{[en[e]]:1};if(t.kind==="transformer"){let r={[fn[e-1]]:1,[en[e]]:1};return r[en[e-1]]=(r[en[e-1]]||0)+4,r}if(t.kind==="battery")return e===0?{hull_ulv:1,red_alloy_wire:4,bronze_plate:4}:{[fn[e]]:1,[en[e]]:4,[Sa[e]]:4};if(t.kind==="pipe")return{[Sa[e]]:1};if(t.kind==="tank")return{[Sa[e]]:6,glass:2};if(t.kind==="casing")return{steel_plate:4};if(t.kind==="coil")return{[`${jt[e].mat}_wire`]:8,[Sa[e]]:2};let i=Object.values(t.comps||{}).reduce((r,a)=>r+a,0);if(e===0)return t.ulvCost?{...t.ulvCost}:{hull_ulv:1,bronze_plate:2+2*i};let s={[fn[e]]:1};t.circ&&(s[wa[e]]=t.circ),t.cab&&(s[en[e]]=(s[en[e]]||0)+t.cab);for(let[r,a]of Object.entries(t.comps||{}))s[mh(r,e)]=a;return s}var bs={},Ms={},pr={},ph;for(let n of oi){(bs[ph=n.m]||(bs[ph]=[])).push(n);for(let e of Object.keys(n.o))(Ms[e]||(Ms[e]=[])).push(n);for(let e of[...Object.keys(n.i),...Object.keys(n.c||{})])(pr[e]||(pr[e]=[])).push(n)}for(let n of Object.values(bs))n.sort((e,t)=>Object.keys(t.i).length+Object.keys(t.c||{}).length-(Object.keys(e.i).length+Object.keys(e.c||{}).length)||e.tier-t.tier);var nc=new Set;for(let n of oi)[...Object.keys(n.i),...Object.keys(n.o)].some(ft)&&nc.add(n.m);var mr={};for(let n of Object.keys(Ee)){let[e,t]=Ii(n);for(let i=e;i<=t;i++)for(let s of Object.keys(vi(n,i)))(mr[s]||(mr[s]=[])).push([n,i])}var Wp={drill:8,coal_boiler:3,furnace:3,macerator:1,alloy_smelter:2,forge_hammer:2,wiremill:2,assembler:2,extractor:1,compressor:1,blast_furnace:1,lathe:1,polarizer:1,fluid_pump:1,pipe:12};function gh(){let n={red_alloy_wire:80,hull_ulv:4,bronze_plate:24};for(let[e,t]of Object.entries(Wp)){let i=Ii(e)[0];for(let[s,r]of Object.entries(vi(e,i)))n[s]=(n[s]||0)+r*t}return n}var _h=["Drills on <b>Coal</b> feed a <b>Coal Boiler</b> by belt. Lay <b>ULV cable</b> from the boiler to your machines. Cables also link straight up and down between layers, so a cable on layer 2 powers the machine right under it (a little plug shows on the machine). Machines, generators and batteries that touch also share power with no cable between them. Drills that mine iron, copper and tin go to <b>Electric Furnaces</b>, then belt the ingots into the <b>Hub</b>. Everything in the Hub is storage, and building spends it.","Bronze: an <b>Alloy Smelter</b> takes 3 copper + 1 tin. Plates come from the <b>Forge Hammer</b>. Red alloy is copper + 4 redstone, made into wire by the <b>Wiremill</b>. An <b>Assembler</b> turns 8 bronze plates + 2 red alloy wire into a <b>ULV Machine Hull</b> for more machines. The <b>Primitive Blast Furnace</b> needs no power: it turns an iron ingot + 2 coal into <b>steel</b>.","<b>Fluids</b>: put a <b>Pump</b> on water and run <b>Pipes</b> to the machines that use it. A pipe network carries one fluid; click a pipe to see it, choose its fluid or empty it. Pipes touching the Hub fill its storage. <b>Rubber</b>: Extractor (rubber log), then Compressor. <b>Tin Cable</b> = tin wire + rubber sheet. Electronic Circuit = resin board + 2 resistors + vacuum tube + 2 tin wire. Then make LV motors, pistons, arms and the <b>LV Hull</b> (8 steel plates + 2 tin cable). The <b>Steam Turbine</b> burns coal + water.","<b>Electric Blast Furnace</b>: centrifuge pentlandite for nickel, make cupronickel in an LV Alloy Smelter, draw it into wire and make <b>Cupronickel Coils</b>. Place the furnace on layer 1 to 3, then click it: it shows the 3x3x3 structure behind it and can build the missing casings and coils. It reaches 1,800 K, enough for <b>aluminium</b> (1,700 K). Electrolyzing sand gives silicon. Pump <b>Crude Oil</b> and distill it into diesel for the Combustion Generator. <b>Export Buses</b> pull items and fluids out of the Hub anywhere.","HV: Stainless steel = Mixer (4 iron + nickel + chrome dust), then the Electric Blast Furnace. <b>Kanthal Coils</b> (iron + aluminium + chrome) reach 2,700 K. Chips: silicon boule, then Cutter, then Laser Engraver (with a glass lens). Plastic comes from ethylene (crack naphtha with water).","EV: Titanium = rutile + coal dust + chlorine into TiCl\u2084, a fluid. Blast it with sodium at 1,900 K, then cool the hot ingot in the Vacuum Freezer. <b>Nichrome Coils</b> reach 3,600 K. Neodymium magnets come from monazite.","IV: Tungstensteel (3,000 K) = scheelite + HCl into tungstic acid, then Electrolyzer, Mixer with steel dust, Blast Furnace and Vacuum Freezer. Platinum comes from sheldonite and aqua regia. The Nuclear Reactor burns uranium fuel rods.","LuV+: Rhodium-plated palladium, iridium cables, Naquadah Reactors, and better coils for hotter metals, up to neutronium at 9,000 K. The Fusion Reactor makes plasma for Plasma Turbines. Neutronium is fused from americium + naquadria. The Mass Fabricator turns EU into UU-Matter. The Stellar Forge makes exotic metals up to <b>Omnium</b>. Final goal: build the <b>Eternity Core</b>."];var Ut=5,Ni=[[1,0],[0,1],[-1,0],[0,-1]],mn=[[1,0,0],[0,1,0],[-1,0,0],[0,-1,0],[0,0,1],[0,0,-1]],sc=(n,e,t)=>((n+32768)*65536+(e+32768))*8+t,rc=n=>(n+2)%4,As=n=>50*2**n,ac=n=>1e3*2**n,oc=n=>16e3*4**n,xh=n=>n.kind==="tank"?oc(n.tier):ac(n.tier),vh=n=>(n.kind==="tank"?4:1)*As(n.tier),Es=n=>n&&(n.kind==="pipe"||n.kind==="tank");function lc(n){let[e,t]=Ni[n.dir],[i,s]=Ni[(n.dir+1)%4],r=[];for(let a=0;a<3;a++)for(let o=1;o<=3;o++)for(let l=-1;l<=1;l++){let c=a!==1?"casing":o===2&&l===0?"empty":"coil";r.push({x:n.x-e*o+i*l,y:n.y-t*o+s*l,z:n.z+a,part:c})}return r}function yh(n,e,t){let i=Math.imul(n|0,374761393)^Math.imul(e|0,668265263)^Math.imul(t|0,1274126177);return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967296}function $p(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var Di=16,Yp=[["coal",7,-6,3],["iron_ore",-9,-5,3.3],["copper_ore",10,4,3.2],["tin_ore",-8,7,2.9],["sand",3,11,2.7],["redstone_ore",-3,-12,2.5],["rubber_log",14,-8,2.7],["water",-15,1,2.7],["coal",-2,16,2.6],["iron_ore",17,13,3],["copper_ore",-16,-12,2.8],["tin_ore",19,-1,2.4],["salt_ore",27,14,3],["galena_ore",-28,10,3],["bauxite_ore",6,-30,3.2],["pentlandite_ore",-22,-24,3],["chromite_ore",30,-16,3],["gold_ore",-8,32,2.8],["crude_oil",22,26,3.2],["water",34,2,3],["rutile_ore",-55,-8,3.4],["scheelite_ore",50,30,3.2],["monazite_ore",12,58,3.2],["bauxite_ore",-40,40,3],["sheldonite_ore",88,-20,3.5],["uraninite_ore",-70,55,3.4],["vanadium_magnetite_ore",-30,-88,3.4],["barite_ore",60,70,3.4],["naquadah_ore",120,40,3.6],["naquadah_ore",-110,-70,3.6]],es=class n{constructor(e=20261218,t=!0){this.seed=e,this.cells=new Map,this.buildings=new Set,this.storage={},this.seen=new Set,this.made={},this.tick=0,this.settings={hazards:!0},this.rev=0,this.powerDirty=!0,this.events=[],this.nextId=1,this.nets=[],this.fnets=[],this.hubLinks=[],this.fluidDirty=!0,this.structRev=-1,this.stats={},this.patchCache=new Map,this.resCache=new Map,this.lists=null,this.fixed=new Map;for(let[i,s,r,a]of Yp){let o=Math.floor(s/Di)+","+Math.floor(r/Di);this.fixed.has(o)||this.fixed.set(o,[]),this.fixed.get(o).push({id:i,x:s,y:r,r:a})}if(this.hub=this.makeHub(),t)for(let[i,s]of Object.entries(gh()))this.give(i,s)}patches(e,t){let i=e+","+t,s=this.patchCache.get(i);if(s)return s;s=[...this.fixed.get(i)||[]];let r=e*Di+Di/2,a=t*Di+Di/2;if(Math.hypot(r,a)>26){let o=$p(Math.floor(yh(e,t,this.seed)*4294967296)),l=o(),c=l<.45?1:l<.58?2:0;for(let u=0;u<c;u++){let d=e*Di+3+Math.floor(o()*(Di-6)),h=t*Di+3+Math.floor(o()*(Di-6)),f=Math.hypot(d,h),g=ba.filter(b=>b.dist<=f),y=g.map(b=>b.w*(b.dist>0&&f-b.dist<60?2:1)),m=y.reduce((b,A)=>b+A,0)*o(),p=g[0];for(let b=0;b<g.length;b++)if(m-=y[b],m<=0){p=g[b];break}s.push({id:p.id,x:d,y:h,r:2+o()*1.6+Math.min(1.5,f/120)})}}return this.patchCache.set(i,s),s}resourceAt(e,t){let i=e*100003+t,s=this.resCache.get(i);if(s!==void 0)return s;if(s=null,Math.abs(e)<=2&&Math.abs(t)<=2)return this.resCache.set(i,s),s;let r=Math.floor(e/Di),a=Math.floor(t/Di),o=(yh(e,t,this.seed+7)-.5)*1.3;e:for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++)for(let u of this.patches(r+l,a+c))if(Math.hypot(e-u.x,t-u.y)+o<u.r){s=u.id;break e}return this.resCache.set(i,s),s}give(e,t=1){this.storage[e]=(this.storage[e]||0)+t,this.seen.has(e)||(this.seen.add(e),this.events.push({type:"seen",item:e}))}deliver(e,t=1){this.made[e]=(this.made[e]||0)+t,this.give(e,t)}count(e){return this.storage[e]||0}hasAll(e){return Object.entries(e).every(([t,i])=>(this.storage[t]||0)>=i)}take(e){for(let[t,i]of Object.entries(e))this.storage[t]-=i}missing(e){return Object.entries(e).filter(([t,i])=>(this.storage[t]||0)<i).map(([t,i])=>[t,i-(this.storage[t]||0)])}get(e,t,i){return this.cells.get(sc(e,t,i))}cellsFor(e,t,i,s){return e==="lift_up"?[[t,i,s],[t,i,s+1]]:e==="lift_down"?[[t,i,s],[t,i,s-1]]:[[t,i,s]]}makeHub(){let e=this.newBuilding("hub",0,0,0,0,0);e.cells=[];for(let t=-1;t<=1;t++)for(let i=-1;i<=1;i++)for(let s=0;s<Ut;s++){let r=sc(t,i,s);e.cells.push(r),this.cells.set(r,e)}return this.buildings.add(e),e}newBuilding(e,t,i,s,r,a){let o=Ee[e],l={id:this.nextId++,type:e,kind:o.kind,tier:t,x:i,y:s,z:r,dir:a,cells:[],status:"idle"};switch(o.kind){case"belt":l.items=[];break;case"lift":l.q=[],l.outZ=o.up?r+1:r-1;break;case"splitter":case"filter":l.held=null,l.rr=0,l.item=null;break;case"machine":case"generator":case"drill":l.buf={},l.out=[],l.fout={},l.rec=null,l.prog=0,l.lock=null,l.energy=0;break;case"pump":l.fbuf=0,l.energy=0;break;case"pipe":case"tank":l.fl=null,l.amt=0;break;case"bus_out":l.item=null,l.timer=0,l.energy=0;break;case"bus_in":l.energy=0;break;case"battery":l.energy=0;break;case"transformer":l.energy=0,l.up=!1;break}return l}canPlace(e,t,i,s,r,a){let o=Ee[e];if(!o||o.kind==="hub")return{ok:!1,reason:"Not placeable"};let[l,c]=Ii(e);if(t<l||t>c)return{ok:!1,reason:"Tier not available"};let u=this.cellsFor(e,i,s,r);for(let[,,f]of u)if(f<0||f>=Ut)return{ok:!1,reason:o.up?"No layer above":"No layer below"};if(o.kind==="drill"){if(r!==0)return{ok:!1,reason:"Drills only work on the ground layer"};let f=this.resourceAt(i,s);if(!f)return{ok:!1,reason:"No resource here"};if(ft(f))return{ok:!1,reason:`${Re[f].name} is a fluid: use a Pump`}}if(o.kind==="pump"){if(r!==0)return{ok:!1,reason:"Pumps only work on the ground layer"};if(!ft(this.resourceAt(i,s)))return{ok:!1,reason:"Pumps go on Water or Crude Oil"}}if(o.multi==="ebf"&&r+2>=Ut)return{ok:!1,reason:`The furnace is 3 layers tall: build it on layer ${Ut-2} or lower`};if(o.kind==="pipe"||o.kind==="tank"){let f=this.fluidsAround(i,s,r);if(f.length>1)return{ok:!1,reason:`Would mix ${f.map(g=>Re[g].name).join(" and ")}`}}let d=null;for(let[f,g,y]of u){let m=this.get(f,g,y);if(m){if(m.type===e&&u.length===1&&m.cells.length===1){d=m;continue}return{ok:!1,reason:"Space occupied"}}}let h=vi(e,t);if(d){if(d.tier===t)return{ok:!0,cost:{},replace:d,rotateOnly:!0};let f=vi(e,d.tier),g={...h};for(let[y,m]of Object.entries(f))g[y]=(g[y]||0)-m;h=Object.fromEntries(Object.entries(g).filter(([,y])=>y>0))}return this.hasAll(h)?{ok:!0,cost:h,replace:d}:{ok:!1,reason:"Missing materials",cost:h,missing:this.missing(h)}}place(e,t,i,s,r,a,o={}){if(!o.free){let c=this.canPlace(e,t,i,s,r,a);if(!c.ok)return null;if(c.rotateOnly)return c.replace.dir!==a&&(c.replace.dir=a,this.changed(c.replace)),c.replace;c.replace&&this.remove(c.replace,{refund:!0}),this.take(c.cost)}let l=this.newBuilding(e,t,i,s,r,a);for(let[c,u,d]of this.cellsFor(e,i,s,r)){let h=sc(c,u,d);l.cells.push(h),this.cells.set(h,l)}return this.buildings.add(l),this.changed(l),l}remove(e,t={refund:!0}){if(!(!e||e.kind==="hub"||!this.buildings.has(e))){Es(e)&&this.syncFluids();for(let i of e.cells)this.cells.get(i)===e&&this.cells.delete(i);if(this.buildings.delete(e),t.refund){for(let[i,s]of Object.entries(vi(e.type,e.tier)))this.give(i,s);for(let[i,s]of Object.entries(this.contents(e)))s>0&&Re[i]&&this.give(i,s)}this.changed(e)}}contents(e){let t={},i=(s,r=1)=>{t[s]=(t[s]||0)+r};if(e.items)for(let s of e.items)i(s.it);if(e.q)for(let s of e.q)i(s.it);if(e.held&&i(e.held),e.buf)for(let[s,r]of Object.entries(e.buf))i(s,r);if(e.out)for(let s of e.out)i(s);if(e.fout)for(let[s,r]of Object.entries(e.fout))i(s,r);if(e.rec&&e.rec.eut>=0)for(let[s,r]of Object.entries(e.rec.i))i(s,r);if(Es(e)&&e.fl&&e.amt>0&&i(e.fl,e.amt),e.kind==="pump"&&e.fbuf>0){let s=this.resourceAt(e.x,e.y);s&&i(s,e.fbuf)}return t}changed(e){this.rev++,this.lists=null,(!e||["cable","machine","generator","battery","transformer","bus_in","bus_out","drill","pump"].includes(e.kind))&&(this.powerDirty=!0),(!e||["pipe","tank","machine","generator","bus_in","bus_out","pump"].includes(e.kind))&&(this.fluidDirty=!0)}destroy(e,t,i="explode"){this.buildings.has(e)&&(this.remove(e,{refund:!1}),this.events.push({type:i,x:e.x,y:e.y,z:e.z,msg:t,b:e}))}getLists(){if(this.lists)return this.lists;let e={belts:[],lifts:[],routers:[],machines:[],cables:[],power:[],pipes:[],fdevs:[],ebfs:[]};for(let t of this.buildings){switch(t.kind){case"belt":e.belts.push(t);break;case"lift":e.lifts.push(t);break;case"splitter":case"filter":e.routers.push(t);break;case"cable":e.cables.push(t);break;case"pipe":case"tank":e.pipes.push(t);break;case"machine":case"generator":case"drill":case"bus_in":case"bus_out":case"pump":e.machines.push(t);break}Fn(t)&&e.power.push(t),cc(t)&&e.fdevs.push(t),Ee[t.type].multi==="ebf"&&e.ebfs.push(t)}return this.lists=e,e}syncFluids(){for(let e of this.fnets)for(let t of e.members)t.fl=e.fluid,t.amt=e.cap>0?e.amt*xh(t)/e.cap:0}ensureFluidNets(){this.fluidDirty&&this.buildFluidNets()}buildFluidNets(){this.syncFluids(),this.fluidDirty=!1;let e=this.getLists(),t=[];for(let i of e.pipes)i.net=null;for(let i of e.pipes){if(i.net)continue;let s={id:t.length,members:[],cap:0,amt:0,fluid:null};t.push(s);let r=new Map,a=[i];for(i.net=s;a.length;){let c=a.pop();s.members.push(c),s.cap+=xh(c),c.fl&&r.set(c.fl,(r.get(c.fl)||0)+(c.amt||0));for(let[u,d,h]of mn){let f=this.get(c.x+u,c.y+d,c.z+h);Es(f)&&!f.net&&(f.net=s,a.push(f))}}let o=null,l=-1;for(let[c,u]of r)u>l&&(o=c,l=u);s.fluid=o,s.amt=o?Math.min(s.cap,l):0}this.fnets=t;for(let i of t)i.users=0,i.devs=[];for(let i of e.fdevs){if(i.links=[],i.kind==="hub")continue;let s=new Set;for(let r=0;r<6;r++){let[a,o,l]=mn[r],c=this.get(i.x+a,i.y+o,i.z+l);Es(c)&&(i.links.push({net:c.net,rate:vh(c),dir:r}),(i.kind==="machine"||i.kind==="generator")&&!s.has(c.net)&&(s.add(c.net),c.net.users++,c.net.devs.push(i)))}}this.hubLinks=[];for(let i=0;i<Ut;i++)for(let s=-1;s<=1;s++)for(let[r,a]of[[2,s],[-2,s],[s,2],[s,-2]]){let o=this.get(r,a,i);Es(o)&&this.hubLinks.push({net:o.net,rate:vh(o)})}}fluidsAround(e,t,i){this.ensureFluidNets();let s=new Set;for(let[r,a,o]of mn){let l=this.get(e+r,t+a,i+o);if(Es(l)){let c=l.net?l.net.fluid:l.fl;c&&s.add(c)}}return[...s]}setNetFluid(e,t){this.ensureFluidNets();let i=e.net;i&&(i.fluid&&i.amt>0&&i.fluid!==t&&this.give(i.fluid,i.amt),i.fluid!==t&&(i.amt=0),i.fluid=t||null,this.syncFluids())}checkStructure(e){let t=[],i=[],s=[],r=[],a=1/0;for(let o of lc(e)){let l=o.z<Ut?this.get(o.x,o.y,o.z):null;if(o.part==="empty"){l&&i.push(o);continue}l?l.kind!==o.part?i.push(o):(r.push(l),o.part==="coil"&&(s.push(l),a=Math.min(a,jt[l.tier].heat))):t.push(o)}return e.formed=!t.length&&!i.length,e.heat=e.formed?a:0,e.missing=t,e.wrong=i,e.coils=s,e.parts=r,e}checkStructures(){this.structRev=this.rev;let e=this.getLists();for(let t of this.buildings)(t.kind==="coil"||t.kind==="casing")&&(t.owner=null);for(let t of e.ebfs){this.checkStructure(t);for(let i of t.parts)i.owner||(i.owner=t)}}structureCost(e,t){this.checkStructure(e);let i={};for(let s of e.missing)for(let[r,a]of Object.entries(s.part==="coil"?vi("coil",t):vi("heat_casing",0)))i[r]=(i[r]||0)+a;return i}buildStructure(e,t){let i=this.structureCost(e,t);if(e.wrong.length)return{ok:!1,reason:e.wrong.some(r=>r.part==="empty")?"The centre of the coil ring must be empty":"Something else is in the way"};if(e.missing.some(r=>r.z>=Ut))return{ok:!1,reason:"No room: the furnace needs 3 layers"};if(!e.missing.length)return{ok:!0,placed:0};if(!this.hasAll(i))return{ok:!1,reason:"Missing materials",missing:this.missing(i)};this.take(i);let s=e.missing;for(let r of s)this.place(r.part==="coil"?"coil":"heat_casing",r.part==="coil"?t:0,r.x,r.y,r.z,e.dir,{free:!0});return this.checkStructures(),{ok:!0,placed:s.length}}serialize(e={}){this.syncFluids();let t=[],i=s=>Math.round(s*10)/10;for(let s of this.buildings){if(s.kind==="hub")continue;let r={};s.fl&&(r.fl=s.fl,r.amt=i(s.amt)),s.fout&&Object.keys(s.fout).length&&(r.fout=s.fout),s.fbuf&&(r.fbuf=i(s.fbuf)),s.items&&s.items.length&&(r.items=s.items.map(a=>[a.it,+a.p.toFixed(3),a.s?1:0])),s.q&&s.q.length&&(r.q=s.q.map(a=>[a.it,a.t])),s.held&&(r.held=s.held),s.item&&(r.item=s.item),s.buf&&Object.keys(s.buf).length&&(r.buf=s.buf),s.out&&s.out.length&&(r.out=s.out),s.rec&&(r.rec=s.rec.key,r.prog=s.prog),s.lock!=null&&oi[s.lock]&&(r.lock=oi[s.lock].key),s.energy&&(r.energy=Math.round(s.energy)),s.up&&(r.up=1),t.push([s.type,s.tier,s.x,s.y,s.z,s.dir,r])}return JSON.stringify({v:3,seed:this.seed,tick:this.tick,storage:this.storage,seen:[...this.seen],made:this.made,settings:this.settings,b:t,...e})}static deserialize(e){let t=typeof e=="string"?JSON.parse(e):e;if(!t||t.v!==2&&t.v!==3)throw new Error("Unsupported save");let i=new n(t.seed,!1);i.tick=t.tick||0,i.storage=t.storage||{},i.seen=new Set(t.seen||Object.keys(i.storage)),i.made=t.made||{},Object.assign(i.settings,t.settings||{});let s=t.v===2,r=(a,o)=>{let l=typeof a=="string"?ic.get(a):null;return l&&l.m===o?l:null};if(s)for(let a of Object.keys(i.storage))ft(a)&&(i.storage[a]*=1e3);for(let[a,o,l,c,u,d,h]of t.b){if(!Ee[a])continue;if(s){a==="drill"&&ft(i.resourceAt(l,c))&&(a="fluid_pump"),a==="blast_furnace"&&o>=1&&(a="ebf");let m=p=>ft(p)?(i.give(p,1e3),!1):!0;if(h.items&&(h.items=h.items.filter(p=>m(p[0]))),h.q&&(h.q=h.q.filter(p=>m(p[0]))),h.held&&!m(h.held)&&delete h.held,h.out&&(h.out=h.out.filter(m)),h.buf)for(let p of Object.keys(h.buf))ft(p)&&(h.buf[p]*=1e3)}let f=i.place(a,o,l,c,u,d,{free:!0});if(!f)continue;h.fl&&Re[h.fl]&&(f.fl=h.fl,f.amt=h.amt||0),h.fout&&f.fout&&(f.fout=h.fout),h.fbuf&&f.kind==="pump"&&(f.fbuf=h.fbuf),h.items&&(f.items=h.items.map(([m,p,b])=>({it:m,p,s:!!b}))),h.q&&(f.q=h.q.map(([m,p])=>({it:m,t:p}))),h.held&&(f.held=h.held),h.item&&(f.item=h.item),h.buf&&(f.buf=h.buf),h.out&&(f.out=h.out);let g=r(h.rec,a),y=r(h.lock,a);g&&(uc(f,g),f.prog=h.prog||0),y&&(f.lock=y.id),h.energy&&(f.energy=h.energy),h.up&&(f.up=!0)}return i.events.length=0,{world:i,extra:t}}};function Fn(n){switch(n.kind){case"machine":return!Ee[n.type].nopower;case"generator":case"battery":case"transformer":case"bus_in":case"bus_out":return!0;case"drill":case"pump":return n.tier>=1;default:return!1}}function cc(n){switch(n.kind){case"pump":case"bus_in":case"bus_out":case"hub":return!0;case"machine":case"generator":return nc.has(n.type);default:return!1}}function Bi(n){switch(n.kind){case"battery":return Rt[n.tier]*2400;case"transformer":return Aa(n)*4;default:return Rt[n.tier]*64}}var Ea=n=>(n.kind==="battery"?4:2)*Rt[n.tier],Aa=n=>2*Rt[n.tier],gr=n=>n.up?n.tier-1:n.tier,Rs=n=>n.up?n.tier:n.tier-1,Xp=(n,e)=>e.heat&&n.heat>e.heat?Math.min(5,Math.floor((n.heat-e.heat)/900))*.1:0;function uc(n,e){if(n.rec=e,n.prog=0,e.eut>0&&n.kind==="machine"){let t=Math.max(0,n.tier-e.tier);n.eutEff=e.eut*4**t,n.ticksEff=Math.max(1,Math.floor(e.ticks/2**t*(1-Xp(n,e))))}else n.eutEff=e.eut,n.ticksEff=e.ticks}var qt=20,Th=2.5/qt;var qp=10,Kp=1/0,Cs=n=>Math.max(1,Math.round(30/2**n)),is=n=>n>=1?Rt[n]/8:0,dc=n=>Math.max(1,Math.round(20/2**(n-1))),ts=n=>Rt[n]*2,fc=n=>50*2**(n-1),_r=n=>1e3/Cs(n),Zp=2e3,Jp=16e3,Sh=new Map;function xr(n,e){let t=n+"|"+e,i=Sh.get(t);return i||(i=(bs[n]||[]).filter(s=>s.tier<=e),Sh.set(t,i)),i}function vr(n){return n.lock!=null&&oi[n.lock]?[oi[n.lock]]:xr(n.type,n.tier)}var bh=new Map;function Eh(n){let e=n.type+"|"+n.tier+"|"+n.lock,t=bh.get(e);if(!t){let i=new Map;for(let s of vr(n))for(let[r,a]of Object.entries(s.i))ft(r)&&i.set(r,Math.max(i.get(r)||0,a*2));t=[...i],bh.set(e,t)}return t}function pc(n,e,t){if(!n.links||!n.links.length)return 0;let i=t,s=!1;for(let r of n.links){let a=r.net;if(a.fluid!==e)continue;s=!0;let o=Math.min(i,r.rate,a.cap-a.amt);if(o>0&&(a.amt+=o,i-=o,i<=1e-9))break}if(!s)for(let r of n.links){let a=r.net;if(a.fluid!==null)continue;a.fluid=e;let o=Math.min(i,r.rate,a.cap);a.amt+=o,i-=o;break}return t-i}function jp(n,e,t){let i=0;if(!n.links)return 0;for(let s of n.links){let r=s.net;if(r.fluid!==e||r.amt<=0)continue;let a=Math.min(t-i,s.rate,r.users>1?r.amt/r.users:r.amt);if(r.amt-=a,i+=a,i>=t-1e-9)break}return i}function Os(n,e,t,i,s){switch(e.kind){case"hub":case"trash":return!0;case"belt":return i!==rc(e.dir);case"lift":return s===e.z&&i!==rc(e.dir);case"splitter":case"filter":return i===e.dir&&(t==null||!e.held&&Bh(n,e,t)>=0);case"bus_in":return e.energy>=ts(e.tier);case"machine":case"generator":{if(t==null||ft(t))return!1;let r=Ah(e).get(t);return!!r&&(r.cap>0||!(e.buf[t]>0))}default:return!1}}var Mh=new Map;function Ah(n){if(n._ii&&n._iiL===n.lock&&n._iiT===n.tier)return n._ii;let e=n.type+"|"+n.tier+"|"+n.lock,t=Mh.get(e);if(!t){t=new Map;let i=s=>t.get(s)||(t.set(s,{cap:0,cat:!1}),t.get(s));for(let s of vr(n)){for(let r in s.i){let a=i(r);a.cap=Math.max(a.cap,s.i[r]*2)}if(s.c)for(let r in s.c)i(r).cat=!0}Mh.set(e,t)}return n._ii=t,n._iiL=n.lock,n._iiT=n.tier,t}function Rh(n,e,t){e._gr!==n.rev&&(e._gr=n.rev,e._gb=[void 0,void 0,void 0,void 0]);let i=e._gb[t];if(i===void 0){let[s,r]=Ni[t];i=e._gb[t]=n.get(e.x+s,e.y+r,e.z)||null}return i}var Qp=6,Ch=(n,e,t,i)=>t!==void 0&&i===n.rev&&n.tick-t<Qp+(e.id&3);function Oh(n,e,t,i){switch(e.kind){case"hub":n.deliver(t,1);return;case"trash":return;case"belt":case"lift":em(n,e,t);return;case"splitter":case"filter":Uh(n,e,t)||(e.held=t);return;case"bus_in":e.energy-=ts(e.tier),n.deliver(t,1);return;case"machine":case"generator":e.buf[t]=(e.buf[t]||0)+1;return}}function Lh(n,e){let[t,i]=Ni[e.dir],s=e.kind==="lift"?e.outZ:e.z;return[e.x+t,e.y+i,s]}function mc(n,e,t){let i=e;for(let s=0;s<4096;s++){let[r,a,o]=Lh(n,i),l=n.get(r,a,o);if(!l||!Os(n,l,t,i.dir,o))return i;if(l.kind==="belt"||l.kind==="lift"){i=l;continue}return Oh(n,l,t,i.dir),null}return i}var gc=(n,e)=>{n.kind==="lift"?n.q.push({it:e,t:qp}):n.items.push({it:e,p:1})};function em(n,e,t){let i=mc(n,e,t);i&&gc(i,t)}function Ca(n,e,t,i,s,r){let[a,o]=Ni[s],l=n.get(e+a,t+o,i);return!l||!Os(n,l,r,s,i)||(l.kind==="belt"||l.kind==="lift")&&Ph(n,l)?!1:(Oh(n,l,r,s),!0)}function Ph(n,e){let t=Nh(n,e).last;return t.kind==="lift"?t.q.length>0:t.items.length>0}function Ih(n){n.tick++;let e=n.getLists();n.powerDirty&&_m(n,e),n.fluidDirty&&n.buildFluidNets(),n.structRev!==n.rev&&n.checkStructures(),xm(n);let t=e.machines,i=t.length,s=i?n.tick*7919%i:0;for(let r=0;r<i;r++){let a=t[(r+s)%i];n.buildings.has(a)&&cm(n,a)}lm(n);for(let r of e.routers)om(n,r);for(let r of e.lifts)im(n,r);for(let r of e.belts)tm(n,r)}function tm(n,e){let t=e.items;for(;t.length;){let i=mc(n,e,t[0].it);if(i===e)break;let s=t.shift();i&&gc(i,s.it)}}function im(n,e){let t=e.q;for(;t.length;){let i=mc(n,e,t[0].it);if(i===e)break;let s=t.shift();i&&gc(i,s.it)}}var nm=8,sm=4,rm=64;function am(n,e,t){if(e.kind!=="machine"&&e.kind!=="generator")return 0;let i=Ah(e).get(t),s=e.buf[t]||0;return i?i.cap?s<i.cap&&e.out.length<nm&&Dh(n,e)?0:s<i.cap*sm?1:3:i.cat&&!(s>0)?0:3:3}function Dh(n,e){if(e.kind!=="machine")return!0;let t=vr(e);if(t.length!==1)return!0;if(Ch(n,e,e._dt,e._dr))return e._dv;e._dt=n.tick,e._dr=n.rev,e._dv=!0;let i=!1,s=!1;for(let r in t[0].o){if(ft(r))continue;let a=xc(n,e,e.dir,r,!0);a===0?i=!0:a<1/0&&(s=!0)}return e._dv=i||!s}function Nh(n,e){if(e._endRev===n.rev)return e._end;let t=e,i=null;for(let s=0;s<4096;s++){let[r,a,o]=Lh(n,t),l=n.get(r,a,o);if(l&&(l.kind==="belt"||l.kind==="lift")){if(l===e||!Os(n,l,null,t.dir,o))break;t=l;continue}i={b:l||null,dir:t.dir,z:o,last:t};break}return i||(i={b:null,last:t}),e._end=i,e._endRev=n.rev,i}function _c(n,e){return n.kind==="splitter"?[n.dir,(n.dir+3)%4,(n.dir+1)%4]:!n.item||e===n.item?[n.dir]:[(n.dir+3)%4,(n.dir+1)%4]}function wh(n,e,t,i,s,r){if(!e)return r?1/0:2;switch(e.kind){case"hub":case"bus_in":return n.count(t)<rm?0:r?1/0:2;case"trash":return r?1/0:2;case"machine":case"generator":return Os(n,e,t,i,s)?am(n,e,t):1/0;case"splitter":case"filter":{if(i!==e.dir)return 1/0;e._mr!==n.rev&&(e._mr=n.rev,e._mw=new Map,e._mc=new Map);let a=r?e._mc:e._mw,o=a.get(t);if(o&&Ch(n,e,o.t,n.rev))return o.v;let l={v:1/0,t:n.tick};a.set(t,l);let c=1/0;for(let u of _c(e,t))c=Math.min(c,xc(n,e,u,t,r));return c===2&&(c=2.5),l.v=c}default:return 1/0}}function xc(n,e,t,i,s){let r=Rh(n,e,t);if(!r)return 1/0;if(r.kind==="belt"||r.kind==="lift"){if(!Os(n,r,i,t,e.z))return 1/0;let a=Nh(n,r);return wh(n,a.b,i,a.dir,a.z,s)}return wh(n,r,i,t,e.z,s)}var hc=0;function Bh(n,e,t){if(hc>64)return-1;let i=_c(e,t),s=i.length,r=i.map(o=>xc(n,e,o,t,!1)),a=Math.min(...r);if(a===1/0)return-1;hc++;try{for(let o=0;o<s;o++){let l=(e.rr+o)%s;if(r[l]!==a)continue;let c=Rh(n,e,i[l]);if(c&&Os(n,c,t,i[l],e.z)&&!((c.kind==="belt"||c.kind==="lift")&&Ph(n,c)))return l}}finally{hc--}return-1}function Uh(n,e,t){let i=Bh(n,e,t);if(i<0)return!1;let s=_c(e,t);return e.rr=(i+1)%s.length,Ca(n,e.x,e.y,e.z,s[i],t)}function om(n,e){e.held&&Uh(n,e,e.held)&&(e.held=null)}function lm(n){for(let e of n.hubLinks){let t=e.net;if(!t.fluid||t.amt<=0)continue;let i=Math.min(e.rate,t.amt);t.amt-=i,n.deliver(t.fluid,i)}}function cm(n,e){switch(e.kind){case"drill":return fm(n,e);case"pump":return pm(n,e);case"bus_out":return gm(n,e);case"bus_in":return mm(n,e)}for(let i=0;i<2&&e.out.length&&Ca(n,e.x,e.y,e.z,e.dir,e.out[0]);i++)e.out.shift();if(e.links&&e.links.length){for(let i in e.fout)e.fout[i]-=pc(e,i,e.fout[i]),e.fout[i]<=1e-6&&delete e.fout[i];if(Dh(n,e))for(let[i,s]of Eh(e)){let r=e.buf[i]||0;if(r<s){let a=jp(e,i,s-r);a>0&&(e.buf[i]=r+a)}}}if(Ee[e.type].multi&&!e.formed){e.status="nostruct";return}if(!e.rec){if(e.out.length>=Kp){e.status="blocked";return}for(let s in e.fout)if(e.fout[s]>=Jp){e.status="blocked";return}if(!um(n,e)){e.status="blocked";return}let i=dm(e);if(i!==!0){e.status=i||"idle";return}}let t=e.rec;if(t.heat&&t.heat>(e.heat||0)){e.status="noheat";return}if(t.eut>=0)if(e.energy>=e.eutEff)e.energy-=e.eutEff,e.prog++,e.status="work";else{e.status="nopower";return}else{let i=-t.eut,s=Bi(e);if(e.energy+i<=s)e.energy+=i,e.prog++,e.status="work";else{e.status="full";return}}if(e.prog>=e.ticksEff){for(let[i,s]of Object.entries(t.o))if(ft(i))e.fout[i]=(e.fout[i]||0)+s;else for(let r=0;r<s;r++)e.out.push(i);e.rec=null,e.prog=0,t.eut>=0&&(n.stats.crafted=(n.stats.crafted||0)+1)}}function um(n,e){let t=vr(e);if(t.length!==1||!e.links||!e.links.length)return!0;let i=!1;for(let s in t[0].o){if(!ft(s))return!0;for(let r of e.links){let a=r.net;if(a.fluid===null)return!0;if(a.fluid!==s)continue;i=!0;let o=hm(n,a);if(!o||a.amt<2*o)return!0}}return!i}function hm(n,e){if(e._nt===n.tick&&e._nf===e.fluid)return e._need;let t=0;for(let i of e.devs||[])for(let[s,r]of Eh(i))s===e.fluid&&(t+=r);for(let i of n.hubLinks||[])i.net===e&&(t=0);return e._nt=n.tick,e._nf=e.fluid,e._need=t,t}function dm(n){let e=!1;for(let t of vr(n)){let i=!0;for(let s in t.i)if((n.buf[s]||0)<t.i[s]-1e-6){i=!1;break}if(i&&t.c){for(let s in t.c)if((n.buf[s]||0)<t.c[s]){i=!1;break}}if(i){if(t.heat&&t.heat>(n.heat||0)){e=!0;continue}for(let s in t.i)n.buf[s]-=t.i[s],n.buf[s]<=1e-6&&delete n.buf[s];return uc(n,t),!0}}return e?"noheat":!1}function fm(n,e){e.out.length&&Ca(n,e.x,e.y,e.z,e.dir,e.out[0])&&e.out.shift();let t=n.resourceAt(e.x,e.y);if(!t||e.z!==0||ft(t)){e.status="idle";return}if(e.out.length>=2){e.status="blocked";return}if(e.tier>=1){let i=is(e.tier);if(e.energy<i){e.status="nopower";return}e.energy-=i}e.status="work",++e.prog>=Cs(e.tier)&&(e.prog=0,e.out.push(t))}function pm(n,e){let t=n.resourceAt(e.x,e.y),i=t&&e.z===0&&ft(t);if(i&&e.fbuf>0&&(e.fbuf-=pc(e,t,e.fbuf)),!i){e.status="idle";return}let s=_r(e.tier);if(e.fbuf+s>Zp){e.status="blocked";return}if(e.tier>=1){let r=is(e.tier);if(e.energy<r){e.status="nopower";return}e.energy-=r}e.fbuf+=s,e.status="work"}function mm(n,e){if(e.status=e.energy>=ts(e.tier)?"work":"nopower",!e.links||!e.links.length)return;let t=ts(e.tier)/1e3;for(let i of e.links){let s=i.net;if(!s.fluid||s.amt<=0)continue;let r=Math.min(i.rate,s.amt,e.energy/t);if(r<=0){e.status="nopower";continue}s.amt-=r,e.energy-=r*t,n.deliver(s.fluid,r)}}function gm(n,e){if(!e.item){e.status="idle";return}let t=ts(e.tier);if(ft(e.item)){let i=n.storage[e.item]||0;if(i<=0){e.status="idle";return}if(!e.links||!e.links.length){e.status="blocked";return}let s=Math.min(i,fc(e.tier),e.energy*1e3/t);if(s<=0){e.status="nopower";return}let r=pc(e,e.item,s);n.storage[e.item]=i-r,e.energy-=r*t/1e3,e.status=r>0?"work":"blocked";return}if(e.energy<t){e.status="nopower";return}if((n.storage[e.item]||0)<=0){e.status="idle";return}e.status="work",!(++e.timer<dc(e.tier))&&(Ca(n,e.x,e.y,e.z,e.dir,e.item)?(n.storage[e.item]--,e.energy-=t,e.timer=0):e.status="blocked")}function _m(n,e=n.getLists()){n.powerDirty=!1;let t=new Map,i=[],s=o=>o.kind==="cable"||o.kind!=="transformer"&&Fn(o),r=[...e.cables,...e.power.filter(s)];for(let o of r){if(t.has(o))continue;let l={id:i.length,cables:[],gens:[],sinks:[],bats:[],trIn:[],trOut:[],vt:-1,supply:0,demand:0,maxTier:-1};i.push(l);let c=[o];for(t.set(o,l);c.length;){let u=c.pop();u.kind==="cable"&&l.cables.push(u);for(let[d,h,f]of[[u.x,u.y,u.z]])for(let[g,y,m]of mn){let p=n.get(d+g,h+y,f+m);p&&p!==u&&s(p)&&!t.has(p)&&(t.set(p,l),c.push(p))}}}let a=(o,l)=>o.kind==="generator"?"gens":o.kind==="battery"?"bats":o.kind==="transformer"?l===o.dir?"trOut":"trIn":"sinks";for(let o of e.power){o.nets=[];let l=(c,u)=>{c[u].includes(o)||c[u].push(o),o.nets.includes(c)||o.nets.push(c)};if(t.has(o)){l(t.get(o),a(o,-1));continue}for(let c=0;c<6;c++){let[u,d,h]=mn[c],f=n.get(o.x+u,o.y+d,o.z+h);!f||!t.has(f)||l(t.get(f),a(o,c))}}for(let o of i){let l=-1;for(let c of o.gens)l=Math.max(l,c.tier);for(let c of o.bats)l=Math.max(l,c.tier);for(let c of o.trOut)l=Math.max(l,Rs(c));o.maxTier=l}for(let o of e.cables)o.net=t.get(o);n.nets=i}function Ra(n){return n.kind==="transformer"?gr(n):n.tier}function xm(n){let e=n.settings.hazards;for(let t of n.nets){let i=0,s=0,r=-1;for(let u of t.gens){let d=Math.min(u.energy,2*Rt[u.tier]);u._o=d,i+=d,d>0&&(r=Math.max(r,u.tier))}for(let u of t.trOut){let d=Math.min(u.energy,Aa(u));u._o=d,i+=d,d>0&&(r=Math.max(r,Rs(u)))}for(let u of t.bats){let d=Math.min(u.energy,Ea(u));u._o=d,s+=d,d>0&&(r=Math.max(r,u.tier))}if(t.vt=r,r>=0&&e){let u=!1;for(let d of t.cables)d.tier<r&&(n.destroy(d,`${tt[d.tier]} cable burned: it carried ${tt[r]} (${Rt[r]} V)`,"burn"),u=!0);for(let d of[...t.sinks,...t.trIn,...t.bats])Ra(d)<r&&(n.destroy(d,`${Ee[d.type].name} (${tt[Ra(d)]}) exploded: it received ${tt[r]} (${Rt[r]} V)`),u=!0);if(u){t.dead=!0;continue}}let a=0,o=0,l=[];for(let u of t.sinks){if(r>=0&&Ra(u)<r){u.overvolt=!0;continue}u.overvolt=!1;let d=Math.max(0,Math.min(Bi(u)-u.energy,Ea(u)));d>0&&(u._d=d,a+=d,l.push(u))}for(let u of t.trIn){if(r>=0&&Ra(u)<r)continue;let d=Math.max(0,Math.min(Bi(u)-u.energy,Aa(u)));d>0&&(u._d=d,a+=d,l.push(u))}for(let u of t.bats)u._c=Math.max(0,Math.min(Bi(u)-u.energy,Ea(u))),o+=u._c;let c=0;if(i>=a){for(let d of l)d.energy=Math.min(Bi(d),d.energy+d._d);let u=Math.min(i-a,o);if(u>0)for(let d of t.bats)d.energy+=d._c*(u/o);if(c=a+u,i>0){let d=c/i;for(let h of t.gens)h.energy-=h._o*d;for(let h of t.trOut)h.energy-=h._o*d}}else{let u=Math.min(a-i,s),d=(i+u)/a;for(let h of l)h.energy=Math.min(Bi(h),h.energy+h._d*d);for(let h of t.gens)h.energy-=h._o;for(let h of t.trOut)h.energy-=h._o;if(u>0)for(let h of t.bats)h.energy-=h._o*(u/s);c=i+u}t.supply=t.supply*.9+(i+s)*.1,t.demand=t.demand*.9+a*.1,t.used=(t.used||0)*.9+c*.1}}var ko="187";var md=0,Zc=1,gd=2;var cs=1,_d=2,nr=3,qn=0,di=1,fi=2,us=0,sr=1,Jc=2,jc=3,Qc=4,xd=5;var hs=100,vd=101,yd=102,Sd=103,bd=104,Md=200,wd=201,Td=202,Ed=203,eu=204,tu=205,Ad=206,Rd=207,Cd=208,Od=209,Ld=210,Pd=211,Id=212,Dd=213,Nd=214,ro=0,ao=1,oo=2,Ys=3,lo=4,co=5,uo=6,ho=7,zo=0,Bd=1,Ud=2,ln=0,iu=1,nu=2,su=3,ru=4,au=5,ou=6,lu=7;var cu=300,ds=301,rr=302,Go=303,Ho=304,os=1e3,rn=1001,fo=1002,Lt=1003,Fd=1004;var fs=1005;var ui=1006,Vo=1007;var Pn=1008;var gi=1009,uu=1010,hu=1011,ar=1012,Wo=1013,qi=1014,ki=1015,Ki=1016,$o=1017,Yo=1018,ps=1020,du=35902,fu=35899,pu=1021,mu=1022,Zi=1023,wn=1026,In=1027,Xo=1028,qo=1029,Kn=1030,Ko=1031;var Zo=1033,Zr=33776,Jr=33777,jr=33778,Qr=33779,Jo=35840,jo=35841,Qo=35842,el=35843,tl=36196,il=37492,nl=37496,sl=37488,rl=37489,ea=37490,al=37491,ol=37808,ll=37809,cl=37810,ul=37811,hl=37812,dl=37813,fl=37814,pl=37815,ml=37816,gl=37817,_l=37818,xl=37819,vl=37820,yl=37821,Sl=36492,bl=36494,Ml=36495,wl=36283,Tl=36284,ta=36285,El=36286;var Rr=2300,po=2301,io=2302,Hc=2303,Vc=2400,Wc=2401,$c=2402;var kd=3200;var Al=0,zd=1,Ji="",ni="srgb",Cr="srgb-linear",Or="linear",at="srgb";var no=7680;var Gd=519,Hd=512,Vd=513,Wd=514,gu=515,$d=516,Yd=517,_u=518,xu=519,Xd=35044,vu=35048;var yu="300 es",Fi=2e3,Xs=2001;function vm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ym(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Lr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qd(){let n=Lr("canvas");return n.style.display="block",n}var Fh={},qs=null;function Su(...n){let e="THREE."+n.shift();qs?qs("log",e,...n):console.log(e,...n)}function Kd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Le(...n){n=Kd(n);let e="THREE."+n.shift();if(qs)qs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ie(...n){n=Kd(n);let e="THREE."+n.shift();if(qs)qs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ar(...n){let e=n.join(" ");e in Fh||(Fh[e]=!0,Le(...n))}function Zd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Jd={[ro]:ro,[oo]:uo,[lo]:lo,[Ys]:co,[ao]:ao,[uo]:oo,[ho]:ho,[co]:Ys},an=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var so=Math.PI/180,mo=180/Math.PI;function ia(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ti[n&255]+ti[n>>8&255]+ti[n>>16&255]+ti[n>>24&255]+"-"+ti[e&255]+ti[e>>8&255]+"-"+ti[e>>16&15|64]+ti[e>>24&255]+"-"+ti[t&63|128]+ti[t>>8&255]+"-"+ti[t>>16&255]+ti[t>>24&255]+ti[i&255]+ti[i>>8&255]+ti[i>>16&255]+ti[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Sm(n,e){return(n%e+e)%e}function vc(n,e,t){return(1-t)*n+t*e}function jd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bm(n,e){if(e.constructor===Float32Array)return n;let t=bu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Mm(n,e){if(e.constructor===Float32Array)return n;let t=bu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Au=class Au{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Au.prototype.isVector2=!0;var qe=Au,mi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(d!==y||l!==h||c!==f||u!==g){let m=l*h+c*f+u*g+d*y;m<0&&(h=-h,f=-f,g=-g,y=-y,m=-m);let p=1-o;if(m<.9995){let b=Math.acos(m),A=Math.sin(b);p=Math.sin(p*b)/A,o=Math.sin(o*b)/A,l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+y*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+y*o;let b=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=b,c*=b,u*=b,d*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-o*f,e[t+2]=c*g+u*f+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ru=class Ru{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yc.copy(this).projectOnVector(e),this.sub(yc)}reflect(e){return this.sub(yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ru.prototype.isVector3=!0;var U=Ru,yc=new U,kh=new mi,Cu=class Cu{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],y=s[0],m=s[3],p=s[6],b=s[1],A=s[4],S=s[7],E=s[2],T=s[5],_=s[8];return r[0]=a*y+o*b+l*E,r[3]=a*m+o*A+l*T,r[6]=a*p+o*S+l*_,r[1]=c*y+u*b+d*E,r[4]=c*m+u*A+d*T,r[7]=c*p+u*S+d*_,r[2]=h*y+f*b+g*E,r[5]=h*m+f*A+g*T,r[8]=h*p+f*S+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=t*d+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*c-u*i)*y,e[2]=(o*i-s*a)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ar("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sc.makeScale(e,t)),this}rotate(e){return Ar("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sc.makeRotation(-e)),this}translate(e,t){return Ar("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Cu.prototype.isMatrix3=!0;var Ne=Cu,Sc=new Ne,zh=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wm(){let n={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===at&&(s.r=Mn(s.r),s.g=Mn(s.g),s.b=Mn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?Or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Cr]:{primaries:e,whitePoint:i,transfer:Or,toXYZ:zh,fromXYZ:Gh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:e,whitePoint:i,transfer:at,toXYZ:zh,fromXYZ:Gh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),n}var Qe=wm();function Mn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $s(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ls,go=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ls===void 0&&(Ls=Lr("canvas")),Ls.width=e.width,Ls.height=e.height;let s=Ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ls}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mn(t[i]/255)*255):t[i]=Mn(t[i]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tm=0,Ks=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=ia(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bc(s[a].image)):r.push(bc(s[a]))}else r=bc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function bc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?go.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var Em=0,Mc=new U,hi=class n extends an{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=rn,s=rn,r=ui,a=Pn,o=Zi,l=gi,c=n.DEFAULT_ANISOTROPY,u=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=ia(),this.name="",this.source=new Ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case os:e.x=e.x-Math.floor(e.x);break;case rn:e.x=e.x<0?0:1;break;case fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case os:e.y=e.y-Math.floor(e.y);break;case rn:e.y=e.y<0?0:1;break;case fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hi.DEFAULT_IMAGE=null;hi.DEFAULT_MAPPING=cu;hi.DEFAULT_ANISOTROPY=1;var Ou=class Ou{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,S=(f+1)/2,E=(p+1)/2,T=(u+h)/4,_=(d+y)/4,M=(g+m)/4;return A>S&&A>E?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=T/i,r=_/i):S>E?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=T/s,r=M/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=_/r,s=M/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-y)/b,this.z=(h-u)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ou.prototype.isVector4=!0;var Mt=Ou,_o=class extends an{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new hi({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ui,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ks(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends _o{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Pr=class extends hi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xo=class extends hi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Fo=class Fo{constructor(e,t,i,s,r,a,o,l,c,u,d,h,f,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,d,h,f,g,y,m)}set(e,t,i,s,r,a,o,l,c,u,d,h,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fo().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ps.setFromMatrixColumn(e,0).length(),r=1/Ps.setFromMatrixColumn(e,1).length(),a=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,g=o*u,y=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-y*c,t[9]=-o*l,t[2]=y-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,g=c*u,y=c*d;t[0]=h+y*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=y+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,g=c*u,y=c*d;t[0]=h-y*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=y-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,g=o*u,y=o*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+y,t[1]=l*d,t[5]=y*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*u,t[4]=y-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-y*d}else if(e.order==="XZY"){let h=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+y,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Am,e,Rm)}lookAt(e,t,i){let s=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),kn.crossVectors(i,yi),kn.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),kn.crossVectors(i,yi)),kn.normalize(),Oa.crossVectors(yi,kn),s[0]=kn.x,s[4]=Oa.x,s[8]=yi.x,s[1]=kn.y,s[5]=Oa.y,s[9]=yi.y,s[2]=kn.z,s[6]=Oa.z,s[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],y=i[6],m=i[10],p=i[14],b=i[3],A=i[7],S=i[11],E=i[15],T=s[0],_=s[4],M=s[8],D=s[12],C=s[1],I=s[5],F=s[9],H=s[13],O=s[2],W=s[6],Z=s[10],V=s[14],ie=s[3],X=s[7],ee=s[11],te=s[15];return r[0]=a*T+o*C+l*O+c*ie,r[4]=a*_+o*I+l*W+c*X,r[8]=a*M+o*F+l*Z+c*ee,r[12]=a*D+o*H+l*V+c*te,r[1]=u*T+d*C+h*O+f*ie,r[5]=u*_+d*I+h*W+f*X,r[9]=u*M+d*F+h*Z+f*ee,r[13]=u*D+d*H+h*V+f*te,r[2]=g*T+y*C+m*O+p*ie,r[6]=g*_+y*I+m*W+p*X,r[10]=g*M+y*F+m*Z+p*ee,r[14]=g*D+y*H+m*V+p*te,r[3]=b*T+A*C+S*O+E*ie,r[7]=b*_+A*I+S*W+E*X,r[11]=b*M+A*F+S*Z+E*ee,r[15]=b*D+A*H+S*V+E*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15],b=l*f-c*h,A=o*f-c*d,S=o*h-l*d,E=a*f-c*u,T=a*h-l*u,_=a*d-o*u;return t*(y*b-m*A+p*S)-i*(g*b-m*E+p*T)+s*(g*A-y*E+p*_)-r*(g*S-y*T+m*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],b=t*o-i*a,A=t*l-s*a,S=t*c-r*a,E=i*l-s*o,T=i*c-r*o,_=s*c-r*l,M=u*y-d*g,D=u*m-h*g,C=u*p-f*g,I=d*m-h*y,F=d*p-f*y,H=h*p-f*m,O=b*H-A*F+S*I+E*C-T*D+_*M;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/O;return e[0]=(o*H-l*F+c*I)*W,e[1]=(s*F-i*H-r*I)*W,e[2]=(y*_-m*T+p*E)*W,e[3]=(h*T-d*_-f*E)*W,e[4]=(l*C-a*H-c*D)*W,e[5]=(t*H-s*C+r*D)*W,e[6]=(m*S-g*_-p*A)*W,e[7]=(u*_-h*S+f*A)*W,e[8]=(a*F-o*C+c*M)*W,e[9]=(i*C-t*F-r*M)*W,e[10]=(g*T-y*S+p*b)*W,e[11]=(d*S-u*T-f*b)*W,e[12]=(o*D-a*I-l*M)*W,e[13]=(t*I-i*D+s*M)*W,e[14]=(y*A-g*E-m*b)*W,e[15]=(u*E-d*A+h*b)*W,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,g=r*d,y=a*u,m=a*d,p=o*d,b=l*c,A=l*u,S=l*d,E=i.x,T=i.y,_=i.z;return s[0]=(1-(y+p))*E,s[1]=(f+S)*E,s[2]=(g-A)*E,s[3]=0,s[4]=(f-S)*T,s[5]=(1-(h+p))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(g+A)*_,s[9]=(m-b)*_,s[10]=(1-(h+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ps.set(s[0],s[1],s[2]).length(),o=Ps.set(s[4],s[5],s[6]).length(),l=Ps.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hi.copy(this);let c=1/a,u=1/o,d=1/l;return Hi.elements[0]*=c,Hi.elements[1]*=c,Hi.elements[2]*=c,Hi.elements[4]*=u,Hi.elements[5]*=u,Hi.elements[6]*=u,Hi.elements[8]*=d,Hi.elements[9]*=d,Hi.elements[10]*=d,t.setFromRotationMatrix(Hi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Fi,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===Fi)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Xs)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Fi,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===Fi)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Xs)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Fo.prototype.isMatrix4=!0;var st=Fo,Ps=new U,Hi=new st,Am=new U(0,0,0),Rm=new U(1,1,1),kn=new U,Oa=new U,yi=new U,Hh=new st,Vh=new mi,Tn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var Zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cm=0,Wh=new U,Is=new mi,gn=new st,La=new U,yr=new U,Om=new U,Lm=new mi,$h=new U(1,0,0),Yh=new U(0,1,0),Xh=new U(0,0,1),qh={type:"added"},Pm={type:"removed"},Ds={type:"childadded",child:null},wc={type:"childremoved",child:null},si=class n extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=ia(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new Tn,i=new mi,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new Ne}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis($h,e)}rotateY(e){return this.rotateOnAxis(Yh,e)}rotateZ(e){return this.rotateOnAxis(Xh,e)}translateOnAxis(e,t){return Wh.copy(e).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($h,e)}translateY(e){return this.translateOnAxis(Yh,e)}translateZ(e){return this.translateOnAxis(Xh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?La.copy(e):La.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(yr,La,this.up):gn.lookAt(La,yr,this.up),this.quaternion.setFromRotationMatrix(gn),s&&(gn.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(gn),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ie("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qh),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):Ie("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pm),wc.child=e,this.dispatchEvent(wc),wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qh),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,Om),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,Lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};si.DEFAULT_UP=new U(0,1,0);si.DEFAULT_MATRIX_AUTO_UPDATE=!0;si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=class extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}},Im={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Im)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new bn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Pa={h:0,s:0,l:0};function Tc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Qe.workingColorSpace){if(e=Sm(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Tc(a,r,e+1/3),this.g=Tc(a,r,e),this.b=Tc(a,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=ni){function i(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ni){let i=Qd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mn(e.r),this.g=Mn(e.g),this.b=Mn(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return Qe.workingToColorSpace(ii.copy(this),e),Math.round(et(ii.r*255,0,255))*65536+Math.round(et(ii.g*255,0,255))*256+Math.round(et(ii.b*255,0,255))}getHexString(e=ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(ii.copy(this),t);let i=ii.r,s=ii.g,r=ii.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(ii.copy(this),t),e.r=ii.r,e.g=ii.g,e.b=ii.b,e}getStyle(e=ni){Qe.workingToColorSpace(ii.copy(this),e);let t=ii.r,i=ii.g,s=ii.b;return e!==ni?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(Pa);let i=vc(zn.h,Pa.h,t),s=vc(zn.s,Pa.s,t),r=vc(zn.l,Pa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ii=new Ge;Ge.NAMES=Qd;var Ir=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Dr=class extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vi=new U,_n=new U,Ec=new U,xn=new U,Ns=new U,Bs=new U,Kh=new U,Ac=new U,Rc=new U,Cc=new U,Oc=new Mt,Lc=new Mt,Pc=new Mt,Sn=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Vi.subVectors(e,t),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Vi.subVectors(s,t),_n.subVectors(i,t),Ec.subVectors(e,t);let a=Vi.dot(Vi),o=Vi.dot(_n),l=Vi.dot(Ec),c=_n.dot(_n),u=_n.dot(Ec),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,xn)===null?!1:xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xn.x),l.addScaledVector(a,xn.y),l.addScaledVector(o,xn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Oc.setScalar(0),Lc.setScalar(0),Pc.setScalar(0),Oc.fromBufferAttribute(e,t),Lc.fromBufferAttribute(e,i),Pc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Oc,r.x),a.addScaledVector(Lc,r.y),a.addScaledVector(Pc,r.z),a}static isFrontFacing(e,t,i,s){return Vi.subVectors(i,t),_n.subVectors(e,t),Vi.cross(_n).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vi.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),Vi.cross(_n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ns.subVectors(s,i),Bs.subVectors(r,i),Ac.subVectors(e,i);let l=Ns.dot(Ac),c=Bs.dot(Ac);if(l<=0&&c<=0)return t.copy(i);Rc.subVectors(e,s);let u=Ns.dot(Rc),d=Bs.dot(Rc);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Ns,a);Cc.subVectors(e,r);let f=Ns.dot(Cc),g=Bs.dot(Cc);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Bs,o);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return Kh.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(Kh,o);let p=1/(m+y+h);return a=y*p,o=h*p,t.copy(i).addScaledVector(Ns,a).addScaledVector(Bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},on=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wi):Wi.fromBufferAttribute(r,a),Wi.applyMatrix4(e.matrixWorld),this.expandByPoint(Wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ia.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ia.copy(i.boundingBox)),Ia.applyMatrix4(e.matrixWorld),this.union(Ia)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wi),Wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sr),Da.subVectors(this.max,Sr),Us.subVectors(e.a,Sr),Fs.subVectors(e.b,Sr),ks.subVectors(e.c,Sr),Gn.subVectors(Fs,Us),Hn.subVectors(ks,Fs),ns.subVectors(Us,ks);let t=[0,-Gn.z,Gn.y,0,-Hn.z,Hn.y,0,-ns.z,ns.y,Gn.z,0,-Gn.x,Hn.z,0,-Hn.x,ns.z,0,-ns.x,-Gn.y,Gn.x,0,-Hn.y,Hn.x,0,-ns.y,ns.x,0];return!Ic(t,Us,Fs,ks,Da)||(t=[1,0,0,0,1,0,0,0,1],!Ic(t,Us,Fs,ks,Da))?!1:(Na.crossVectors(Gn,Hn),t=[Na.x,Na.y,Na.z],Ic(t,Us,Fs,ks,Da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vn=[new U,new U,new U,new U,new U,new U,new U,new U],Wi=new U,Ia=new on,Us=new U,Fs=new U,ks=new U,Gn=new U,Hn=new U,ns=new U,Sr=new U,Da=new U,Na=new U,ss=new U;function Ic(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ss.fromArray(n,r);let o=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=e.dot(ss),c=t.dot(ss),u=i.dot(ss);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ft=new U,Ba=new qe,Dm=0,Yi=class extends an{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Xd,this.updateRanges=[],this.gpuType=ki,this.version=0,this._normalizationScale=e!==void 0?bu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ba.fromBufferAttribute(this,t),Ba.applyMatrix3(e),this.setXY(t,Ba.x,Ba.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mm(e,this.array)}};var Nr=class extends Yi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Br=class extends Yi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ci=class extends Yi{constructor(e,t,i){super(new Float32Array(e),t,i)}},Nm=new on,br=new U,Dc=new U,En=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Nm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);let t=br.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(br,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(Dc)),this.expandByPoint(br.copy(e.center).sub(Dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bm=0,Ui=new st,Nc=new si,zs=new U,Si=new on,Mr=new on,Kt=new U,Xi=class n extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=ia(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vm(e)?Br:Nr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ne().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ui.makeRotationFromQuaternion(e),this.applyMatrix4(Ui),this}rotateX(e){return Ui.makeRotationX(e),this.applyMatrix4(Ui),this}rotateY(e){return Ui.makeRotationY(e),this.applyMatrix4(Ui),this}rotateZ(e){return Ui.makeRotationZ(e),this.applyMatrix4(Ui),this}translate(e,t,i){return Ui.makeTranslation(e,t,i),this.applyMatrix4(Ui),this}scale(e,t,i){return Ui.makeScale(e,t,i),this.applyMatrix4(Ui),this}lookAt(e){return Nc.lookAt(e),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ci(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(Si.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Mr.setFromBufferAttribute(o),this.morphTargetsRelative?(Kt.addVectors(Si.min,Mr.min),Si.expandByPoint(Kt),Kt.addVectors(Si.max,Mr.max),Si.expandByPoint(Kt)):(Si.expandByPoint(Mr.min),Si.expandByPoint(Mr.max))}Si.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Kt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Kt.fromBufferAttribute(o,c),l&&(zs.fromBufferAttribute(e,c),Kt.add(zs)),s=Math.max(s,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Yi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new U,l[D]=new U;let u=new U,d=new U,h=new U,f=new qe,g=new qe,y=new qe,m=new U,p=new U;function b(D,C,I){c[D]=c[C]=c[I]=1,u.fromBufferAttribute(i,D),d.fromBufferAttribute(i,C),h.fromBufferAttribute(i,I),f.fromBufferAttribute(r,D),g.fromBufferAttribute(r,C),y.fromBufferAttribute(r,I),d.sub(u),h.sub(u),g.sub(f),y.sub(f);let F=1/(g.x*y.y-y.x*g.y);isFinite(F)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(h,-g.y).multiplyScalar(F),p.copy(h).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(F),o[D].add(m),o[C].add(m),o[I].add(m),l[D].add(p),l[C].add(p),l[I].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let D=0,C=A.length;D<C;++D){let I=A[D],F=I.start,H=I.count;for(let O=F,W=F+H;O<W;O+=3)b(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let S=new U,E=new U,T=new U,_=new U;function M(D){T.fromBufferAttribute(s,D),_.copy(T);let C=o[D];S.copy(C),S.sub(T.multiplyScalar(T.dot(C))).normalize(),E.crossVectors(_,C);let F=E.dot(l[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,F)}for(let D=0,C=i.count;D<C;++D)c[D]&&M(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Yi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,d=new U;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new Yi(h,u,d)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Bc=new U,Um=new U,Fm=new Ne,$i=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Bc.subVectors(i,t).cross(Um.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Bc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Fm.getNormalMatrix(e),s=this.coplanarPoint(Bc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},km=0,An=class extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=ia(),this.name="",this.type="Material",this.blending=sr,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eu,this.blendDst=tu,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=no,this.stencilZFail=no,this.stencilZPass=no,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new $i().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var yn=new U,Uc=new U,Ua=new U,Fa=new U,js=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yn.copy(this.origin).addScaledVector(this.direction,t),yn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Uc.copy(e).add(t).multiplyScalar(.5),Ua.copy(t).sub(e).normalize(),Fa.copy(this.origin).sub(Uc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ua),o=Fa.dot(this.direction),l=-Fa.dot(Ua),c=Fa.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let y=1/u;d*=y,h*=y,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Uc).addScaledVector(Ua,h),f}intersectSphere(e,t){if(e.radius<0)return null;yn.subVectors(e.center,this.origin);let i=yn.dot(this.direction),s=yn.dot(yn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,yn)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,y=t.y-a.y,m=t.z-a.z,p=i.x-a.x,b=i.y-a.y,A=i.z-a.z,S=Math.abs(l),E=Math.abs(c),T=Math.abs(u),_,M,D,C,I,F,H,O,W,Z,V,ie;if(S>=E&&S>=T?(D=l,F=d,W=g,ie=p,l>=0?(_=c,M=u,C=h,I=f,H=y,O=m,Z=b,V=A):(_=u,M=c,C=f,I=h,H=m,O=y,Z=A,V=b)):E>=T?(D=c,F=h,W=y,ie=b,c>=0?(_=u,M=l,C=f,I=d,H=m,O=g,Z=A,V=p):(_=l,M=u,C=d,I=f,H=g,O=m,Z=p,V=A)):(D=u,F=f,W=m,ie=A,u>=0?(_=l,M=c,C=d,I=h,H=g,O=y,Z=p,V=b):(_=c,M=l,C=h,I=d,H=y,O=g,Z=b,V=p)),D===0)return null;let X=_/D,ee=M/D,te=1/D,Me=C-X*F,ke=I-ee*F,J=H-X*W,ge=O-ee*W,ye=Z-X*ie,Ce=V-ee*ie,_e=ye*ge-Ce*J,He=Me*Ce-ke*ye,It=J*ke-ge*Me;if(s){if(_e<0||He<0||It<0)return null}else if((_e<0||He<0||It<0)&&(_e>0||He>0||It>0))return null;let Pe=_e+He+It;if(Pe===0)return null;let ot=te*(_e*F+He*W+It*ie);return(Pe>0?ot<0:ot>0)?null:this.at(ot/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rn=class extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zh=new st,rs=new js,ka=new En,Jh=new U,za=new U,Ga=new U,Ha=new U,Fc=new U,Va=new U,jh=new U,Wa=new U,xt=class extends si{constructor(e=new Xi,t=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Va.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(Fc.fromBufferAttribute(d,e),a?Va.addScaledVector(Fc,u):Va.addScaledVector(Fc.sub(t),u))}t.add(Va)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ka.copy(i.boundingSphere),ka.applyMatrix4(r),rs.copy(e.ray).recast(e.near),!(ka.containsPoint(rs.origin)===!1&&(rs.intersectSphere(ka,Jh)===null||rs.origin.distanceToSquared(Jh)>(e.far-e.near)**2))&&(Zh.copy(r).invert(),rs.copy(e.ray).applyMatrix4(Zh),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let m=h[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=b,E=A;S<E;S+=3){let T=o.getX(S),_=o.getX(S+1),M=o.getX(S+2);s=$a(this,p,e,i,c,u,d,T,_,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let b=o.getX(m),A=o.getX(m+1),S=o.getX(m+2);s=$a(this,a,e,i,c,u,d,b,A,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let m=h[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=b,E=A;S<E;S+=3){let T=S,_=S+1,M=S+2;s=$a(this,p,e,i,c,u,d,T,_,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let b=m,A=m+1,S=m+2;s=$a(this,a,e,i,c,u,d,b,A,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function zm(n,e,t,i,s,r,a,o){let l;if(e.side===di?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===qn,o),l===null)return null;Wa.copy(o),Wa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Wa);return c<t.near||c>t.far?null:{distance:c,point:Wa.clone(),object:n}}function $a(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,za),n.getVertexPosition(l,Ga),n.getVertexPosition(c,Ha);let u=zm(n,e,t,i,za,Ga,Ha,jh);if(u){let d=new U;Sn.getBarycoord(jh,za,Ga,Ha,d),s&&(u.uv=Sn.getInterpolatedAttribute(s,o,l,c,d,new qe)),r&&(u.uv1=Sn.getInterpolatedAttribute(r,o,l,c,d,new qe)),a&&(u.normal=Sn.getInterpolatedAttribute(a,o,l,c,d,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new U,materialIndex:0};Sn.getNormal(za,Ga,Ha,h.normal),u.face=h,u.barycoord=d}return u}var Ur=class extends hi{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Lt,u=Lt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class extends Yi{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gs=new st,Qh=new st,Ya=[],ed=new on,Gm=new st,wr=new xt,Tr=new En,Qs=class extends xt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Gm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new on),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gs),ed.copy(e.boundingBox).applyMatrix4(Gs),this.boundingBox.union(ed)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gs),Tr.copy(e.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Tr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(i),e.ray.intersectsSphere(Tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),Qh.multiplyMatrices(i,Gs),wr.matrixWorld=Qh,wr.raycast(e,Ya);for(let a=0,o=Ya.length;a<o;a++){let l=Ya[a];l.instanceId=r,l.object=this,t.push(l)}Ya.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ur(new Float32Array(s*this.count),s,this.count,Xo,ki));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},as=new En,Hm=new qe(.5,.5),Xa=new U,Wn=class{constructor(e=new $i,t=new $i,i=new $i,s=new $i,r=new $i,a=new $i){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],b=r[12],A=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-a,f-u,p-g,E-b).normalize(),s[1].setComponents(c+a,f+u,p+g,E+b).normalize(),s[2].setComponents(c+o,f+d,p+y,E+A).normalize(),s[3].setComponents(c-o,f-d,p-y,E-A).normalize(),i)s[4].setComponents(l,h,m,S).normalize(),s[5].setComponents(c-l,f-h,p-m,E-S).normalize();else if(s[4].setComponents(c-l,f-h,p-m,E-S).normalize(),t===Fi)s[5].setComponents(c+l,f+h,p+m,E+S).normalize();else if(t===Xs)s[5].setComponents(l,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);let t=Hm.distanceTo(e.center);return as.radius=.7071067811865476+t,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Xa.x=s.normal.x>0?e.max.x:e.min.x,Xa.y=s.normal.y>0?e.max.y:e.min.y,Xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},td=new st,vo=class n{constructor(){this.coordinateSystem=Fi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Wn),i[s].setFromProjectionMatrix(td,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Wn),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var er=class extends An{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yo=new U,So=new U,id=new st,Er=new js,qa=new En,kc=new U,nd=new U,bo=class extends si{constructor(e=new Xi,t=new er){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)yo.fromBufferAttribute(t,s-1),So.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=yo.distanceTo(So);e.setAttribute("lineDistance",new ci(i,1))}else Le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(s),qa.radius+=r,e.ray.intersectsSphere(qa)===!1)return;id.copy(s).invert(),Er.copy(e.ray).applyMatrix4(id);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=c){let p=u.getX(y),b=u.getX(y+1),A=Ka(this,e,Er,l,p,b,y);A&&t.push(A)}if(this.isLineLoop){let y=u.getX(g-1),m=u.getX(f),p=Ka(this,e,Er,l,y,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=c){let p=Ka(this,e,Er,l,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=Ka(this,e,Er,l,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ka(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(yo.fromBufferAttribute(o,s),So.fromBufferAttribute(o,r),t.distanceSqToSegment(yo,So,kc,nd)>i)return;kc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(kc);if(!(c<e.near||c>e.far))return{distance:c,point:nd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var sd=new U,rd=new U,Fr=class extends bo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)sd.fromBufferAttribute(t,s),rd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+sd.distanceTo(rd);e.setAttribute("lineDistance",new ci(i,1))}else Le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var kr=class extends hi{constructor(e=[],t=ds,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tr=class extends hi{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var On=class extends hi{constructor(e,t,i=qi,s,r,a,o=Lt,l=Lt,c,u=wn,d=1){if(u!==wn&&u!==In)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ks(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},zr=class extends On{constructor(e,t=qi,i=ds,s,r,a=Lt,o=Lt,l,c=wn){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Gr=class extends hi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mi=class n extends Xi{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ci(c,3)),this.setAttribute("normal",new ci(u,3)),this.setAttribute("uv",new ci(d,2));function g(y,m,p,b,A,S,E,T,_,M,D){let C=S/_,I=E/M,F=S/2,H=E/2,O=T/2,W=_+1,Z=M+1,V=0,ie=0,X=new U;for(let ee=0;ee<Z;ee++){let te=ee*I-H;for(let Me=0;Me<W;Me++){let ke=Me*C-F;X[y]=ke*b,X[m]=te*A,X[p]=O,c.push(X.x,X.y,X.z),X[y]=0,X[m]=0,X[p]=T>0?1:-1,u.push(X.x,X.y,X.z),d.push(Me/_),d.push(1-ee/M),V+=1}}for(let ee=0;ee<M;ee++)for(let te=0;te<_;te++){let Me=h+te+W*ee,ke=h+te+W*(ee+1),J=h+(te+1)+W*(ee+1),ge=h+(te+1)+W*ee;l.push(Me,ke,ge),l.push(ke,J,ge),ie+=6}o.addGroup(f,ie,D),f+=ie,h+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Za=new U,Ja=new U,zc=new U,ja=new Sn,Hr=class extends Xi{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(so*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),h=new Map,f=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:y,b:m,c:p}=ja;if(y.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),ja.getNormal(zc),d[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let b=0;b<3;b++){let A=(b+1)%3,S=d[b],E=d[A],T=ja[u[b]],_=ja[u[A]],M=`${S}_${E}`,D=`${E}_${S}`,C=h.get(D);C?(zc.dot(C.normal)<=r&&(f.push(T.x,T.y,T.z),f.push(_.x,_.y,_.z)),h.set(D,null)):h.has(M)||h.set(M,{index0:c[b],index1:c[A],normal:zc.clone()})}}for(let g of h.values())if(g){let{index0:y,index1:m}=g;Za.fromBufferAttribute(o,y),Ja.fromBufferAttribute(o,m),f.push(Za.x,Za.y,Za.z),f.push(Ja.x,Ja.y,Ja.z)}this.setAttribute("position",new ci(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Ln=class n extends Xi{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],g=[],y=[],m=[];for(let p=0;p<u;p++){let b=p*h-a;for(let A=0;A<c;A++){let S=A*d-r;g.push(S,-b,0),y.push(0,0,1),m.push(A/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let A=b+c*p,S=b+c*(p+1),E=b+1+c*(p+1),T=b+1+c*p;f.push(A,S,T),f.push(S,E,T)}this.setIndex(f),this.setAttribute("position",new ci(g,3)),this.setAttribute("normal",new ci(y,3)),this.setAttribute("uv",new ci(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function ms(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(ad(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(ad(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function ri(n){let e={};for(let t=0;t<n.length;t++){let i=ms(n[t]);for(let s in i)e[s]=i[s]}return e}function ad(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Vm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Mu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var Rl={clone:ms,merge:ri},Wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wi=class extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wm,this.fragmentShader=$m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=Vm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(s.value);break;case"v2":this.uniforms[i].value=new qe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Mt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ne().fromArray(s.value);break;case"m4":this.uniforms[i].value=new st().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Mo=class extends wi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var kt=class extends An{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Al,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=zo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wo=class extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},To=class extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Hs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Qa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var $n=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;i:{n:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break i}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break i}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Eo=class extends $n{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wc:r=e,o=2*t-i;break;case $c:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Wc:a=e,l=2*i-t;break;case $c:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),y=g*g,m=y*g,p=-h*m+2*h*y-h*g,b=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*g+1,A=(-1-f)*m+(1.5+f)*y+.5*g,S=f*m-f*y;for(let E=0;E!==o;++E)r[E]=p*a[u+E]+b*a[c+E]+A*a[l+E]+S*a[d+E];return r}},Ao=class extends $n{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Ro=class extends $n{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Co=class extends $n{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(i-t)/(s-t),y=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*g;return r}let h=o*2,f=e-1;for(let g=0;g!==o;++g){let y=a[c+g],m=a[l+g],p=f*h+g*2,b=d[p],A=d[p+1],S=e*h+g*2,E=u[S],T=u[S+1],_=Xm(i,t,b,E,s);r[g]=ef(_,y,A,T,m)}return r}};function ef(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Ym(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Xm(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=ef(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Ym(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ti=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hs(t,this.TimeBufferType),this.values=Hs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Hs(e.times,Array),values:Hs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Qa(e.settings)&&(i.settings={inTangents:Hs(e.settings.inTangents,Array),outTangents:Hs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Co(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Rr:t=this.InterpolantFactoryMethodDiscrete;break;case po:t=this.InterpolantFactoryMethodLinear;break;case io:t=this.InterpolantFactoryMethodSmooth;break;case Hc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Le("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return po;case this.InterpolantFactoryMethodSmooth:return io;case this.InterpolantFactoryMethodBezier:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Qa(this.settings)&&(od(this.settings.inTangents,e),od(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Qa(this.settings)&&(ld(this.settings.inTangents,e),ld(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ie("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ie("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ie("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ie("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&ym(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ie("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===io,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){let y=t[d+g];if(y!==t[h+g]||y!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,h=a*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function od(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ld(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=po;var Yn=class extends Ti{constructor(e,t,i){super(e,t,i)}};Yn.prototype.ValueTypeName="bool";Yn.prototype.ValueBufferType=Array;Yn.prototype.DefaultInterpolation=Rr;Yn.prototype.InterpolantFactoryMethodLinear=void 0;Yn.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};Oo.prototype.ValueTypeName="color";var Lo=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};Lo.prototype.ValueTypeName="number";var Po=class extends $n{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)mi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vr=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Po(this.times,this.values,this.getValueSize(),e)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xn=class extends Ti{constructor(e,t,i){super(e,t,i)}};Xn.prototype.ValueTypeName="string";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=Rr;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};Io.prototype.ValueTypeName="vector";var Do=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tf=new Do,No=class{constructor(e){this.manager=e!==void 0?e:tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};No.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wr=class extends si{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Gc=new st,cd=new U,ud=new U,Bo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wn,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;cd.setFromMatrixPosition(e.matrixWorld),t.position.copy(cd),ud.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ud),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Gc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Gc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Xs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Gc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},eo=new U,to=new mi,sn=new U,$r=class extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(eo,to,sn),sn.x===1&&sn.y===1&&sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eo,to,sn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(eo,to,sn),sn.x===1&&sn.y===1&&sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eo,to,sn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vn=new U,hd=new qe,dd=new qe,li=class extends $r{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z)}getViewSize(e,t){return this.getViewBounds(e,hd,dd),t.subVectors(dd,hd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(so*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ls=class extends $r{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yc=class extends Bo{constructor(){super(new ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yr=class extends Wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.shadow=new Yc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Xr=class extends Wr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var qr=class extends Xi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Vs=-90,Ws=1,ir=class extends si{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new li(Vs,Ws,e,t);s.layers=this.layers,this.add(s);let r=new li(Vs,Ws,e,t);r.layers=this.layers,this.add(r);let a=new li(Vs,Ws,e,t);a.layers=this.layers,this.add(a);let o=new li(Vs,Ws,e,t);o.layers=this.layers,this.add(o);let l=new li(Vs,Ws,e,t);l.layers=this.layers,this.add(l);let c=new li(Vs,Ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Uo=class extends li{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var wu="\\[\\]\\.:\\/",qm=new RegExp("["+wu+"]","g"),Tu="[^"+wu+"]",Km="[^"+wu.replace("\\.","")+"]",Zm=/((?:WC+[\/:])*)/.source.replace("WC",Tu),Jm=/(WCOD+)?/.source.replace("WCOD",Km),jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tu),Qm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tu),eg=new RegExp("^"+Zm+Jm+jm+Qm+"$"),tg=["material","materials","bones","map"],Xc=class{constructor(e,t,i){let s=i||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},_t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qm,"")}static parseTrackName(e){let t=eg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);tg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ie("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Xc;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wy=new Float32Array(1);var fd=new st,Kr=class{constructor(e,t,i=0,s=1/0){this.ray=new js(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ie("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return fd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fd),this}intersectObject(e,t=!0,i=[]){return qc(e,this,i,t),i.sort(pd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)qc(e[s],this,i,t);return i.sort(pd),i}};function pd(n,e){return n.distance-e.distance}function qc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)qc(r[a],e,t,!0)}}var Lu=class Lu{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Lu.prototype.isMatrix2=!0;var Kc=Lu;function Eu(n,e,t,i){let s=ig(i);switch(t){case pu:return n*e;case Xo:return n*e/s.components*s.byteLength;case qo:return n*e/s.components*s.byteLength;case Kn:return n*e*2/s.components*s.byteLength;case Ko:return n*e*2/s.components*s.byteLength;case mu:return n*e*3/s.components*s.byteLength;case Zi:return n*e*4/s.components*s.byteLength;case Zo:return n*e*4/s.components*s.byteLength;case Zr:case Jr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jr:case Qr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jo:case el:return Math.max(n,16)*Math.max(e,8)/4;case Jo:case Qo:return Math.max(n,8)*Math.max(e,8)/2;case tl:case il:case sl:case rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nl:case ea:case al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ll:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case cl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ul:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case hl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case dl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case pl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ml:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case vl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case yl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Sl:case bl:case Ml:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wl:case Tl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ta:case El:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ig(n){switch(n){case gi:case uu:return{byteLength:1,components:1};case ar:case hu:case Ki:return{byteLength:2,components:1};case $o:case Yo:return{byteLength:2,components:4};case qi:case Wo:case ki:return{byteLength:4,components:1};case du:case fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ko}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ko);function wf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ng(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++h,d[h]=y)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let y=d[f];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ag=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ug=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,hg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,_g=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,xg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ag=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Rg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ng=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Kg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Zg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,t0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,i0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,n0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,s0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,a0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,f0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,x0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,b0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,E0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,A0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,I0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,G0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,H0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,V0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,$0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,X0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,J0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,j0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,i_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,u_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,h_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,d_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,g_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,__=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,x_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,y_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,b_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,w_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,T_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,E_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,R_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,O_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,P_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,I_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,N_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,B_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$e={alphahash_fragment:sg,alphahash_pars_fragment:rg,alphamap_fragment:ag,alphamap_pars_fragment:og,alphatest_fragment:lg,alphatest_pars_fragment:cg,aomap_fragment:ug,aomap_pars_fragment:hg,batching_pars_vertex:dg,batching_vertex:fg,begin_vertex:pg,beginnormal_vertex:mg,bsdfs:gg,iridescence_fragment:_g,bumpmap_pars_fragment:xg,clipping_planes_fragment:vg,clipping_planes_pars_fragment:yg,clipping_planes_pars_vertex:Sg,clipping_planes_vertex:bg,color_fragment:Mg,color_pars_fragment:wg,color_pars_vertex:Tg,color_vertex:Eg,common:Ag,defaultnormal_vertex:Rg,displacementmap_pars_vertex:Cg,displacementmap_vertex:Og,emissivemap_fragment:Lg,emissivemap_pars_fragment:Pg,colorspace_fragment:Ig,colorspace_pars_fragment:Dg,envmap_fragment:Ng,envmap_common_pars_fragment:Bg,envmap_pars_fragment:Ug,envmap_pars_vertex:Fg,envmap_physical_pars_fragment:Kg,envmap_vertex:kg,fog_vertex:zg,fog_pars_vertex:Gg,fog_fragment:Hg,fog_pars_fragment:Vg,gradientmap_pars_fragment:Wg,lightmap_pars_fragment:$g,lights_lambert_fragment:Yg,lights_lambert_pars_fragment:Xg,lights_pars_begin:qg,lights_toon_fragment:Zg,lights_toon_pars_fragment:Jg,lights_phong_fragment:jg,lights_phong_pars_fragment:Qg,lights_physical_fragment:e0,lights_physical_pars_fragment:t0,lights_fragment_begin:i0,lights_fragment_maps:n0,lights_fragment_end:s0,lightprobes_pars_fragment:r0,logdepthbuf_fragment:a0,logdepthbuf_pars_fragment:o0,logdepthbuf_pars_vertex:l0,logdepthbuf_vertex:c0,map_fragment:u0,map_pars_fragment:h0,map_particle_fragment:d0,map_particle_pars_fragment:f0,metalnessmap_fragment:p0,metalnessmap_pars_fragment:m0,morphinstance_vertex:g0,morphcolor_vertex:_0,morphnormal_vertex:x0,morphtarget_pars_vertex:v0,morphtarget_vertex:y0,normal_fragment_begin:S0,normal_fragment_maps:b0,normal_pars_fragment:M0,normal_pars_vertex:w0,normal_vertex:T0,normalmap_pars_fragment:E0,clearcoat_normal_fragment_begin:A0,clearcoat_normal_fragment_maps:R0,clearcoat_pars_fragment:C0,iridescence_pars_fragment:O0,opaque_fragment:L0,packing:P0,premultiplied_alpha_fragment:I0,project_vertex:D0,dithering_fragment:N0,dithering_pars_fragment:B0,roughnessmap_fragment:U0,roughnessmap_pars_fragment:F0,shadowmap_pars_fragment:k0,shadowmap_pars_vertex:z0,shadowmap_vertex:G0,shadowmask_pars_fragment:H0,skinbase_vertex:V0,skinning_pars_vertex:W0,skinning_vertex:$0,skinnormal_vertex:Y0,specularmap_fragment:X0,specularmap_pars_fragment:q0,tonemapping_fragment:K0,tonemapping_pars_fragment:Z0,transmission_fragment:J0,transmission_pars_fragment:j0,uv_pars_fragment:Q0,uv_pars_vertex:e_,uv_vertex:t_,worldpos_vertex:i_,background_vert:n_,background_frag:s_,backgroundCube_vert:r_,backgroundCube_frag:a_,cube_vert:o_,cube_frag:l_,depth_vert:c_,depth_frag:u_,distance_vert:h_,distance_frag:d_,equirect_vert:f_,equirect_frag:p_,linedashed_vert:m_,linedashed_frag:g_,meshbasic_vert:__,meshbasic_frag:x_,meshlambert_vert:v_,meshlambert_frag:y_,meshmatcap_vert:S_,meshmatcap_frag:b_,meshnormal_vert:M_,meshnormal_frag:w_,meshphong_vert:T_,meshphong_frag:E_,meshphysical_vert:A_,meshphysical_frag:R_,meshtoon_vert:C_,meshtoon_frag:O_,points_vert:L_,points_frag:P_,shadow_vert:I_,shadow_frag:D_,sprite_vert:N_,sprite_frag:B_},pe={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},un={basic:{uniforms:ri([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:ri([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:ri([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:ri([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:ri([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:ri([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:ri([pe.points,pe.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:ri([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:ri([pe.common,pe.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:ri([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:ri([pe.sprite,pe.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:ri([pe.common,pe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:ri([pe.lights,pe.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};un.physical={uniforms:ri([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Cl={r:0,b:0,g:0},U_=new st,Tf=new Ne;Tf.set(-1,0,0,0,1,0,0,0,1);function F_(n,e,t,i,s,r){let a=new Ge(0),o=s===!0?0:1,l,c,u=null,d=0,h=null;function f(b){let A=b.isScene===!0?b.background:null;if(A&&A.isTexture){let S=b.backgroundBlurriness>0;A=e.get(A,S)}return A}function g(b){let A=!1,S=f(b);S===null?m(a,o):S&&S.isColor&&(m(S,1),A=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(b,A){let S=f(A);S&&S.isCubeTexture?(c===void 0&&(c=new xt(new Mi(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:ms(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(U_.makeRotationFromEuler(A.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Tf),c.material.toneMapped=Qe.getTransfer(S.colorSpace)!==at,(u!==S||d!==S.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,h=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new xt(new Ln(2,2),new wi({name:"BackgroundMaterial",uniforms:ms(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(S.colorSpace)!==at,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,h=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,A){b.getRGB(Cl,Mu(n)),t.buffers.color.setClear(Cl.r,Cl.g,Cl.b,A,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,A=1){a.set(b),o=A,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:g,addToRenderList:y,dispose:p}}function k_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(I,F,H,O,W){let Z=!1,V=d(I,O,H,F);r!==V&&(r=V,c(r.object)),Z=f(I,O,H,W),Z&&g(I,O,H,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,S(I,F,H,O),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function d(I,F,H,O){let W=O.wireframe===!0,Z=i[F.id];Z===void 0&&(Z={},i[F.id]=Z);let V=I.isInstancedMesh===!0?I.id:0,ie=Z[V];ie===void 0&&(ie={},Z[V]=ie);let X=ie[H.id];X===void 0&&(X={},ie[H.id]=X);let ee=X[W];return ee===void 0&&(ee=h(l()),X[W]=ee),ee}function h(I){let F=[],H=[],O=[];for(let W=0;W<t;W++)F[W]=0,H[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:O,object:I,attributes:{},index:null}}function f(I,F,H,O){let W=r.attributes,Z=F.attributes,V=0,ie=H.getAttributes();for(let X in ie)if(ie[X].location>=0){let te=W[X],Me=Z[X];if(Me===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(Me=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(Me=I.instanceColor)),te===void 0||te.attribute!==Me||Me&&te.data!==Me.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function g(I,F,H,O){let W={},Z=F.attributes,V=0,ie=H.getAttributes();for(let X in ie)if(ie[X].location>=0){let te=Z[X];te===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(te=I.instanceColor));let Me={};Me.attribute=te,te&&te.data&&(Me.data=te.data),W[X]=Me,V++}r.attributes=W,r.attributesNum=V,r.index=O}function y(){let I=r.newAttributes;for(let F=0,H=I.length;F<H;F++)I[F]=0}function m(I){p(I,0)}function p(I,F){let H=r.newAttributes,O=r.enabledAttributes,W=r.attributeDivisors;H[I]=1,O[I]===0&&(n.enableVertexAttribArray(I),O[I]=1),W[I]!==F&&(n.vertexAttribDivisor(I,F),W[I]=F)}function b(){let I=r.newAttributes,F=r.enabledAttributes;for(let H=0,O=F.length;H<O;H++)F[H]!==I[H]&&(n.disableVertexAttribArray(H),F[H]=0)}function A(I,F,H,O,W,Z,V){V===!0?n.vertexAttribIPointer(I,F,H,W,Z):n.vertexAttribPointer(I,F,H,O,W,Z)}function S(I,F,H,O){y();let W=O.attributes,Z=H.getAttributes(),V=F.defaultAttributeValues;for(let ie in Z){let X=Z[ie];if(X.location>=0){let ee=W[ie];if(ee===void 0&&(ie==="instanceMatrix"&&I.instanceMatrix&&(ee=I.instanceMatrix),ie==="instanceColor"&&I.instanceColor&&(ee=I.instanceColor)),ee!==void 0){let te=ee.normalized,Me=ee.itemSize,ke=e.get(ee);if(ke===void 0)continue;let J=ke.buffer,ge=ke.type,ye=ke.bytesPerElement,Ce=ge===n.INT||ge===n.UNSIGNED_INT||ee.gpuType===Wo;if(ee.isInterleavedBufferAttribute){let _e=ee.data,He=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,It=ee.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Pe=0;Pe<X.locationSize;Pe++)p(X.location+Pe,_e.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Pe=0;Pe<X.locationSize;Pe++)m(X.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Pe=0;Pe<X.locationSize;Pe++)A(X.location+Pe,Me/X.locationSize,ge,te,He*ye,(It+Me/X.locationSize*Pe)*ye,Ce)}else{if(ee.isInstancedBufferAttribute){for(let _e=0;_e<X.locationSize;_e++)p(X.location+_e,ee.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let _e=0;_e<X.locationSize;_e++)m(X.location+_e);n.bindBuffer(n.ARRAY_BUFFER,J);for(let _e=0;_e<X.locationSize;_e++)A(X.location+_e,Me/X.locationSize,ge,te,Me*ye,Me/X.locationSize*_e*ye,Ce)}}else if(V!==void 0){let te=V[ie];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(X.location,te);break;case 3:n.vertexAttrib3fv(X.location,te);break;case 4:n.vertexAttrib4fv(X.location,te);break;default:n.vertexAttrib1fv(X.location,te)}}}}b()}function E(){D();for(let I in i){let F=i[I];for(let H in F){let O=F[H];for(let W in O){let Z=O[W];for(let V in Z)u(Z[V].object),delete Z[V];delete O[W]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;let F=i[I.id];for(let H in F){let O=F[H];for(let W in O){let Z=O[W];for(let V in Z)u(Z[V].object),delete Z[V];delete O[W]}}delete i[I.id]}function _(I){for(let F in i){let H=i[F];for(let O in H){let W=H[O];if(W[I.id]===void 0)continue;let Z=W[I.id];for(let V in Z)u(Z[V].object),delete Z[V];delete W[I.id]}}}function M(I){for(let F in i){let H=i[F],O=I.isInstancedMesh===!0?I.id:0,W=H[O];if(W!==void 0){for(let Z in W){let V=W[Z];for(let ie in V)u(V[ie].object),delete V[ie];delete W[Z]}delete H[O],Object.keys(H).length===0&&delete i[F]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function z_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function G_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Zi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===Ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==gi&&_!==ki&&!M&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Le("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:S,maxSamples:E,samples:T}}function H_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new $i,o=new Ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let b=r?0:i,A=b*4,S=p.clippingState||null;l.value=S,S=u(g,h,A,f);for(let E=0;E!==A;++E)S[E]=t[E];p.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,S=f;A!==y;++A,S+=4)a.copy(d[A]).applyMatrix4(b,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var ra=class extends bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new kr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Mi(5,5,5),r=new wi({name:"CubemapFromEquirect",uniforms:ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:di,blending:us});r.uniforms.tEquirect.value=t;let a=new xt(s,r),o=t.minFilter;return t.minFilter===Pn&&(t.minFilter=ui),new ir(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},nf=256,V_=3,W_=20,Ef=256,Af=16,$_=3,Y_=new U,X_=new Ge,Ll=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ir(1,10,null),this._boxMesh=new xt(new Mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Y_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(X_));let m=new ir(i,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=af(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nf,jd(e))}_fromTexture(e,t){e.mapping===ds||e.mapping===rr?this._setSize(e.image.length===0?nf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=sf(e,!1,!1),i=Math.log2(e)-V_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=sf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ds||e.mapping===rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=af()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=q_(),this._integrationMaterial=K_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Af);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-$_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Ef*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Z_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function sf(n,e,t){return new ra(n,{minFilter:Pn,generateMipmaps:e,type:Ki,colorSpace:Cr,depthBuffer:t})}function aa(n,e,t){return new wi({name:n,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:di,blending:us,depthTest:!1,depthWrite:!1})}function q_(){return aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ef}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function K_(){return aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Af}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Z_(){return aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${W_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function rf(){return aa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function af(){return aa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function J_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Go||f===Ho)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let y=new ra(g.height);return y.fromEquirectangularTexture(n,h),e.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===Go||f===Ho,y=f===ds||f===rr;if(g||y){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new Ll(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let b=h.image;return g&&b&&b.height>0||y&&b&&l(b)?(i===null&&(i=new Ll(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===Go?h.mapping=ds:f===Ho&&(h.mapping=rr),h}function l(h){let f=0,g=6;for(let y=0;y<g;y++)h[y]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function j_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ar("WebGLRenderer: "+i+" extension not supported."),s}}}function Q_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(g){let y=g.attributes;for(let m in y)e.update(y[m],n.ARRAY_BUFFER)}function d(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let b=y!==null?y.array.length:m.array.length/3-1,A=m.count>=65535?Br:Nr,S=new A(Math.ceil(b/3)*6,1),E=S.array;if(y!==null){let _=y.array;p=y.version;for(let M=0,D=0;M<b;M+=3){let C=_[M+0],I=_[M+1],F=_[M+2];E[D++]=C,E[D++]=I,E[D++]=I,E[D++]=F,E[D++]=F,E[D++]=C}}else{p=m.version;for(let _=0,M=0;_<b;_+=3){let D=_+0,C=_+1,I=_+2;E[M++]=D,E[M++]=C,E[M++]=C,E[M++]=I,E[M++]=I,E[M++]=D}}S.version=p;let T=r.get(g);T&&e.remove(T),r.set(g,S)}function h(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function ex(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function c(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*a,f),t.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=h[m];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function tx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ie("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ix(n,e,t){let i=new WeakMap,s=new Mt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let D=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],A=0;f===!0&&(A=1),g===!0&&(A=2),y===!0&&(A=3);let S=o.attributes.position.count*A,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let T=new Float32Array(S*E*4*d),_=new Pr(T,S,E,d);_.type=ki,_.needsUpdate=!0;let M=A*4;for(let C=0;C<d;C++){let I=m[C],F=p[C],H=b[C],O=S*E*4*C;for(let W=0;W<I.count;W++){let Z=W*M;f===!0&&(s.fromBufferAttribute(I,W),T[O+Z+0]=s.x,T[O+Z+1]=s.y,T[O+Z+2]=s.z,T[O+Z+3]=0),g===!0&&(s.fromBufferAttribute(F,W),T[O+Z+4]=s.x,T[O+Z+5]=s.y,T[O+Z+6]=s.z,T[O+Z+7]=0),y===!0&&(s.fromBufferAttribute(H,W),T[O+Z+8]=s.x,T[O+Z+9]=s.y,T[O+Z+10]=s.z,T[O+Z+11]=H.itemSize===4?s.w:1)}}h={count:d,texture:_,size:new qe(S,E)},i.set(o,h),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function nx(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var sx={[iu]:"LINEAR_TONE_MAPPING",[nu]:"REINHARD_TONE_MAPPING",[su]:"CINEON_TONE_MAPPING",[ru]:"ACES_FILMIC_TONE_MAPPING",[ou]:"AGX_TONE_MAPPING",[lu]:"NEUTRAL_TONE_MAPPING",[au]:"CUSTOM_TONE_MAPPING"};function rx(n,e,t,i,s,r){let a=new bi(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Xi;u.setAttribute("position",new ci([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ci([0,2,0,0,2,0],2));let d=new Mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new xt(u,d),f=new ls(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,b=null,A=[],S=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let _=0;_<A.length;_++){let M=A[_];M.setSize&&M.setSize(E,T)}},this.setEffects=function(E){A=E,S=A.length>0&&A[0].isRenderPass===!0;let T=a.width,_=a.height;A.length>0&&o===null&&(o=new bi(T,_,{type:Ki,depthBuffer:!1,stencilBuffer:!1}),l=new bi(T,_,{type:Ki,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&A.some(D=>D.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new On(T,_),r===!0&&(c.format=In,c.type=ps)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let D=0;D<A.length;D++){let C=A[D];C.setSize&&C.setSize(T,_),M&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,T){if(m||E.toneMapping===ln&&A.length===0)return!1;if(b=T,T!==null){let _=T.width,M=T.height;(a.width!==_||a.height!==M)&&this.setSize(_,M)}return S===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=ln,!0},this.hasRenderPass=function(){return S},this.end=function(E,T){E.toneMapping=p,m=!0;let _=a,M=o;for(let D=0;D<A.length;D++){let C=A[D];C.enabled!==!1&&(C.render(E,M,_,T),C.needsSwap!==!1&&(_=M,M=M===o?l:o))}if(g!==E.outputColorSpace||y!==E.toneMapping){g=E.outputColorSpace,y=E.toneMapping,d.defines={},Qe.getTransfer(g)===at&&(d.defines.SRGB_TRANSFER="");let D=sx[y];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(b),E.render(h,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Rf=new hi,Cf=new On(1,1),Of=new zr(1),Lf=new Pr,Pf=new xo,If=new kr,of=[],lf=[],cf=new Float32Array(16),uf=new Float32Array(9),hf=new Float32Array(4);function lr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=of[s];if(r===void 0&&(r=new Float32Array(s),of[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Il(n,e){let t=lf[e];t===void 0&&(t=new Int32Array(e),lf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ax(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ox(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function lx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function cx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function ux(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,i))return;hf.set(i),n.uniformMatrix2fv(this.addr,!1,hf),Wt(t,i)}}function hx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,i))return;uf.set(i),n.uniformMatrix3fv(this.addr,!1,uf),Wt(t,i)}}function dx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,i))return;cf.set(i),n.uniformMatrix4fv(this.addr,!1,cf),Wt(t,i)}}function fx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function _x(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function yx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function Dl(n){return n.version===0&&(n.compareFunction=xu,n.needsUpdate=!0),n}function Sx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Dl(Cf):r=Rf,t.setTexture2D(e||r,s)}function bx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Pf,s)}function Mx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Dl(Of):r=If,t.setTextureCube(e||r,s)}function wx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Lf,s)}function Tx(n){switch(n){case 5126:return ax;case 35664:return ox;case 35665:return lx;case 35666:return cx;case 35674:return ux;case 35675:return hx;case 35676:return dx;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return _x;case 36294:return xx;case 36295:return vx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return wx}}function Ex(n,e){n.uniform1fv(this.addr,e)}function Ax(n,e){let t=lr(e,this.size,2);n.uniform2fv(this.addr,t)}function Rx(n,e){let t=lr(e,this.size,3);n.uniform3fv(this.addr,t)}function Cx(n,e){let t=lr(e,this.size,4);n.uniform4fv(this.addr,t)}function Ox(n,e){let t=lr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Lx(n,e){let t=lr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Px(n,e){let t=lr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ix(n,e){n.uniform1iv(this.addr,e)}function Dx(n,e){n.uniform2iv(this.addr,e)}function Nx(n,e){n.uniform3iv(this.addr,e)}function Bx(n,e){n.uniform4iv(this.addr,e)}function Ux(n,e){n.uniform1uiv(this.addr,e)}function Fx(n,e){n.uniform2uiv(this.addr,e)}function kx(n,e){n.uniform3uiv(this.addr,e)}function zx(n,e){n.uniform4uiv(this.addr,e)}function Gx(n,e,t){let i=this.cache,s=e.length,r=Il(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Dl(Cf):a=Rf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Hx(n,e,t){let i=this.cache,s=e.length,r=Il(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Pf,r[a])}function Vx(n,e,t){let i=this.cache,s=e.length,r=Il(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Dl(Of):a=If;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Wx(n,e,t){let i=this.cache,s=e.length,r=Il(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Lf,r[a])}function $x(n){switch(n){case 5126:return Ex;case 35664:return Ax;case 35665:return Rx;case 35666:return Cx;case 35674:return Ox;case 35675:return Lx;case 35676:return Px;case 5124:case 35670:return Ix;case 35667:case 35671:return Dx;case 35668:case 35672:return Nx;case 35669:case 35673:return Bx;case 5125:return Ux;case 36294:return Fx;case 36295:return kx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Wx}}var Du=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Tx(t.type)}},Nu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$x(t.type)}},Bu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Pu=/(\w+)(\])?(\[|\.)?/g;function df(n,e){n.seq.push(e),n.map[e.id]=e}function Yx(n,e,t){let i=n.name,s=i.length;for(Pu.lastIndex=0;;){let r=Pu.exec(i),a=Pu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){df(t,c===void 0?new Du(o,n,e):new Nu(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Bu(o),df(t,d)),t=d}}}var or=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Yx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function ff(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Xx=37297,qx=0;function Kx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var pf=new Ne;function Zx(n){Qe._getMatrix(pf,Qe.workingColorSpace,n);let e=`mat3( ${pf.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(n)){case Or:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function mf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Kx(n.getShaderSource(e),o)}else return r}function Jx(n,e){let t=Zx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jx={[iu]:"Linear",[nu]:"Reinhard",[su]:"Cineon",[ru]:"ACESFilmic",[ou]:"AgX",[lu]:"Neutral",[au]:"Custom"};function Qx(n,e){let t=jx[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ol=new U;function ev(){Qe.getLuminanceCoefficients(Ol);let n=Ol.x.toFixed(4),e=Ol.y.toFixed(4),t=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function iv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function nv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function sa(n){return n!==""}function gf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _f(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uu(n){return n.replace(sv,rv)}function rv(n,e){let t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Uu(t)}var av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xf(n){return n.replace(av,ov)}function ov(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var lv={[cs]:"SHADOWMAP_TYPE_PCF",[nr]:"SHADOWMAP_TYPE_VSM"};function cv(n){return lv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uv={[rr]:"ENVMAP_MODE_REFRACTION"};function hv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":uv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dv={[zo]:"ENVMAP_BLENDING_MULTIPLY",[Bd]:"ENVMAP_BLENDING_MIX",[Ud]:"ENVMAP_BLENDING_ADD"};function fv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":dv[n.combine]||"ENVMAP_BLENDING_NONE"}function pv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=cv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=hv(t),d=fv(t),h=tv(t),f=iv(r),g=s.createProgram(),y,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(sa).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(sa).join(`
`),m.length>0&&(m+=`
`)):(y=[vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),m=[vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ln?"#define TONE_MAPPING":"",t.toneMapping!==ln?$e.tonemapping_pars_fragment:"",t.toneMapping!==ln?Qx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Jx("linearToOutputTexel",t.outputColorSpace),ev(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sa).join(`
`)),a=Uu(a),a=gf(a,t),a=_f(a,t),o=Uu(o),o=gf(o,t),o=_f(o,t),a=xf(a),o=xf(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=p+y+a,A=p+m+o,S=ff(s,s.VERTEX_SHADER,b),E=ff(s,s.FRAGMENT_SHADER,A);s.attachShader(g,S),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(C){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(S)||"",H=s.getShaderInfoLog(E)||"",O=I.trim(),W=F.trim(),Z=H.trim(),V=!0,ie=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,E);else{let X=mf(s,S,"vertex"),ee=mf(s,E,"fragment");Ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+X+`
`+ee)}else O!==""?Le("WebGLProgram: Program Info Log:",O):(W===""||Z==="")&&(ie=!1);ie&&(C.diagnostics={runnable:V,programLog:O,vertexShader:{log:W,prefix:y},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(S),s.deleteShader(E),_=new or(s,g),M=nv(s,g)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,Xx)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=E,this}var mv=0,Fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ku(e),t.set(e,i)),i}},ku=class{constructor(e){this.id=mv++,this.code=e,this.usedTimes=0}};function gv(n){return n===Kn||n===ea||n===ta}function _v(n,e,t,i,s,r){let a=new Zs,o=new Fu,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,M,D,C,I,F){let H=C.fog,O=I.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=e.get(_.envMap||W,Z),ie=h[_.type],X=i.precision;_.precision!==null&&(X=i.getMaxPrecision(_.precision),X!==_.precision&&Le("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let ee=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,te=ee!==void 0?ee.length:0,Me=0;O.morphAttributes.position!==void 0&&(Me=1),O.morphAttributes.normal!==void 0&&(Me=2),O.morphAttributes.color!==void 0&&(Me=3);let ke,J,ge,ye;if(ie){let me=un[ie];ke=me.vertexShader,J=me.fragmentShader}else{ke=_.vertexShader,J=_.fragmentShader;let me=o.getVertexShaderStage(_),lt=o.getFragmentShaderStage(_);o.update(_,me,lt),ge=me.id,ye=lt.id}let Ce=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),He=I.isInstancedMesh===!0,It=I.isBatchedMesh===!0,Pe=!!_.map,ot=!!_.matcap,ht=!!V,Ze=ht&&V.isPMREMTexture===!0,Zt=!!_.aoMap,zt=!!_.lightMap,pi=!!_.bumpMap&&_.wireframe===!1,Et=!!_.normalMap,Qi=!!_.displacementMap,$t=!!_.emissiveMap,Ai=!!_.metalnessMap,Ri=!!_.roughnessMap,Ci=_.anisotropy>0,N=_.clearcoat>0,Oi=_.diffuseRoughness>0,yt=_.dispersion>0,St=_.retroreflectivity>0,fe=_.iridescence>0,Gt=_.sheen>0,Oe=_.transmission>0,Be=Ci&&!!_.anisotropyMap,w=N&&!!_.clearcoatMap,x=N&&!!_.clearcoatNormalMap,k=N&&!!_.clearcoatRoughnessMap,ne=Oi&&!!_.diffuseRoughnessMap,Q=fe&&!!_.iridescenceMap,ae=fe&&!!_.iridescenceThicknessMap,he=Gt&&!!_.sheenColorMap,q=Gt&&!!_.sheenRoughnessMap,K=!!_.specularMap,le=!!_.specularColorMap,R=!!_.specularIntensityMap,j=Oe&&!!_.transmissionMap,Y=Oe&&!!_.thicknessMap,ce=!!_.gradientMap,re=!!_.alphaMap,oe=_.alphaTest>0,Te=!!_.alphaHash,We=!!_.extensions,se=ln;_.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(se=n.toneMapping);let Ae=Ze?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ve={shaderID:ie,shaderType:_.type,shaderName:_.name,vertexShader:ke,fragmentShader:J,defines:_.defines,customVertexShaderID:ge,customFragmentShaderID:ye,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:It,batchingColor:It&&I._colorsTexture!==null,instancing:He,instancingColor:He&&I.instanceColor!==null,instancingMorph:He&&I.morphTexture!==null,outputColorSpace:Ce===null?n.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Pe,matcap:ot,envMap:ht,envMapMode:ht&&V.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?Ae.length-1:null,envMapSize:Ze?Ae[0].width:null,aoMap:Zt,lightMap:zt,bumpMap:pi,normalMap:Et,displacementMap:Qi,emissiveMap:$t,normalMapObjectSpace:Et&&_.normalMapType===zd,normalMapTangentSpace:Et&&_.normalMapType===Al,packedNormalMap:Et&&_.normalMapType===Al&&gv(_.normalMap.format),metalnessMap:Ai,roughnessMap:Ri,anisotropy:Ci,anisotropyMap:Be,clearcoat:N,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:k,diffuseRoughness:Oi,diffuseRoughnessMap:ne,dispersion:yt,retroreflection:St,iridescence:fe,iridescenceMap:Q,iridescenceThicknessMap:ae,sheen:Gt,sheenColorMap:he,sheenRoughnessMap:q,specularMap:K,specularColorMap:le,specularIntensityMap:R,transmission:Oe,transmissionMap:j,thicknessMap:Y,gradientMap:ce,opaque:_.transparent===!1&&_.blending===sr&&_.alphaToCoverage===!1,alphaMap:re,alphaTest:oe,alphaHash:Te,combine:_.combine,mapUv:Pe&&f(_.map.channel),aoMapUv:Zt&&f(_.aoMap.channel),lightMapUv:zt&&f(_.lightMap.channel),bumpMapUv:pi&&f(_.bumpMap.channel),normalMapUv:Et&&f(_.normalMap.channel),displacementMapUv:Qi&&f(_.displacementMap.channel),emissiveMapUv:$t&&f(_.emissiveMap.channel),metalnessMapUv:Ai&&f(_.metalnessMap.channel),roughnessMapUv:Ri&&f(_.roughnessMap.channel),anisotropyMapUv:Be&&f(_.anisotropyMap.channel),clearcoatMapUv:w&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:he&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(_.sheenRoughnessMap.channel),specularMapUv:K&&f(_.specularMap.channel),specularColorMapUv:le&&f(_.specularColorMap.channel),specularIntensityMapUv:R&&f(_.specularIntensityMap.channel),transmissionMapUv:j&&f(_.transmissionMap.channel),thicknessMapUv:Y&&f(_.thicknessMap.channel),alphaMapUv:re&&f(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Et||Ci),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(Pe||re),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&Et===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_e,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:Me,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:F.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:Pe&&_.map.isVideoTexture===!0&&Qe.getTransfer(_.map.colorSpace)===at,decodeVideoTextureEmissive:$t&&_.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(_.emissiveMap.colorSpace)===at,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===fi,flipSided:_.side===di,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:We&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&_.extensions.multiDraw===!0||It)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function y(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)M.push(D),M.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(m(M,_),p(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function p(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let M=h[_.type],D;if(M){let C=un[M];D=Rl.clone(C.uniforms)}else D=_.uniforms;return D}function A(_,M){let D=u.get(M);return D!==void 0?++D.usedTimes:(D=new pv(n,M,_,s),c.push(D),u.set(M,D)),D}function S(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:b,acquireProgram:A,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:T}}function xv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function vv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function yf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Sf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,y,m,p){let b=n[e];return b===void 0?(b={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:p},n[e]=b):(b.id=h.id,b.object=h,b.geometry=f,b.material=g,b.materialVariant=a(h),b.groupOrder=y,b.renderOrder=h.renderOrder,b.z=m,b.group=p),e++,b}function l(h,f,g,y,m,p,b){b.reversedDepth===!0&&(m=-m);let A=o(h,f,g,y,m,p);g.transmission>0?i.push(A):g.transparent===!0?s.push(A):t.push(A)}function c(h,f,g,y,m,p){let b=o(h,f,g,y,m,p);g.transmission>0?i.unshift(b):g.transparent===!0?s.unshift(b):t.unshift(b)}function u(h,f){t.length>1&&t.sort(h||vv),i.length>1&&i.sort(f||yf),s.length>1&&s.sort(f||yf)}function d(){for(let h=e,f=n.length;h<f;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function yv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Sf,n.set(i,[a])):s>=r.length?(a=new Sf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Sv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ge};break;case"SpotLight":t={position:new U,direction:new U,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function bv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Mv=0;function wv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Tv(n){let e=new Sv,t=bv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new st,a=new st;function o(c){let u=0,d=0,h=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,b=0,A=0,S=0,E=0,T=0,_=0,M=0,D=0,C=0;c.sort(wv);for(let F=0,H=c.length;F<H;F++){let O=c[F],W=O.color,Z=O.intensity,V=O.distance,ie=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Kn?ie=O.shadow.map.texture:ie=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)u+=W.r*Z,d+=W.g*Z,h+=W.b*Z;else if(O.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(O.sh.coefficients[X],Z);C++}else if(O.isSunLight){let X=e.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let ee=O.shadow,te=t.get(O);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[g]=te,i.sunShadowMap[g]=ie;let Me=ee.getViewportCount();for(let ke=0;ke<Me;ke++)i.sunShadowMatrix[y+ke]=ee.getMatrix(ke),i.sunShadowCascade[y+ke]=ee._cascadeData[ke];y+=Me,g++}i.sun[f]=X,f++}else if(O.isDirectionalLight){let X=e.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let ee=O.shadow,te=t.get(O);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize=ee.mapSize,i.directionalShadow[m]=te,i.directionalShadowMap[m]=ie,i.directionalShadowMatrix[m]=O.shadow.matrix,E++}i.directional[m]=X,m++}else if(O.isSpotLight){let X=e.get(O);X.position.setFromMatrixPosition(O.matrixWorld),X.color.copy(W).multiplyScalar(Z),X.distance=V,X.coneCos=Math.cos(O.angle),X.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),X.decay=O.decay,i.spot[b]=X;let ee=O.shadow;if(O.map&&(i.spotLightMap[M]=O.map,M++,ee.updateMatrices(O),O.castShadow&&D++),i.spotLightMatrix[b]=ee.matrix,O.castShadow){let te=t.get(O);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize=ee.mapSize,i.spotShadow[b]=te,i.spotShadowMap[b]=ie,_++}b++}else if(O.isRectAreaLight){let X=e.get(O);X.color.copy(W).multiplyScalar(Z),X.halfWidth.set(O.width*.5,0,0),X.halfHeight.set(0,O.height*.5,0),i.rectArea[A]=X,A++}else if(O.isPointLight){let X=e.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),X.distance=O.distance,X.decay=O.decay,O.castShadow){let ee=O.shadow,te=t.get(O);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize=ee.mapSize,te.shadowCameraNear=ee.camera.near,te.shadowCameraFar=ee.camera.far,i.pointShadow[p]=te,i.pointShadowMap[p]=ie,i.pointShadowMatrix[p]=O.shadow.matrix,T++}i.point[p]=X,p++}else if(O.isHemisphereLight){let X=e.get(O);X.skyColor.copy(O.color).multiplyScalar(Z),X.groundColor.copy(O.groundColor).multiplyScalar(Z),i.hemi[S]=X,S++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let I=i.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==p||I.spotLength!==b||I.rectAreaLength!==A||I.hemiLength!==S||I.numSunShadows!==g||I.numDirectionalShadows!==E||I.numPointShadows!==T||I.numSpotShadows!==_||I.numSpotMaps!==M||I.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=m,i.spot.length=b,i.rectArea.length=A,i.point.length=p,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-D,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=C,I.sunLength=f,I.directionalLength=m,I.pointLength=p,I.spotLength=b,I.rectAreaLength=A,I.hemiLength=S,I.numSunShadows=g,I.numDirectionalShadows=E,I.numPointShadows=T,I.numSpotShadows=_,I.numSpotMaps=M,I.numLightProbes=C,i.version=Mv++)}function l(c,u){let d=0,h=0,f=0,g=0,y=0,m=0,p=u.matrixWorldInverse;for(let b=0,A=c.length;b<A;b++){let S=c[b];if(S.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),d++}else if(S.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),h++}else if(S.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function bf(n){let e=new Tv(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ev(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new bf(n),e.set(s,[o])):r>=a.length?(o=new bf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Cv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Ov=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Mf=new st,na=new U,Iu=new U;function Lv(n,e,t){let i=new Wn,s=new qe,r=new qe,a=new Mt,o=new wo,l=new To,c={},u=t.maxTextureSize,d={[qn]:di,[di]:qn,[fi]:fi},h=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:Av,fragmentShader:Rv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Xi;g.setAttribute("position",new Yi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new xt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cs;let p=this.type;this.render=function(T,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===_d&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cs);let D=n.getRenderTarget(),C=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),F=n.state;F.setBlending(us),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=p!==this.type;H&&_.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(W=>W.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,W=T.length;O<W;O++){let Z=T[O],V=Z.shadow;if(V===void 0){Le("WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ie=V.getFrameExtents();s.multiply(ie),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,V.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||H===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===nr){if(Z.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new bi(s.x,s.y,{format:Kn,type:Ki,minFilter:ui,magFilter:ui,generateMipmaps:!1}),V.map.texture.name=Z.name+".shadowMap",V.map.depthTexture=new On(s.x,s.y,ki),V.map.depthTexture.name=Z.name+".shadowMapDepth",V.map.depthTexture.format=wn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Lt,V.map.depthTexture.magFilter=Lt}else Z.isPointLight?(V.map=new ra(s.x),V.map.depthTexture=new zr(s.x,qi)):(V.map=new bi(s.x,s.y),V.map.depthTexture=new On(s.x,s.y,qi)),V.map.depthTexture.name=Z.name+".shadowMap",V.map.depthTexture.format=wn,this.type===cs?(V.map.depthTexture.compareFunction=X?_u:gu,V.map.depthTexture.minFilter=ui,V.map.depthTexture.magFilter=ui):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Lt,V.map.depthTexture.magFilter=Lt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let ee=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Z.isPointLight!==!0&&V.updateMatrices(Z,M);let te=V.camera.layers.mask&4294967294?V.camera.layers:M.layers;for(let Me=0;Me<ee;Me++){let ke=V.getCamera(Me);if(Z.isPointLight){let J=V.camera,ge=V.matrix,ye=Z.distance||J.far;ye!==J.far&&(J.far=ye,J.updateProjectionMatrix()),na.setFromMatrixPosition(Z.matrixWorld),J.position.copy(na),Iu.copy(J.position),Iu.add(Cv[Me]),J.up.copy(Ov[Me]),J.lookAt(Iu),J.updateMatrixWorld(),ge.makeTranslation(-na.x,-na.y,-na.z),Mf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Mf,J.coordinateSystem,J.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,Me),n.clear();else{Me===0&&(n.setRenderTarget(V.map),n.clear());let J=V.getViewport(Me);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),F.viewport(a)}i=V.getFrustum(Me),S(_,M,ke,Z,te,this.type)}V.isPointLightShadow!==!0&&this.type===nr&&b(V,M),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(D,C,I)};function b(T,_){let M=e.update(y);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new bi(s.x,s.y,{format:Kn,type:Ki}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(_,null,M,h,y,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(_,null,M,f,y,null)}function A(T,_,M,D){let C=null,I=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)C=I;else if(C=M.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=C.uuid,H=_.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let W=O[H];W===void 0&&(W=C.clone(),O[H]=W,_.addEventListener("dispose",E)),C=W}if(C.visible=_.visible,C.wireframe=_.wireframe,D===nr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:d[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=n.properties.get(C);F.light=M}return C}function S(T,_,M,D,C,I){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===nr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let O=e.update(T),W=T.material;if(Array.isArray(W)){let Z=O.groups;for(let V=0,ie=Z.length;V<ie;V++){let X=Z[V],ee=W[X.materialIndex];if(ee&&ee.visible){let te=A(T,ee,D,I);T.onBeforeShadow(n,T,_,M,O,te,X),n.renderBufferDirect(M,null,O,te,T,X),T.onAfterShadow(n,T,_,M,O,te,X)}}}else if(W.visible){let Z=A(T,W,D,I);T.onBeforeShadow(n,T,_,M,O,Z,null),n.renderBufferDirect(M,null,O,Z,T,null),T.onAfterShadow(n,T,_,M,O,Z,null)}}let H=T.children;for(let O=0,W=H.length;O<W;O++)S(H[O],_,M,D,C,I)}function E(T){T.target.removeEventListener("dispose",E);for(let M in c){let D=c[M],C=T.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function Pv(n,e){function t(){let R=!1,j=new Mt,Y=null,ce=new Mt(0,0,0,0);return{setMask:function(re){Y!==re&&!R&&(n.colorMask(re,re,re,re),Y=re)},setLocked:function(re){R=re},setClear:function(re,oe,Te,We,se){se===!0&&(re*=We,oe*=We,Te*=We),j.set(re,oe,Te,We),ce.equals(j)===!1&&(n.clearColor(re,oe,Te,We),ce.copy(j))},reset:function(){R=!1,Y=null,ce.set(-1,0,0,0)}}}function i(){let R=!1,j=!1,Y=null,ce=null,re=null;return{setReversed:function(oe){if(j!==oe){let Te=e.get("EXT_clip_control");oe?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),j=oe;let We=re;re=null,this.setClear(We)}},getReversed:function(){return j},setTest:function(oe){oe?_e(n.DEPTH_TEST):He(n.DEPTH_TEST)},setMask:function(oe){Y!==oe&&!R&&(n.depthMask(oe),Y=oe)},setFunc:function(oe){if(j&&(oe=Jd[oe]),ce!==oe){switch(oe){case ro:n.depthFunc(n.NEVER);break;case ao:n.depthFunc(n.ALWAYS);break;case oo:n.depthFunc(n.LESS);break;case Ys:n.depthFunc(n.LEQUAL);break;case lo:n.depthFunc(n.EQUAL);break;case co:n.depthFunc(n.GEQUAL);break;case uo:n.depthFunc(n.GREATER);break;case ho:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=oe}},setLocked:function(oe){R=oe},setClear:function(oe){re!==oe&&(re=oe,j&&(oe=1-oe),n.clearDepth(oe))},reset:function(){R=!1,Y=null,ce=null,re=null,j=!1}}}function s(){let R=!1,j=null,Y=null,ce=null,re=null,oe=null,Te=null,We=null,se=null;return{setTest:function(Ae){R||(Ae?_e(n.STENCIL_TEST):He(n.STENCIL_TEST))},setMask:function(Ae){j!==Ae&&!R&&(n.stencilMask(Ae),j=Ae)},setFunc:function(Ae,Ve,me){(Y!==Ae||ce!==Ve||re!==me)&&(n.stencilFunc(Ae,Ve,me),Y=Ae,ce=Ve,re=me)},setOp:function(Ae,Ve,me){(oe!==Ae||Te!==Ve||We!==me)&&(n.stencilOp(Ae,Ve,me),oe=Ae,Te=Ve,We=me)},setLocked:function(Ae){R=Ae},setClear:function(Ae){se!==Ae&&(n.clearStencil(Ae),se=Ae)},reset:function(){R=!1,j=null,Y=null,ce=null,re=null,oe=null,Te=null,We=null,se=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],y=null,m=!1,p=null,b=null,A=null,S=null,E=null,T=null,_=null,M=new Ge(0,0,0),D=0,C=!1,I=null,F=null,H=null,O=null,W=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ie=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=ie>=1):X.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=ie>=2);let ee=null,te={},Me=n.getParameter(n.SCISSOR_BOX),ke=n.getParameter(n.VIEWPORT),J=new Mt().fromArray(Me),ge=new Mt().fromArray(ke);function ye(R,j,Y,ce){let re=new Uint8Array(4),oe=n.createTexture();n.bindTexture(R,oe),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Te=0;Te<Y;Te++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(j+Te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return oe}let Ce={};Ce[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),Ce[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ce[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(n.DEPTH_TEST),a.setFunc(Ys),pi(!1),Et(Zc),_e(n.CULL_FACE),Zt(us);function _e(R){u[R]!==!0&&(n.enable(R),u[R]=!0)}function He(R){u[R]!==!1&&(n.disable(R),u[R]=!1)}function It(R,j){return h[R]!==j?(n.bindFramebuffer(R,j),h[R]=j,R===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=j),R===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=j),!0):!1}function Pe(R,j){let Y=g,ce=!1;if(R){Y=f.get(j),Y===void 0&&(Y=[],f.set(j,Y));let re=R.textures;if(Y.length!==re.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,Te=re.length;oe<Te;oe++)Y[oe]=n.COLOR_ATTACHMENT0+oe;Y.length=re.length,ce=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,ce=!0);ce&&n.drawBuffers(Y)}function ot(R){return y!==R?(n.useProgram(R),y=R,!0):!1}let ht={[hs]:n.FUNC_ADD,[vd]:n.FUNC_SUBTRACT,[yd]:n.FUNC_REVERSE_SUBTRACT};ht[Sd]=n.MIN,ht[bd]=n.MAX;let Ze={[Md]:n.ZERO,[wd]:n.ONE,[Td]:n.SRC_COLOR,[eu]:n.SRC_ALPHA,[Ld]:n.SRC_ALPHA_SATURATE,[Cd]:n.DST_COLOR,[Ad]:n.DST_ALPHA,[Ed]:n.ONE_MINUS_SRC_COLOR,[tu]:n.ONE_MINUS_SRC_ALPHA,[Od]:n.ONE_MINUS_DST_COLOR,[Rd]:n.ONE_MINUS_DST_ALPHA,[Pd]:n.CONSTANT_COLOR,[Id]:n.ONE_MINUS_CONSTANT_COLOR,[Dd]:n.CONSTANT_ALPHA,[Nd]:n.ONE_MINUS_CONSTANT_ALPHA};function Zt(R,j,Y,ce,re,oe,Te,We,se,Ae){if(R===us){m===!0&&(He(n.BLEND),m=!1);return}if(m===!1&&(_e(n.BLEND),m=!0),R!==xd){if(R!==p||Ae!==C){if((b!==hs||E!==hs)&&(n.blendEquation(n.FUNC_ADD),b=hs,E=hs),Ae)switch(R){case sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jc:n.blendFunc(n.ONE,n.ONE);break;case jc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ie("WebGLState: Invalid blending: ",R);break}else switch(R){case sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case jc:Ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:Ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ie("WebGLState: Invalid blending: ",R);break}A=null,S=null,T=null,_=null,M.set(0,0,0),D=0,p=R,C=Ae}return}re=re||j,oe=oe||Y,Te=Te||ce,(j!==b||re!==E)&&(n.blendEquationSeparate(ht[j],ht[re]),b=j,E=re),(Y!==A||ce!==S||oe!==T||Te!==_)&&(n.blendFuncSeparate(Ze[Y],Ze[ce],Ze[oe],Ze[Te]),A=Y,S=ce,T=oe,_=Te),(We.equals(M)===!1||se!==D)&&(n.blendColor(We.r,We.g,We.b,se),M.copy(We),D=se),p=R,C=!1}function zt(R,j){R.side===fi?He(n.CULL_FACE):_e(n.CULL_FACE);let Y=R.side===di;j&&(Y=!Y),pi(Y),R.blending===sr&&R.transparent===!1?Zt(us):Zt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let ce=R.stencilWrite;o.setTest(ce),ce&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),$t(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):He(n.SAMPLE_ALPHA_TO_COVERAGE)}function pi(R){I!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),I=R)}function Et(R){R!==md?(_e(n.CULL_FACE),R!==F&&(R===Zc?n.cullFace(n.BACK):R===gd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):He(n.CULL_FACE),F=R}function Qi(R){R!==H&&(V&&n.lineWidth(R),H=R)}function $t(R,j,Y){R?(_e(n.POLYGON_OFFSET_FILL),(O!==j||W!==Y)&&(O=j,W=Y,a.getReversed()&&(j=-j,Y=-Y),n.polygonOffset(j,Y))):He(n.POLYGON_OFFSET_FILL)}function Ai(R){R?_e(n.SCISSOR_TEST):He(n.SCISSOR_TEST)}function Ri(R){R===void 0&&(R=n.TEXTURE0+Z-1),ee!==R&&(n.activeTexture(R),ee=R)}function Ci(R,j,Y){Y===void 0&&(ee===null?Y=n.TEXTURE0+Z-1:Y=ee);let ce=te[Y];ce===void 0&&(ce={type:void 0,texture:void 0},te[Y]=ce),(ce.type!==R||ce.texture!==j)&&(ee!==Y&&(n.activeTexture(Y),ee=Y),n.bindTexture(R,j||Ce[R]),ce.type=R,ce.texture=j)}function N(){let R=te[ee];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Oi(){try{n.compressedTexImage2D(...arguments)}catch(R){Ie("WebGLState:",R)}}function yt(){try{n.compressedTexImage3D(...arguments)}catch(R){Ie("WebGLState:",R)}}function St(){try{n.texSubImage2D(...arguments)}catch(R){Ie("WebGLState:",R)}}function fe(){try{n.texSubImage3D(...arguments)}catch(R){Ie("WebGLState:",R)}}function Gt(){try{n.compressedTexSubImage2D(...arguments)}catch(R){Ie("WebGLState:",R)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(R){Ie("WebGLState:",R)}}function Be(){try{n.texStorage2D(...arguments)}catch(R){Ie("WebGLState:",R)}}function w(){try{n.texStorage3D(...arguments)}catch(R){Ie("WebGLState:",R)}}function x(){try{n.texImage2D(...arguments)}catch(R){Ie("WebGLState:",R)}}function k(){try{n.texImage3D(...arguments)}catch(R){Ie("WebGLState:",R)}}function ne(R){return d[R]!==void 0?d[R]:n.getParameter(R)}function Q(R,j){d[R]!==j&&(n.pixelStorei(R,j),d[R]=j)}function ae(R){J.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),J.copy(R))}function he(R){ge.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),ge.copy(R))}function q(R,j){let Y=c.get(j);Y===void 0&&(Y=new WeakMap,c.set(j,Y));let ce=Y.get(R);ce===void 0&&(ce=n.getUniformBlockIndex(j,R.name),n.uniformBlockBinding(j,ce,ce),Y.set(R,ce))}function K(R,j,Y){let re=c.get(j).get(R);l[re]!==Y&&(n.bindBufferBase(n.UNIFORM_BUFFER,re,Y),l[re]=Y)}function le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},ee=null,te={},h={},l={},f=new WeakMap,g=[],y=null,m=!1,p=null,b=null,A=null,S=null,E=null,T=null,_=null,M=new Ge(0,0,0),D=0,C=!1,I=null,F=null,H=null,O=null,W=null,J.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:He,bindFramebuffer:It,drawBuffers:Pe,useProgram:ot,setBlending:Zt,setMaterial:zt,setFlipSided:pi,setCullFace:Et,setLineWidth:Qi,setPolygonOffset:$t,setScissorTest:Ai,activeTexture:Ri,bindTexture:Ci,unbindTexture:N,compressedTexImage2D:Oi,compressedTexImage3D:yt,texImage2D:x,texImage3D:k,pixelStorei:Q,getParameter:ne,updateUBOMapping:q,uniformBlockBinding:K,texStorage2D:Be,texStorage3D:w,texSubImage2D:St,texSubImage3D:fe,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Oe,scissor:ae,viewport:he,reset:le}}function Iv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,y=new FinalizationRegistry(w=>g.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,x){return m?new OffscreenCanvas(w,x):Lr("canvas")}function b(w,x,k){let ne=1,Q=Be(w);if((Q.width>k||Q.height>k)&&(ne=k/Math.max(Q.width,Q.height)),ne<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ae=Math.floor(ne*Q.width),he=Math.floor(ne*Q.height);h===void 0&&(h=p(ae,he));let q=x?p(ae,he):h;return q.width=ae,q.height=he,q.getContext("2d").drawImage(w,0,0,ae,he),Le("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ae+"x"+he+")."),q}else return"data"in w&&Le("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function A(w){return w.generateMipmaps}function S(w){n.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(w,x,k,ne,Q,ae=!1){if(w!==null){if(n[w]!==void 0)return n[w];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let he;ne&&(he=e.get("EXT_texture_norm16"),he||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=x;if(x===n.RED&&(k===n.FLOAT&&(q=n.R32F),k===n.HALF_FLOAT&&(q=n.R16F),k===n.UNSIGNED_BYTE&&(q=n.R8),k===n.UNSIGNED_SHORT&&he&&(q=he.R16_EXT),k===n.SHORT&&he&&(q=he.R16_SNORM_EXT)),x===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.R8UI),k===n.UNSIGNED_SHORT&&(q=n.R16UI),k===n.UNSIGNED_INT&&(q=n.R32UI),k===n.BYTE&&(q=n.R8I),k===n.SHORT&&(q=n.R16I),k===n.INT&&(q=n.R32I)),x===n.RG&&(k===n.FLOAT&&(q=n.RG32F),k===n.HALF_FLOAT&&(q=n.RG16F),k===n.UNSIGNED_BYTE&&(q=n.RG8),k===n.UNSIGNED_SHORT&&he&&(q=he.RG16_EXT),k===n.SHORT&&he&&(q=he.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.RG8UI),k===n.UNSIGNED_SHORT&&(q=n.RG16UI),k===n.UNSIGNED_INT&&(q=n.RG32UI),k===n.BYTE&&(q=n.RG8I),k===n.SHORT&&(q=n.RG16I),k===n.INT&&(q=n.RG32I)),x===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.RGB8UI),k===n.UNSIGNED_SHORT&&(q=n.RGB16UI),k===n.UNSIGNED_INT&&(q=n.RGB32UI),k===n.BYTE&&(q=n.RGB8I),k===n.SHORT&&(q=n.RGB16I),k===n.INT&&(q=n.RGB32I)),x===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),k===n.UNSIGNED_INT&&(q=n.RGBA32UI),k===n.BYTE&&(q=n.RGBA8I),k===n.SHORT&&(q=n.RGBA16I),k===n.INT&&(q=n.RGBA32I)),x===n.RGB&&(k===n.UNSIGNED_SHORT&&he&&(q=he.RGB16_EXT),k===n.SHORT&&he&&(q=he.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),x===n.RGBA){let K=ae?Or:Qe.getTransfer(Q);k===n.FLOAT&&(q=n.RGBA32F),k===n.HALF_FLOAT&&(q=n.RGBA16F),k===n.UNSIGNED_BYTE&&(q=K===at?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&he&&(q=he.RGBA16_EXT),k===n.SHORT&&he&&(q=he.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function _(w,x){let k;return w?x===null||x===qi||x===ps?k=n.DEPTH24_STENCIL8:x===ki?k=n.DEPTH32F_STENCIL8:x===ar&&(k=n.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===qi||x===ps?k=n.DEPTH_COMPONENT24:x===ki?k=n.DEPTH_COMPONENT32F:x===ar&&(k=n.DEPTH_COMPONENT16),k}function M(w,x){return A(w)===!0||w.isFramebufferTexture&&w.minFilter!==Lt&&w.minFilter!==ui?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function D(w){let x=new WeakRef(w);i.get(w).__ref=x,g.add(x),y.register(w,x,x)}function C(w){let x=i.get(w).__ref;x!==void 0&&(g.delete(x),y.unregister(x))}function I(w){H(w.target)}function F(w){O(w.target)}function H(w){w.removeEventListener("dispose",I),C(w),Z(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&d.delete(w)}function O(w){w.removeEventListener("dispose",F),C(w),ie(w)}function W(){for(let w of g){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?O(x):H(x))}g.clear(),d.clear()}function Z(w){let x=i.get(w);if(x.__webglInit===void 0)return;let k=w.source,ne=f.get(k);if(ne){let Q=ne[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&V(w),Object.keys(ne).length===0&&f.delete(k)}i.remove(w)}function V(w){let x=i.get(w);n.deleteTexture(x.__webglTexture);let k=w.source,ne=f.get(k);delete ne[x.__cacheKey],a.memory.textures--}function ie(w){let x=i.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let k=w.depthTexture;if(k&&k.renderTarget===w&&H(k),w.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let ae=0;ae<x.__webglFramebuffer[Q].length;ae++)n.deleteFramebuffer(x.__webglFramebuffer[Q][ae]);else n.deleteFramebuffer(x.__webglFramebuffer[Q]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)n.deleteFramebuffer(x.__webglFramebuffer[Q]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)x.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ne=w.textures;for(let Q=0,ae=ne.length;Q<ae;Q++){let he=i.get(ne[Q]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),a.memory.textures--),i.remove(ne[Q])}i.remove(w)}let X=0;function ee(){X=0}function te(){return X}function Me(w){X=w}function ke(){let w=X;return w>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,w}function J(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function ge(w,x){let k=i.get(w);if(w.isVideoTexture&&Gt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&k.__version!==w.version){let ne=w.image;if(ne===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(k,w,x);return}}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+x)}function ye(w,x){let k=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){zt(k,w,x);return}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+x)}function Ce(w,x){let k=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){zt(k,w,x);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+x)}function _e(w,x){let k=i.get(w);if(w.version>0&&k.__version!==w.version){pi(k,w,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+x)}let He={[os]:n.REPEAT,[rn]:n.CLAMP_TO_EDGE,[fo]:n.MIRRORED_REPEAT},It={[Lt]:n.NEAREST,[Fd]:n.NEAREST_MIPMAP_NEAREST,[fs]:n.NEAREST_MIPMAP_LINEAR,[ui]:n.LINEAR,[Vo]:n.LINEAR_MIPMAP_NEAREST,[Pn]:n.LINEAR_MIPMAP_LINEAR},Pe={[Hd]:n.NEVER,[xu]:n.ALWAYS,[Vd]:n.LESS,[gu]:n.LEQUAL,[Wd]:n.EQUAL,[_u]:n.GEQUAL,[$d]:n.GREATER,[Yd]:n.NOTEQUAL};function ot(w,x){if(x.type===ki&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===ui||x.magFilter===Vo||x.magFilter===fs||x.magFilter===Pn||x.minFilter===ui||x.minFilter===Vo||x.minFilter===fs||x.minFilter===Pn)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,He[x.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,He[x.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,He[x.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,It[x.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,It[x.minFilter]),x.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Pe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Lt||x.minFilter!==fs&&x.minFilter!==Pn||x.type===ki&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ht(w,x){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",I),D(x));let ne=x.source,Q=f.get(ne);Q===void 0&&(Q={},f.set(ne,Q));let ae=J(x);if(ae!==w.__cacheKey){Q[ae]===void 0&&(Q[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[ae].usedTimes++;let he=Q[w.__cacheKey];he!==void 0&&(Q[w.__cacheKey].usedTimes--,he.usedTimes===0&&V(x)),w.__cacheKey=ae,w.__webglTexture=Q[ae].texture}return k}function Ze(w,x,k){return Math.floor(Math.floor(w/k)/x)}function Zt(w,x,k,ne){let ae=w.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,k,ne,x.data);else{ae.sort((R,j)=>R.start-j.start);let he=0;for(let R=1;R<ae.length;R++){let j=ae[he],Y=ae[R],ce=j.start+j.count,re=Ze(Y.start,x.width,4),oe=Ze(j.start,x.width,4);Y.start<=ce+1&&re===oe&&Ze(Y.start+Y.count-1,x.width,4)===re?j.count=Math.max(j.count,Y.start+Y.count-j.start):(++he,ae[he]=Y)}ae.length=he+1;let q=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let R=0,j=ae.length;R<j;R++){let Y=ae[R],ce=Math.floor(Y.start/4),re=Math.ceil(Y.count/4),oe=ce%x.width,Te=Math.floor(ce/x.width),We=re,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(n.TEXTURE_2D,0,oe,Te,We,se,k,ne,x.data)}w.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,le)}}function zt(w,x,k){let ne=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ne=n.TEXTURE_3D);let Q=ht(w,x),ae=x.source;t.bindTexture(ne,w.__webglTexture,n.TEXTURE0+k);let he=i.get(ae);if(ae.version!==he.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let se=Qe.getPrimaries(Qe.workingColorSpace),Ae=x.colorSpace===Ji?null:Qe.getPrimaries(x.colorSpace),Ve=x.colorSpace===Ji||se===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let K=b(x.image,!1,s.maxTextureSize);K=Oe(x,K);let le=r.convert(x.format,x.colorSpace),R=r.convert(x.type),j=T(x.internalFormat,le,R,x.normalized,x.colorSpace,x.isVideoTexture);ot(ne,x);let Y,ce=x.mipmaps,re=x.isVideoTexture!==!0,oe=he.__version===void 0||Q===!0,Te=ae.dataReady,We=M(x,K);if(x.isDepthTexture)j=_(x.format===In,x.type),oe&&(re?t.texStorage2D(n.TEXTURE_2D,1,j,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,j,K.width,K.height,0,le,R,null));else if(x.isDataTexture)if(ce.length>0){re&&oe&&t.texStorage2D(n.TEXTURE_2D,We,j,ce[0].width,ce[0].height);for(let se=0,Ae=ce.length;se<Ae;se++)Y=ce[se],re?Te&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Y.width,Y.height,le,R,Y.data):t.texImage2D(n.TEXTURE_2D,se,j,Y.width,Y.height,0,le,R,Y.data);x.generateMipmaps=!1}else re?(oe&&t.texStorage2D(n.TEXTURE_2D,We,j,K.width,K.height),Te&&Zt(x,K,le,R)):t.texImage2D(n.TEXTURE_2D,0,j,K.width,K.height,0,le,R,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){re&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,j,ce[0].width,ce[0].height,K.depth);for(let se=0,Ae=ce.length;se<Ae;se++)if(Y=ce[se],x.format!==Zi)if(le!==null)if(re){if(Te)if(x.layerUpdates.size>0){let Ve=Eu(Y.width,Y.height,x.format,x.type);for(let me of x.layerUpdates){let lt=Y.data.subarray(me*Ve/Y.data.BYTES_PER_ELEMENT,(me+1)*Ve/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,me,Y.width,Y.height,1,le,lt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Y.width,Y.height,K.depth,le,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,j,Y.width,Y.height,K.depth,0,Y.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Y.width,Y.height,K.depth,le,R,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,j,Y.width,Y.height,K.depth,0,le,R,Y.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{re&&oe&&t.texStorage2D(n.TEXTURE_2D,We,j,ce[0].width,ce[0].height);for(let se=0,Ae=ce.length;se<Ae;se++)Y=ce[se],x.format!==Zi?le!==null?re?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,Y.width,Y.height,le,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,se,j,Y.width,Y.height,0,Y.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Te&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Y.width,Y.height,le,R,Y.data):t.texImage2D(n.TEXTURE_2D,se,j,Y.width,Y.height,0,le,R,Y.data)}else if(x.isDataArrayTexture)if(re){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,j,K.width,K.height,K.depth),Te)if(x.layerUpdates.size>0){let se=Eu(K.width,K.height,x.format,x.type);for(let Ae of x.layerUpdates){let Ve=K.data.subarray(Ae*se/K.data.BYTES_PER_ELEMENT,(Ae+1)*se/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ae,K.width,K.height,1,le,R,Ve)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,le,R,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,j,K.width,K.height,K.depth,0,le,R,K.data);else if(x.isData3DTexture)re?(oe&&t.texStorage3D(n.TEXTURE_3D,We,j,K.width,K.height,K.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,le,R,K.data)):t.texImage3D(n.TEXTURE_3D,0,j,K.width,K.height,K.depth,0,le,R,K.data);else if(x.isFramebufferTexture){if(oe)if(re)t.texStorage2D(n.TEXTURE_2D,We,j,K.width,K.height);else{let se=K.width,Ae=K.height;for(let Ve=0;Ve<We;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,j,se,Ae,0,le,R,null),se>>=1,Ae>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in n){let se=n.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),K.parentNode!==se){se.appendChild(K),d.add(x),se.onpaint=Ae=>{let Ve=Ae.changedElements;for(let me of d)Ve.includes(me.image)&&(me.needsUpdate=!0)},se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,K);else{let Ve=n.RGBA,me=n.RGBA,lt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ve,me,lt,K)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ce.length>0){if(re&&oe){let se=Be(ce[0]);t.texStorage2D(n.TEXTURE_2D,We,j,se.width,se.height)}for(let se=0,Ae=ce.length;se<Ae;se++)Y=ce[se],re?Te&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,le,R,Y):t.texImage2D(n.TEXTURE_2D,se,j,le,R,Y);x.generateMipmaps=!1}else if(re){if(oe){let se=Be(K);t.texStorage2D(n.TEXTURE_2D,We,j,se.width,se.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,R,K)}else t.texImage2D(n.TEXTURE_2D,0,j,le,R,K);A(x)&&x.mipmapsAutoUpdate===!0&&S(ne),he.__version=ae.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function pi(w,x,k){if(x.image.length!==6)return;let ne=ht(w,x),Q=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+k);let ae=i.get(Q);if(Q.version!==ae.__version||ne===!0){t.activeTexture(n.TEXTURE0+k);let he=Qe.getPrimaries(Qe.workingColorSpace),q=x.colorSpace===Ji?null:Qe.getPrimaries(x.colorSpace),K=x.colorSpace===Ji||he===q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let le=x.isCompressedTexture||x.image[0].isCompressedTexture,R=x.image[0]&&x.image[0].isDataTexture,j=[];for(let me=0;me<6;me++)!le&&!R?j[me]=b(x.image[me],!0,s.maxCubemapSize):j[me]=R?x.image[me].image:x.image[me],j[me]=Oe(x,j[me]);let Y=j[0],ce=r.convert(x.format,x.colorSpace),re=r.convert(x.type),oe=T(x.internalFormat,ce,re,x.normalized,x.colorSpace),Te=x.isVideoTexture!==!0,We=ae.__version===void 0||ne===!0,se=Q.dataReady,Ae=M(x,Y);ot(n.TEXTURE_CUBE_MAP,x);let Ve;if(x.isDepthTexture){if(oe=_(x.format===In,x.type),We)if(Te)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,oe,Y.width,Y.height);else for(let me=0;me<6;me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,oe,Y.width,Y.height,0,ce,re,null)}else if(le){Te&&We&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,oe,Y.width,Y.height);for(let me=0;me<6;me++){Ve=j[me].mipmaps;for(let lt=0;lt<Ve.length;lt++){let Yt=Ve[lt];x.format!==Zi?ce!==null?Te?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,lt,0,0,Yt.width,Yt.height,ce,Yt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,lt,oe,Yt.width,Yt.height,0,Yt.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,lt,0,0,Yt.width,Yt.height,ce,re,Yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,lt,oe,Yt.width,Yt.height,0,ce,re,Yt.data)}}}else{if(Ve=x.mipmaps,Te&&We){Ve.length>0&&Ae++;let me=Be(j[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,oe,me.width,me.height)}for(let me=0;me<6;me++)if(R){Te?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,j[me].width,j[me].height,ce,re,j[me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,oe,j[me].width,j[me].height,0,ce,re,j[me].data);for(let lt=0;lt<Ve.length;lt++){let Nn=Ve[lt].image[me].image;Te?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,lt+1,0,0,Nn.width,Nn.height,ce,re,Nn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,lt+1,oe,Nn.width,Nn.height,0,ce,re,Nn.data)}}else{Te?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ce,re,j[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,oe,ce,re,j[me]);for(let lt=0;lt<Ve.length;lt++){let Yt=Ve[lt];Te?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,lt+1,0,0,ce,re,Yt.image[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,lt+1,oe,ce,re,Yt.image[me])}}}A(x)&&x.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),ae.__version=Q.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Et(w,x,k,ne,Q,ae){let he=r.convert(k.format,k.colorSpace),q=r.convert(k.type),K=T(k.internalFormat,he,q,k.normalized,k.colorSpace),le=i.get(x),R=i.get(k);if(R.__renderTarget=x,!le.__hasExternalTextures){let j=Math.max(1,x.width>>ae),Y=Math.max(1,x.height>>ae);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,ae,K,j,Y,x.depth,0,he,q,null):t.texImage2D(Q,ae,K,j,Y,0,he,q,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),fe(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,Q,R.__webglTexture,0,St(x)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,Q,R.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qi(w,x,k){if(n.bindRenderbuffer(n.RENDERBUFFER,w),x.depthBuffer){let ne=x.depthTexture,Q=ne&&ne.isDepthTexture?ne.type:null,ae=_(x.stencilBuffer,Q),he=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;fe(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(x),ae,x.width,x.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(x),ae,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,ae,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,w)}else{let ne=x.textures;for(let Q=0;Q<ne.length;Q++){let ae=ne[Q],he=r.convert(ae.format,ae.colorSpace),q=r.convert(ae.type),K=T(ae.internalFormat,he,q,ae.normalized,ae.colorSpace);fe(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(x),K,x.width,x.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(x),K,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,K,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $t(w,x,k){let ne=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(x.depthTexture);Q.__renderTarget=x;let ae=ne?x.depthTexture.image[0]:x.depthTexture.image;(!Q.__webglTexture||ae.width!==x.width||ae.height!==x.height)&&(ae.width=x.width,ae.height=x.height,x.depthTexture.needsUpdate=!0),ne?_e(x.depthTexture,0):ge(x.depthTexture,0);let he=Q.__webglTexture,q=St(x),K=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,le=x.depthTexture.format===In?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===wn)fe(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,K,he,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,le,K,he,0);else if(x.depthTexture.format===In)fe(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,K,he,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,le,K,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ai(w){let x=i.get(w),k=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let ne=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ne){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ne.removeEventListener("dispose",Q)};ne.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=ne}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(k)for(let ne=0;ne<6;ne++)$t(x.__webglFramebuffer[ne],w,ne);else w.texture.mipmaps.length>0?$t(x.__webglFramebuffer[0],w,0):$t(x.__webglFramebuffer,w,0);else if(k){x.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[ne]),x.__webglDepthbuffer[ne]===void 0)x.__webglDepthbuffer[ne]=n.createRenderbuffer(),Qi(x.__webglDepthbuffer[ne],w,!1);else{let Q=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=x.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ae)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Qi(x.__webglDepthbuffer,w,!1);else{let Q=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ri(w,x,k){let ne=i.get(w);x!==void 0&&Et(ne.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Ai(w)}function Ci(w){let x=w.texture,k=i.get(w),ne=i.get(x);w.addEventListener("dispose",F),D(w);let Q=w.textures,ae=w.isWebGLCubeRenderTarget===!0,he=Q.length>1;if(he||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=x.version,a.memory.textures++),ae){k.__webglFramebuffer=[];for(let q=0;q<6;q++)if(x.mipmaps.length>0){k.__webglFramebuffer[q]=[];for(let K=0;K<x.mipmaps.length;K++)k.__webglFramebuffer[q][K]=n.createFramebuffer()}else k.__webglFramebuffer[q]=n.createFramebuffer()}else{if(x.mipmaps.length>0){k.__webglFramebuffer=[];for(let q=0;q<x.mipmaps.length;q++)k.__webglFramebuffer[q]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(he)for(let q=0,K=Q.length;q<K;q++){let le=i.get(Q[q]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&fe(w)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let q=0;q<Q.length;q++){let K=Q[q];k.__webglColorRenderbuffer[q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[q]);let le=r.convert(K.format,K.colorSpace),R=r.convert(K.type),j=T(K.internalFormat,le,R,K.normalized,K.colorSpace,w.isXRRenderTarget===!0),Y=St(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,j,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,k.__webglColorRenderbuffer[q])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Qi(k.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),ot(n.TEXTURE_CUBE_MAP,x);for(let q=0;q<6;q++)if(x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)Et(k.__webglFramebuffer[q][K],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,K);else Et(k.__webglFramebuffer[q],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);A(x)?S(n.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(he){for(let q=0,K=Q.length;q<K;q++){let le=Q[q],R=i.get(le),j=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(j=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,R.__webglTexture),ot(j,le),Et(k.__webglFramebuffer,w,le,n.COLOR_ATTACHMENT0+q,j,0),A(le)&&S(j)}t.unbindTexture()}else{let q=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(q=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(q,ne.__webglTexture),ot(q,x),x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)Et(k.__webglFramebuffer[K],w,x,n.COLOR_ATTACHMENT0,q,K);else Et(k.__webglFramebuffer,w,x,n.COLOR_ATTACHMENT0,q,0);A(x)?S(q):x.mipmaps.length>0&&n.texParameteri(q,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Ai(w)}function N(w){let x=w.textures;for(let k=0,ne=x.length;k<ne;k++){let Q=x[k];if(A(Q)&&Q.mipmapsAutoUpdate===!0){let ae=E(w),he=i.get(Q).__webglTexture;t.bindTexture(ae,he),S(ae),t.unbindTexture()}}}let Oi=[];function yt(w){if(w.samples>0){if(fe(w)===!1){let x=w.textures,k=w.width,ne=w.height,Q=n.COLOR_BUFFER_BIT,ae=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=i.get(w),q=x.length>1;if(q)for(let le=0;le<x.length;le++)t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let le=0;le<x.length;le++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,he.__webglColorRenderbuffer[le]);let R=i.get(x[le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0)}n.blitFramebuffer(0,0,k,ne,0,0,k,ne,Q,n.NEAREST),l===!0&&(Oi.length=0,Oi.push(n.COLOR_ATTACHMENT0+le),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Oi.push(ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Oi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),q)for(let le=0;le<x.length;le++){t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,he.__webglColorRenderbuffer[le]);let R=i.get(x[le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,R,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function St(w){return Math.min(s.maxSamples,w.samples)}function fe(w){let x=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Gt(w){let x=a.render.frame;u.get(w)!==x&&(u.set(w,x),w.update())}function Oe(w,x){let k=w.colorSpace,ne=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==Cr&&k!==Ji&&(Qe.getTransfer(k)===at?(ne!==Zi||Q!==gi)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ie("WebGLTextures: Unsupported texture color space:",k)),x}function Be(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=ke,this.resetTextureUnits=ee,this.getTextureUnits=te,this.setTextureUnits=Me,this.setTexture2D=ge,this.setTexture2DArray=ye,this.setTexture3D=Ce,this.setTextureCube=_e,this.rebindTextures=Ri,this.setupRenderTarget=Ci,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Ai,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=fe,this.dispose=W}function Dv(n,e){function t(i,s=Ji){let r,a=Qe.getTransfer(s);if(i===gi)return n.UNSIGNED_BYTE;if(i===$o)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===du)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===uu)return n.BYTE;if(i===hu)return n.SHORT;if(i===ar)return n.UNSIGNED_SHORT;if(i===Wo)return n.INT;if(i===qi)return n.UNSIGNED_INT;if(i===ki)return n.FLOAT;if(i===Ki)return n.HALF_FLOAT;if(i===pu)return n.ALPHA;if(i===mu)return n.RGB;if(i===Zi)return n.RGBA;if(i===wn)return n.DEPTH_COMPONENT;if(i===In)return n.DEPTH_STENCIL;if(i===Xo)return n.RED;if(i===qo)return n.RED_INTEGER;if(i===Kn)return n.RG;if(i===Ko)return n.RG_INTEGER;if(i===Zo)return n.RGBA_INTEGER;if(i===Zr||i===Jr||i===jr||i===Qr)if(a===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jo||i===jo||i===Qo||i===el)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tl||i===il||i===nl||i===sl||i===rl||i===ea||i===al)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===tl||i===il)return a===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nl)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===sl)return r.COMPRESSED_R11_EAC;if(i===rl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ea)return r.COMPRESSED_RG11_EAC;if(i===al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ol||i===ll||i===cl||i===ul||i===hl||i===dl||i===fl||i===pl||i===ml||i===gl||i===_l||i===xl||i===vl||i===yl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ol)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ll)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cl)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ul)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hl)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dl)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fl)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pl)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ml)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gl)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_l)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xl)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vl)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yl)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sl||i===bl||i===Ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Sl)return a===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wl||i===Tl||i===ta||i===El)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===El)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ps?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Gr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new wi({vertexShader:Nv,fragmentShader:Bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new Ln(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gu=class extends an{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new zu,p={},b=t.getContextAttributes(),A=null,S=null,E=[],T=[],_=new qe,M=null,D=null,C=new li;C.viewport=new Mt;let I=new li;I.viewport=new Mt;let F=[C,I],H=new Uo,O=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ge=E[J];return ge===void 0&&(ge=new Js,E[J]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(J){let ge=E[J];return ge===void 0&&(ge=new Js,E[J]=ge),ge.getGripSpace()},this.getHand=function(J){let ge=E[J];return ge===void 0&&(ge=new Js,E[J]=ge),ge.getHandSpace()};function Z(J){let ge=T.indexOf(J.inputSource);if(ge===-1)return;let ye=E[ge];ye!==void 0&&(ye.update(J.inputSource,J.frame,c||a),ye.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",ie);for(let J=0;J<E.length;J++){let ge=T[J];ge!==null&&(T[J]=null,E[J].disconnect(ge))}O=null,W=null,m.reset();for(let J in p)delete p[J];if(e.setRenderTarget(A),f=null,h=null,d=null,s=null,S=null,ke.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),D!==null){let J=D.camera;J.fov=D.fov,J.zoom=D.zoom,J.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",ie),b.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ce=null,_e=null;b.depth&&(_e=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=b.stencil?In:wn,Ce=b.stencil?ps:qi);let He={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(He),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new bi(h.textureWidth,h.textureHeight,{format:Zi,type:gi,depthTexture:new On(h.textureWidth,h.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ye={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new bi(f.framebufferWidth,f.framebufferHeight,{format:Zi,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ke.setContext(s),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(J){for(let ge=0;ge<J.removed.length;ge++){let ye=J.removed[ge],Ce=T.indexOf(ye);Ce>=0&&(T[Ce]=null,E[Ce].disconnect(ye))}for(let ge=0;ge<J.added.length;ge++){let ye=J.added[ge],Ce=T.indexOf(ye);if(Ce===-1){for(let He=0;He<E.length;He++)if(He>=T.length){T.push(ye),Ce=He;break}else if(T[He]===null){T[He]=ye,Ce=He;break}if(Ce===-1)break}let _e=E[Ce];_e&&_e.connect(ye)}}function X(J,ge){ge===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ge.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ge=J.near,ye=J.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),H.near=I.near=C.near=ge,H.far=I.far=C.far=ye,(O!==H.near||W!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),O=H.near,W=H.far),H.layers.mask=J.layers.mask|6,C.layers.mask=H.layers.mask&-5,I.layers.mask=H.layers.mask&-3;let Ce=J.parent,_e=H.cameras;X(H,Ce);for(let He=0;He<_e.length;He++)X(_e[He],Ce);H.projectionMatrix.copy(C.projectionMatrix),H.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&J.isPerspectiveCamera&&(D={camera:J,fov:J.fov,zoom:J.zoom}),ee(J,H,Ce)};function ee(J,ge,ye){ye===null?J.matrix.copy(ge.matrixWorld):(J.matrix.copy(ye.matrixWorld),J.matrix.invert(),J.matrix.multiply(ge.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ge.projectionMatrix),J.projectionMatrixInverse.copy(ge.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=mo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(J){return p[J]};let te=null;function Me(J,ge){if(u=ge.getViewerPose(c||a),g=ge,u!==null){let ye=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Ce=!1;ye.length!==H.cameras.length&&(H.cameras.length=0,Ce=!0);for(let Pe=0;Pe<ye.length;Pe++){let ot=ye[Pe],ht=null;if(f!==null)ht=f.getViewport(ot);else{let Zt=d.getViewSubImage(h,ot);ht=Zt.viewport,Pe===0&&(e.setRenderTargetTextures(S,Zt.colorTexture,Zt.depthStencilTexture),e.setRenderTarget(S))}let Ze=F[Pe];Ze===void 0&&(Ze=new li,Ze.layers.enable(Pe),Ze.viewport=new Mt,F[Pe]=Ze),Ze.matrix.fromArray(ot.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(ot.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(ht.x,ht.y,ht.width,ht.height),Pe===0&&(H.matrix.copy(Ze.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ce===!0&&H.cameras.push(Ze)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let Pe=d.getDepthInformation(ye[0]);Pe&&Pe.isValid&&Pe.texture&&m.init(Pe,s.renderState)}if(_e&&_e.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let Pe=0;Pe<ye.length;Pe++){let ot=ye[Pe].camera;if(ot){let ht=p[ot];ht||(ht=new Gr,p[ot]=ht);let Ze=d.getCameraImage(ot);ht.sourceTexture=Ze}}}}for(let ye=0;ye<E.length;ye++){let Ce=T[ye],_e=E[ye];Ce!==null&&_e!==void 0&&_e.update(Ce,ge,c||a)}te&&te(J,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),g=null}let ke=new wf;ke.setAnimationLoop(Me),this.setAnimationLoop=function(J){te=J},this.dispose=function(){}}},Uv=new st,Df=new Ne;Df.set(-1,0,0,0,1,0,0,0,1);function Fv(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Mu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,A,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,A):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===di&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===di&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),A=b.envMap,S=b.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Df),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=A*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===di&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function kv(n,e,t,i){let s={},r={};function a(b,A){let S=A.program;i.uniformBlockBinding(b,S,s[b.id])}function o(b,A){let S=s[b.id];S===void 0&&(g(b),S=l(b),s[b.id]=S,b.addEventListener("dispose",m));let E=A.program;i.updateUBOMapping(b,E);let T=e.render.frame;r[b.id]!==T&&(c(b),r[b.id]=T)}function l(b){let A=n.createBuffer(),S=b.__size,E=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(b){let A=s[b.id],S=b.uniforms,E=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let T=0,_=S.length;T<_;T++){let M=S[T];if(Array.isArray(M))for(let D=0,C=M.length;D<C;D++)u(M[D],T,D,E);else u(M,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,A,S,E){if(h(b,A,S,E)===!0){let T=b.__offset,_=b.value;if(Array.isArray(_)){let M=0;for(let D=0;D<_.length;D++){let C=_[D],I=y(C,!0);d(C,b.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,b.__data)}}function d(b,A,S){typeof b=="number"||typeof b=="boolean"?A[S]=b:b.isMatrix3?(A[S]=b.elements[0],A[S+1]=b.elements[1],A[S+2]=b.elements[2],A[S+3]=0,A[S+4]=b.elements[3],A[S+5]=b.elements[4],A[S+6]=b.elements[5],A[S+7]=0,A[S+8]=b.elements[6],A[S+9]=b.elements[7],A[S+10]=b.elements[8],A[S+11]=0):ArrayBuffer.isView(b)?A.set(b.subarray(0,A.length-S),S):b.toArray(A,S)}function h(b,A,S,E){let T=b.value,_=A+"_"+S;if(Array.isArray(T)){E[_]===void 0&&(E[_]=[]);let M=E[_],D=!1;for(let C=0;C<T.length;C++)f(T[C],M,C)===!0&&(D=!0);return D}return f(T,E,_)}function f(b,A,S){if(A[S]===void 0)return typeof b=="number"||typeof b=="boolean"?A[S]=b:ArrayBuffer.isView(b)?A[S]=b.slice():A[S]=b.clone(),!0;{let E=A[S];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return A[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function g(b){let A=b.uniforms,S=0,E=16;for(let _=0,M=A.length;_<M;_++){let D=Array.isArray(A[_])?A[_]:[A[_]];for(let C=0,I=D.length;C<I;C++){let F=D[C],H=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(A[_])||Array.isArray(F.value),W=S;for(let V=0,ie=H.length;V<ie;V++){let X=H[V],ee=y(X,O),te=S%E,Me=te%ee.boundary,ke=te+Me;S+=Me,ke!==0&&E-ke<ee.storage&&(S+=E-ke),V===0&&(W=S),S+=ee.storage}let Z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Z((S-W)/Float32Array.BYTES_PER_ELEMENT),F.__offset=W}}let T=S%E;return T>0&&(S+=E-T),b.__size=S,b.__cache={},this}function y(b,A){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",b),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(b){let A=b.target;A.removeEventListener("dispose",m),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:p}}var zv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cn=null;function Gv(){return cn===null&&(cn=new Ur(zv,16,16,Kn,Ki),cn.name="DFG_LUT",cn.minFilter=ui,cn.magFilter=ui,cn.wrapS=rn,cn.wrapT=rn,cn.generateMipmaps=!1,cn.needsUpdate=!0),cn}var Pl=class{constructor(e={}){let{canvas:t=qd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=gi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let y=f,m=new Set([Zo,Ko,qo]),p=new Set([gi,qi,ar,ps,$o,Yo]),b=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},E=null,T=null,_=[],M=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,F=null,H=null,O=null,W=null;this._outputColorSpace=ni;let Z=0,V=0,ie=null,X=-1,ee=null,te=new Mt,Me=new Mt,ke=null,J=new Ge(0),ge=0,ye=t.width,Ce=t.height,_e=1,He=null,It=null,Pe=new Mt(0,0,ye,Ce),ot=new Mt(0,0,ye,Ce),ht=!1,Ze=new Wn,Zt=new vo,zt=!1,pi=!1,Et=new st,Qi=new U,$t=new Mt,Ai={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ri=!1;function Ci(){return ie===null?_e:1}let N=i;function Oi(v,P){return t.getContext(v,P)}let yt,St,fe,Gt,Oe,Be,w,x,k,ne,Q,ae,he,q,K,le,R,j,Y,ce,re,oe,Te;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ko}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",me,!1),N===null){let P="webgl2";if(N=Oi(P,v),N===null)throw Oi(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(v){throw t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Ie("WebGLRenderer: "+v.message),v}function We(){yt=new j_(N),yt.init(),re=new Dv(N,yt),St=new G_(N,yt,e,re),fe=new Pv(N,yt),St.reversedDepthBuffer&&h&&fe.buffers.depth.setReversed(!0),H=N.createFramebuffer(),O=N.createFramebuffer(),W=N.createFramebuffer(),Gt=new tx(N),Oe=new xv,Be=new Iv(N,yt,fe,Oe,St,re,Gt),w=new J_(C),x=new ng(N),oe=new k_(N,x),k=new Q_(N,x,Gt,oe),ne=new nx(N,k,x,oe,Gt),j=new ix(N,St,Be),K=new H_(Oe),Q=new _v(C,w,yt,St,oe,K),ae=new Fv(C,Oe),he=new yv,q=new Ev(yt),R=new F_(C,w,fe,ne,g,l),le=new Lv(C,ne,St),Te=new kv(N,Gt,St,fe),Y=new z_(N,yt,Gt),ce=new ex(N,yt,Gt),Gt.programs=Q.programs,C.capabilities=St,C.extensions=yt,C.properties=Oe,C.renderLists=he,C.shadowMap=le,C.state=fe,C.info=Gt}y!==gi&&(D=new rx(y,t.width,t.height,o,s,r));let se=new Gu(C,N);this.xr=se,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let v=yt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=yt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(v){v!==void 0&&(_e=v,this.setSize(ye,Ce,!1))},this.getSize=function(v){return v.set(ye,Ce)},this.setSize=function(v,P,G=!0){if(se.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=v,Ce=P,t.width=Math.floor(v*_e),t.height=Math.floor(P*_e),G===!0&&(t.style.width=v+"px",t.style.height=P+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(ye*_e,Ce*_e).floor()},this.setDrawingBufferSize=function(v,P,G){ye=v,Ce=P,_e=G,t.width=Math.floor(v*G),t.height=Math.floor(P*G),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(y===gi){Ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(te)},this.getViewport=function(v){return v.copy(Pe)},this.setViewport=function(v,P,G,B){v.isVector4?Pe.set(v.x,v.y,v.z,v.w):Pe.set(v,P,G,B),fe.viewport(te.copy(Pe).multiplyScalar(Ci()).round())},this.getScissor=function(v){return v.copy(ot)},this.setScissor=function(v,P,G,B){v.isVector4?ot.set(v.x,v.y,v.z,v.w):ot.set(v,P,G,B),fe.scissor(Me.copy(ot).multiplyScalar(Ci()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(v){fe.setScissorTest(ht=v)},this.setOpaqueSort=function(v){He=v},this.setTransparentSort=function(v){It=v},this.getClearColor=function(v){return v.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,G=!0){let B=0;if(v){let z=!1;if(ie!==null){let de=ie.texture.format;z=m.has(de)}if(z){let de=ie.texture.type,ve=p.has(de),ue=R.getClearColor(),xe=R.getClearAlpha(),we=ue.r,ze=ue.g,Je=ue.b;ve?(b[0]=we,b[1]=ze,b[2]=Je,b[3]=xe,N.clearBufferuiv(N.COLOR,0,b)):(A[0]=we,A[1]=ze,A[2]=Je,A[3]=xe,N.clearBufferiv(N.COLOR,0,A))}else B|=N.COLOR_BUFFER_BIT}P&&(B|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(B|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&N.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),F=v},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",me,!1),R.dispose(),he.dispose(),q.dispose(),Be.dispose(),Oe.dispose(),w.dispose(),ne.dispose(),k.dispose(),oe.dispose(),Te.dispose(),Q.dispose(),se.dispose(),se.removeEventListener("sessionstart",sh),se.removeEventListener("sessionend",rh),Jn.stop()};function Ae(v){v.preventDefault(),Su("WebGLRenderer: Context Lost."),I=!0}function Ve(){Su("WebGLRenderer: Context Restored."),I=!1;let v=Gt.autoReset,P=le.enabled,G=le.autoUpdate,B=le.needsUpdate,z=le.type;We(),Gt.autoReset=v,le.enabled=P,le.autoUpdate=G,le.needsUpdate=B,le.type=z}function me(v){Ie("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function lt(v){let P=v.target;P.removeEventListener("dispose",lt),Yt(P)}function Yt(v){Nn(v),Oe.remove(v)}function Nn(v){let P=Oe.get(v).programs;P!==void 0&&(P.forEach(function(G){Q.releaseProgram(G)}),v.isShaderMaterial&&Q.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,G,B,z,de){P===null&&(P=Ai);let ve=z.isMesh&&z.matrixWorld.determinantAffine()<0,ue=Lp(v,P,G,B,z);fe.setMaterial(B,ve);let xe=G.index,we=1;if(B.wireframe===!0){if(xe=k.getWireframeAttribute(G),xe===void 0)return;we=2}let ze=G.drawRange,Je=G.attributes.position,Se=ze.start*we,je=(ze.start+ze.count)*we;de!==null&&(Se=Math.max(Se,de.start*we),je=Math.min(je,(de.start+de.count)*we)),xe!==null?(Se=Math.max(Se,0),je=Math.min(je,xe.count)):Je!=null&&(Se=Math.max(Se,0),je=Math.min(je,Je.count));let Dt=je-Se;if(Dt<0||Dt===1/0)return;oe.setup(z,B,ue,G,xe);let pt,dt=Y;if(xe!==null&&(pt=x.get(xe),dt=ce,dt.setIndex(pt)),z.isMesh)B.wireframe===!0?(fe.setLineWidth(B.wireframeLinewidth*Ci()),dt.setMode(N.LINES)):dt.setMode(N.TRIANGLES);else if(z.isLine){let Qt=B.linewidth;Qt===void 0&&(Qt=1),fe.setLineWidth(Qt*Ci()),z.isLineSegments?dt.setMode(N.LINES):z.isLineLoop?dt.setMode(N.LINE_LOOP):dt.setMode(N.LINE_STRIP)}else z.isPoints?dt.setMode(N.POINTS):z.isSprite&&dt.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))dt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Qt=z._multiDrawStarts,be=z._multiDrawCounts,ai=z._multiDrawCount,rt=xe?x.get(xe).bytesPerElement:1,jn=Oe.get(B).currentProgram.getUniforms();for(let ei=0;ei<ai;ei++)jn.setValue(N,"_gl_DrawID",ei),dt.render(Qt[ei]/rt,be[ei])}else if(z.isInstancedMesh)dt.renderInstances(Se,Dt,z.count);else if(G.isInstancedBufferGeometry){let Qt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,be=Math.min(G.instanceCount,Qt);dt.renderInstances(Se,Dt,be)}else dt.render(Se,Dt)};function nh(v,P,G,B){F!==null&&v.isNodeMaterial&&F.setObject(B,v),zt===!0&&K.setState(v,G,!1),v.transparent===!0&&v.side===fi&&v.forceSinglePass===!1?(v.side=di,v.needsUpdate=!0,fr(v,P,B),v.side=qn,v.needsUpdate=!0,fr(v,P,B),v.side=fi):fr(v,P,B)}this.compile=function(v,P,G=null){G===null&&(G=v),F!==null&&F.renderStart(v,P,G),T=q.get(G),T.init(P),M.push(T),G.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),v!==G&&v.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),pi=this.localClippingEnabled,zt=K.init(this.clippingPlanes,pi),zt===!0&&K.setGlobalState(this.clippingPlanes,P),F!==null&&le.render(T.state.shadowsArray,G,P);let B=new Set;return v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let de=z.material;if(de)if(Array.isArray(de))for(let ve=0;ve<de.length;ve++){let ue=de[ve];nh(ue,G,P,z),B.add(ue)}else nh(de,G,P,z),B.add(de)}),T=M.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(v,P,G=null){let B=this.compile(v,P,G);return new Promise(z=>{function de(){if(B.forEach(function(ve){let xe=Oe.get(ve).currentProgram;(xe===void 0||xe.isReady())&&B.delete(ve)}),B.size===0){z(v);return}setTimeout(de,10)}yt.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Jl=null;function Cp(v){Jl&&Jl(v)}function sh(){Jn.stop()}function rh(){Jn.start()}let Jn=new wf;Jn.setAnimationLoop(Cp),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(v){Jl=v,se.setAnimationLoop(v),v===null?Jn.stop():Jn.start()},se.addEventListener("sessionstart",sh),se.addEventListener("sessionend",rh),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){Ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(v,P);let G=se.enabled===!0&&se.isPresenting===!0,B=D!==null&&(ie===null||G)&&D.begin(C,ie);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(P),P=se.getCamera()),v.isScene===!0&&v.onBeforeRender(C,v,P,ie),T=q.get(v,M.length),T.init(P),T.state.textureUnits=Be.getTextureUnits(),M.push(T),Et.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Zt.setFromArrayCamera(P):Ze.setFromProjectionMatrix(Et,Fi,P.reversedDepth),pi=this.localClippingEnabled,zt=K.init(this.clippingPlanes,pi),E=he.get(v,_.length),E.init(),_.push(E),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let ve=C.xr.getDepthSensingMesh();ve!==null&&jl(ve,P,-1/0,C.sortObjects)}jl(v,P,0,C.sortObjects),E.finish(),F!==null&&F.updateLights(T.state.lightsArray),C.sortObjects===!0&&E.sort(He,It),Ri=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ri&&R.addToRenderList(E,v),this.info.autoReset===!0&&this.info.reset(),zt===!0&&K.beginShadows();let z=T.state.shadowsArray;if(le.render(z,v,P),zt===!0&&K.endShadows(),(B&&D.hasRenderPass())===!1){let ve=E.opaque,ue=E.transmissive;if(T.setupLights(),P.isArrayCamera){let xe=P.cameras;if(ue.length>0)for(let we=0,ze=xe.length;we<ze;we++){let Je=xe[we];oh(ve,ue,v,Je)}Ri&&R.render(v);for(let we=0,ze=xe.length;we<ze;we++){let Je=xe[we];ah(E,v,Je,Je.viewport)}}else ue.length>0&&oh(ve,ue,v,P),Ri&&R.render(v),ah(E,v,P)}ie!==null&&V===0&&(Be.updateMultisampleRenderTarget(ie),Be.updateRenderTargetMipmap(ie)),B&&D.end(C),v.isScene===!0&&v.onAfterRender(C,v,P),oe.resetDefaultState(),X=-1,ee=null,M.pop(),M.length>0?(T=M[M.length-1],Be.setTextureUnits(T.state.textureUnits),zt===!0&&K.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,F!==null&&F.renderEnd()};function jl(v,P,G,B){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)G=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)T.pushLight(v),v.castShadow&&T.pushShadow(v);else if(v.isSprite){let ve=P.isArrayCamera?Zt:Ze;if(!v.frustumCulled||v.intersectsFrustum(ve)){B&&$t.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Et);let ue=ne.update(v),xe=v.material;xe.visible&&E.push(v,ue,xe,G,$t.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){let ve=P.isArrayCamera?Zt:Ze;if(!v.frustumCulled||v.intersectsFrustum(ve)){let ue=ne.update(v),xe=v.material;if(B&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),$t.copy(v.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),$t.copy(ue.boundingSphere.center)),$t.applyMatrix4(v.matrixWorld).applyMatrix4(Et)),Array.isArray(xe)){let we=ue.groups;for(let ze=0,Je=we.length;ze<Je;ze++){let Se=we[ze],je=xe[Se.materialIndex];je&&je.visible&&E.push(v,ue,je,G,$t.z,Se,P)}}else xe.visible&&E.push(v,ue,xe,G,$t.z,null,P)}}}let de=v.children;for(let ve=0,ue=de.length;ve<ue;ve++)jl(de[ve],P,G,B)}function ah(v,P,G,B){let{opaque:z,transmissive:de,transparent:ve}=v;T.setupLightsView(G),zt===!0&&K.setGlobalState(C.clippingPlanes,G),B&&fe.viewport(te.copy(B)),z.length>0&&va(z,P,G),de.length>0&&va(de,P,G),ve.length>0&&va(ve,P,G),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function oh(v,P,G,B){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[B.id]===void 0){let Se=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[B.id]=new bi(1,1,{generateMipmaps:!0,type:Se?Ki:gi,minFilter:Pn,samples:Math.max(4,St.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let de=T.state.transmissionRenderTarget[B.id],ve=B.viewport||te;de.setSize(ve.z*C.transmissionResolutionScale,ve.w*C.transmissionResolutionScale);let ue=C.getRenderTarget(),xe=C.getActiveCubeFace(),we=C.getActiveMipmapLevel();C.setRenderTarget(de),C.getClearColor(J),ge=C.getClearAlpha(),ge<1&&C.setClearColor(16777215,.5),C.clear(),Ri&&R.render(G);let ze=C.toneMapping;C.toneMapping=ln;let Je=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),T.setupLightsView(B),zt===!0&&K.setGlobalState(C.clippingPlanes,B),va(v,G,B),Be.updateMultisampleRenderTarget(de),Be.updateRenderTargetMipmap(de),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let je=0,Dt=P.length;je<Dt;je++){let pt=P[je],{object:dt,geometry:Qt,material:be,group:ai}=pt;if(be.side===fi&&dt.layers.test(B.layers)){let rt=be.side;be.side=di,be.needsUpdate=!0,lh(dt,G,B,Qt,be,ai),be.side=rt,be.needsUpdate=!0,Se=!0}}Se===!0&&(Be.updateMultisampleRenderTarget(de),Be.updateRenderTargetMipmap(de))}C.setRenderTarget(ue,xe,we),C.setClearColor(J,ge),Je!==void 0&&(B.viewport=Je),C.toneMapping=ze}function va(v,P,G){let B=P.isScene===!0?P.overrideMaterial:null;for(let z=0,de=v.length;z<de;z++){let ve=v[z],{object:ue,geometry:xe,group:we}=ve,ze=ve.material;ze.allowOverride===!0&&B!==null&&(ze=B),ue.layers.test(G.layers)&&lh(ue,P,G,xe,ze,we)}}function lh(v,P,G,B,z,de){F!==null&&z.isNodeMaterial&&F.setObject(v,z),v.onBeforeRender(C,P,G,B,z,de),v.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(C,P,G,B,v,de),z.transparent===!0&&z.side===fi&&z.forceSinglePass===!1?(z.side=di,z.needsUpdate=!0,C.renderBufferDirect(G,P,B,z,v,de),z.side=qn,z.needsUpdate=!0,C.renderBufferDirect(G,P,B,z,v,de),z.side=fi):C.renderBufferDirect(G,P,B,z,v,de),v.onAfterRender(C,P,G,B,z,de)}function ch(v){let P=0;for(let G of v)G.texture!==null&&P++;return P}function fr(v,P,G){P.isScene!==!0&&(P=Ai);let B=Oe.get(v),z=T.state.lights,de=T.state.shadowsArray,ve=z.state.version,ue=Q.getParameters(v,z.state,de,P,G,T.state.lightProbeGridArray),xe=Q.getProgramCacheKey(ue),we=B.programs;B.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,B.fog=P.fog;let ze=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;B.envMap=w.get(v.envMap||B.environment,ze),B.envMapRotation=B.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,we===void 0&&(v.addEventListener("dispose",lt),we=new Map,B.programs=we,B.programVariants=new Map);let Je=we.get(xe);if(Je!==void 0){if(B.currentProgram===Je&&B.lightsStateVersion===ve)return hh(v,ue),Je}else ue.uniforms=Q.getUniforms(v),F!==null&&v.isNodeMaterial&&F.build(v,G,ue),v.onBeforeCompile(ue,C),Je=Q.acquireProgram(ue,xe),we.set(xe,Je),B.uniforms=ue.uniforms;let Se=B.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Se.clippingPlanes=K.uniform),hh(v,ue),B.needsLights=Ip(v),B.lightsStateVersion=ve,B.needsLights&&(Se.ambientLightColor.value=z.state.ambient,Se.lightProbe.value=z.state.probe,Se.sunLights.value=z.state.sun,Se.sunLightShadows.value=z.state.sunShadow,Se.directionalLights.value=z.state.directional,Se.directionalLightShadows.value=z.state.directionalShadow,Se.spotLights.value=z.state.spot,Se.spotLightShadows.value=z.state.spotShadow,Se.rectAreaLights.value=z.state.rectArea,Se.ltc_1.value=z.state.rectAreaLTC1,Se.ltc_2.value=z.state.rectAreaLTC2,Se.pointLights.value=z.state.point,Se.pointLightShadows.value=z.state.pointShadow,Se.hemisphereLights.value=z.state.hemi,Se.sunShadowMatrix.value=z.state.sunShadowMatrix,Se.sunShadowCascade.value=z.state.sunShadowCascade,Se.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Se.spotLightMatrix.value=z.state.spotLightMatrix,Se.spotLightMap.value=z.state.spotLightMap,Se.pointShadowMatrix.value=z.state.pointShadowMatrix),B.numLightProbeGrids=ch(T.state.lightProbeGridArray),B.currentProgram=Je,B.uniformsList=null,Je}function Op(v,P,G,B,z){let de=Oe.get(v),ve=de.currentProgram.id+","+B+","+z,ue=de.programVariants.get(ve);return ue===void 0?(ue=fr(v,P,G),de.programVariants.set(ve,ue)):(de.currentProgram=ue,de.uniformsList=null,de.outputColorSpace=B,de.toneMapping=z),ue}function uh(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=or.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function hh(v,P){let G=Oe.get(v);G.outputColorSpace=P.outputColorSpace,G.batching=P.batching,G.batchingColor=P.batchingColor,G.instancing=P.instancing,G.instancingColor=P.instancingColor,G.instancingMorph=P.instancingMorph,G.skinning=P.skinning,G.morphTargets=P.morphTargets,G.morphNormals=P.morphNormals,G.morphColors=P.morphColors,G.morphTargetsCount=P.morphTargetsCount,G.numClippingPlanes=P.numClippingPlanes,G.numIntersection=P.numClipIntersection,G.vertexAlphas=P.vertexAlphas,G.vertexTangents=P.vertexTangents,G.toneMapping=P.toneMapping}function Lp(v,P,G,B,z){P.isScene!==!0&&(P=Ai),Be.resetTextureUnits();let de=P.fog,ve=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?P.environment:null,ue=ie===null?C.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Qe.workingColorSpace,xe=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,we=w.get(B.envMap||ve,xe),ze=B.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Je=!!G.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Se=!!G.morphAttributes.position,je=!!G.morphAttributes.normal,Dt=!!G.morphAttributes.color,pt=ln;B.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(pt=C.toneMapping);let dt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Qt=dt!==void 0?dt.length:0,be=Oe.get(B),ai=T.state.lights;if(zt===!0&&(pi===!0||v!==ee)){let At=v===ee&&B.id===X;K.setState(B,v,At)}let rt=!1,jn=!1;B.version===be.__version?be.needsLights&&be.lightsStateVersion!==ai.state.version||z.isBatchedMesh&&be.batching===!1||!z.isBatchedMesh&&be.batching===!0||z.isBatchedMesh&&be.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&be.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&be.instancing===!1||!z.isInstancedMesh&&be.instancing===!0||z.isSkinnedMesh&&be.skinning===!1||!z.isSkinnedMesh&&be.skinning===!0||z.isInstancedMesh&&be.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&be.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&be.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&be.instancingMorph===!1&&z.morphTexture!==null||be.envMap!==we||B.fog===!0&&be.fog!==de||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==K.numPlanes||be.numIntersection!==K.numIntersection)||be.vertexAlphas!==ze||be.vertexTangents!==Je||be.morphTargets!==Se||be.morphNormals!==je||be.morphColors!==Dt||be.morphTargetsCount!==Qt||be.numLightProbeGrids!==ch(T.state.lightProbeGridArray)?rt=!0:(be.outputColorSpace!==ue||be.toneMapping!==pt)&&(jn=!0):(rt=!0,be.__version=B.version);let ei=be.currentProgram;(rt===!0||jn===!0)&&(ei=jn===!0?Op(B,P,z,ue,pt):fr(B,P,z),F&&B.isNodeMaterial&&F.onUpdateProgram(B,ei,be));let ya=!1,Bn=!1,Qn=!1,nt=ei.getUniforms(),Jt=be.uniforms;if(fe.useProgram(ei.program)&&(ya=!0,Bn=!0,Qn=!0),B.id!==X&&(X=B.id,Bn=!0),ya||ee!==v){fe.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),nt.setValue(N,"projectionMatrix",v.projectionMatrix),nt.setValue(N,"viewMatrix",v.matrixWorldInverse);let Xt=nt.map.cameraPosition;Xt!==void 0&&Xt.setValue(N,Qi.setFromMatrixPosition(v.matrixWorld)),St.logarithmicDepthBuffer&&nt.setValue(N,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&nt.setValue(N,"isOrthographic",v.isOrthographicCamera===!0),ee!==v&&(ee=v,Bn=!0,Qn=!0)}if(be.needsLights&&(ai.state.sunShadowMap.length>0&&nt.setValue(N,"sunShadowMap",ai.state.sunShadowMap,Be),ai.state.directionalShadowMap.length>0&&nt.setValue(N,"directionalShadowMap",ai.state.directionalShadowMap,Be),ai.state.spotShadowMap.length>0&&nt.setValue(N,"spotShadowMap",ai.state.spotShadowMap,Be),ai.state.pointShadowMap.length>0&&nt.setValue(N,"pointShadowMap",ai.state.pointShadowMap,Be)),z.isSkinnedMesh){nt.setOptional(N,z,"bindMatrix"),nt.setOptional(N,z,"bindMatrixInverse");let At=z.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),nt.setValue(N,"boneTexture",At.boneTexture,Be))}z.isBatchedMesh&&(nt.setOptional(N,z,"batchingTexture"),nt.setValue(N,"batchingTexture",z._matricesTexture,Be),nt.setOptional(N,z,"batchingIdTexture"),nt.setValue(N,"batchingIdTexture",z._indirectTexture,Be),nt.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&nt.setValue(N,"batchingColorTexture",z._colorsTexture,Be));let Gi=G.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&j.update(z,G,ei),(Bn||be.receiveShadow!==z.receiveShadow)&&(be.receiveShadow=z.receiveShadow,nt.setValue(N,"receiveShadow",z.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&P.environment!==null&&(Jt.envMapIntensity.value=P.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=Gv()),Bn){if(nt.setValue(N,"toneMappingExposure",C.toneMappingExposure),be.needsLights&&Pp(Jt,Qn),de&&B.fog===!0&&ae.refreshFogUniforms(Jt,de),ae.refreshMaterialUniforms(Jt,B,_e,Ce,T.state.transmissionRenderTarget[v.id]),be.needsLights&&be.numLightProbeGrids>0){let At=S,Xt=0;for(let dn of T.state.lightProbeGridArray)dn.texture!==null&&(At.textures[Xt]=dn.texture,At.min[Xt]=dn.boundingBox.min,At.max[Xt]=dn.boundingBox.max,At.resolution[Xt]=dn.resolution,Xt++);for(let dn in At)At[dn].length=Xt;Jt.probesSH.value=At.textures,Jt.probesMin.value=At.min,Jt.probesMax.value=At.max,Jt.probesResolution.value=At.resolution}or.upload(N,uh(be),Jt,Be)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(or.upload(N,uh(be),Jt,Be),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&nt.setValue(N,"center",z.center),nt.setValue(N,"modelViewMatrix",z.modelViewMatrix),nt.setValue(N,"normalMatrix",z.normalMatrix),nt.setValue(N,"modelMatrix",z.matrixWorld),B.uniformsGroups!==void 0){let At=B.uniformsGroups;for(let Xt=0,dn=At.length;Xt<dn;Xt++){let fh=At[Xt];Te.update(fh,ei),Te.bind(fh,ei)}}return ei}function Pp(v,P){v.ambientLightColor.needsUpdate=P,v.lightProbe.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function Ip(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(v,P,G){let B=Oe.get(v);B.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Oe.get(v.texture).__webglTexture=P,Oe.get(v.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:G,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){let G=Oe.get(v);G.__webglFramebuffer=P,G.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,G=0){ie=v,Z=P,V=G;let B=null,z=!1,de=!1;if(v){let ue=Oe.get(v);if(ue.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(N.FRAMEBUFFER,ue.__webglFramebuffer),te.copy(v.viewport),Me.copy(v.scissor),ke=v.scissorTest,fe.viewport(te),fe.scissor(Me),fe.setScissorTest(ke),X=-1;return}else if(ue.__webglFramebuffer===void 0)Be.setupRenderTarget(v);else if(ue.__hasExternalTextures)Be.rebindTextures(v,Oe.get(v.texture).__webglTexture,Oe.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let ze=v.depthTexture;if(ue.__boundDepthTexture!==ze){if(ze!==null&&Oe.has(ze)&&(v.width!==ze.image.width||v.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(v)}}let xe=v.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(de=!0);let we=Oe.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(we[P])?B=we[P][G]:B=we[P],z=!0):v.samples>0&&Be.useMultisampledRTT(v)===!1?B=Oe.get(v).__webglMultisampledFramebuffer:Array.isArray(we)?B=we[G]:B=we,te.copy(v.viewport),Me.copy(v.scissor),ke=v.scissorTest}else te.copy(Pe).multiplyScalar(_e).floor(),Me.copy(ot).multiplyScalar(_e).floor(),ke=ht;if(G!==0&&(B=H),fe.bindFramebuffer(N.FRAMEBUFFER,B)&&fe.drawBuffers(v,B),fe.viewport(te),fe.scissor(Me),fe.setScissorTest(ke),z){let ue=Oe.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+P,ue.__webglTexture,G)}else if(de){let ue=P;for(let xe=0;xe<v.textures.length;xe++){let we=Oe.get(v.textures[xe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+xe,we.__webglTexture,G,ue)}}else if(v!==null&&G!==0){let ue=Oe.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ue.__webglTexture,G)}X=-1};function dh(v){let P=Oe.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=St.textureFormatReadable(v.format),P.__typeReadable=St.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,G,B,z,de,ve,ue=0){if(!(v&&v.isWebGLRenderTarget)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Oe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ve!==void 0&&(xe=xe[ve],Array.isArray(xe)&&(xe=xe[0])),xe){fe.bindFramebuffer(N.FRAMEBUFFER,xe);try{let we=v.textures[ue],ze=we.format,Je=we.type;v.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ue);let Se=dh(we);if(Se.__formatReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-B&&G>=0&&G<=v.height-z&&N.readPixels(P,G,B,z,re.convert(ze),re.convert(Je),de)}finally{let we=ie!==null?Oe.get(ie).__webglFramebuffer:null;fe.bindFramebuffer(N.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(v,P,G,B,z,de,ve,ue=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Oe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ve!==void 0&&(xe=xe[ve],Array.isArray(xe)&&(xe=xe[0])),xe)if(P>=0&&P<=v.width-B&&G>=0&&G<=v.height-z){fe.bindFramebuffer(N.FRAMEBUFFER,xe);let we=v.textures[ue],ze=we.format,Je=we.type;v.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ue);let Se=dh(we);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,je),N.bufferData(N.PIXEL_PACK_BUFFER,de.byteLength,N.STREAM_READ),N.readPixels(P,G,B,z,re.convert(ze),re.convert(Je),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Dt=ie!==null?Oe.get(ie).__webglFramebuffer:null;fe.bindFramebuffer(N.FRAMEBUFFER,Dt);let pt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Zd(N,pt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,je),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,de),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(je),N.deleteSync(pt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,G=0){let B=Math.pow(2,-G),z=Math.floor(v.image.width*B),de=Math.floor(v.image.height*B),ve=P!==null?P.x:0,ue=P!==null?P.y:0;Be.setTexture2D(v,0),N.copyTexSubImage2D(N.TEXTURE_2D,G,0,0,ve,ue,z,de),fe.unbindTexture()},this.copyTextureToTexture=function(v,P,G=null,B=null,z=0,de=0){let ve,ue,xe,we,ze,Je,Se,je,Dt,pt=v.isCompressedTexture?v.mipmaps[de]:v.image;if(G!==null)ve=G.max.x-G.min.x,ue=G.max.y-G.min.y,xe=G.isBox3?G.max.z-G.min.z:1,we=G.min.x,ze=G.min.y,Je=G.isBox3?G.min.z:0;else{let nt=Math.pow(2,-z);ve=Math.floor(pt.width*nt),ue=Math.floor(pt.height*nt),v.isDataArrayTexture?xe=pt.depth:v.isData3DTexture?xe=Math.floor(pt.depth*nt):xe=1,we=0,ze=0,Je=0}B!==null?(Se=B.x,je=B.y,Dt=B.z):(Se=0,je=0,Dt=0);let dt=re.convert(P.format),Qt=re.convert(P.type),be;P.isData3DTexture?(Be.setTexture3D(P,0),be=N.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Be.setTexture2DArray(P,0),be=N.TEXTURE_2D_ARRAY):(Be.setTexture2D(P,0),be=N.TEXTURE_2D),fe.activeTexture(N.TEXTURE0),fe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,P.flipY),fe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),fe.pixelStorei(N.UNPACK_ALIGNMENT,P.unpackAlignment);let ai=fe.getParameter(N.UNPACK_ROW_LENGTH),rt=fe.getParameter(N.UNPACK_IMAGE_HEIGHT),jn=fe.getParameter(N.UNPACK_SKIP_PIXELS),ei=fe.getParameter(N.UNPACK_SKIP_ROWS),ya=fe.getParameter(N.UNPACK_SKIP_IMAGES);fe.pixelStorei(N.UNPACK_ROW_LENGTH,pt.width),fe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,pt.height),fe.pixelStorei(N.UNPACK_SKIP_PIXELS,we),fe.pixelStorei(N.UNPACK_SKIP_ROWS,ze),fe.pixelStorei(N.UNPACK_SKIP_IMAGES,Je);let Bn=v.isDataArrayTexture||v.isData3DTexture,Qn=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){let nt=Oe.get(v),Jt=Oe.get(P),Gi=Oe.get(nt.__renderTarget),At=Oe.get(Jt.__renderTarget);fe.bindFramebuffer(N.READ_FRAMEBUFFER,Gi.__webglFramebuffer),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Xt=0;Xt<xe;Xt++)Bn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Oe.get(v).__webglTexture,z,Je+Xt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Oe.get(P).__webglTexture,de,Dt+Xt)),N.blitFramebuffer(we,ze,we+ve,ze+ue,Se,je,Se+ve,je+ue,N.DEPTH_BUFFER_BIT,N.NEAREST);fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||Oe.has(v)){let nt=Oe.get(v),Jt=Oe.get(P);fe.bindFramebuffer(N.READ_FRAMEBUFFER,O),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,W);for(let Gi=0;Gi<xe;Gi++)Bn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,nt.__webglTexture,z,Je+Gi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,nt.__webglTexture,z),Qn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Jt.__webglTexture,de,Dt+Gi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Jt.__webglTexture,de),z!==0?N.blitFramebuffer(we,ze,we+ve,ze+ue,Se,je,Se+ve,je+ue,N.COLOR_BUFFER_BIT,N.NEAREST):Qn?N.copyTexSubImage3D(be,de,Se,je,Dt+Gi,we,ze,ve,ue):N.copyTexSubImage2D(be,de,Se,je,we,ze,ve,ue);fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Qn?v.isDataTexture||v.isData3DTexture?N.texSubImage3D(be,de,Se,je,Dt,ve,ue,xe,dt,Qt,pt.data):P.isCompressedArrayTexture?N.compressedTexSubImage3D(be,de,Se,je,Dt,ve,ue,xe,dt,pt.data):N.texSubImage3D(be,de,Se,je,Dt,ve,ue,xe,dt,Qt,pt):v.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,de,Se,je,ve,ue,dt,Qt,pt.data):v.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,de,Se,je,pt.width,pt.height,dt,pt.data):N.texSubImage2D(N.TEXTURE_2D,de,Se,je,ve,ue,dt,Qt,pt);fe.pixelStorei(N.UNPACK_ROW_LENGTH,ai),fe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,rt),fe.pixelStorei(N.UNPACK_SKIP_PIXELS,jn),fe.pixelStorei(N.UNPACK_SKIP_ROWS,ei),fe.pixelStorei(N.UNPACK_SKIP_IMAGES,ya),de===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&N.generateMipmap(be),fe.unbindTexture()},this.initRenderTarget=function(v){Oe.get(v).__webglFramebuffer===void 0&&Be.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Be.setTextureCube(v,0):v.isData3DTexture?Be.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Be.setTexture2DArray(v,0):Be.setTexture2D(v,0),fe.unbindTexture()},this.resetState=function(){Z=0,V=0,ie=null,fe.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var Nl={ingot:["................","................","................","................","................","....OOOOOOOO....","...OHHHHHHHHO...","..OHLLLLLLLLLO..",".OLLLLLLLLLLLBO.",".OBBBBBBBBBBBDO.",".OBBBBBBBBBBBDO.",".ODDDDDDDDDDDDO.","..OOOOOOOOOOOO..","................","................","................"],dust:["................","................","................","................","................","................","......OOOO......",".....OLHHLO.....","....OLHLLBBO....","...OBLLBBBDBO...","..OBBLBBBDBBDO..","..OBBBBDBBBDDO..",".OBDBBBBBDDBDDO.",".ODDDDDDDDDDDDO.","..OOOOOOOOOOOO..","................"],plate:["................","................","..OOOOOOOOOOOO..","..OHHHHHHHHHLO..","..OHLLLLLLLLBO..","..OHLBBBBBBLBO..","..OHLBBBBBBLBO..","..OHLBBBBBBLBO..","..OHLBBBBBBLBO..","..OHLBBBBBBLBO..","..OHLBBBBBBLBO..","..OHLLLLLLLLBO..","..OLBBBBBBBBDO..","..ODDDDDDDDDDO..","..OOOOOOOOOOOO..","................"],rod:["................",".............OO.","............OHLO","...........OHLDO","..........OHLDO.",".........OHLDO..","........OHLDO...",".......OHLDO....","......OHLDO.....",".....OHLDO......","....OHLDO.......","...OHLDO........","..OHLDO.........",".OBLDO..........",".ODDO...........","..OO............"],magnet:["................",".............OO.","............ORRO","...........ORRrO","..........ORRrO.",".........OHLDO..","........OHLDO...",".......OHLDO....","......OHLDO.....",".....OHLDO......","....OHLDO.......","...OUUvO........","..OUUvO.........",".OUUvO..........",".OvvO...........","..OO............"],wire:["................","................","...........OO...","..........OHLO..",".........OHLO.O.","........OHLO.OLO",".......OHLO.OHLO","......OHLO.OHLO.",".....OHLO.OHLO..","....OHLO.OHLO...","...OHLO.OHLO....","..OBLO.OHLO.....","..ODO.OBLO......","...O..ODO.......",".......O........","................"],cable:["................","................","...........OOO..","..........OHLBO.",".........OkKKO..","........OkKKO...",".......OkKKO....","......OkKKO.....",".....OkKKO......","....OkKKO.......","...OkKKO........","..OBKKO.........",".OLBDO..........",".OBDO...........","..OO............","................"],gem:["................","................","................","....OOOOOOOO....","...OHHLLLLLBO...","..OHLHLLLLBBDO..","..OOOOOOOOOOOO..","..OLLBBBBBBBDO..","...OLBBBBBBDO...","....OLBBBBDO....",".....OLBBDO.....","......OBDO......",".......OO.......","................","................","................"],lump:["................","................","................",".....OOOO.......","....OBLLBOO.....","...OBLHLBBLO....","..OBBLLBBDBO....","..OBDBBBBBBDO...","..OBBBBBDBBBO...","...OBBDBBBBDO...","...ODBBBBDDO....","....OODDDOO.....","......OOO.......","................","................","................"],board:["................","................","................","..OOOOOOOOOOOO..","..OLLLLLLLLLLO..","..OLBYYYYBYYBO..","..OLBYBBYBYBBO..","..OLBYBBYYYBBO..","..OLBYBBBBBBBO..","..OLBYYYYYYBBO..","..OLBBBBBBYBBO..","..OLBYYYBBYBBO..","..ODDDDDDDDDDO..","..OOOOOOOOOOOO..","................","................"],chip:["................","................","................","................","....Y.Y.Y.Y.....","...OOOOOOOOO....","...OkkkkkkkO....","...OkTTTTTKO....","...OkTuuTtKO....","...OkTTTTtKO....","...OKKKKKKKO....","...OOOOOOOOO....","....Y.Y.Y.Y.....","................","................","................"],circuit:["................","..OOOOOOOOOOOO..","..OqqqqqqqqqqO..","..OqGYYYYYYGqO..","..OqYOOOOOOYGO..","..OqYOTTTTOYGO..","..OqYOTuTtOYGO..","..OqYOTTttOYGO..","..OqYOOOOOOYGO..","..OqGYYYYYYGGO..","..OqGGkGGkGGGO..","..OGGGGGGGGGGO..","..OOOOOOOOOOOO..","...Y.Y.Y.Y.Y....","................","................"],tube:["................","......OOOO......",".....OAAAAO.....","....OAWAAAaO....","....OAAEAAaO....","....OAAEAAaO....","....OAEEEAaO....","....OAAEAAaO....","....OAAAAAaO....","....OSSSSSsO....","....OsSSSSsO....",".....OOOOOO.....","......Y..Y......","......Y..Y......","................","................"],motor:["................","................","....OOOOOOOO....","...OuuuuuuuuO...","..OTCCCCCCCCtO..","..OTCcCcCcCctO..","..OTCCCCCCCCtOO.","..OTCcCcCcCctSSO","..OTCCCCCCCCtOO.","..OTCcCcCcCctO..","..OTCCCCCCCCtO..","...OttttttttO...","....OOOOOOOO....","................","................","................"],piston:["................","..OOOOOOOOOOOO..","..OWwwwwwwwwsO..","..OssssssssssO..","..OOOOOOOOOOOO..","......OSsO......","......OSsO......","...OOOOOOOOOO...","...OuuuuuuuuO...","...OTTTTTTTtO...","...OTkkkkkTtO...","...OTkTTTkTtO...","...OTkkkkkTtO...","...OTTTTTTTtO...","...OttttttttO...","...OOOOOOOOOO..."],pump:["................","................","...OOOOOOOOOO...","...OuuuuuuuuO...","...OTTkkkkTtO...","...OTkSSSSktO...","OOOOTkSssSktOOOO","OSSSTkSssSktSSSO","OsssTkSSSSktsssO","OOOOTTkkkkTtOOOO","...OTTTTTTTtO...","...OttttttttO...","...OOOOOOOOOO...","................","................","................"],conveyor:["................","................","................","...OOOOOOOOOO...","..OkkkkkkkkkkO..",".OkKKKKKKKKKKkO.",".OkKuKKuKKuKKkO.",".OKSsKKSsKKSsKO.",".OkKuKKuKKuKKkO.",".OkKKKKKKKKKKkO.","..OkkkkkkkkkkO..","...OOOOOOOOOO...","................","................","................","................"],robot_arm:["................","...........OO.O.","..........OSsOSO",".........OSsO.O.","........OTtO....",".......OTtO.....","......OTtO......",".....OSsO.......","....OSssO.......","....OTtTO.......",".....OTtO.......",".....OTtO.......","...OOOOOOOO.....","...OuuuuuuO.....","...OTTTTTtO.....","...OOOOOOOO....."],emitter:["................","......OOOO......",".....OWuuTO.....",".....OuuTtO.....","......OTtO......","......OSsO......","......OSsO......",".....OSSssO.....",".....OTTTtO.....","....OTTkTTtO....","....OTTTTTtO....","...OuuuuuuuuO...","...OTTTTTTTtO...","...OttttttttO...","...OOOOOOOOOO...","................"],field_gen:["................","................","..OOOOOOOOOOOO..","..OSs......sSO..","..Os..OOOO..sO..","..O..OuWuuO..O..","..O.OuWuuuTO.O..","..O.OuuuuTTO.O..","..O.OuuuTTtO.O..","..O..OuTTtO..O..","..Os..OOOO..sO..","..OSs......sSO..","..OOOOOOOOOOOO..","................","................","................"],sheet:["................","................","................","...OOOOOOOOOO...","..OLLLLLLLLLLO..","..OLBBBBBBBBBO..","..OLBBBBBBBBBO..","..OLBBBBBBBBBO..","..OLBBBBBBBBBO..","..OLBBBBBBBBBO..","..OLBBBBBBBBDO..","..ODDDDDDDDDDO..","...OOOOOOOOOO...","................","................","................"],lens:["................","................","................",".....OOOOOO.....","....OHHLLLBO....","...OHLLBBBBDO...","...OHLBBBBBDO...","...OLBBBBBBDO...","...OLBBBBBDDO...","...OBBBBBDDDO...","....OBBDDDDO....",".....OOOOOO.....","................","................","................","................"],boule:["................","......OOOO......",".....OHLLBO.....",".....OHLBBO.....","....OHLBBBDO....","....OHLBBBDO....","....OHLBBBDO....","....OHLBBBDO....","....OHLBBBDO....","....OHLBBBDO....","....OHLBBBDO....",".....OLBBDO.....","......OOOO......","................","................","................"],wafer:["................","................","................","................","....OOOOOOOO....","...OHLLLLLLBO...","..OHLYLYLYLBDO..","..OLLLLLLLLBDO..","..OLYLYLYLYBDO..","..OBBBBBBBBBDO..","...ODDDDDDDDO...","....OOOOOOOO....","................","................","................","................"],fuelrod:["................","......OOOO......",".....OSSSsO.....",".....OOOOOO.....",".....OAFlaO.....",".....OAFFaO.....",".....OAFlaO.....",".....OAFFaO.....",".....OAFlaO.....",".....OAFFaO.....",".....OAFlaO.....",".....OAFFaO.....",".....OOOOOO.....",".....OSSSsO.....","......OOOO......","................"]};Nl.hot=Nl.ingot;var Hu={drill:[".SSSSSS.","..SSSS..","..SwsS..","...ws...","..SwsS..","...ws...","...ws...","....s..."],furnace:["...R....","...RR...","..ROR...","..ROOR..",".ROYOR..",".ROYYOR.",".ROYYOR.","..RRRR.."],macerator:["WgWgWgWg","gSSSSSSg","SsSsSsSs","........","........","sSsSsSsS","gSSSSSSg","gWgWgWgW"],alloy_smelter:["........","OO....ww","OOO..www",".OO...ww","..RRRR..",".ROYYOR.",".ROOOOR.","..RRRR.."],forge_hammer:[".SSSSS..",".SwwwS..",".SSSSS..","...N....","...N....","...N....","gggggggg","ssssssss"],compressor:["..WWW...","...W....","........","SSSSSSSS","ssssssss","........","...W....","..WWW..."],extractor:["...Y....","...Y....","..YYY...","..YEY...",".YYEYY..",".YYYYY..","..YYY...","........"],wiremill:["..OOOO..",".ONNNNO.","ONSSSSNO","ONS..SNO","ONS..SNO","ONSSSSNO",".ONNNNO.","..OOOO.."],assembler:["...ww...",".w.ww.w.","..wwww..","wwwKKwww","wwwKKwww","..wwww..",".w.ww.w.","...ww..."],blast_furnace:["gggggggg","g.R..R.g","gROROROg","gOYOYOYg","gYEYEYEg","gOYOYOYg","gROROROg","gggggggg"],bender:["SS......","SS......","SS......","SS......","SS......","SSS.....",".SSSSSSS","..SSSSSS"],lathe:["........","s......s","sSSSSSSs","SwwwwwwS","SwwwwwwS","sSSSSSSs","s......s","........"],polarizer:["RR....BB","RR....BB","RR....BB","RR....BB","RRr..bBB",".RRrbBB.","..RRBB..","........"],centrifuge:["..gggg..",".gWWWWg.","gWw..wWg","gW.KK.Wg","gW.KK.Wg","gWw..wWg",".gWWWWg.","..gggg.."],electrolyzer:["S..YY..S","S..Y...S","S.YY...S","S.YYYY.S","SBBBYBBS","SBBYBBBS","SBBBBBBS","SSSSSSSS"],mixer:["S......S","S..ww..S","S..ww..S","SB.ww.BS","SBwwwwBS","SBBwwBBS","SBBBBBBS","SSSSSSSS"],chemical_reactor:["...ww...","...ww...","...ww...","..wGGw..",".wGGGGw.","wGGDGGGw","wGGGGDGw",".wwwwww."],distillery:["..SSSS..","..SYYS..","..SSSS..","..SOOS..","..SSSS..","..SNNS..","..SSSS..","..SKKS.."],gas_collector:["...ww...","w..ww..w","ww.ww.ww",".wwKKww.",".wwKKww.","ww.ww.ww","w..ww..w","...ww..."],cutter:["..W.W...",".WSSSSW.","WSSssSSW",".SsKKsS.",".SsKKsS.","WSSssSSW",".WSSSSW.","...W.W.."],laser_engraver:["..SSSS..","..SssS..","...RR...","...RR...","...RR...","...RR...","..RERR..","gggggggg"],circuit_assembler:["Y.Y.Y.Y.","KKKKKKKK","KGGGGGGK","KGYYYYGK","KGYKKYGK","KGGGGGGK","KKKKKKKK",".Y.Y.Y.Y"],vacuum_freezer:["...C....",".C.C.C..","..CCC...","CCCWCCC.","..CCC...",".C.C.C..","...C....","........"],implosion_compressor:["O..R..O.",".O.R.O..","..ORO...","RRRYRRR.","..ORO...",".O.R.O..","O..R..O.","........"],fusion_reactor:["..pppp..",".pMMMMp.","pMp..pMp","pM.EE.Mp","pM.EE.Mp","pMp..pMp",".pMMMMp.","..pppp.."],mass_fabricator:["..PPPP..",".PMMMMP.","PMMpMMMP","PMpWpMMP","PMMpMMMP","PMMMMMMP",".PMMMMP.","..PPPP.."],stellar_forge:["...Y....","...Y....",".YYEYY..","YYEWEYY.",".YYEYY..","..Y.Y...",".Y...Y..","........"],coal_boiler:["gggggggg","g......g","g.R..R.g","gROROROg","gOYOYOYg","gKgKKgKg","gKKKKKKg","gggggggg"],steam_turbine:["...w....","w..w..w.",".w.w.w..","..wKw...","wwKKKww.","..wKw...",".w.w.w..","w..w..w."],combustion_generator:["SSSSSSSS","S..R...S","S.ROR..S","S.RYR..S","SSSSSSSS","...SS...","..SSSS..","..ssss.."],gas_turbine:["...B....","B..B..B.",".B.B.B..","..BCB...","BBCWCBB.","..BCB...",".B.B.B..","B..B..B."],large_combustion_engine:["RRRRRRRR","ROYOOYOR","RYEYYEYR","RRRRRRRR","SsSsSsSs","sSsSsSsS","SsSsSsSs","sSsSsSsS"],nuclear_reactor:["..YYYY..",".YKKKKY.","YKY..YKY","YKYKKYKY","YKKKKKKY","YKK..KKY",".YKYYKY.","..YYYY.."],naquadah_reactor:["...G....","..GDG...",".GDEDG..",".GDEDG..",".GDDDG..",".GDEDG..","..GDG...","...G...."],plasma_turbine:["..YYY...",".Y...Y..","Y..YY.Y.","Y.Y..YY.","Y.Y.Y.Y.","Y..Y..Y.",".Y...Y..","..YYY..."],large_plasma_turbine:["..GGG...",".G...G..","G..GG.G.","G.G..GG.","G.G.G.G.","G..G..G.",".G...G..","..GGG..."],hyper_plasma_turbine:["..PPP...",".P...P..","P..PP.P.","P.P..PP.","P.P.P.P.","P..P..P.",".P...P..","..PPP..."],quark_reactor:["..pppp..",".pMWMMp.","pMMMMWMp","pMWMMMMp","pMMMWMMp","pWMMMMMp",".pMMWMp.","..pppp.."],spacetime_engine:["bbbbbbbb","bBBBBBBb","bBbbbbBb","bBbBBbBb","bBbBWbBb","bBbbbbBb","bBBBBBBb","bbbbbbbb"],singularity_engine:["..pppp..",".pPPPPp.","pPPKKPPp","pPKKKKPp","pPKKKKPp","pPPKKPPp",".pPPPPp.","..pppp.."],aether_dynamo:["...pp...","..pMMp..",".pMWWMp.","pMWEEWMp","pMWEEWMp",".pMWWMp.","..pMMp..","...pp..."],eternity_core:["........",".WW..WW.","W..WW..W","W..WW..W",".WW..WW.","........","YYYYYYYY","........"],fluid_pump:["...BB...","..BBBB..",".BBBBBB.",".BWBBBB.",".BBBBBB.","..BBBB..","SSSSSSSS","ssssssss"],ebf:["ssssssss","sOOOOOOs","s.RYYR.s","sRYEEYRs","sRYEEYRs","s.RYYR.s","sOOOOOOs","ssssssss"],export_bus:["...G....","...GG...","GGGGGG..","GGGGGGG.","GGGGGG..","...GG...","...G....","........"],import_bus:["....B...","...BB...","..BBBBBB",".BBBBBBB","..BBBBBB","...BB...","....B...","........"],battery_buffer:["...gg...",".gggggg.",".gGGGGg.",".gGGGGg.",".gYYYYg.",".gYYYYg.",".gYYYYg.",".gggggg."],transformer:["OO....OO","ON....ON","OO.SS.OO","ON.SS.ON","OO.SS.OO","ON.SS.ON","OO....OO","ss....ss"],splitter:["...WW...","..WWWW..","...WW...","W..WW..W","WWWWWWWW","W..WW..W","...WW...","...WW..."],filter:["WWWWWWWW",".WWWWWW.","..WWWW..","...WW...","...WW...","...WW...","...WW...","........"],trash:[".gggggg.","gggggggg",".wgwgwg.",".wgwgwg.",".wgwgwg.",".wgwgwg.",".wgwgwg.","..gggg.."]},Vu={K:"#151517",W:"#ffffff",w:"#c8c8cc",g:"#8a8a90",R:"#e03a2a",r:"#8a1e14",O:"#f08a2a",Y:"#f6d43a",y:"#a8842a",G:"#46c04a",D:"#1e7a26",B:"#3a6ae8",b:"#1e2e8a",C:"#5ae6f0",P:"#a050e6",p:"#e070c0",M:"#e040e0",N:"#8a5a30",S:"#b4b6c0",s:"#6c6e7a",E:"#fff6c0"},Wu=["................",".OOOOOOOOOOOOOO.",".OHHHHHHHHHHHHO.",".OLLLDLLLLLDLLO.",".OLLLLLLLLLLLLO.",".ODDDDDDDDDDDDO.",".OOOOOOSSOOOOOO.",".OLLLLOSsOLLLLO.",".OLDLLLOOLLLDLO.",".OLLLLLLLLLLLLO.",".OLLLLDLLLLLLLO.",".OLLLLLLLLLDLLO.",".ODDDDDDDDDDDDO.",".OOOOOOOOOOOOOO.","................","................"],$u={O:"#3a2412",H:"#e2ad66",L:"#ba8144",D:"#8c5c2c",S:"#dfe3ea",s:"#8a909c"};var hn=(n,e)=>{let t=document.createElement("canvas");return t.width=n,t.height=e,t};function wt(n){let e=parseInt(n.slice(1),16);return[e>>16&255,e>>8&255,e&255]}var cr=n=>n<0?0:n>255?255:Math.round(n),Fe=(n,e)=>[cr(n[0]*e),cr(n[1]*e),cr(n[2]*e)],Ct=(n,e,t)=>[cr(n[0]+(e[0]-n[0])*t),cr(n[1]+(e[1]-n[1])*t),cr(n[2]+(e[2]-n[2])*t)],da=n=>`rgb(${n[0]},${n[1]},${n[2]})`,ct=[255,255,255];function ji(n){let e=(Math.imul(n|0,2654435761)^2654435769)>>>0||1;return()=>(e^=e<<13,e^=e>>>17,e^=e<<5,e>>>=0,e/4294967296)}function Uf(n){let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619);return e>>>0}var Nf=new Map;function Tt(n,e){let t=Nf.get(n);return t===void 0&&(t=e(),Nf.set(n,t)),t}var mt=class{constructor(e,t){this.w=e,this.h=t,this.c=hn(e,t),this.x=this.c.getContext("2d"),this.img=this.x.createImageData(e,t),this.d=this.img.data}set(e,t,i,s=255){if(e<0||t<0||e>=this.w||t>=this.h)return;let r=(t*this.w+e)*4,a=this.d;a[r]=i[0],a[r+1]=i[1],a[r+2]=i[2],a[r+3]=s}done(){return this.x.putImageData(this.img,0,0),this.c}};function Vv(n){let e=new mt(16,16),t=ji(n),i=[126,126,128];for(let s=0;s<16;s++)for(let r=0;r<16;r++){let a=t();e.set(r,s,Fe(i,a<.1?.76:a<.36?.88:a<.86?1:1.1))}for(let s=0;s<5;s++){let r=Math.floor(t()*14),a=Math.floor(t()*16);for(let o=0;o<2+Math.floor(t()*2);o++)e.set(r+o,a,Fe(i,.72))}return e}function Wv(n){return Tt("ore:"+n,()=>{let e=Uf(n),t=Vv(e),i=ji(e+7),s=wt(Re[n].color),r=[[0,0],[1,0],[0,1],[1,1],[-1,0],[0,-1]];for(let a=0;a<5;a++){let o=1+Math.floor(i()*13),l=1+Math.floor(i()*13),c=3+Math.floor(i()*3);for(let u=0;u<c;u++)t.set(o+r[u][0],l+r[u][1],Fe(s,.82+i()*.3));t.set(o,l,Ct(s,ct,.38)),t.set(o+1,l+1,Fe(s,.58))}return t.done()})}function $v(){return Tt("sand",()=>{let n=new mt(16,16),e=ji(31),t=[219,205,158];for(let i=0;i<16;i++)for(let s=0;s<16;s++){let r=e();n.set(s,i,Fe(t,r<.08?.82:r<.4?.93:r<.9?1:1.05))}return n.done()})}function Yv(){return Tt("logtop",()=>{let n=new mt(16,16),e=ji(61),t=[92,66,38],i=[196,160,104],s=[168,132,80];for(let r=0;r<16;r++)for(let a=0;a<16;a++){let o=Math.max(Math.abs(a-7.5),Math.abs(r-7.5)),l=o>6.6?Fe(t,.85+e()*.3):Math.floor(o)%2?i:s;n.set(a,r,Fe(l,.94+e()*.1))}return n.set(10,5,[230,150,50]),n.set(11,5,[200,120,40]),n.done()})}function Bf(){return Tt("bark",()=>{let n=new mt(16,16),e=ji(71),t=[104,76,44];for(let i=0;i<16;i++){let s=i%4===0?.7:i%4===2?1.08:.94;for(let r=0;r<16;r++)n.set(i,r,Fe(t,s*(.9+e()*.18)))}return n.done()})}function Yu(){return Tt("glass",()=>{let n=new mt(16,16),e=[226,240,246];for(let t=0;t<16;t++)n.set(t,0,e),n.set(t,15,e),n.set(0,t,e),n.set(15,t,e);for(let[t,i]of[[3,2],[2,3],[4,2],[2,4],[11,12],[12,11],[12,12]])n.set(t,i,ct);return n.done()})}var Ff=[245,246,248],Xv=[247,248,250];function oa(n,e,t,i=.025){for(let s=0;s<n.h;s++)for(let r=0;r<n.w;r++)n.set(r,s,Fe(e,1-i+t()*i*2))}function kf(n,e=0){return Tt(`gr:${n}:${e}`,()=>{let t=Re[n],i=wt(t.color),s=new mt(16,16),r=ji(Uf(n)+e*7919);switch(t.tex){case"water":{oa(s,[214,231,250],r,.012);for(let a=0;a<4;a++){let o=Math.floor(r()*12),l=1+Math.floor(r()*14),c=3+Math.floor(r()*3);for(let u=0;u<c;u++)s.set((o+u)%16,l,u===0?ct:[174,205,242])}break}case"oil":{oa(s,[231,228,237],r,.015);for(let a=0;a<4;a++){let o=1+Math.floor(r()*13),l=1+Math.floor(r()*13);for(let[c,u]of[[0,0],[1,0],[0,1],[1,1]])s.set(o+c,l+u,[52,44,62]);s.set(o,l,[118,96,150])}break}case"sand":{oa(s,[244,237,216],r,.015);for(let a=0;a<16;a++)s.set(Math.floor(r()*16),Math.floor(r()*16),r()<.5?[218,202,156]:[200,182,132]);break}case"log":{oa(s,[229,240,223],r,.015);let a=[78,54,30],o=[124,88,50],l=[210,174,116],c=[184,146,90];for(let u=3;u<=12;u++)for(let d=3;d<=12;d++){let h=d===3||d===12||u===3||u===12;if((d===3||d===12)&&(u===3||u===12))continue;let g=Math.max(Math.abs(d-7.5),Math.abs(u-7.5));s.set(d,u,h?a:g>3.6?o:Math.floor(g)%2?l:c)}break}default:{oa(s,Ct(i,Xv,.84),r,.02);let a=[[0,0],[1,0],[0,1],[1,1],[-1,0],[0,-1]];for(let o=0;o<4;o++){let l=2+Math.floor(r()*12),c=2+Math.floor(r()*12),u=3+Math.floor(r()*3);for(let d=0;d<u;d++)s.set(l+a[d][0],c+a[d][1],Fe(i,.86+r()*.22));s.set(l,c,Ct(i,ct,.4)),s.set(l+1,c+1,Fe(i,.6))}}}return s.done()})}var Ye=32,gs=[246,247,249],qu=[176,184,196],ca=[58,64,76],Ul=[38,42,50];function xs(n){return wt(tn[pn[n].M].color)}var fa=n=>{let e=Ee[n].kind;return e==="splitter"||e==="filter"||e==="trash"};function pa(n){let e=Ee[n].kind;return e==="splitter"||e==="filter"?.5:e==="trash"?.8:1}function ma(n,e){return fa(n)?gs:Ct(gs,xs(e),.1)}var ua=n=>Vu[n]&&wt(Vu[n]);function Ke(n,e,t,i,s,r){for(let a=t;a<=s;a++)for(let o=e;o<=i;o++)n.set(o,a,r)}function Dn(n,e=Ye){let t=new mt(e,e);return Ke(t,0,0,e-1,e-1,qu),Ke(t,1,1,e-2,e-2,n),t}function ga(n,e,t,i,s=Ye){let r=Fe(e,.72);for(let a=0;a<i;a++){let o=t+a,l=s-1-o,c=a===0&&i>1?r:e;for(let u=o;u<=l;u++)n.set(u,o,c),n.set(u,l,c),n.set(o,u,c),n.set(l,u,c)}}function _s(n,e,t,i,s,r,a=Ul){let o=e.length,l=e[0].length,c=(u,d)=>u>=0&&d>=0&&u<l&&d<o&&e[d][u]!==".";for(let u=-1;u<=o;u++)for(let d=-1;d<=l;d++){let h=null;if(c(d,u)){if(h=t(e[u][d]),!h)continue}else a&&(c(d-1,u)||c(d+1,u)||c(d,u-1)||c(d,u+1))&&(h=a);if(!h)continue;let f=c(d,u)&&!c(d,u-1),g=c(d,u)&&!c(d,u+1);for(let y=0;y<r;y++)for(let m=0;m<r;m++){let p=h;r>1&&f&&y===0?p=Ct(h,ct,.25):r>1&&g&&y===r-1&&(p=Fe(h,.84)),n.set(i+(d+1)*r+m,s+(u+1)*r+y,p)}}}function zf(n,e=Ye){for(let t=0;t<5;t++)for(let i=11+t;i<=20-t;i++)n.set(e-6+t,i,ca)}var qv=new Set(["trash","battery","bus_in","pump","casing","coil"]),ha=n=>Hu[n]||Hu.assembler;function Kv(n,e){let t=Ee[n],i=fa(n),s=Dn(ma(n,e));return ga(s,i?[168,176,188]:wt(Nt[e]),2,i?1:2),_s(s,ha(n),ua,6,6,2),qv.has(t.kind)||zf(s),s}function Gf(n,e){Ke(n,1,4,Ye-2,4,Fe(e,.72)),Ke(n,1,5,Ye-2,6,e)}function Zv(n,e){let t=Ee[n],i=ma(n,e),s=Dn(i);if(Ke(s,1,Ye-4,Ye-2,Ye-2,Fe(i,.94)),t.kind==="trash")return _s(s,ha(n),ua,6,8,2),s;if(fa(n))return s;Gf(s,wt(Nt[e]));for(let r of[12,16,20])Ke(s,9,r,22,r,Fe(i,.8)),Ke(s,9,r+1,22,r+1,ct);return s}function Jv(n,e){let t=Ee[n],i=ma(n,e),s=Dn(i);return Ke(s,1,Ye-4,Ye-2,Ye-2,Fe(i,.94)),fa(n)?(t.kind==="trash"?_s(s,ha(n),ua,6,8,2):(Ke(s,10,18,21,26,Ul),Ke(s,11,19,20,25,[86,94,108])),s):(Gf(s,wt(Nt[e])),_s(s,ha(n),ua,6,8,2),s)}function Hf(n,e){let t=Ee[n].kind;return t==="casing"?Qv():t==="coil"?ey(e):Tt(`blk:${n}:${e}`,()=>{let i=hn(Ye*4,Ye),s=i.getContext("2d");return s.drawImage(Zv(n,e).done(),0,0),s.drawImage(Kv(n,e).done(),Ye,0),s.drawImage(Jv(n,e).done(),Ye*2,0),s.drawImage(Dn(Fe(ma(n,e),.88)).done(),Ye*3,0),i})}var jv=n=>wt(tn[jt[Math.max(1,n)].mat].color);function Vf(){let n=new mt(Ye,Ye),e=ji(77),t=[222,225,230];for(let i=0;i<Ye;i++)for(let s=0;s<Ye;s++)n.set(s,i,Fe(t,.96+e()*.04));ga(n,[148,154,166],0,1);for(let i=1;i<Ye-1;i++)n.set(i,1,ct),n.set(1,i,ct),n.set(i,Ye-2,Fe(t,.84)),n.set(Ye-2,i,Fe(t,.84));Ke(n,7,7,24,24,Fe(t,.8)),Ke(n,8,8,23,23,[92,96,106]);for(let i=10;i<=21;i+=3)Ke(n,9,i,22,i,[236,132,52]);for(let[i,s]of[[4,4],[26,4],[4,26],[26,26]])Ke(n,i,s,i+1,s+1,Fe(t,.62)),n.set(i,s,ct);return n}function Wf(n,e){let t=jv(n),i=new mt(Ye,Ye),s=[58,62,72],r=Ct(t,ct,.38),a=Fe(t,.6);if(Ke(i,0,0,Ye-1,Ye-1,[146,152,164]),Ke(i,1,1,Ye-2,Ye-2,s),e)for(let o=3;o<=12;o+=3)ga(i,t,o,2);else for(let o=2;o<=Ye-3;o++){let l=(o-2)%4;l<3&&Ke(i,2,o,Ye-3,o,l===0?r:l===1?t:a)}return i}function $f(n){let e=hn(Ye*4,Ye),t=e.getContext("2d");for(let i=0;i<4;i++)t.drawImage(n(i).done(),Ye*i,0);return e}function Qv(){return Tt("casing",()=>$f(()=>Vf()))}function ey(n){return Tt("coil"+n,()=>$f(e=>Wf(n,e===1||e===3)))}function Yf(n){return Tt("tank"+n,()=>{let t=Ct(xs(n),ct,.45),i=Fe(t,.7),s=[214,232,250],r=new mt(32,32);for(let c=0;c<32;c++)for(let u=0;u<32;u++)(u<=2||u>=29||c<=2||c>=29)&&r.set(u,c,u===0||u===31||c===0||c===31?i:t);for(let c=8;c<=24;c+=4)Ke(r,25,c,28,c,i);for(let[c,u]of[[6,5],[7,6],[8,7],[6,6],[7,7],[5,9],[5,10]])r.set(c,u,s);let a=new mt(32,32);for(let c=0;c<32;c++)for(let u=0;u<32;u++)(u<=3||c<=3||u>=28||c>=28)&&a.set(u,c,u===0||c===0||u===31||c===31?i:t);let o=hn(32*3,32),l=o.getContext("2d");return l.drawImage(r.done(),0,0),l.drawImage(a.done(),32,0),l.drawImage(Dn(t).done(),32*2,0),o})}function Xf(){return Tt("pipe",()=>{let n=new mt(16,16),e=ji(57);for(let t=0;t<16;t++)for(let i=0;i<16;i++){let s=t<3?1.04:t>12?.8:.93+e()*.04;n.set(i,t,Fe([240,240,240],i===0||i===15?s*.82:s))}return n.done()})}var ty=[38,38,42],iy=[22,22,26],ny=[74,74,80];function qf(n,e){let t=new mt(16,16),i=ji(e);for(let s=0;s<16;s++)for(let r=0;r<16;r++){let a=.84+i()*.08;r===0||s===0||r===15||s===15?a=.5:r===1||s===1?a=1:(r===14||s===14)&&(a=.64),t.set(r,s,Fe(n,a))}for(let[s,r]of[[3,3],[12,3],[3,12],[12,12]])t.set(s,r,Fe(n,1.04)),t.set(s+1,r+1,Fe(n,.58));return t}function sy(n,e){for(let t=2;t<=13;t++)n.set(t,2,e),n.set(t,13,e),n.set(2,t,e),n.set(13,t,e);for(let t=3;t<=12;t++)for(let i=3;i<=12;i++)n.set(i,t,t===3||i===3?iy:t===12||i===12?ny:ty)}function ry(n){return Tt("hulltop"+n,()=>{let e=qf(xs(n),11);return sy(e,wt(Nt[n])),e.done()})}function ay(n,e=13){return Tt(`cas:${n}:${e}`,()=>qf(n,e).done())}function Ku(){return Tt("belttop",()=>{let n=new mt(32,32),e=[146,156,170];Ke(n,0,0,31,31,[216,221,228]),Ke(n,0,0,31,0,[150,158,171]),Ke(n,0,1,31,2,[178,186,197]),Ke(n,0,29,31,30,[178,186,197]),Ke(n,0,31,31,31,[150,158,171]);for(let t of[3,19])for(let i=0;i<7;i++)for(let s=0;s<3;s++)n.set(t+i+s,9+i,e),n.set(t+i+s,22-i,e);return n.done()})}function Kf(){return Tt("beltside",()=>{let n=new mt(32,32);return Ke(n,0,0,31,31,[196,203,212]),Ke(n,0,28,31,28,[232,235,240]),Ke(n,0,29,31,31,[178,186,197]),n.done()})}function Zu(n){return Tt("lift"+n,()=>{let t=[238,241,245],i=[168,176,189],s=[198,222,246],r=new mt(32,32);for(let c=0;c<32;c++)for(let u=0;u<32;u++)(u<=2||u>=29||c<=1||c>=30)&&r.set(u,c,u===0||u===31||c===0||c===31?i:t);for(let[c,u]of[[6,5],[7,6],[8,7],[6,6],[7,7],[24,24],[25,25]])r.set(c,u,s);for(let c=0;c<6;c++)for(let u=0;u<3;u++){let d=n?10+c+u:21-c-u;r.set(15-c,d,ca),r.set(16+c,d,ca)}let a=new mt(32,32);for(let c=0;c<32;c++)for(let u=0;u<32;u++)(u<=2||c<=2||u>=29||c>=29)&&a.set(u,c,u===0||c===0||u===31||c===31?i:t);zf(a);for(let c=9;c<=22;c++)for(let u=9;u<=22;u++){let d=Math.hypot(u-15.5,c-15.5);(d>5.4&&d<7.2||(n?d<2.4:d<=5.4&&(Math.abs(u-c)<=1||Math.abs(u+c-31)<=1)))&&a.set(u,c,ca)}let o=hn(32*3,32),l=o.getContext("2d");return l.drawImage(r.done(),0,0),l.drawImage(a.done(),32,0),l.drawImage(Dn(t).done(),32*2,0),o})}function Zf(){return Tt("cable",()=>{let n=new mt(16,16),e=ji(101);for(let t=0;t<16;t++)for(let i=0;i<16;i++){let s=i===0||t===0||i===15||t===15;n.set(i,t,Fe([236,236,236],s?.6:t<4?1.02+e()*.04:.88+e()*.08))}return n.done()})}var Jf=n=>$u[n]&&wt($u[n]);function jf(){return Tt("hubside",()=>{let n=Dn(gs);Ke(n,1,Ye-4,Ye-2,Ye-2,Fe(gs,.94));for(let[e,t]of[[4,4],[27,4],[4,23],[27,23]])n.set(e,t,qu),n.set(e+1,t+1,ct);return n.done()})}function Qf(){return Tt("hubtop",()=>{let n=Dn(gs,96);return ga(n,[218,170,60],6,2,96),_s(n,Wu,Jf,21,21,3,null),n.done()})}function ep(){return Tt("grid",()=>{let n=new mt(64,64),e=[60,70,86];for(let t=0;t<64;t++)n.set(t,0,e),n.set(t,63,e),n.set(0,t,e),n.set(63,t,e);return n.done()})}function tp(){return Tt("smoke",()=>{let n=new mt(8,8),e=ji(141);for(let t=0;t<8;t++)for(let i=0;i<8;i++)Math.hypot(i-3.5,t-3.5)<3.6-e()*.8&&n.set(i,t,Fe(ct,.8+e()*.2));return n.done()})}function la(n,e,t,i,s=1){n.imageSmoothingEnabled=!1;let r=16*(1-s),a=16*s,o=(l,c,u,d,h,f,g,y,m,p)=>{n.save(),n.setTransform(c,u,d,h,f,g),n.drawImage(l,0,m,16,p,0,0,16,p),y&&(n.globalCompositeOperation="source-atop",n.fillStyle=`rgba(0,0,0,${y})`,n.fillRect(0,0,16,p)),n.restore()};o(t,1,.5,0,1,0,8+r,.22,16-a,a),o(i,1,-.5,0,1,16,16+r,.4,16-a,a),o(e,1,.5,-1,.5,16,r,0,0,16)}function oy(n){let e=wt(n.color),t=n.shape==="hot"?Ct(e,[255,120,30],.6):e,i=n.tier!=null?wt(Nt[n.tier]):e;return{O:Fe(t,.42),D:Fe(t,.72),B:t,L:Ct(t,ct,.3),H:Ct(t,ct,.62),K:[22,22,26],k:[62,62,68],W:ct,w:[200,200,206],g:[138,138,144],S:[184,186,196],s:[110,112,124],Y:[246,210,58],y:[170,132,40],C:[232,136,66],c:[150,76,36],G:[44,132,58],q:[96,186,108],R:[218,56,40],r:[130,28,20],U:[60,106,230],v:[30,44,136],A:[206,234,246],a:[140,184,206],F:t,f:Fe(t,.72),l:Ct(t,ct,.35),E:Ct(t,ct,.75),N:[138,90,48],n:[92,58,30],T:i,t:Fe(i,.62),u:Ct(i,ct,.45)}}var ip=[[6.5,9.5,5.1],[13.3,2.7,1.9]],np={drop:(n,e)=>e>=9.5?Math.hypot(n-8,e-9.5)<=5.3:Math.abs(n-8)<=5.3*Math.max(0,(e-1.4)/8.1)**.8,gas:(n,e)=>ip.some(([t,i,s])=>Math.hypot(n-t,e-i)<=s),plasma:(n,e)=>Math.hypot(n-8,e-8)<=5.6};function ly(n){let e=n.shape,t=np[e],i=new mt(16,16),s=wt(n.color),r=e==="gas"?Ct(s,ct,.22):s,a=Fe(r,.42),o=Fe(r,.74),l=Ct(r,ct,.36),c=Ct(r,ct,.75),u=(d,h)=>d>=0&&h>=0&&d<16&&h<16&&t(d+.5,h+.5);for(let d=0;d<16;d++)for(let h=0;h<16;h++)if(u(h,d)){let f=r;if(e==="plasma"){let g=Math.hypot(h+.5-7.2,d+.5-7.2);f=g<1.8?ct:g<3.2?c:g<4.4?l:r,(!u(h+1,d)||!u(h,d+1))&&(f=o)}else if(e==="gas"){let[g,y,m]=ip.find(([E,T,_])=>Math.hypot(h+.5-E,d+.5-T)<=_),p=h+.5-g,b=d+.5-y,A=Math.hypot(p,b),S=Math.atan2(b,p);f=m-A<1.15?r:Ct(r,ct,.5),m>3&&A>m-2.3&&A<m-1.1&&S>-2.75&&S<-1.75&&(f=ct),m-A<1.15&&(p>.6||b>.6)&&p+b>1.5&&(f=o)}else!u(h+1,d)||!u(h,d+1)?f=o:(!u(h-1,d)||!u(h,d-1))&&(f=l);i.set(h,d,f)}else(u(h-1,d)||u(h+1,d)||u(h,d-1)||u(h,d+1))&&i.set(h,d,a);if(e==="drop")for(let[d,h]of[[5,9],[5,10],[5,11],[6,12]])i.set(d,h,c);if(e==="gas"&&i.set(12,2,ct),e==="plasma")for(let[d,h]of[[1,2],[14,3],[13,13],[2,13]])i.set(d,h,l);return i}function sp(n){return Tt("icon:"+n,()=>{let e=Re[n],t=hn(32,32),i=t.getContext("2d");if(i.imageSmoothingEnabled=!1,!e)return t;if(e.shape==="ore"){let a=Wv(n);return la(i,a,a,a),t}if(e.shape==="block"){if(e.tex==="log")la(i,Yv(),Bf(),Bf());else if(e.tex==="glass")la(i,Yu(),Yu(),Yu());else{let a=$v();la(i,a,a,a)}return t}if(e.shape==="hull"){let a=ay(xs(e.tier));return la(i,ry(e.tier),a,a),t}if(np[e.shape])return i.drawImage(ly(e).done(),0,0,32,32),t;let s=Nl[e.shape],r=new mt(16,16);if(s){let a=oy(e);for(let o=0;o<16;o++){let l=s[o];for(let c=0;c<16;c++){let u=l[c];u!=="."&&a[u]&&r.set(c,o,a[u])}}}else for(let a=4;a<12;a++)for(let o=4;o<12;o++)r.set(o,a,wt(e.color));return i.drawImage(r.done(),0,0,32,32),t})}var Bl=null;function Fl(){if(Bl)return Bl;let n=Object.keys(Re),e=32,t=32,i=Math.ceil(n.length/e),s=hn(e*t,i*t),r=s.getContext("2d");r.imageSmoothingEnabled=!1;let a={};return n.forEach((o,l)=>{a[o]=l,r.drawImage(sp(o),l%e*t,Math.floor(l/e)*t)}),Bl={canvas:s,cols:e,rows:i,size:t,index:a,url:s.toDataURL()},Bl}var rp=48;function Xu(n,e=rp){let t=Dn(n,e);for(let[i,s]of[[0,0],[e-1,0],[0,e-1],[e-1,e-1]])t.set(i,s,ct,0);for(let[i,s]of[[1,1],[e-2,1],[1,e-2],[e-2,e-2]])t.set(i,s,qu);return t}function ur(n,e){return Tt(`bicon:${n}:${e}`,()=>{let t=Ee[n],i=rp,s=hn(i,i),r=s.getContext("2d");if(r.imageSmoothingEnabled=!1,t.kind==="pipe"||t.kind==="tank"||t.kind==="coil"||t.kind==="casing"){let a=Xu(gs),o=xs(e);if(t.kind==="pipe"){for(let l=18;l<=29;l++)Ke(a,6,l,41,l,Fe(o,l<21?1.12:l>26?.72:.92));for(let l of[9,34])Ke(a,l,15,l+4,32,Fe(o,.62)),Ke(a,l+1,16,l+3,31,Fe(o,.86));Ke(a,6,17,41,17,Ul),Ke(a,6,30,41,30,Ul)}else if(t.kind==="tank"){let l=Ct(o,ct,.4);Ke(a,11,6,36,41,Fe(l,.7)),Ke(a,12,7,35,40,l),Ke(a,15,10,32,37,[226,236,246]),Ke(a,15,24,32,37,[58,120,224]),Ke(a,15,24,32,25,[120,170,240]);for(let[c,u]of[[17,12],[17,13],[18,14]])a.set(c,u,ct)}else{let c=(t.kind==="coil"?Wf(e,!0):Vf()).done();return r.drawImage(a.done(),0,0),r.drawImage(c,8,8),s.toDataURL()}r.drawImage(a.done(),0,0)}else if(t.kind==="belt"||t.kind==="lift"||t.kind==="cable"||t.kind==="hub")if(r.drawImage(Xu(gs).done(),0,0),t.kind==="belt")r.drawImage(Ku(),8,8);else if(t.kind==="lift")r.drawImage(Zu(!!t.up),0,0,32,32,8,8,32,32);else if(t.kind==="cable")r.drawImage(sp(en[e]),8,8);else{let a=new mt(i,i);_s(a,Wu,Jf,6,6,2,null),r.drawImage(a.done(),0,0)}else{let a=fa(n),o=Xu(ma(n,e));ga(o,a?[168,176,188]:wt(Nt[e]),3,a?1:2,i),_s(o,ha(n),ua,9,9,3),r.drawImage(o.done(),0,0)}return s.toDataURL()})}function kl(n=!1){return Tt("arrow"+n,()=>{let e=new mt(22,15),t=n?[9,105,218]:[208,215,222];for(let i=6;i<=8;i++)for(let s=0;s<=13;s++)e.set(s,i,t);for(let i=0;i<8;i++)for(let s=7-(7-i);s<=7+(7-i);s++)e.set(14+i,s,t);return e.done().toDataURL()})}var op="#eef1f5",lp=new U(-.55,.75,.5).normalize(),cy=new Set(["machine","generator","drill","pump","splitter","filter","trash","bus_in","bus_out","transformer","battery","casing","coil"]),uy=new Set(["machine","generator","drill","pump","bus_in","bus_out","battery"]),hy=n=>n&&(n.kind==="pipe"||n.kind==="tank"),Pt=n=>new Ge(n),hr={work:Pt("#2fd24f"),nopower:Pt("#ff3030"),blocked:Pt("#ffb81a"),full:Pt("#ffb81a"),idle:Pt("#9aa3ae"),over:Pt("#e040ff"),off:Pt("#5a6270"),nostruct:Pt("#ff6a1a"),noheat:Pt("#ff6a1a")},dy=new Ge(1.5,.78,.42),cp=new Ge(1,1,1),up={casing:Pt("#9fb4d0"),coil:Pt("#f0a050"),bad:Pt("#ff4a3a")},hp=Nt.map(Pt),dp=Nt.map(n=>Pt(n).multiplyScalar(.86)),zl=Nt.map((n,e)=>Pt(da(xs(e))).lerp(Pt("#ffffff"),.25)),fp=new Map,pp=n=>{let e=fp.get(n);return e||(e=Pt(Re[n]?Re[n].color:"#3a78e0"),fp.set(n,e)),e},fy=new U(0,1,0),py=Pt("#8fbaff"),my=Pt("#ff5a5a"),mp=7;function zi(n,e={}){let t=new tr(n);return t.colorSpace=e.raw?Ji:ni,t.magFilter=Lt,t.minFilter=e.mip?fs:Lt,t.generateMipmaps=!!e.mip,e.repeat&&(t.wrapS=t.wrapT=os),t}function Gl(n,e,t,i,s,r,a=1,o=.2){let l=new Mi(n,e,t),c=l.attributes.uv;for(let u=0;u<6;u++){let[d,h,f,g]=i[u],y=u===2||u===3?1:a;for(let m=0;m<4;m++){let p=u*4+m,b=c.getX(p),A=c.getY(p),S=d+o+b*(f-2*o),E=h+g-o-A*(y*g-2*o);c.setXY(p,S/s,1-E/r)}}return l}var gy=`
attribute vec3 iPos;
attribute vec2 iUv;
uniform vec2 cell;
uniform float size;
varying vec2 vUv;
#include <fog_pars_vertex>
void main() {
  vUv = iUv + uv * cell;
  vec4 mvPosition = modelViewMatrix * vec4(iPos, 1.0);
  mvPosition.xy += position.xy * size;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,_y=`
uniform sampler2D map;
varying vec2 vUv;
#include <fog_pars_fragment>
void main() {
  vec4 c = texture2D(map, vUv);
  if (c.a < 0.5) discard;
  gl_FragColor = vec4(c.rgb, 1.0);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`,xy=`
attribute vec3 iPos;
attribute vec4 iCol;
attribute float iSize;
varying vec2 vUv;
varying vec4 vCol;
void main() {
  vUv = uv; vCol = iCol;
  vec4 mv = modelViewMatrix * vec4(iPos, 1.0);
  mv.xy += position.xy * iSize;
  gl_Position = projectionMatrix * mv;
}`,vy=`
uniform sampler2D map;
varying vec2 vUv;
varying vec4 vCol;
void main() {
  vec4 t = texture2D(map, vUv);
  if (t.a < 0.5) discard;
  gl_FragColor = vec4(t.rgb * vCol.rgb, vCol.a);
}`,Hl=class{constructor(e,t,i,s=512){this.attrs=i,this.material=t,this.scene=e,this.n=0,this.base=new Ln(1,1),this.alloc(s)}alloc(e){let t=this.mesh,i=new qr;i.index=this.base.index,i.setAttribute("position",this.base.attributes.position),i.setAttribute("uv",this.base.attributes.uv),this.buf={};for(let[r,a]of Object.entries(this.attrs)){let o=new Cn(new Float32Array(e*a),a);o.setUsage(vu),t&&o.array.set(t.geometry.attributes[r].array.subarray(0,Math.min(t.geometry.attributes[r].array.length,e*a))),i.setAttribute(r,o),this.buf[r]=o}i.instanceCount=0;let s=new xt(i,this.material);s.frustumCulled=!1,t&&(this.scene.remove(t),t.geometry.dispose(),s.renderOrder=t.renderOrder),this.scene.add(s),this.mesh=s,this.cap=e}ensure(e){if(e>this.cap){let t=this.cap;for(;t<e;)t*=2;this.alloc(t)}}commit(e){this.mesh.geometry.instanceCount=e;for(let t of Object.values(this.buf))t.needsUpdate=!0}},Vl=class{constructor(e){this.canvas=e;let t=this.r=new Pl({canvas:e,antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.shadowMap.enabled=!0,t.shadowMap.type=cs,this.maxAniso=Math.min(8,t.capabilities.getMaxAnisotropy());let i=this.scene=new Dr;i.background=Pt(op),i.fog=new Ir(Pt(op),40,120),this.persp=this.camera=new li(42,1,.1,600),this.ortho=new ls(-1,1,1,-1,1,400),this.ortho.up.set(0,0,-1),this.view2d=!1,this.cam={x:0,z:3,yaw:0,pitch:.98,dist:24,ty:0},this.layer=0,this.time=0,i.add(new Xr(15922687,2));let s=this.sun=new Yr(16775922,1.6);s.position.copy(lp),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.bias=-4e-4,s.shadow.normalBias=.03,s.shadow.radius=2.5,i.add(s,s.target),this.chunkGeo=new Ln(16,16).rotateX(-Math.PI/2),this.chunks=new Map,this.inst=new Map,this.geos=new Map,this.mats=new Map,this.builtRev=-1,this.builtLayer=-1,this.vis={belts:[],lifts:[],routers:[],leds:[],machines:[]},this.beltTopTex=zi(Ku(),{repeat:!0}),this.beltMats=[new kt({map:zi(Kf())}),new kt({map:this.beltTopTex})];let r=Ye,a=[0,0,r,r];this.beltGeo=Gl(1,.125,.92,[a,a,a,a,a,a],r,r,.125,0);for(let g of this.beltGeo.groups)g.materialIndex=g.materialIndex===2?1:0;let o=[a,a,[r,0,r,r],[2*r,0,r,r],a,a];this.liftGeo=Gl(.86,1,.86,o,3*r,r),this.liftMats=[!1,!0].map(g=>new kt({map:zi(Zu(g)),alphaTest:.5,side:fi})),this.cableMat=new kt({map:zi(Zf())}),this.pipeMat=new kt({map:zi(Xf())}),this.tankGeo=Gl(.92,.98,.92,o,3*r,r),this.tankMats=new Map,this.fluidMat=new kt({color:16777215}),this.structMat=new Rn({color:16777215,transparent:!0,opacity:.38,depthWrite:!1}),this.structMesh=new Qs(new Mi(.94,.94,.94),this.structMat,32),this.structMesh.instanceColor=new Cn(new Float32Array(32*3).fill(1),3),this.structMesh.count=0,this.structMesh.frustumCulled=!1,this.structMesh.renderOrder=4,i.add(this.structMesh),this.unitBox=new Mi(1,1,1),this.ledGeo=new Mi(.14,.05,.14),this.ledMat=new Rn({color:16777215});let l=zi(jf(),{repeat:!0,mip:!0}),c=zi(Qf(),{mip:!0});this.hubMats=[new kt({map:l}),new kt({map:c})],this.hubH=-1;let u=new tr(ep());u.colorSpace=ni,u.wrapS=u.wrapT=os,u.anisotropy=this.maxAniso,u.repeat.set(240,240);let d=new Ln(240,240).rotateX(-Math.PI/2);this.gridMat=new Rn({map:u,transparent:!0,opacity:.14,depthWrite:!1,fog:!0}),this.grid=new xt(d,this.gridMat),this.grid.renderOrder=2,i.add(this.grid),this.frosts=[];for(let g=1;g<Ut;g++){let y=new xt(d,new Rn({color:16251388,transparent:!0,opacity:.62,depthWrite:!1,fog:!0}));y.renderOrder=1,y.visible=!1,this.frosts.push(y),i.add(y)}let h=Fl();this.atlas=h;let f=zi(h.canvas);this.itemMat=new wi({uniforms:Rl.merge([pe.fog,{map:{value:null},cell:{value:new qe(1/h.cols,1/h.rows)},size:{value:.42}}]),vertexShader:gy,fragmentShader:_y,fog:!0}),this.itemMat.uniforms.map.value=f,this.items=new Hl(i,this.itemMat,{iPos:3,iUv:2},1024),this.partMat=new wi({uniforms:{map:{value:zi(tp(),{raw:!0})}},vertexShader:xy,fragmentShader:vy,transparent:!0,depthWrite:!1}),this.partsBB=new Hl(i,this.partMat,{iPos:3,iCol:4,iSize:1},256),this.partsBB.mesh.renderOrder=5,this.parts=[],this.sel=new Fr(new Hr(new Mi(1,1,1)),new er({color:616922,transparent:!0,opacity:.9})),this.sel.visible=!1,i.add(this.sel),this.ghosts=new Map,this.ghost=null,this.fxTimer=0,this.raycaster=new Kr}setWorld(e){this.w=e;for(let t of this.chunks.values())this.scene.remove(t),t.material.map.dispose(),t.material.dispose();this.chunks.clear(),this.builtRev=-1,this.parts.length=0}setLayer(e){this.layer=Math.max(0,Math.min(Ut-1,e))}resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;this.r.setSize(e,t,!1),this.persp.aspect=e/Math.max(1,t),this.persp.updateProjectionMatrix(),this.orthoKey=null}setView2D(e){this.view2d=!!e,this.camera=this.view2d?this.ortho:this.persp,this.orthoKey=null,this.setShadows(this.shadowsOn)}pan(e,t){let i=this.view2d?0:this.cam.yaw,s=Math.sin(i),r=Math.cos(i);this.cam.x+=e*r+t*s,this.cam.z+=-e*s+t*r}orthoHalf(){return this.cam.dist*.5}panPixels(e,t){let i=this.canvas.clientHeight||1;if(this.view2d){let r=2*this.orthoHalf()/i;this.pan(-e*r,-t*r);return}let s=2*this.cam.dist*Math.tan(this.persp.fov*Math.PI/360)/i;this.pan(-e*s,-t*s/Math.sin(this.cam.pitch))}zoom(e){this.cam.dist=Math.max(6,Math.min(70,this.cam.dist*e))}orbit(e,t){this.view2d||(this.cam.yaw+=e,this.cam.pitch=Math.max(.42,Math.min(1.5,this.cam.pitch+t)))}updateCamera(e){let t=this.cam;t.ty+=(this.layer-t.ty)*Math.min(1,e*8);let i=t.dist*.35,s=t.yaw;if(this.view2d){let u=this.orthoHalf(),d=this.persp.aspect,h=this.ortho,f=u+":"+d;this.orthoKey!==f&&(this.orthoKey=f,Object.assign(h,{left:-u*d,right:u*d,top:u,bottom:-u}),h.updateProjectionMatrix()),h.position.set(t.x,t.ty+200,t.z),h.lookAt(t.x,t.ty,t.z),this.scene.fog.near=1e4,this.scene.fog.far=2e4,i=0,s=0}else{let u=Math.cos(t.pitch),d=Math.sin(t.pitch);this.camera.position.set(t.x+Math.sin(t.yaw)*u*t.dist,t.ty+d*t.dist,t.z+Math.cos(t.yaw)*u*t.dist),this.camera.lookAt(t.x,t.ty,t.z);let h=Math.min(t.dist*3.2+30,mp*16+8);this.scene.fog.far=h,this.scene.fog.near=Math.min(t.dist*1.3,h*.6)}let r=this.sun.shadow,a=Math.ceil(Math.min(90,t.dist*1.15+8));r.camera.right!==a&&(Object.assign(r.camera,{left:-a,right:a,top:a,bottom:-a,near:1,far:260}),r.camera.updateProjectionMatrix());let o=2*a/r.mapSize.x,l=Math.round((t.x-Math.sin(s)*i)/o)*o,c=Math.round((t.z-Math.cos(s)*i)/o)*o;this.sun.target.position.set(l,0,c),this.sun.position.set(l,0,c).addScaledVector(lp,120)}setShadows(e){this.shadowsOn=e!==!1,this.sun.castShadow=this.shadowsOn&&!this.view2d}ray(e,t){let i=this.canvas.getBoundingClientRect(),s=new qe((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1);return this.raycaster.setFromCamera(s,this.camera),this.raycaster.ray}pick(e,t){let i=this.ray(e,t),s=this.layer,r=i.origin,a=i.direction;if(a.y>=-1e-4)return null;let o=(s+1-r.y)/a.y,l=(s-r.y)/a.y,c=Math.max(4,Math.ceil((l-o)*20));for(let u=0;u<=c;u++){let d=o+(l-o)*u/c,h=r.x+a.x*d,f=r.y+a.y*d,g=r.z+a.z*d,y=Math.round(h),m=Math.round(g),p=this.w.get(y,m,s);if(p&&f-s<=this.heightOf(p)+.001)return{x:y,y:m}}return{x:Math.round(r.x+a.x*l),y:Math.round(r.z+a.z*l)}}project(e,t,i){let s=new U(e,i,t).project(this.camera),r=this.canvas.getBoundingClientRect();return{x:r.left+(s.x+1)/2*r.width,y:r.top+(1-s.y)/2*r.height}}groundPoint(e,t){let i=this.ray(e,t);if(i.direction.y>=-1e-4)return null;let s=(this.layer-i.origin.y)/i.direction.y;return{x:i.origin.x+i.direction.x*s,z:i.origin.z+i.direction.z*s}}heightOf(e){switch(e.kind){case"hub":case"lift":return 1;case"belt":return .14;case"cable":return .66;case"pipe":return .7;default:return pa(e.type)}}updateChunks(){let e=this.cam,t=Math.min(mp,Math.ceil(this.scene.fog.far/16)+1),i=Math.floor(e.x/16),s=Math.floor(e.z/16),r=[];for(let a=-t;a<=t;a++)for(let o=-t;o<=t;o++){let l=i+a+","+(s+o);!this.chunks.has(l)&&a*a+o*o<=t*t+1&&r.push([a*a+o*o,i+a,s+o])}r.sort((a,o)=>a[0]-o[0]);for(let a=0;a<Math.min(3,r.length);a++)this.makeChunk(r[a][1],r[a][2]);if(this.chunks.size>(2*t+5)**2)for(let[a,o]of this.chunks){let[l,c]=a.split(",").map(Number);(Math.abs(l-i)>t+2||Math.abs(c-s)>t+2)&&(this.scene.remove(o),o.material.map.dispose(),o.material.dispose(),this.chunks.delete(a))}}makeChunk(e,t){let i=hn(256,256),s=i.getContext("2d");s.fillStyle=da(Ff),s.fillRect(0,0,256,256);for(let o=0;o<16;o++)for(let l=0;l<16;l++){let c=e*16+l,u=t*16+o,d=this.w.resourceAt(c,u);if(!d)continue;let h=Math.imul(c,73856093)^Math.imul(u,19349663);h=Math.imul(h^h>>>13,1274126177)>>>0,s.drawImage(kf(d,h%4),l*16,o*16)}let r=zi(i,{mip:!0});r.anisotropy=this.maxAniso;let a=new xt(this.chunkGeo,new kt({map:r}));a.position.set(e*16+7.5,0,t*16+7.5),a.receiveShadow=!0,this.scene.add(a),this.chunks.set(e+","+t,a)}blockGeo(e){let t="blk"+e,i=Ye,s=[0,0,i,i];return this.geos.has(t)||this.geos.set(t,Gl(1,e,1,[[2*i,0,i,i],s,[i,0,i,i],[3*i,0,i,i],s,s],4*i,i,e)),this.geos.get(t)}tankMat(e){return this.tankMats.has(e)||this.tankMats.set(e,new kt({map:zi(Yf(e)),alphaTest:.5,side:fi})),this.tankMats.get(e)}blockTexture(e,t){let i=e+"|"+t;return this.mats.has(i)||this.mats.set(i,new kt({map:zi(Hf(e,t),{mip:!0})})),this.mats.get(i)}getInst(e,t,i,s,r=!1){let a=this.inst.get(e);if(!a||a.cap<s){a&&(this.scene.remove(a.mesh),a.mesh.dispose());let o=16;for(;o<s;)o*=2;let l=new Qs(t,i,o);l.frustumCulled=!1,l.castShadow=l.receiveShadow=e!=="leds",r&&(l.instanceColor=new Cn(new Float32Array(o*3).fill(1),3)),this.scene.add(l),a={mesh:l,cap:o},this.inst.set(e,a)}return a.used=!0,a.mesh}rebuild(){let e=this.w,t=this.layer;this.builtRev=e.rev,this.builtLayer=t;for(let S of this.inst.values())S.used=!1;let i=[],s=new Map,r=[],a=[[],[]],o=[],l=[],c=[],u=[],d=[],h=[];for(let S of e.buildings)if(S.kind!=="hub"){if(S.kind==="lift"){let E=[S.z,S.outZ].filter(T=>T<=t);for(let T of E)a[Ee[S.type].up?1:0].push([S,T]);E.length&&u.push(S);continue}if(S.kind==="cable"&&S.z===t+1&&i.push(S),!(S.z>t)){if(S.kind==="belt")r.push(S);else if(S.kind==="cable")o.push(S);else if(S.kind==="pipe")d.push(S);else if(S.kind==="tank")h.push(S);else if(cy.has(S.kind)){let E=S.type+"|"+S.tier;s.has(E)||s.set(E,[]),s.get(E).push(S),uy.has(S.kind)&&l.push(S),(S.kind==="splitter"||S.kind==="filter")&&c.push(S)}}}let f=new st,g=new mi,y=new U,m=new U,p=(S,E,T,_,M,D,C=1,I=1,F=1)=>{g.setFromAxisAngle(fy,-D*Math.PI/2),y.set(T,_,M),m.set(C,I,F),S.setMatrixAt(E,f.compose(y,g,m))},b=(S,E)=>{S.count=E,S.instanceMatrix.needsUpdate=!0,S.instanceColor&&(S.instanceColor.needsUpdate=!0)},A=[];for(let[S,E]of s){let[T,_]=S.split("|"),M=pa(T),D=Ee[T].kind==="coil",C=this.getInst("b:"+S,this.blockGeo(M),this.blockTexture(T,+_),E.length,D);E.forEach((I,F)=>p(C,F,I.x,I.z+M/2,I.y,I.dir)),b(C,E.length),D&&A.push([C,E])}{let S=0,E=[];for(let C of d){let I=[];for(let[F,H,O]of mn){let W=e.get(C.x+F,C.y+H,C.z+O);W&&(hy(W)||cc(W))&&I.push([F,H,O])}E.push(I),S+=I.length}let T=this.getInst("pnode",this.unitBox,this.pipeMat,d.length,!0),_=this.getInst("parm",this.unitBox,this.pipeMat,S,!0),M=0;d.forEach((C,I)=>{p(T,I,C.x,C.z+.5,C.y,0,.42,.42,.42);for(let[F,H,O]of E[I])p(_,M,C.x+F*.35,C.z+.5+O*.35,C.y+H*.35,0,F?.3:.28,O?.3:.28,H?.3:.28),_.setColorAt(M++,zl[C.tier])}),b(T,d.length),b(_,S),this.pipeNodes=T;let D=new Map;for(let C of h)D.has(C.tier)||D.set(C.tier,[]),D.get(C.tier).push(C);for(let[C,I]of D){let F=this.getInst("tank"+C,this.tankGeo,this.tankMat(C),I.length);I.forEach((H,O)=>p(F,O,H.x,H.z+.49,H.y,H.dir)),b(F,I.length)}this.tankFluid=this.getInst("tankfluid",this.unitBox,this.fluidMat,h.length,!0),this.tankFluid.count=h.length}{let S=this.getInst("belts",this.beltGeo,this.beltMats,r.length);r.forEach((E,T)=>p(S,T,E.x,E.z+.0625,E.y,E.dir)),b(S,r.length)}for(let S=0;S<2;S++){let E=this.getInst("lift"+S,this.liftGeo,this.liftMats[S],a[S].length);a[S].forEach(([T,_],M)=>p(E,M,T.x,_+.5,T.y,T.dir)),b(E,a[S].length)}{let S=0,E=[];for(let D of o){let C=[];for(let[I,F,H]of mn){let O=e.get(D.x+I,D.y+F,D.z+H);O&&(O.kind==="cable"||Fn(O))&&C.push([I,F,H])}E.push(C),S+=C.length}let T=this.getInst("cnode",this.unitBox,this.cableMat,o.length,!0),_=this.getInst("carm",this.unitBox,this.cableMat,S,!0),M=0;o.forEach((D,C)=>{let I=dp[D.tier];p(T,C,D.x,D.z+.5,D.y,0,.3,.3,.3),T.setColorAt(C,I);for(let[F,H,O]of E[C]){if(O<0){let W=e.get(D.x,D.y,D.z-1),Z=D.z-1+(W?this.heightOf(W):1),V=Math.min(Z,D.z+.5),ie=D.z+.5-V;p(_,M,D.x,V+ie/2,D.y,0,.24,Math.max(.05,ie),.24)}else p(_,M,D.x+F*.33,D.z+.5+O*.33,D.y+H*.33,0,F?.34:.24,O?.34:.24,H?.34:.24);_.setColorAt(M++,I)}}),b(T,o.length),b(_,S)}{let S=i.filter(T=>{let _=e.get(T.x,T.y,T.z-1);return _&&(_.kind==="cable"||Fn(_))}),E=this.getInst("cplug",this.unitBox,this.cableMat,S.length,!0);S.forEach((T,_)=>{let M=e.get(T.x,T.y,T.z-1),D=M.z+this.heightOf(M);p(E,_,T.x,D+.18,T.y,0,.22,.36,.22),E.setColorAt(_,dp[T.tier])}),b(E,S.length)}{let S=this.getInst("leds",this.ledGeo,this.ledMat,l.length,!0);l.forEach((E,T)=>p(S,T,E.x-.36,E.z+pa(E.type)+.02,E.y-.36,0)),b(S,l.length),this.ledMesh=S}for(let S of this.inst.values())S.used||(S.mesh.count=0);this.vis={belts:r,lifts:u,routers:c,leds:l,pipes:d,tanks:h,coils:A},this.updateFluids(!0),this.updateHub()}updateHub(){let e=Math.min(Ut,this.layer+1);if(e===this.hubH)return;this.hubH=e,this.hub&&(this.scene.remove(this.hub),this.hub.geometry.dispose());let t=new Mi(3,e,3),i=t.attributes.uv;for(let s=0;s<6;s++)for(let r=0;r<4;r++){let a=s*4+r;s!==2&&i.setXY(a,i.getX(a)*3,i.getY(a)*(s===3?3:e))}for(let s of t.groups)s.materialIndex=s.materialIndex===2?1:0;this.hub=new xt(t,this.hubMats),this.hub.castShadow=this.hub.receiveShadow=!0,this.hub.position.set(0,e/2,0),this.scene.add(this.hub)}updateFluids(e=!1){if(this.fluidT=(this.fluidT||0)+1,!e&&this.fluidT%4)return;let{pipes:t,tanks:i}=this.vis,s=this.pipeNodes,r=this.tankFluid,a=o=>o.net||{fluid:o.fl,amt:o.amt||0,cap:1};if(s&&t){let o=this._fc||(this._fc=new Ge);t.forEach((l,c)=>{let u=a(l);if(!u.fluid){s.setColorAt(c,zl[l.tier]);return}o.copy(pp(u.fluid)),u.amt<=1&&o.lerp(zl[l.tier],.55),s.setColorAt(c,o)}),s.instanceColor&&(s.instanceColor.needsUpdate=!0)}if(r&&i){let o=this._m4||(this._m4=new st),l=new U,c=new U,u=new mi;i.forEach((d,h)=>{let f=a(d),g=f.fluid&&f.cap>0?Math.max(0,Math.min(1,f.amt/f.cap)):0,y=Math.max(.001,g*.9);l.set(d.x,d.z+.03+y/2,d.y),c.set(.82,y,.82),r.setMatrixAt(h,o.compose(l,u,c)),r.setColorAt(h,f.fluid?pp(f.fluid):cp)}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0)}}setStructure(e){let t=this.structMesh;if(!e||!e.length){t.count=0;return}let i=new st,s=new U,r=new U(1,1,1),a=new mi,o=0;for(let l of e){if(o>=32)break;t.setMatrixAt(o,i.compose(s.set(l.x,l.z+.5,l.y),a,r)),t.setColorAt(o++,up[l.state]||up.casing)}t.count=o,t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0}structureCells(e){let t=[];for(let i of lc(e)){if(i.z>=Ut){t.push({...i,state:"bad"});continue}let s=this.w.get(i.x,i.y,i.z);if(i.part==="empty"){s&&t.push({...i,state:"bad"});continue}s?s.kind!==i.part&&s!==e&&t.push({...i,state:"bad"}):t.push({...i,state:i.part})}return t}updateLeds(){let e=this.ledMesh;if(this.vis.coils)for(let[s,r]of this.vis.coils)r.forEach((a,o)=>s.setColorAt(o,a.owner&&a.owner.status==="work"?dy:cp)),s.instanceColor&&(s.instanceColor.needsUpdate=!0);if(!e)return;let t=Math.floor(this.time*3)%2===0,i=this._tc||(this._tc=new Ge);this.vis.leds.forEach((s,r)=>{let a;if(s.overvolt)a=t?hr.over:hr.off;else if(s.kind==="battery"){let o=Math.max(0,Math.min(1,s.energy/Bi(s)));a=i.setRGB(1-o,.25+.75*o,.2)}else s.status==="nopower"?a=t?hr.nopower:hr.off:a=hr[s.status]||hr.idle;e.setColorAt(r,a)}),e.instanceColor&&(e.instanceColor.needsUpdate=!0)}updateItems(e){let t=this.atlas,i=t.index,s=t.cols,r=t.rows,a=this.layer,o=this.items,l=0,c=(u,d,h,f)=>{l>=o.cap&&o.ensure(l+1);let g=o.buf.iPos.array,y=o.buf.iUv.array,m=i[u]??0;g[l*3]=d,g[l*3+1]=h,g[l*3+2]=f,y[l*2]=m%s/s,y[l*2+1]=1-(Math.floor(m/s)+1)/r,l++};for(let u of this.vis.belts){let d=u.items;if(!d.length)continue;let[h,f]=Ni[u.dir];for(let g=0;g<Math.min(3,d.length);g++){let y=.8-g*.3;c(d[g].it,u.x+h*(y-.5),u.z+.36,u.y+f*(y-.5))}}for(let u of this.vis.lifts)u.q.length&&u.outZ<a+1&&c(u.q[0].it,u.x,u.outZ+.42,u.y);for(let u of this.vis.routers)u.held&&c(u.held,u.x,u.z+.72,u.y);o.commit(l)}spawn(e,t,i,s={}){if(this.parts.length>3e3)return;let r=s.spread??.3;this.parts.push({x:e+(Math.random()-.5)*r,y:t+(Math.random()-.5)*r*.6,z:i+(Math.random()-.5)*r,vx:(Math.random()-.5)*(s.v??1),vy:(s.vy??.6)+Math.random()*(s.vyr??.6),vz:(Math.random()-.5)*(s.v??1),g:s.g??0,life:0,max:(s.life??1)*(.7+Math.random()*.6),s0:s.size??.3,s1:s.grow??.6,c0:s.c0||[1,1,1],c1:s.c1||[.5,.5,.5],a:s.a??.9})}explode(e,t,i,s="explode"){let r=e,a=i+.5,o=t;if(s==="burn"){for(let l=0;l<14;l++)this.spawn(r,a,o,{v:.6,vy:.4,life:1.2,size:.18,grow:.5,c0:[1,.6,.2],c1:[.15,.15,.15]});return}for(let l=0;l<46;l++)this.spawn(r,a,o,{spread:.9,v:4,vy:1.2,vyr:2.5,g:-2.5,life:1.2,size:.35,grow:1.4,c0:[1,.78,.3],c1:[.3,.3,.33]});for(let l=0;l<20;l++)this.spawn(r,a,o,{spread:.6,v:1,vy:.5,life:2.2,size:.6,grow:1.6,c0:[.5,.52,.56],c1:[.68,.7,.74],a:.8})}poof(e,t,i,s=[.62,.66,.72]){for(let r=0;r<8;r++)this.spawn(e,i+.4,t,{spread:.8,v:1.2,vy:.4,life:.5,size:.16,grow:.15,c0:s,c1:s,a:.9})}ambientFx(e){if(this.fxTimer+=e,this.fxTimer<.15)return;this.fxTimer=0;let t=this.cam,i=(t.dist*1.6)**2;for(let s of this.vis.leds)if(!(s.status!=="work"||(s.x-t.x)**2+(s.y-t.z)**2>i)){if(s.kind==="generator"&&Math.random()<.35)this.spawn(s.x+.15,s.z+1.05,s.y+.15,{spread:.3,v:.15,vy:.5,vyr:.3,life:2.4,size:.22,grow:.5,c0:[.58,.6,.64],c1:[.76,.78,.82],a:.65});else if(s.type==="ebf"&&Math.random()<.3)this.spawn(s.x+Ni[s.dir][0]*-2,Math.min(s.z+3,this.layer+1)+.05,s.y+Ni[s.dir][1]*-2,{spread:.8,v:.2,vy:.7,vyr:.4,life:2.6,size:.3,grow:.7,c0:[.62,.6,.6],c1:[.8,.8,.82],a:.6});else if(s.kind==="drill"&&Math.random()<.25){let r=this.w.resourceAt(s.x,s.y),a=r?wt(Re[r].color).map(o=>o/255):[.6,.5,.4];this.spawn(s.x,s.z+.1,s.y,{spread:1.1,v:.6,vy:.6,g:-3,life:.6,size:.1,grow:0,c0:a,c1:a})}}}updateParticles(e){let t=this.parts,i=this.partsBB;i.ensure(t.length);let s=0;for(let r=t.length-1;r>=0;r--){let a=t[r];if(a.life+=e,a.life>=a.max){t[r]=t[t.length-1],t.pop();continue}a.vy+=a.g*e,a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e,a.vx*=1-e*1.5,a.vz*=1-e*1.5,a.y<.05&&(a.y=.05,a.vy=0);let o=a.life/a.max,l=i.buf.iPos.array,c=i.buf.iCol.array,u=i.buf.iSize.array;l[s*3]=a.x,l[s*3+1]=a.y,l[s*3+2]=a.z,c[s*4]=a.c0[0]+(a.c1[0]-a.c0[0])*o,c[s*4+1]=a.c0[1]+(a.c1[1]-a.c0[1])*o,c[s*4+2]=a.c0[2]+(a.c1[2]-a.c0[2])*o,c[s*4+3]=a.a*(1-o*o),u[s]=a.s0+a.s1*o,s++}i.commit(s)}setHover(e,t){let i=this.sel;if(!e||!t){i.visible=!1;return}let s=this.layer,r=this.w.get(e.x,e.y,s);if(i.visible=!0,i.material.color.set(t==="delete"?15021355:616922),r&&r.kind==="hub"){let c=this.hubH;i.position.set(0,c/2,0),i.scale.set(3.02,c+.02,3.02);return}if(r&&r.kind==="lift"){let c=Math.min(r.z,r.outZ),u=Math.min(Math.max(r.z,r.outZ),s);i.position.set(r.x,(c+u+1)/2,r.y),i.scale.set(.9,u-c+1.02,.9);return}let a=r?this.heightOf(r):.02,o=r&&r.kind==="cable"?s+.33:s,l=r&&r.kind==="cable"?.34:a;i.position.set(e.x,o+l/2,e.y),i.scale.set(1.01,l+.01,1.01)}makeGhost(e,t){let i=e+"|"+t;if(this.ghosts.has(i))return this.ghosts.get(i);let s=Ee[e],r=o=>new kt({map:o,transparent:!0,opacity:.6,depthWrite:!1}),a;if(s.kind==="belt")a=new xt(this.beltGeo,this.beltMats.map(o=>r(o.map))),a.userData.y=.0625;else if(s.kind==="lift"){a=new bn;let o=new kt({map:this.liftMats[s.up?1:0].map,transparent:!0,opacity:.7,alphaTest:.5,depthWrite:!1,side:fi}),l=new xt(this.liftGeo,o),c=new xt(this.liftGeo,o);c.position.y=s.up?1:-1,a.add(l,c),a.userData.y=.5}else if(s.kind==="cable")a=new xt(this.unitBox,new kt({map:this.cableMat.map,color:hp[t],transparent:!0,opacity:.75,depthWrite:!1})),a.scale.set(.3,.3,.3),a.userData.y=.5;else if(s.kind==="pipe")a=new xt(this.unitBox,new kt({map:this.pipeMat.map,transparent:!0,opacity:.75,depthWrite:!1})),a.scale.set(.42,.42,.42),a.userData.y=.5;else if(s.kind==="tank")a=new xt(this.tankGeo,new kt({map:this.tankMat(t).map,transparent:!0,opacity:.7,alphaTest:.5,depthWrite:!1,side:fi})),a.userData.y=.49;else{let o=pa(e);a=new xt(this.blockGeo(o),r(this.blockTexture(e,t).map)),a.userData.y=o/2}return a.renderOrder=3,a.visible=!1,this.scene.add(a),this.ghosts.set(i,a),a}setGhost(e,t,i){if(this.ghost&&(!e||this.ghost!==this.ghosts.get(e.type+"|"+e.tier))&&(this.ghost.visible=!1),!e||!t){this.ghost&&(this.ghost.visible=!1),this.ghost=null;return}let s=this.ghost=this.makeGhost(e.type,e.tier);s.visible=!0,s.position.set(t.x,this.layer+s.userData.y,t.y),s.rotation.y=-e.dir*Math.PI/2;let r=Ee[e.type].kind,a=r==="cable"&&i?hp[e.tier]:r==="pipe"&&i?zl[e.tier]:i?py:my;s.traverse(o=>{if(o.material)for(let l of[].concat(o.material))l.color.copy(a)})}render(e,t,i){this.time+=t,this.updateCamera(t),this.updateChunks(),(this.w.rev!==this.builtRev||this.layer!==this.builtLayer)&&this.rebuild(),this.beltTopTex.offset.x=-(this.time*Th*20%1),this.updateLeds(),this.updateFluids(),this.updateItems(e),this.ambientFx(t),this.updateParticles(t);let s=this.layer>0;this.gridMat.opacity=s?.3:i?.2:.11,this.grid.position.set(Math.round(this.cam.x)+.5,this.layer+.004,Math.round(this.cam.z)+.5);for(let r=0;r<this.frosts.length;r++){let a=this.frosts[r],o=r+1;a.visible=o<=this.layer,a.visible&&(a.material.opacity=o===this.layer?.62:.3,a.position.set(this.grid.position.x,o+.002,this.grid.position.z))}this.r.render(this.scene,this.camera)}};var _a=[],vt=(n,e,t,i,s)=>_a.push({tier:n,id:e,title:t,text:i,goal:s}),Wl=n=>Re[n]?Re[n].name:Ee[n]?Ee[n].name:n;vt(0,"drill","Dig in","Put a Drill on an ore deposit on the ground layer and point it at a belt that runs into the Hub. ULV drills need no power.",{build:{drill:1}});vt(0,"boiler","Let there be power","Belt coal into a Coal Boiler and lay ULV cable from it to your machines. Machines that touch the boiler, or sit under a cable on the layer above, are powered too.",{build:{coal_boiler:1}});vt(0,"ingots","First smelt","Run copper ore through an Electric Furnace and send the ingots to the Hub.",{have:{copper_ingot:16}});vt(0,"bronze","Bronze age","An Alloy Smelter makes bronze from 3 copper and 1 tin. Feed it both and stock up.",{have:{bronze_ingot:24}});vt(0,"plates","Hammer time","Forge Hammers flatten ingots into plates. Bronze plates pay for most ULV machines.",{have:{bronze_plate:32}});vt(0,"redalloy","Red alloy wiring","Macerate redstone ore, alloy it with copper and draw it into wire in a Wiremill. It is the ULV cable.",{have:{red_alloy_wire:32}});vt(0,"hull0","Make your own hulls","An Assembler turns 8 bronze plates and 2 red alloy wire into a ULV Machine Hull, the base of every ULV machine.",{have:{hull_ulv:4}});vt(0,"steel","Steel","The Primitive Blast Furnace needs no power: feed it iron ingots and coal. Steel is the metal of LV.",{have:{steel_ingot:32}});vt(0,"tube","Vacuum tubes","Glass from sand, copper wire and red alloy wire make Vacuum Tubes: the ULV circuit.",{have:{vacuum_tube:4}});vt(1,"rubber","Rubber","Extract rubber logs into raw rubber, then compress it into sheets. Every LV cable is insulated with it.",{have:{rubber_sheet:16}});vt(1,"tincable","Tin cable","Assemble tin wire with rubber sheets. This is the LV cable, and LV parts need lots of it.",{have:{tin_cable:16}});vt(1,"circuit1","Electronic Circuit","Resin board, two resistors, a vacuum tube and tin wire. The first real circuit, needed by every LV machine.",{have:{electronic_circuit:4}});vt(1,"motor1","Motors","LV motors need steel rods, an iron magnet (lathe, then polarizer), tin wire and cable. Most LV parts start with one.",{have:{motor_lv:4}});vt(1,"parts1","Moving parts","Pistons, conveyor modules and robot arms. Check a machine's cost in the hotbar to see which ones it needs.",{have:{piston_lv:2,conveyor_lv:2,robot_arm_lv:1}});vt(1,"hull1","LV hull","Steel plates and tin cable. Owning an LV hull unlocks MV machines.",{have:{hull_lv:1}});vt(1,"pump","Water","Put a Pump on a water deposit and run pipes from it. Pipes touching the Hub fill its storage.",{build:{fluid_pump:1}});vt(1,"turbine","Steam power","A Steam Turbine burns coal with water for 32 EU/t: LV power. Pipe water to it and belt in coal.",{build:{steam_turbine:1}});vt(1,"export","Hub logistics","An Export Bus pulls any item out of the Hub wirelessly. Feeding machines straight from storage beats long belt lines.",{build:{export_bus:1}});vt(1,"ebf","Electric Blast Furnace",'Build the controller on layer 1 to 3, click it, and use "Build missing blocks" for its casings and cupronickel coils.',{formed:1});vt(1,"alu","Aluminium","The EBF at 1,800 K melts aluminium dust (from bauxite, far from the Hub) into ingots. Aluminium is the metal of MV.",{have:{aluminium_ingot:16}});for(let n=2;n<Un;n++){let e=tt[n],t=Ts[n]&&Ts[n][0];if(t&&vt(n,"gen"+n,`${e} power`,`Build a ${Wl(t)}: ${e} generators run every ${e} machine without transformers.`,{build:{[t]:1}}),vt(n,"circ"+n,Wl(wa[n]),`Make the ${e} circuit. Look it up in the Codex (C) to see its whole recipe chain.`,{have:{[wa[n]]:4}}),vt(n,"hull"+n,`${e} hull`,n+1<Un?`An ${e} Machine Hull unlocks ${tt[n+1]} machines.`:"The last hull. Everything is unlocked.",{have:{[fn[n]]:1}}),vt(n,"asm"+n,`${e} assembly line`,`Build an ${e} Assembler: higher tiers run lower recipes faster (overclocking).`,{build:{assembler:1},minTier:n}),n<jt.length&&jt[n]){let i=jt[n],s=tn[i.mat]?tn[i.mat].name:i.mat;vt(n,"coil"+n,`${s} coils`,`Upgrade an EBF's ring to ${s} coils for ${i.heat.toLocaleString("en")} K. The furnace is as hot as its coolest coil.`,{build:{coil:8},minTier:n})}}var Ju=_a,gp=[...new Set(_a.map(n=>n.tier))];function xa(n,e){let t=e.goal,i=[];if(t.have)for(let[r,a]of Object.entries(t.have))i.push([Math.min(a,Math.floor(n.made&&n.made[r]||0)),a,Wl(r)]);if(t.build)for(let[r,a]of Object.entries(t.build)){let o=0;for(let l of n.buildings)l.type===r&&l.tier>=(t.minTier||0)&&o++;i.push([Math.min(o,a),a,(t.minTier?tt[t.minTier]+" ":"")+Wl(r)])}if(t.formed){let r=0;for(let a of n.buildings)a.type==="ebf"&&a.formed&&r++;i.push([Math.min(r,t.formed),t.formed,"formed Electric Blast Furnace"])}return{frac:i.reduce((r,[a,o])=>r+a/o,0)/i.length,parts:i}}function _p(n,e){let t=[];for(let i of _a)!e.has(i.id)&&xa(n,i).frac>=1&&(e.add(i.id),t.push(i));return t}var ju=n=>_a.find(e=>!n.has(e.id))||null;var gt=(n,e=document)=>e.querySelector(n),Xe=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),ys=n=>Nt[n],Qu=n=>(n/=255,n<=.03928?n/12.92:((n+.055)/1.055)**2.4),yp=n=>.2126*Qu(n[0])+.7152*Qu(n[1])+.0722*Qu(n[2]),yy=Nt.map(n=>{let e=wt(n);for(;1.05/(yp(e)+.05)<4.2;)e=Fe(e,.9);return da(e)}),Sp=Nt.map(n=>yp(wt(n))>.3?"#1f2328":"#ffffff"),xp=n=>yy[n],$l=Object.fromEntries(Object.keys(Re).map((n,e)=>[n,e])),Sy=n=>n>=1e4?De(n):String(n),bp=n=>(n>=1e4?De(n):n>=1e3?+(n/1e3).toFixed(1)+"k":String(Math.round(n)))+"L",vp=(n,e)=>ft(n)?bp(e):De(e),vs=n=>n.toLocaleString("en-US")+" K",by=new Set(["cable","pipe","tank","coil","casing","pump","battery"]),Ss=null;function th(n,e=32){let t=Ss.index[n]??0,i=t%Ss.cols,s=Math.floor(t/Ss.cols);return`<i class="ic" style="width:${e}px;height:${e}px;background-size:${Ss.cols*e}px ${Ss.rows*e}px;background-position:-${i*e}px -${s*e}px"></i>`}function _i(n,e,t={}){let i=ft(n),s=e==null||e===1&&!t.one&&!i?"":`<span class="n${t.red?" red":""}${i?" fl":""}">${i?bp(e):Sy(e)}</span>`;return`<div class="slot${t.cls?" "+t.cls:""}" data-item="${n}"${t.attrs||""}>${th(n)}${s}</div>`}function Yl(n,e){let t=Ee[n];return t.tierName?t.tierName(e):t.free||t.kind==="generator"||t.kind==="hub"||t.kind==="casing"||t.nopower?t.name:`${tt[e]} ${t.name}`}var Zn=n=>`<b class="tb" style="background:${ys(n)};color:${Sp[n]}">${tt[n]}</b>`,Xl={work:["Working","g"],nopower:["No power","red"],blocked:["Output blocked","y"],full:["Energy buffer full","y"],idle:["Idle: waiting for inputs","d"],nostruct:["Structure incomplete","red"],noheat:["Coils not hot enough for this recipe","red"]},My=["Getting started","ULV: bronze, hulls and the first steel","LV: fluids, rubber and circuits","MV: the Electric Blast Furnace","HV: stainless steel and chips","EV: titanium","IV: tungstensteel and nuclear power","LuV to MAX"],wy=[["Left click","Place the selected building, or open a machine"],["Left drag","Draw belts and cables (with a tool) or move the view"],["Right click / drag","Remove buildings (fully refunded)"],["Middle drag / Alt+drag","Rotate the camera"],["Mouse wheel","Zoom"],["WASD / arrows","Move the camera"],["R / Shift+R","Rotate the tool, or the hovered building"],["Q","Copy the hovered building"],["1-9, 0","Pick a building from the current tab"],[`Shift+1-${nn.length}`,"Switch tab"],["[ and ]","Lower / raise the tier"],["Tab / Shift+Tab","Next / previous layer"],["V","Switch between the 3D view and the flat 2D view"],["E","Hub storage"],["C","Codex"],["G","This guide"],["J","Quest book"],["H","Jump back to the Hub"],["Esc","Cancel tool / close"]],ql=class{constructor(e){this.G=e,Ss=Fl(),document.documentElement.style.setProperty("--atlas",`url(${Ss.url})`),this.el={panel:gt("#panel"),tip:gt("#tip"),toasts:gt("#toasts"),hotbar:gt("#hotbar"),tabs:gt("#tabs"),tiers:gt("#tiers"),toolinfo:gt("#toolinfo"),info:gt("#info"),layers:gt("#layers"),minimap:gt("#minimap")},this.panel=null,this.sel=null,this.uiTip=null,this.worldTipHTML=null,this.mx=0,this.my=0,this.n=0,this.bind(),this.renderAll(),setInterval(()=>this.tick(),250)}set(e,t){e&&e._h!==t&&(e._h=t,e.innerHTML=t)}bind(){let e=this.G;document.addEventListener("mouseover",t=>{let i=t.target.closest?.("[data-item],[data-bld],[data-tipx]");if(!i){this.uiTip&&(this.uiTip=null,this.worldTipHTML||this.hideTip());return}this.uiTip=i,this.showTip(this.tipFor(i),t.clientX,t.clientY)}),document.addEventListener("mousemove",t=>{this.mx=t.clientX,this.my=t.clientY,this.el.tip.classList.contains("hidden")||this.placeTip(t.clientX,t.clientY)}),gt("#menu").addEventListener("click",t=>{let i=t.target.closest("[data-open]");i&&this.toggle(i.dataset.open)}),this.el.info.addEventListener("click",t=>{t.target.closest("[data-open]")&&this.toggle("quests")}),this.el.tabs.addEventListener("click",t=>{let i=t.target.closest("[data-cat]");i&&e.setCat(i.dataset.cat)}),this.el.hotbar.addEventListener("click",t=>{let i=t.target.closest("[data-sel]");i&&e.selectTool(i.dataset.sel)}),this.el.tiers.addEventListener("click",t=>{let i=t.target.closest("[data-tiersel]");i&&e.setTier(+i.dataset.tiersel)}),this.el.layers.addEventListener("click",t=>{if(t.target.closest("[data-view]"))return e.setView2D(!e.view2d);let i=t.target.closest("[data-layer]");i&&e.setLayer(+i.dataset.layer)}),this.el.panel.addEventListener("click",t=>this.onPanelClick(t)),this.el.panel.addEventListener("input",t=>this.onPanelInput(t)),this.el.minimap.addEventListener("mousedown",t=>{let i=this.el.minimap.getBoundingClientRect(),s=this.el.minimap.width;e.r.cam.x+=Math.round(((t.clientX-i.left)/i.width-.5)*s),e.r.cam.z+=Math.round(((t.clientY-i.top)/i.height-.5)*s),this.drawMinimap()})}tipFor(e){let t=e.dataset,i="";return t.item?i=this.itemTip(t.item):t.bld&&(i=this.buildTip(t.bld,t.tier!=null?+t.tier:this.G.tierFor(t.bld))),t.tipx&&(i+=i?`<div class="ts y">${t.tipx}</div>`:`<div class="tl">${t.tipx}</div>`),i}showTip(e,t,i){let s=this.el.tip;s._h!==e&&(s._h=e,s.innerHTML=e),s.classList.remove("hidden"),this.placeTip(t,i)}placeTip(e,t){let i=this.el.tip,s=i.offsetWidth,r=i.offsetHeight,a=e+18,o=t-r-6;o<4&&(o=t+22),a+s>innerWidth-4&&(a=Math.max(4,e-s-18)),i.style.left=a+"px",i.style.top=o+"px"}hideTip(){this.el.tip.classList.add("hidden")}setWorldTip(e){this.worldTipHTML=e,!this.uiTip&&(e?this.showTip(e,this.mx,this.my):this.hideTip())}itemTip(e){let t=Re[e];if(!t)return Xe(e);let i=`<div class="tt" style="color:${t.tier!=null?ys(t.tier):"#fff"}">${Xe(t.name)}</div><div class="ts">In storage: <span style="color:#fff">${vp(e,this.G.w.count(e))}</span></div>`;t.resource&&(i+=t.fluid?'<div class="ts">Pumped by a Pump placed on its deposit</div>':'<div class="ts">Mined by a Drill placed on its deposit</div>'),t.fluid&&(i+='<div class="ts">Fluid: moves through pipes, not belts</div>');let s=Ms[e];return s&&(i+=`<div class="ts">Made in: ${[...new Set(s.map(r=>Ee[r.m].name))].slice(0,3).join(", ")}</div>`),i}buildTip(e,t){let i=Ee[e],s=this.G.w,r=`<div class="tt" style="color:${i.free?"#fff":ys(t)}">${Xe(Yl(e,t))}</div>`,a=Object.entries(vi(e,t));return a.length?r+=a.map(([o,l])=>`<div class="costl${s.count(o)<l?" red":""}">${th(o,16)} ${l} \xD7 ${Xe(Re[o].name)} <span class="ts">(have ${De(s.count(o))})</span></div>`).join(""):r+='<div class="ts g">Free to build</div>',r+=this.bstats(e,t),i.desc&&(r+=`<div class="tl" style="margin-top:3px">${Xe(i.desc)}</div>`),this.G.unlocked(e,t)||(r+='<div class="red">Needs a machine hull of the tier below first</div>'),r}bstats(e,t){let i=Ee[e];switch(i.kind){case"machine":return i.nopower?'<div class="ts g">Needs no power</div>':`<div class="ts">Takes up to ${De(Rt[t])} V (${tt[t]}) \xB7 runs recipes up to ${tt[t]} (lower ones overclocked)</div>${i.multi?'<div class="ts y">Multiblock: 18 casings and 8 coils in a 3x3x3 block behind it</div>':""}`;case"pipe":return`<div class="ts">${De(As(t)*qt)} L/s through each connection \xB7 holds ${De(ac(t))} L</div>`;case"tank":return`<div class="ts">Holds ${De(oc(t))} L \xB7 ${De(4*As(t)*qt)} L/s through each connection</div>`;case"pump":return`<div class="ts">${De(_r(t)*qt)} L/s \xB7 ${t?`uses ${De(is(t))} EU/t`:"needs no power"}</div>`;case"coil":return`<div class="ts">Heat: ${vs(jt[t].heat)} (a furnace runs at its coolest coil)</div>`;case"generator":return`<div class="ts g">Produces ${De(Rt[t])} EU/t at ${tt[t]} voltage</div>`;case"drill":return`<div class="ts">${(qt/Cs(t)).toFixed(2)} items/s \xB7 ${t?`uses ${De(is(t))} EU/t`:"needs no power"}</div>`;case"cable":return`<div class="ts">Carries up to ${De(Rt[t])} V (${tt[t]})</div>`;case"battery":return`<div class="ts">Stores ${De(Rt[t]*2400)} EU \xB7 ${tt[t]} voltage</div>`;case"transformer":return`<div class="ts">Converts between ${tt[t]} and ${tt[t-1]}</div>`;case"bus_out":case"bus_in":return`<div class="ts">${(qt/dc(t)).toFixed(1)} items/s or ${De(fc(t)*qt)} L/s of fluid \xB7 ${De(ts(t))} EU per item or 1000 L</div>`;default:return""}}worldTip(e,t){let i=this.G,s=i.w,r=i.r.layer,a=s.get(e,t,r);if(!a){if(r===0){let h=s.resourceAt(e,t);if(h)return`<div class="tt">${Xe(Re[h].name)} deposit</div><div class="ts">${ft(h)?"Place a Pump here to pump it":"Place a Drill here to mine it"}</div>`}return null}let o=Ee[a.type],l=`<div class="tt" style="color:${o.free||a.kind==="hub"?"#fff":ys(a.tier)}">${Xe(Yl(a.type,a.tier))}</div>`,c=()=>{let[h,f]=a.overvolt?["Overvoltage! Refusing power","lp"]:Xl[a.status]||Xl.idle;return`<div class="${f}">${h}</div>`},u=()=>`<div class="ts">Energy: ${De(a.energy)} / ${De(Bi(a))} EU</div>`,d=h=>Object.keys(h).map(f=>Xe(Re[f].name)).join(", ");switch(a.kind){case"hub":{let h=this.storageSum();l+=`<div class="ts">Storage: ${De(h.n)} items in ${h.k} kinds${h.f?`, ${h.f} fluids`:""}</div><div class="ts y">Click to open</div>`;break}case"pipe":case"tank":{s.ensureFluidNets();let h=a.net;l+=h&&h.fluid?`<div class="tl">${Xe(Re[h.fluid].name)}: ${De(h.amt)} / ${De(h.cap)} L</div>`:'<div class="tl">Empty</div>',l+=`<div class="ts">${h?h.members.length:1} pipes and tanks in this network</div><div class="ts y">Click to choose its fluid</div>`;break}case"pump":{let h=s.resourceAt(a.x,a.y);l+=c()+`<div class="tl">Pumping: ${h&&ft(h)?Xe(Re[h].name):"nothing"} \xB7 ${De(_r(a.tier)*qt)} L/s</div>`+(a.tier?u():"");break}case"coil":case"casing":a.kind==="coil"&&(l+=`<div class="tl">${vs(jt[a.tier].heat)}</div>`),l+=a.owner?`<div class="ts">Part of an Electric Blast Furnace${a.owner.formed?"":" (incomplete)"}</div><div class="ts y">Click to open the furnace</div>`:'<div class="ts">Not part of a furnace</div>';break;case"belt":a.items.length&&(l+=`<div class="ts">Carrying: ${a.items.map(h=>Xe(Re[h.it].name)).join(", ")}</div>`);break;case"lift":l+=`<div class="ts">Moves items to layer ${a.outZ+1}, output facing ${"ESWN"[a.dir]}</div>`;break;case"filter":l+=`<div class="ts">Filter: ${a.item?Xe(Re[a.item].name):"none"} \xB7 click to set</div>`;break;case"cable":{l+=`<div class="ts">Max voltage: ${De(Rt[a.tier])} V</div>`;let h=a.net;h&&(l+=`<div class="tl">Network: ${h.gens.length} generators, ${h.sinks.length} consumers, ${h.bats.length} batteries, ${h.trIn.length+h.trOut.length} transformer links</div><div class="tl">Voltage: ${h.vt>=0?`<b style="color:${ys(h.vt)}">${tt[h.vt]}</b>`:"none"} \xB7 supply ${De(h.supply)} \xB7 demand ${De(h.demand)} EU/t</div>`);break}case"machine":l+=c(),o.multi&&(l+=a.formed?`<div class="ts">Heat: ${vs(a.heat)}</div>`:`<div class="ts">${a.missing?a.missing.length:26} structure blocks missing</div>`),a.rec&&(l+=`<div class="tl">Making: ${d(a.rec.o)} (${Math.floor(100*a.prog/a.ticksEff)}%)</div>`),a.lock!=null&&(l+=`<div class="ts">Locked to: ${d(oi[a.lock].o)}</div>`),l+=u()+'<div class="ts y">Click to configure</div>';break;case"generator":l+=c()+(a.rec?`<div class="tl">Burning: ${d(a.rec.i)||"nothing"}</div>`:"")+`<div class="ts g">+${De(Rt[a.tier])} EU/t</div>`+u();break;case"drill":{let h=s.resourceAt(a.x,a.y);l+=c()+`<div class="tl">Mining: ${h?Xe(Re[h].name):"nothing"} \xB7 ${(qt/Cs(a.tier)).toFixed(2)}/s</div>`+(a.tier?u():"");break}case"battery":l+=u();break;case"transformer":l+=`<div class="tl">${a.up?"Step-up":"Step-down"}: in ${tt[gr(a)]}, out ${tt[Rs(a)]} on the arrow side</div>`+u();break;case"bus_out":l+=c()+`<div class="tl">Exporting: ${a.item?Xe(Re[a.item].name)+(ft(a.item)?" into the pipes around it":""):"nothing, click to set"}</div>`+u();break;case"bus_in":l+=c()+u();break}return l}renderAll(){this.renderLayers(),this.renderTabs(),this.renderHotbar(),this.renderTiers(),this.renderToolInfo(),this.renderInfo()}storageSum(){let e=0,t=0,i=0;for(let[s,r]of Object.entries(this.G.w.storage))r>0&&(ft(s)?i++:(e++,t+=r));return{k:e,n:t,f:i}}renderLayers(){let e=this.G,t=e.r.layer,i=`<button class="btn small view${e.view2d?" on":""}" data-view="1" data-tipx="${e.view2d?"Back to the 3D view":"Flat top-down view of the current layer, north up"} [V]">${e.view2d?"2D view: on":"2D view"}</button>`;for(let s=Ut-1;s>=0;s--)i+=`<button class="btn small${s===t?" on":""}" data-layer="${s}" data-tipx="${s===0?"Ground layer: deposits are here, so drills go here":`Layer ${s+1}: build above the ground and move items with lifts`} [Tab]"><span class="ln">${s+1}</span>${s===0?"Ground":`Layer ${s+1}`}</button>`;this.set(this.el.layers,i)}renderTabs(){let e={logistics:["belt",0],fluids:["pipe",1],power:["cable",1],basic:["furnace",0],advanced:["centrifuge",1],multi:["ebf",1],generators:["coal_boiler",0]};this.set(this.el.tabs,nn.map((t,i)=>`<div class="tab${t.id===this.G.cat?" on":""}" data-cat="${t.id}" data-tipx="${t.name} [Shift+${i+1}]"><img src="${ur(...e[t.id])}"><span>${t.name}</span></div>`).join(""))}renderHotbar(){let e=this.G,t=nn.find(i=>i.id===e.cat);this.set(this.el.hotbar,t.types.map((i,s)=>{let r=e.tierFor(i),a=e.afford(i,r),o=!e.unlocked(i,r);return`<div class="hslot${e.tool&&e.tool.type===i?" on":""}${o?" locked":""}" data-sel="${i}" data-bld="${i}" data-tier="${r}"><img src="${ur(i,r)}"><span class="k">${s<10?(s+1)%10:""}</span>${a===1/0?"":`<span class="n${a?"":" red"}">${a>999?"999+":a}</span>`}</div>`}).join(""))}renderTiers(){let e=this.G,t=e.tool;if(!t||!Ta(t.type))return this.set(this.el.tiers,"");let i=e.topTier(t.type),[s]=Ii(t.type),r="";for(let a=s;a<=i;a++){let o=a===t.tier;r+=`<div class="tier${o?" on":""}${e.afford(t.type,a)?"":" poor"}" data-tiersel="${a}" data-bld="${t.type}" data-tier="${a}" style="${o?`background:${ys(a)};color:${Sp[a]};border-color:${xp(a)}`:`color:${xp(a)};box-shadow:inset 3px 0 0 ${ys(a)}`}">${tt[a]}</div>`}this.set(this.el.tiers,r)}renderToolInfo(){let e=this.G,t=e.tool;if(!t)return this.set(this.el.toolinfo,'<div class="hint">Pick a building below (keys 1-9) \xB7 click a machine to configure it \xB7 <b>G</b> opens the guide</div>');let i=Ee[t.type],s=Object.entries(vi(t.type,t.tier)),r=s.length?`<div class="cost">${s.map(([o,l])=>_i(o,l,{red:e.w.count(o)<l,one:!0})).join("")}</div>`:"",a=by.has(i.kind)?"":i.multi?`\xB7 front faces ${"ESWN"[t.dir]}, the structure goes behind it `:`\xB7 output faces ${"ESWN"[t.dir]} `;this.set(this.el.toolinfo,`<div><b>${Xe(Yl(t.type,t.tier))}</b> <span class="d">${a}\xB7 layer ${e.r.layer+1}</span></div>${r}<div class="keys">R rotate \xB7 [ ] tier \xB7 Q copy \xB7 right-click remove \xB7 Tab layer \xB7 Esc cancel</div>`)}questLine(){let e=ju(this.G.questsDone);if(!e)return'<div class="qline" data-open="quests"><span class="k">Quest</span>All done!</div>';let t=xa(this.G.w,e);return`<div class="qline" data-open="quests" data-tipx="${Xe(e.text)} [J]"><span class="k">Next</span><b>${Xe(e.title)}</b> <span class="muted">${Math.round(t.frac*100)}%</span></div>`}renderInfo(){let e=this.G.w,{k:t,n:i}=this.storageSum(),s=0,r=0;for(let o of e.nets)s+=o.supply||0,r+=o.used||0;let a=this.G.maxTier();this.set(this.el.info,`<div><span class="k">Hub</span><b>${De(i)}</b> items \xB7 ${t} kinds</div><div><span class="k">Power</span><b class="g">${De(r)}</b> / ${De(s)} EU/t</div><div><span class="k">Tier</span>${Zn(a)} \xB7 ${e.buildings.size-1} buildings</div>${this.questLine()}`)}tick(){this.n++,this.renderHotbar(),this.renderTiers(),this.renderToolInfo(),this.renderInfo(),this.panel==="machine"&&this.updateMachine(),this.n%8===0&&this.checkQuests(),this.panel==="storage"&&this.n%4===0&&this.renderStorageGrid(),this.n%2===0&&this.drawMinimap(),this.uiTip&&!document.body.contains(this.uiTip)&&(this.uiTip=document.elementFromPoint(this.mx,this.my)?.closest?.("[data-item],[data-bld],[data-tipx]")||null),this.uiTip&&this.showTip(this.tipFor(this.uiTip),this.mx,this.my)}toast(e,t="",i=4500){let s=document.createElement("div");for(s.className="toast "+t,s.innerHTML=e,this.el.toasts.appendChild(s);this.el.toasts.children.length>4;)this.el.toasts.firstChild.remove();setTimeout(()=>s.remove(),i)}toastItems(e){this.toast(`${e.slice(0,5).map(t=>th(t)).join("")}<div><div class="tt">New item${e.length>1?"s":""}!</div>${Xe(Re[e[0]].name)}${e.length>1?` and ${e.length-1} more`:""}</div>`)}drawMinimap(){let e=this.el.minimap,t=e.getContext("2d"),i=e.width,s=i>>1,r=this.G,a=r.w,o=r.r.layer,l=Math.round(r.r.cam.x),c=Math.round(r.r.cam.z),u=this.mapImg||(this.mapImg=t.createImageData(i,i)),d=u.data;for(let h=0;h<i;h++)for(let f=0;f<i;f++){let g=l-s+f,y=c-s+h,m=null;for(let b=o;b>=0&&!m;b--){let A=a.get(g,y,b);A&&(m=Ey(A,b<o))}if(!m){let b=a.resourceAt(g,y);m=b?Ty(b):ih}let p=(h*i+f)*4;d[p]=m[0],d[p+1]=m[1],d[p+2]=m[2],d[p+3]=255}t.putImageData(u,0,0),t.fillStyle="#0969da",t.fillRect(s-3,s,7,1),t.fillRect(s,s-3,1,7)}toggle(e,t){this.panel===e?this.close():this.open(e,t)}open(e,t){this.panel=e;let i=this.el.panel;switch(i.className=e==="machine"||e==="settings"?"narrow":"",i._h=null,this.uiTip=null,this.hideTip(),e!=="machine"&&(this.sel=null),e){case"storage":this.openStorage();break;case"codex":this.openCodex(t);break;case"guide":this.openGuide(t);break;case"quests":this.openQuests();break;case"settings":this.openSettings();break;case"machine":this.openMachine(t);break}}close(){this.panel=null,this.sel=null;let e=this.el.panel;e.className="hidden",e.innerHTML="",e._h=null,this.uiTip=null,this.hideTip()}header(e,t){return`<div class="ph">${t?`<img src="${t}">`:""}<span>${e}</span><span class="sp"></span><button class="btn small" data-close data-tipx="Close [Esc]">X</button></div>`}openStorage(){this.stq="",this.el.panel.innerHTML=this.header("Hub Storage")+'<div class="row" style="margin-bottom:6px"><input class="txtbox" data-search="storage" placeholder="Search..." style="flex:1"><span class="muted" id="stsum"></span></div><div class="pb"><div class="inset"><div class="slots storage" id="stgrid"></div></div><p class="muted">Click an item to see its recipes. Everything delivered to the Hub by belt, pipe or Import Bus lands here, and buildings are paid from here. Fluids are counted in litres (L).</p></div>',this.renderStorageGrid()}renderStorageGrid(){let e=gt("#stgrid");if(!e)return;let t=this.G.w,i=this.stq,s=Object.keys(t.storage).filter(a=>t.storage[a]>0&&Re[a]&&(!i||Re[a].name.toLowerCase().includes(i))).sort((a,o)=>$l[a]-$l[o]);this.set(e,s.map(a=>_i(a,t.storage[a],{one:!0})).join("")||'<span class="none">Nothing here yet.</span>');let r=gt("#stsum");r&&(r.textContent=`${s.length} kinds`)}openCodex(e){this.codexSel=e||this.codexSel||"iron_ore",this.cxq="",this.el.panel.innerHTML=this.header("Codex")+'<div class="codex"><div class="left"><input class="txtbox" data-search="codex" placeholder="Search items..."><div class="inset grid" id="cxgrid"></div></div><div class="right pb" id="cxdet"></div></div>',this.renderCodexGrid(),this.renderCodexDetail()}renderCodexGrid(){let e=this.cxq,t=Object.keys(Re).filter(i=>!e||Re[i].name.toLowerCase().includes(e));gt("#cxgrid").innerHTML=t.map(i=>_i(i,null,{cls:i===this.codexSel?"on":"",attrs:' data-cx="1"'})).join("")||'<span class="none">No match.</span>'}selectCodex(e){this.codexSel=e;let t=gt("#cxgrid");if(t){for(let s of t.querySelectorAll(".slot.on"))s.classList.remove("on");let i=t.querySelector(`[data-item="${e}"]`);i&&(i.classList.add("on"),i.scrollIntoView({block:"nearest"}))}this.renderCodexDetail()}renderCodexDetail(){let e=this.codexSel,t=Re[e],i=this.G.w,s=Ms[e]||[],r=pr[e]||[],a=mr[e]||[],o=`<div class="big">${_i(e,null)}<div><div class="lbl">${Xe(t.name)} ${t.tier!=null?Zn(t.tier):""}</div><div class="muted">In storage: ${De(i.count(e))}</div></div></div>`;t.resource?o+=t.fluid?'<p class="muted">Found as a deposit on the ground (layer 1). Place a Pump on it and pipe it away.</p>':'<p class="muted">Found as a deposit on the ground (layer 1). Place a Drill on it and belt the output away.</p>':t.fluid&&(o+='<p class="muted">A fluid: it moves through pipes, not belts. Machines take it from the pipes they touch and push their fluid outputs into empty pipes.</p>'),o+=`<div class="sec">Made by (${s.length})</div>`+(s.map(c=>this.recipeRow(c)).join("")||'<div class="none">Not crafted: mine it from a deposit.</div>'),o+=`<div class="sec">Used in (${r.length})</div>`+(r.slice(0,60).map(c=>this.recipeRow(c)).join("")||'<div class="none">Not used in any recipe.</div>'),r.length>60&&(o+=`<div class="none">...and ${r.length-60} more</div>`),a.length&&(o+=`<div class="sec">Used to build (click one to select it)</div><div class="blds">${a.slice(0,120).map(([c,u])=>`<img src="${ur(c,u)}" data-bld="${c}" data-tier="${u}" data-pickb="1">`).join("")}</div>`);let l=gt("#cxdet");l.innerHTML=o,l.scrollTop=0}recipeRow(e,t={}){let i=Object.entries(e.i).map(([c,u])=>_i(c,u)).join(""),s=e.c?Object.entries(e.c).map(([c,u])=>_i(c,u,{cls:"cat",attrs:' data-tipx="Catalyst: stays in the machine and is not used up"'})).join(""):"",r=Object.entries(e.o).map(([c,u])=>_i(c,u)).join(""),a=Math.max(e.tier,Ii(e.m)[0]),o=e.eut<0?`<span class="gen">+${De(-e.eut)} EU/t</span>`:e.eut===0?"no power":`${De(e.eut)} EU/t`,l=e.heat?` \xB7 <span class="${t.heat!=null&&e.heat>t.heat?"red":"heat"}" data-tipx="Needs coils at least this hot">${vs(e.heat)}</span>`:"";return`<div class="rec${t.cls?" "+t.cls:""}"${t.attrs||""}><div class="ri">${i}${s}${i||s?"":'<span class="none">no input</span>'}</div><div class="rm"><div class="mi"><img class="b" src="${ur(e.m,a)}" data-bld="${e.m}" data-tier="${a}"><img class="arr" src="${kl()}"></div><div class="rt">${Zn(e.tier)} ${o} \xB7 ${+(e.ticks/qt).toFixed(2)}s${l}</div></div><div class="ro">${r||'<span class="none">power only</span>'}</div></div>`}openMachine(e){this.sel!==e&&(this.coilT=null),this.sel=e;let t=Ee[e.type],i=this.header(`<span class="lbl">${Xe(Yl(e.type,e.tier))}</span>${t.free?"":Zn(e.tier)}`,ur(e.type,e.tier));if(i+='<div class="mstat" id="mstat"></div>',e.kind==="machine"||e.kind==="generator")i+=`<div class="proc"><div class="inset"><div class="slots" id="mbuf"></div></div><div class="parr"><img src="${kl()}"><div class="fill" id="mfill"><img src="${kl(!0)}"></div></div><div class="inset"><div class="slots" id="mout"></div></div></div>`,t.multi&&(i+='<div id="mebf"></div>'),i+=`<div class="row" style="margin-bottom:4px"><span class="sec" style="margin:0">${e.kind==="generator"?"Fuels":"Recipes"}</span><span class="muted">click one to lock the machine to it</span><input class="txtbox" data-search="recipes" placeholder="Search..." style="flex:1;min-width:120px"></div><div class="pb" id="mrec" style="max-height:42vh"></div>`;else if(e.kind==="filter"||e.kind==="bus_out")i+=`<div class="row" style="margin:8px 0 4px"><span class="sec" style="margin:0">${e.kind==="filter"?"Item that goes forward":"Item to pull from the Hub"}</span><input class="txtbox" data-search="picker" placeholder="Search..." style="flex:1"><button class="btn small" data-act="clearpick">Clear</button></div><div class="inset picker" id="mpick"></div>`;else if(e.kind==="transformer")i+=`<div class="row" style="margin-top:8px"><button class="btn" data-act="trmode">Switch to ${e.up?"step-down":"step-up"}</button></div><p class="muted">Step-down takes ${tt[e.tier]} on every side and puts out ${tt[e.tier-1]} on the arrow side. Step-up does the reverse. Keep the two sides on separate cables.</p>`;else if(e.kind==="pipe"||e.kind==="tank")i+='<div id="mnet"></div><div class="row" style="margin:8px 0 4px"><span class="sec" style="margin:0">Fluid for this network</span><input class="txtbox" data-search="picker" placeholder="Search..." style="flex:1"><button class="btn small" data-act="netempty" data-tipx="Send the fluid inside to the Hub and let any fluid in">Empty</button></div><div class="inset picker" id="mpick"></div><p class="muted">A network is all the pipes and tanks joined together, on any layer. It holds one fluid. Machines pull their fluid inputs from it and push fluid outputs into a network that already holds that fluid, or else into an empty one. Pipes that touch the Hub drain into storage. Changing the fluid sends what is inside to the Hub.</p>';else if(e.kind==="pump"){let s=this.G.w.resourceAt(e.x,e.y);i+=`<div class="row" style="margin-top:8px">${s?_i(s,null):""}<span>Pumping <b>${s?Xe(Re[s].name):"nothing"}</b> at ${De(_r(e.tier)*qt)} L/s${e.tier?`, using ${De(is(e.tier))} EU/t`:", with no power"}, into the pipes it touches (including the one above it).</span></div>`}else if(e.kind==="drill"){let s=this.G.w.resourceAt(e.x,e.y);i+=`<div class="row" style="margin-top:8px">${s?_i(s,null):""}<span>Mining <b>${s?Xe(Re[s].name):"nothing"}</b> at ${(qt/Cs(e.tier)).toFixed(2)} items/s${e.tier?`, using ${De(is(e.tier))} EU/t`:""}.</span></div>`}else e.kind==="bus_in"?i+='<p class="muted">Every item that enters this bus is sent straight to Hub storage. It needs power for each item.</p>':e.kind==="battery"&&(i+=`<p class="muted">Charges from surplus power and discharges at ${tt[e.tier]} voltage when demand is higher than supply.</p>`);i+='<div class="row" style="margin-top:8px"><span style="flex:1"></span><button class="btn small red" data-act="pickup" data-tipx="Remove it and get its materials back">Pick up</button></div>',this.el.panel.innerHTML=i,this.rq="",this.pq="",this.renderRecipes(),this.renderPicker(),this.updateMachine()}renderRecipes(){let e=this.sel,t=gt("#mrec");if(!t||!e)return;let i=this.rq,s=xr(e.type,e.tier).filter(l=>!i||[...Object.keys(l.i),...Object.keys(l.o)].some(c=>Re[c].name.toLowerCase().includes(i))),r=`<div class="rec click${e.lock==null?" sel":""}" data-act="lock" data-id=""><div class="ri"></div><div class="rm"><b>Automatic</b><div class="rt">runs whichever recipe's inputs arrive</div></div><div class="ro"></div></div>`,a=Ee[e.type].multi?e.heat||0:null;r+=s.map(l=>this.recipeRow(l,{cls:"click"+(e.lock===l.id?" sel":""),attrs:` data-act="lock" data-id="${l.id}"`,heat:a})).join("");let o=(Ee[e.type]&&xr(e.type,99).length)-xr(e.type,e.tier).length;o>0&&!i&&(r+=`<div class="none">${o} more recipes need a higher-tier machine (see the Codex).</div>`),t.innerHTML=r}renderPicker(){let e=this.sel,t=gt("#mpick");if(!t||!e)return;let i=this.G.w,s=this.pq,r=e.kind==="pipe"||e.kind==="tank";r&&i.ensureFluidNets();let a=r?e.net&&e.net.fluid:e.item,o=e.kind==="bus_out"?Object.keys(i.storage).filter(l=>i.storage[l]>0):r?[...i.seen].filter(ft):[...i.seen].filter(l=>!ft(l));a&&!o.includes(a)&&o.push(a),o=o.filter(l=>Re[l]&&(!s||Re[l].name.toLowerCase().includes(s))).sort((l,c)=>$l[l]-$l[c]),t.innerHTML=o.map(l=>_i(l,e.kind==="bus_out"?i.count(l):null,{cls:l===a?"on":"",attrs:` data-act="${r?"netfluid":"pick"}" data-id="${l}"`,one:!0})).join("")||`<span class="none">${r?"No fluids found yet: pump some water first.":"No items yet."}</span>`}updateMachine(){let e=this.sel,t=this.G;if(!e||!t.w.buildings.has(e)){this.close();return}let i=gt("#mstat");if(!i)return;let[s,r]=e.overvolt?["Overvoltage: refusing power","lp"]:Xl[e.status]||Xl.idle,a=e.kind==="battery"||e.kind==="transformer"||e.kind==="pipe"||e.kind==="tank"?"":`<span class="dark ${r}">${s}</span>`;if(Fn(e)){let o=Bi(e),l=Math.max(0,Math.min(1,e.energy/o));a+=`<div class="ebar${e.kind==="battery"?" bat":""}"><div style="width:${(l*100).toFixed(1)}%"></div></div><span>${De(e.energy)} / ${De(o)} EU</span>`}if(e.kind==="machine"&&e.rec&&(a+=`<span>${De(e.eutEff)} EU/t${e.tier>e.rec.tier?` <span class="muted">(overclocked ${2**(e.tier-e.rec.tier)}x faster)</span>`:""}</span>`),e.kind==="generator"&&(a+=`<span class="gen">+${De(Rt[e.tier])} EU/t while burning</span>`),e.kind==="bus_out"&&(a+=`<span>${e.item?Xe(Re[e.item].name):"No item chosen"}</span>`),e.kind==="transformer"&&(a+=`<span class="dark">${e.up?"Step-up":"Step-down"}: ${Zn(gr(e))} in, ${Zn(Rs(e))} out</span>`),this.set(i,a),(e.kind==="pipe"||e.kind==="tank")&&this.updateNet(e),Ee[e.type].multi&&this.updateStructure(e),e.buf){let o=Object.entries(e.buf).filter(([,u])=>u>0).map(([u,d])=>_i(u,d,{one:!0})).join("");this.set(gt("#mbuf"),o||'<div class="slot empty"></div>');let l={};for(let u of e.out)l[u]=(l[u]||0)+1;if(e.fout)for(let[u,d]of Object.entries(e.fout))d>0&&(l[u]=d);this.set(gt("#mout"),Object.entries(l).map(([u,d])=>_i(u,d)).join("")||'<div class="slot empty"></div>');let c=gt("#mfill");c&&(c.style.width=(e.rec?Math.min(1,e.prog/e.ticksEff)*44:0)+"px")}}updateNet(e){let t=gt("#mnet"),i=this.G.w;if(!t)return;i.ensureFluidNets();let s=e.net;if(!s)return this.set(t,"");let r=s.cap>0?Math.max(0,Math.min(1,s.amt/s.cap)):0,a=s.fluid?Re[s.fluid].color:"#d0d7de",o=e.kind==="tank"?4*As(e.tier):As(e.tier);this.set(t,`<div class="row" style="margin-top:8px">${s.fluid?_i(s.fluid,s.amt,{one:!0}):'<div class="slot empty"></div>'}<div style="flex:1"><div><b>${s.fluid?Xe(Re[s.fluid].name):"Empty"}</b> \xB7 ${De(s.amt)} / ${De(s.cap)} L</div><div class="ebar fl"><div style="width:${(r*100).toFixed(1)}%;background:${a}"></div></div><div class="muted">${s.members.length} pipes and tanks \xB7 this ${e.kind} moves ${De(o*qt)} L/s through each side</div></div></div>`)}updateStructure(e){let t=gt("#mebf"),i=this.G,s=i.w;if(!t)return;s.checkStructure(e);let r=jt.length-1;this.coilT==null&&(this.coilT=e.coils.length?Math.max(...e.coils.map(l=>l.tier)):Math.min(r,Math.max(1,i.tierFor("coil"))));let a=this.coilT,o='<div class="sec">Structure</div>';if(e.formed)o+=`<div class="row"><span class="g"><b>Formed</b></span><span>Heat <b>${vs(e.heat)}</b> from ${e.coils.length} ${Xe(Ee.coil.tierName(Math.min(...e.coils.map(l=>l.tier))))}s${e.coils.some(l=>l.tier!==e.coils[0].tier)?" (the coolest coil counts)":""}</span></div>`;else{let l=s.structureCost(e,a),c=Object.entries(l).some(([u,d])=>s.count(u)<d);o+=`<div class="red">${e.missing.length} of 26 blocks missing${e.wrong.length?`, ${e.wrong.length} in the way (shown in red)`:""}</div>`,o+='<p class="muted">The furnace fills the 3x3x3 space behind its front: casings on the bottom and top layers, a ring of 8 coils in the middle with the centre left empty. The outlines in the world show what is missing.</p>',e.missing.some(u=>u.part==="coil")&&(o+=`<div class="row"><span>Coils:</span><button class="btn small" data-act="coilt" data-id="-1"${a<=1?" disabled":""}>&lt;</button><b>${Xe(Ee.coil.tierName(a))}</b><span class="muted">${vs(jt[a].heat)}</span><button class="btn small" data-act="coilt" data-id="1"${a>=r?" disabled":""}>&gt;</button></div>`),o+=`<div class="row"><div class="cost">${Object.entries(l).map(([u,d])=>_i(u,d,{red:s.count(u)<d,one:!0})).join("")}</div><button class="btn${c||e.wrong.length?"":" on"}" data-act="buildstruct">Build missing blocks</button></div>`}this.set(t,o)}checkQuests(){let e=this.G.questsDone,t=_p(this.G.w,e);t.length&&this.toast(`<div><div class="tt">Quest${t.length>1?"s":""} complete!</div>${t.slice(0,3).map(i=>Xe(i.title)).join(", ")}${t.length>3?` and ${t.length-3} more`:""}</div>`,"quest"),this.panel==="quests"&&this.n%16===0&&this.openQuests(!0)}questGoals(e){return xa(this.G.w,e).parts.map(([t,i,s])=>`<span class="qg${t>=i?" ok":""}">${t}/${i} ${Xe(s)}</span>`).join("")}openQuests(e){let t=this.G.questsDone,i=ju(t),s=e&&this.el.panel.querySelector(".pb")?this.el.panel.querySelector(".pb").scrollTop:null,r=this.header("Quest book")+`<div class="pb"><p class="muted">${t.size} of ${Ju.length} quests done. Quests tick themselves off when your factory has delivered the items to the Hub (the starter kit does not count) or the buildings are placed. The next one is also shown under the Hub info on the left.</p>`;for(let a of gp){let o=Ju.filter(u=>u.tier===a),l=o.filter(u=>t.has(u.id)).length,c=i&&i.tier===a;r+=`<details class="qch"${c?" open":""}><summary>${Zn(a)} <span class="muted">${l}/${o.length}</span>${l===o.length?' <span class="g">\u2713</span>':""}</summary>`;for(let u of o){let d=t.has(u.id),h=d?1:xa(this.G.w,u).frac;r+=`<div class="quest${d?" done":""}${u===i?" next":""}"><div class="qt">${d?"\u2713 ":u===i?"\u279C ":""}${Xe(u.title)}</div><div class="qx">${Xe(u.text)}</div>`+(d?"":`<div class="qgs">${this.questGoals(u)}</div><div class="qbar"><i style="width:${Math.round(h*100)}%"></i></div>`)+"</div>"}r+="</details>"}this.el.panel.innerHTML=r+"</div>",s!=null&&(this.el.panel.querySelector(".pb").scrollTop=s)}openGuide(){let e=_h.map((i,s)=>`<div class="sec">${s+1}. ${My[s]||""}</div><p>${i}</p>`).join(""),t=tt.map((i,s)=>`<tr><td>${Zn(s)}</td><td>${De(Rt[s])} V</td><td class="muted">${Xe(Ee[[...Object.keys(Ee)].find(r=>Ee[r].kind==="generator"&&Ee[r].minTier===s)]?.name||"")}</td></tr>`).join("");this.el.panel.innerHTML=this.header("Guide")+`<div class="pb">
      <p><b>Build a factory that climbs the voltage tiers from ULV to MAX.</b> The Hub in the middle is your storage: belt items into it, and every building you place is paid for from it. You start with a kit of ULV machines.</p>
      <div class="sec">Layers</div><p>The world has ${Ut} layers. Layer 1 is the ground, where drills mine deposits. Use <b>Tab</b> (<b>Shift+Tab</b> goes down) or the buttons on the left to build on layers 2 to ${Ut} above it. <b>Lifts</b> carry items up or down one layer, and <b>cables</b> and <b>pipes</b> connect to whatever is directly above and below them, so you can run power and fluids on another layer. The layers below the one you are on show through frosted floors, and fade more the deeper they are.</p>
      <div class="sec">2D view</div><p>If the 3D view is hard to follow, press <b>V</b> (or the <b>2D view</b> button on the left) to look straight down at the current layer, with north always up. Everything works the same; press V again to go back to 3D. Lifts show a dot on top if they go up and a cross if they go down.</p>
      <div class="sec">Fluids</div><p>Water, oil, gases and plasma are fluids, counted in litres. They never ride belts: <b>Pumps</b> on water or oil deposits fill the <b>Pipes</b> they touch, pipes carry them to machines, and <b>Tanks</b> store them. A joined group of pipes and tanks holds one fluid, and a pipe that would mix two fluids cannot be placed. Pipes touching the Hub fill its storage; an <b>Export Bus</b> set to a fluid puts it back into the pipes around it.</p>
      <div class="sec">Electric Blast Furnace</div><p>A multiblock: its controller has a 3x3x3 structure behind it, with 18 <b>Heat-Proof Casings</b> and a ring of 8 <b>Heating Coils</b>. Its heat is that of its coolest coil, and each recipe needs a minimum heat. Every 900 K above that makes it 10% faster. Click the controller to see the structure and build what is missing in one go.</p>
      <div class="sec">Power</div><p>Generators feed cables, and cables feed every machine they touch. A network runs at the voltage of its best generator. A cable or machine with a lower tier than that voltage <b>burns or explodes</b> (you can turn this off in Settings), so use <b>Transformers</b> to step power down, and <b>Battery Buffers</b> to store it. Higher-tier machines run lower-tier recipes faster (overclocking) but use more power.</p>
      ${e}
      <div class="sec">Controls</div><div class="keys2">${wy.map(([i,s])=>`<div><kbd>${i}</kbd> ${s}</div>`).join("")}</div>
      <div class="sec">Voltage tiers</div><table class="vt">${t}</table>
    </div>`}openSettings(){let e=this.G,t=e.w;this.el.panel.innerHTML=this.header("Settings")+`<div class="pb">
      <div class="sec">Gameplay</div>
      <div class="row"><button class="btn${t.settings.hazards?" on":""}" data-act="hazards">Overvoltage explosions: ${t.settings.hazards?"ON":"OFF"}</button></div>
      <p class="muted">ON follows GregTech rules: a cable carrying a higher voltage than its tier burns, and a machine fed a higher voltage than its tier explodes. OFF: they only refuse the power.</p>
      <div class="sec">Sound and graphics</div><div class="row"><button class="btn${e.sound?" on":""}" data-act="sound">Sound: ${e.sound?"ON":"OFF"}</button><button class="btn${e.shadows?" on":""}" data-act="shadows">Shadows: ${e.shadows?"ON":"OFF"}</button></div>
      <p class="muted">Turn shadows off if the game runs slowly.</p>
      <div class="sec">Saves</div><p class="muted">The game saves in this browser every 15 seconds and when you leave.</p>
      <div class="row"><button class="btn" data-act="save">Save now</button><button class="btn" data-act="export">Export save file</button><button class="btn" data-act="import">Import save file</button><input type="file" id="impfile" accept=".json,application/json" class="hidden"></div>
      <div class="sec">World</div><div class="row"><button class="btn red" data-act="new">Start a new world</button></div>
    </div>`,gt("#impfile").addEventListener("change",i=>{let s=i.target.files[0];s&&s.text().then(r=>e.importSave(r))})}onPanelInput(e){let t=e.target.dataset.search;if(!t)return;let i=e.target.value.trim().toLowerCase();t==="storage"?(this.stq=i,this.renderStorageGrid()):t==="codex"?(this.cxq=i,this.renderCodexGrid()):t==="recipes"?(this.rq=i,this.renderRecipes()):t==="picker"&&(this.pq=i,this.renderPicker())}onPanelClick(e){let t=this.G,i=e.target;if(i.closest("[data-close]"))return this.close();let s=i.closest("[data-act]");if(s)return this.action(s.dataset.act,s.dataset.id);let r=i.closest("[data-cx]");if(r)return this.selectCodex(r.dataset.item);let a=i.closest("[data-pickb]");if(a){t.selectTool(a.dataset.bld,+a.dataset.tier),this.close();return}let o=i.closest("[data-item]");if(o){this.panel==="codex"?this.selectCodex(o.dataset.item):this.open("codex",o.dataset.item);return}let l=i.closest("[data-bld]");l&&this.panel==="codex"&&(t.selectTool(l.dataset.bld,+l.dataset.tier),this.close())}action(e,t){let i=this.sel,s=this.G,r=s.w;switch(e){case"netfluid":r.setNetFluid(i,t),this.renderPicker(),this.updateMachine();break;case"netempty":r.setNetFluid(i,null),this.renderPicker(),this.updateMachine();break;case"coilt":this.coilT=Math.max(1,Math.min(jt.length-1,(this.coilT||1)+ +t)),this.updateMachine();break;case"buildstruct":{let a=r.buildStructure(i,this.coilT||1);a.ok?a.placed&&(s.r.poof(i.x,i.y,i.z+1),this.toast(`Built ${a.placed} blocks. The furnace is ${i.formed?`formed at ${vs(i.heat)}`:"still incomplete"}.`)):a.missing?this.toast(`<div><div class="tt">Missing materials</div>${a.missing.map(([o,l])=>`${vp(o,l)} \xD7 ${Xe(Re[o].name)}`).join(", ")}</div>`,"bad"):this.toast(Xe(a.reason),"bad"),this.updateMachine(),this.renderRecipes();break}case"lock":{let a=t===""||t==null?null:+t;if(i.lock!==a&&(i.lock=a,a!=null)){let o=oi[a];for(let l of Object.keys(i.buf))!o.i[l]&&!(o.c&&o.c[l])&&(r.give(l,i.buf[l]),delete i.buf[l])}this.renderRecipes(),this.updateMachine();break}case"pick":i.item=t,this.renderPicker(),this.updateMachine();break;case"clearpick":i.item=null,this.renderPicker(),this.updateMachine();break;case"trmode":i.up=!i.up,r.changed(i),this.openMachine(i);break;case"pickup":s.removeBuilding(i),this.close();break;case"hazards":r.settings.hazards=!r.settings.hazards,this.openSettings();break;case"sound":s.sound=!s.sound,this.openSettings();break;case"shadows":s.setShadows(!s.shadows),this.openSettings();break;case"save":this.toast(s.save()?"Game saved.":"Could not save (storage blocked?)");break;case"export":s.exportSave();break;case"import":gt("#impfile").click();break;case"new":confirm("Start a new world? Your current factory will be lost.")&&(s.newGame(),this.close());break}}},ih=[243,245,248],eh={};function Ty(n){if(eh[n])return eh[n];let e=Re[n],t=wt(e.color),i;switch(e.tex){case"water":i=[176,208,244];break;case"oil":i=[120,110,136];break;case"sand":i=[232,220,184];break;case"log":i=[176,206,160];break;default:i=Ct(t,ih,.45)}return eh[n]=i}function Ey(n,e){let t;switch(n.kind){case"hub":t=[31,35,40];break;case"belt":t=[140,150,164];break;case"lift":t=[9,105,218];break;case"cable":t=Fe(wt(Nt[n.tier]),.85);break;case"pipe":case"tank":{let i=n.net?n.net.fluid:n.fl;t=i?wt(Re[i].color):[150,156,168];break}case"coil":t=[232,140,60];break;case"casing":t=[172,178,190];break;case"splitter":case"filter":case"trash":t=[110,119,132];break;default:t=Ct(wt(Nt[n.tier]),[70,78,90],.45)}return e?Ct(t,ih,.55):t}var Ep="gregfactory3d_v2",Ay=new Set(["machine","generator","drill","pump","filter","bus_out","bus_in","transformer","battery","pipe","tank"]),L=window.GF={w:null,r:null,ui:null,tool:null,cat:"logistics",tierOf:{},sound:!0,shadows:!0,view2d:!1,lastDir:0,hover:null,paused:!1};L.tierFor=n=>{let[e,t]=Ii(n);return Math.max(e,Math.min(t,L.tierOf[n]??e))};L.questsDone=new Set;L.maxTier=()=>{let n=0;for(let e=0;e<Un;e++)L.w.seen.has(fn[e])&&(n=e);return n};L.topTier=n=>{let[e,t]=Ii(n);return Math.min(t,Math.max(e,L.maxTier()+1))};L.unlocked=(n,e)=>!Ta(n)&&Ee[n].kind!=="generator"?!0:e<=L.maxTier()+1;L.afford=(n,e)=>{let t=1/0;for(let[i,s]of Object.entries(vi(n,e)))t=Math.min(t,Math.floor(L.w.count(i)/s));return t};L.selectTool=(n,e)=>{if(L.tool&&L.tool.type===n&&e===void 0)L.tool=null;else{e!==void 0&&(L.tierOf[n]=e),L.tool={type:n,tier:L.tierFor(n),dir:L.tool?L.tool.dir:L.lastDir};let t=nn.find(i=>i.types.includes(n));t&&(L.cat=t.id)}L.ui.renderAll()};L.setTier=n=>{if(!L.tool)return;let[e]=Ii(L.tool.type);L.tierOf[L.tool.type]=Math.max(e,Math.min(L.topTier(L.tool.type),n)),L.tool.tier=L.tierFor(L.tool.type),L.ui.renderAll()};L.setCat=n=>{L.cat=n,L.ui.renderAll()};L.setLayer=n=>{L.r.setLayer(n),L.ui.renderLayers(),L.ui.renderToolInfo()};L.setShadows=n=>{L.shadows=!!n,L.r.setShadows(L.shadows)};L.setView2D=n=>{L.view2d=!!n,L.r.setView2D(L.view2d),L.ui&&L.ui.renderLayers()};L.removeBuilding=n=>{!n||n.kind==="hub"||!L.w.buildings.has(n)||(L.w.remove(n,{refund:!0}),L.r.poof(n.x,n.y,n.z),dr("remove"),L.ui.sel===n&&L.ui.close())};L.save=()=>{try{return localStorage.setItem(Ep,L.w.serialize({cam:L.r.cam,layer:L.r.layer,tierOf:L.tierOf,sound:L.sound,shadows:L.shadows,cat:L.cat,view2d:L.view2d,quests:[...L.questsDone]})),!0}catch(n){return console.warn("save failed",n),!1}};function Ap(n){n.cam&&Object.assign(L.r.cam,n.cam),L.r.setLayer(n.layer||0),L.tierOf=n.tierOf||{},n.sound!=null&&(L.sound=n.sound),n.shadows!=null&&L.setShadows(n.shadows),n.view2d!=null&&L.setView2D(n.view2d),L.questsDone=new Set(n.quests||[]),n.cat&&nn.some(e=>e.id===n.cat)&&(L.cat=n.cat)}function Zl(n){L.w=n,L.r.setWorld(n),L.tool=null}L.newGame=()=>{let n=new es(Math.random()*2147483648|0);n.events.length=0,Zl(n),Object.assign(L.r.cam,{x:2,z:2,yaw:0,pitch:.98,dist:26}),L.r.setLayer(0),L.save(),L.ui.renderAll()};L.importSave=n=>{try{let{world:e,extra:t}=es.deserialize(n);Zl(e),Ap(t),L.ui.close(),L.ui.renderAll(),L.ui.toast("Save imported."),L.save()}catch(e){L.ui.toast("Could not import that file: "+Xe(e.message),"bad")}};L.exportSave=()=>{let n=new Blob([L.w.serialize({cam:L.r.cam,layer:L.r.layer,tierOf:L.tierOf})],{type:"application/json"}),e=document.createElement("a");e.href=URL.createObjectURL(n),e.download="gregfactory-save.json",document.body.appendChild(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(e.href),2e3)};var Ei=null;function dr(n){if(L.sound)try{Ei=Ei||new(window.AudioContext||window.webkitAudioContext),Ei.state==="suspended"&&Ei.resume();let e=Ei.currentTime,t=Ei.createGain();if(t.connect(Ei.destination),n==="boom"){let c=Ei.sampleRate*.9,u=Ei.createBuffer(1,c,Ei.sampleRate),d=u.getChannelData(0);for(let g=0;g<c;g++)d[g]=(Math.random()*2-1)*(1-g/c)**2.5;let h=Ei.createBufferSource(),f=Ei.createBiquadFilter();f.type="lowpass",f.frequency.value=700,h.buffer=u,h.connect(f),f.connect(t),t.gain.value=.5,h.start(e);return}let i=Ei.createOscillator(),[s,r,a,o,l]={place:["triangle",420,260,.12,.07],remove:["triangle",220,120,.12,.08],rotate:["square",660,660,.03,.04],deny:["square",150,110,.05,.12]}[n]||["sine",440,440,.05,.05];i.type=s,i.frequency.setValueAtTime(r,e),i.frequency.exponentialRampToValueAtTime(a,e+l),t.gain.setValueAtTime(o,e),t.gain.exponentialRampToValueAtTime(8e-4,e+l),i.connect(t),i.start(e),i.stop(e+l+.02)}catch{}}var it={mx:0,my:0,over:!1,drag:null,keys:new Set,tipT:0,tipCell:null};function Rp(n,e,t){let{x:i,y:s}=n,r=0;for(;(i!==e.x||s!==e.y)&&r++<400;){let a=e.x-i,o=e.y-s,[l,c]=Math.abs(a)>=Math.abs(o)?[Math.sign(a),0]:[0,Math.sign(o)],u=Ni.findIndex(d=>d[0]===l&&d[1]===c);t(i,s,u,i+l,s+c),i+=l,s+=c}}function Mp(n,e,t,i){let s=L.tool,r=L.r.layer,a=L.w.canPlace(s.type,s.tier,n,e,r,t);if(!a.ok){!i.warned&&a.reason!=="Space occupied"&&(i.warned=!0,dr("deny"),a.missing?L.ui.toast(`<div><div class="tt">Missing materials</div>${a.missing.map(([l,c])=>`${c} \xD7 ${Xe(Re[l].name)}`).join(", ")}</div>`,"bad"):L.ui.toast(Xe(a.reason),"bad",2500));return}L.w.place(s.type,s.tier,n,e,r,t)&&!a.rotateOnly&&(L.r.poof(n,e,r),dr("place"))}function wp(n){let e=it.drag,t=L.tool;if(!t)return;if(!e.last){Mp(n.x,n.y,t.dir,e),e.last=n;return}let i=Ee[t.type].kind==="belt";Rp(e.last,n,(s,r,a,o,l)=>{if(i){t.dir=a,L.lastDir=a;let c=L.w.get(s,r,L.r.layer);c&&c.kind==="belt"&&c.dir!==a&&(c.dir=a,L.w.changed(c))}Mp(o,l,t.dir,e)}),e.last=n,i&&L.ui.renderToolInfo()}function Kl(n,e){let t=L.w.get(n,e,L.r.layer);t&&L.removeBuilding(t)}function Ry(n){if(L.tool){L.tool.dir=(L.tool.dir+n)%4,L.lastDir=L.tool.dir,L.ui.renderToolInfo(),dr("rotate");return}let e=L.hover,t=e&&L.w.get(e.x,e.y,L.r.layer);t&&t.kind!=="hub"&&(t.dir=(t.dir+n)%4,L.w.changed(t),dr("rotate"))}function Cy(){let n=L.hover,e=n&&L.w.get(n.x,n.y,L.r.layer);if(!e||e.kind==="hub"){L.tool=null,L.ui.renderAll();return}L.tierOf[e.type]=e.tier,L.tool={type:e.type,tier:L.tierFor(e.type),dir:e.dir},L.lastDir=e.dir;let t=nn.find(i=>i.types.includes(e.type));t&&(L.cat=t.id),L.ui.renderAll()}function Oy(n,e){let t=L.r.pick(n,e);if(!t)return;let i=L.w.get(t.x,t.y,L.r.layer);i&&(i.kind==="hub"?L.ui.open("storage"):Ay.has(i.kind)?L.ui.open("machine",i):(i.kind==="coil"||i.kind==="casing")&&(i.owner&&L.w.buildings.has(i.owner)?L.ui.open("machine",i.owner):L.ui.toast("This block is not part of an Electric Blast Furnace yet.")))}function Ly(n){n.addEventListener("contextmenu",t=>t.preventDefault()),n.addEventListener("pointerdown",t=>{n.focus({preventScroll:!0}),document.activeElement&&document.activeElement.tagName==="INPUT"&&document.activeElement.blur();try{n.setPointerCapture(t.pointerId)}catch{}if(it.mx=t.clientX,it.my=t.clientY,it.over=!0,t.button===1||t.button===0&&t.altKey){it.drag={mode:"orbit"},t.preventDefault();return}let i=L.r.pick(t.clientX,t.clientY);if(t.button===2){it.drag={mode:"delete",last:i},i&&Kl(i.x,i.y);return}t.button===0&&(L.tool?(it.drag={mode:"place",last:null,warned:!1},i&&wp(i)):it.drag={mode:"pan",sx:t.clientX,sy:t.clientY})}),n.addEventListener("pointermove",t=>{let i=t.clientX-it.mx,s=t.clientY-it.my;it.mx=t.clientX,it.my=t.clientY,it.over=!0;let r=it.drag;if(r)if(r.mode==="orbit")L.r.orbit(-i*.008,s*.006);else if(r.mode==="pan")L.r.panPixels(i,s);else{let a=L.r.pick(t.clientX,t.clientY);if(!a)return;if(r.mode==="place")wp(a);else if(r.mode==="delete"){if(!r.last){Kl(a.x,a.y),r.last=a;return}Rp(r.last,a,(o,l,c,u,d)=>Kl(u,d)),r.last=a}}});let e=t=>{let i=it.drag;it.drag=null,i&&i.mode==="pan"&&Math.hypot(t.clientX-i.sx,t.clientY-i.sy)<6&&Oy(t.clientX,t.clientY)};n.addEventListener("pointerup",e),n.addEventListener("pointercancel",()=>{it.drag=null}),n.addEventListener("pointerleave",()=>{it.drag||(it.over=!1)}),n.addEventListener("wheel",t=>{t.preventDefault(),L.r.zoom(Math.exp(Math.sign(t.deltaY)*Math.min(1,Math.abs(t.deltaY)/100)*.15))},{passive:!1}),window.addEventListener("keydown",t=>{if(t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="TEXTAREA")){t.key==="Escape"&&t.target.blur();return}if(t.ctrlKey||t.metaKey){t.code==="KeyS"&&(t.preventDefault(),L.ui.toast(L.save()?"Game saved.":"Could not save."));return}it.keys.add(t.code);let i=t.code;if(i==="Tab"){t.preventDefault(),L.setLayer((L.r.layer+(t.shiftKey?Ut-1:1))%Ut);return}if(i==="PageUp")return L.setLayer(L.r.layer+1);if(i==="PageDown")return L.setLayer(L.r.layer-1);if(/^Digit\d$/.test(i)){let s=+i[5];if(t.shiftKey){let r=nn[s-1];r&&L.setCat(r.id)}else{let r=nn.find(o=>o.id===L.cat),a=r.types[(s+9)%10];a&&L.selectTool(a)}return}switch(i){case"KeyR":Ry(t.shiftKey?3:1);break;case"KeyQ":Cy();break;case"BracketLeft":L.tool&&L.setTier(L.tool.tier-1);break;case"BracketRight":L.tool&&L.setTier(L.tool.tier+1);break;case"KeyE":case"KeyI":L.ui.toggle("storage");break;case"KeyC":L.ui.toggle("codex");break;case"KeyG":L.ui.toggle("guide");break;case"KeyJ":L.ui.toggle("quests");break;case"KeyH":Object.assign(L.r.cam,{x:0,z:2});break;case"KeyV":L.setView2D(!L.view2d);break;case"Delete":case"KeyX":L.hover&&Kl(L.hover.x,L.hover.y);break;case"Escape":L.ui.panel?L.ui.close():L.tool&&(L.tool=null,L.ui.renderAll());break}}),window.addEventListener("keyup",t=>it.keys.delete(t.code)),window.addEventListener("blur",()=>{it.keys.clear(),it.drag=null})}function Py(n){let e=it.keys,t=0,i=0;if((e.has("KeyW")||e.has("ArrowUp"))&&(i-=1),(e.has("KeyS")||e.has("ArrowDown"))&&(i+=1),(e.has("KeyA")||e.has("ArrowLeft"))&&(t-=1),(e.has("KeyD")||e.has("ArrowRight"))&&(t+=1),t||i){let s=(L.r.cam.dist*.9+6)*n*(e.has("ShiftLeft")||e.has("ShiftRight")?2.5:1);L.r.pan(t*s,i*s)}}function Iy(n){let e=it.drag,t=it.over&&(!e||e.mode==="place"||e.mode==="delete")?L.r.pick(it.mx,it.my):null;L.hover=t;let i=L.tool,s="";if(i&&t&&(!e||e.mode==="place")){let o=L.w.canPlace(i.type,i.tier,t.x,t.y,L.r.layer,i.dir);L.r.setGhost(i,t,o.ok),L.r.setHover(null),o.ok||(s=`<div class="red">${Xe(o.reason)}</div>`)}else L.r.setGhost(null),L.r.setHover(t,e&&e.mode==="delete"?"delete":t?"select":null);let r=null;if(i&&Ee[i.type].multi&&t&&(!e||e.mode==="place"))r={x:t.x,y:t.y,z:L.r.layer,dir:i.dir};else if(L.ui.panel==="machine"&&L.ui.sel&&Ee[L.ui.sel.type].multi)r=L.ui.sel;else if(!i&&t){let o=L.w.get(t.x,t.y,L.r.layer);o&&Ee[o.type].multi?r=o:o&&o.owner&&(r=o.owner)}if(L.r.setStructure(r?L.r.structureCells(r):null),!(t&&it.tipCell&&t.x===it.tipCell.x&&t.y===it.tipCell.y)||n-it.tipT>150){it.tipT=n,it.tipCell=t;let o=t&&(!e||e.mode==="place")?(L.ui.worldTip(t.x,t.y)||"")+s:"";L.ui.setWorldTip(o||null)}}function Dy(){let n=L.w.events;if(!n.length)return;let e=[],t=[];for(let i of n)i.type==="seen"?e.push(i.item):(i.type==="explode"||i.type==="burn")&&(L.r.explode(i.x,i.y,i.z,i.type),t.push(i));if(n.length=0,e.length&&L.ui.toastItems(e),t.length){dr("boom");let i=t.length;L.ui.toast(`<div><div class="tt red">${t.some(s=>s.type==="explode")?"Explosion!":"Cable burned!"}</div>${Xe(t[0].msg)}${i>1?` (+${i-1} more)`:""}<div class="muted">Use a cable and machines rated for the voltage, or a Transformer. Hazards can be turned off in Settings.</div></div>`,"bad",7e3)}}function Tp(){let n=document.getElementById("view");try{L.r=new Vl(n)}catch(a){document.getElementById("err").classList.remove("hidden"),document.getElementById("err").textContent="Could not start WebGL: "+a.message;return}let e=null;try{let a=localStorage.getItem(Ep);a&&(e=es.deserialize(a))}catch(a){console.warn("could not load save",a)}if(e)Zl(e.world),Ap(e.extra);else{let a=new es(Math.random()*2147483648|0);a.events.length=0,Zl(a),Object.assign(L.r.cam,{x:2,z:2})}L.ui=new ql(L),Ly(n);let t=()=>L.r.resize();window.addEventListener("resize",t),t(),e||L.ui.open("guide"),setInterval(L.save,15e3),window.addEventListener("beforeunload",L.save),document.addEventListener("visibilitychange",()=>{document.hidden&&L.save()});let i=performance.now(),s=0,r=a=>{requestAnimationFrame(r);let o=Math.min(.25,Math.max(0,(a-i)/1e3));if(i=a,!L.paused){s+=o;let l=0;for(;s>=1/qt&&l<10;)Ih(L.w),s-=1/qt,l++;l===10&&(s=0)}Dy(),Py(o),Iy(a),L.r.render(Math.min(1,s*qt),o,!!L.tool)};requestAnimationFrame(r)}window.addEventListener("error",n=>{let e=document.getElementById("err");e&&(e.classList.remove("hidden"),e.textContent="Error: "+(n.message||n.error))});document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Tp):Tp();})();
/*! Bundled license information:

three/build/three.core.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
