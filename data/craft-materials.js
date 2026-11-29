/* Mirror of craft-materials.json so this page opens without a server. */
const CRAFT_MATERIALS = [
  {
    "id": "wood",
    "name": "Wood",
    "type": "raw",
    "seasons": ["all"],
    "source": "Chop trees, stumps, or twigs, or buy at Robin's Carpenter's Shop (10g Year 1, 50g Year 2+). Any time."
  },
  {
    "id": "hardwood",
    "name": "Hardwood",
    "type": "raw",
    "seasons": ["all"],
    "source": "Chop large stumps and logs (6 stumps respawn daily in the Secret Woods), or chop Mahogany trees. Any time."
  },
  {
    "id": "stone",
    "name": "Stone",
    "type": "raw",
    "seasons": ["all"],
    "source": "Mine rocks anywhere, or buy at Robin's Carpenter's Shop (20g Year 1, 100g Year 2+). Any time."
  },
  {
    "id": "clay",
    "name": "Clay",
    "type": "raw",
    "seasons": ["all"],
    "source": "Hoe dirt or artifact spots, till dirt in the Mines, or mine clay nodes at the Ginger Island dig site. Any time."
  },
  {
    "id": "fiber",
    "name": "Fiber",
    "type": "raw",
    "seasons": ["all"],
    "source": "Scythe weeds (Mines 1–29/81–109, Mutant Bug Lair, Cindersap Forest) or grow Fiber Seeds. Any time."
  },
  {
    "id": "sap",
    "name": "Sap",
    "type": "raw",
    "seasons": ["all"],
    "source": "Chop trees, or collect drops from Slimes in the Mines. Any time."
  },
  {
    "id": "moss",
    "name": "Moss",
    "type": "raw",
    "seasons": ["spring", "summer", "fall"],
    "source": "Scythe mossy wild trees (abundant during Green Rain in summer). Grows in spring, summer, and fall."
  },
  {
    "id": "coal",
    "name": "Coal",
    "type": "raw",
    "seasons": ["all"],
    "source": "Mine rocks, Dust Sprites (Mines 41–79), Charcoal Kiln (10 Wood), or buy at Clint's (150g Year 1, 250g Year 2+). Any time."
  },
  {
    "id": "copper-ore",
    "name": "Copper Ore",
    "type": "metal",
    "seasons": ["all"],
    "source": "Mines floors 1–39, Volcano Dungeon, or buy at Clint's Blacksmith (75g Year 1, 150g Year 2+). Any time."
  },
  {
    "id": "iron-ore",
    "name": "Iron Ore",
    "type": "metal",
    "seasons": ["all"],
    "source": "Mines floors 41–79, Skull Cavern, or buy at Clint's Blacksmith (150g Year 1, 250g Year 2+). Any time."
  },
  {
    "id": "gold-ore",
    "name": "Gold Ore",
    "type": "metal",
    "seasons": ["all"],
    "source": "Mines floors 81–119, Skull Cavern, Quarry, or buy at Clint's Blacksmith (400g Year 1, 750g Year 2+). Any time."
  },
  {
    "id": "iridium-ore",
    "name": "Iridium Ore",
    "type": "metal",
    "seasons": ["all"],
    "source": "Skull Cavern, Volcano Dungeon, Quarry mystic stones, or Statue of Perfection. Any time."
  },
  {
    "id": "radioactive-ore",
    "name": "Radioactive Ore",
    "type": "metal",
    "seasons": ["all"],
    "source": "Mines or Skull Cavern while Danger in the Deep or Shrine of Challenge is active. Any time."
  },
  {
    "id": "copper-bar",
    "name": "Copper Bar",
    "type": "metal",
    "seasons": ["all"],
    "source": "Smelt 5 Copper Ore + 1 Coal in a Furnace (30 in-game minutes). Any time."
  },
  {
    "id": "iron-bar",
    "name": "Iron Bar",
    "type": "metal",
    "seasons": ["all"],
    "source": "Smelt 5 Iron Ore + 1 Coal in a Furnace (2 hours), or craft Transmute (Fe) from 3 Copper Bars. Any time."
  },
  {
    "id": "gold-bar",
    "name": "Gold Bar",
    "type": "metal",
    "seasons": ["all"],
    "source": "Smelt 5 Gold Ore + 1 Coal in a Furnace (5 hours), or craft Transmute (Au) from 2 Iron Bars. Any time."
  },
  {
    "id": "iridium-bar",
    "name": "Iridium Bar",
    "type": "metal",
    "seasons": ["all"],
    "source": "Smelt 5 Iridium Ore + 1 Coal in a Furnace (8 hours), or rare drop from Purple Slimes / Shadow Brutes. Any time."
  },
  {
    "id": "radioactive-bar",
    "name": "Radioactive Bar",
    "type": "metal",
    "seasons": ["all"],
    "source": "Smelt 5 Radioactive Ore + 1 Coal in a Furnace (9 hours). Any time."
  },
  {
    "id": "refined-quartz",
    "name": "Refined Quartz",
    "type": "metal",
    "seasons": ["all"],
    "source": "Smelt Quartz (1) or Fire Quartz (3) in a Furnace, or recycle Broken Glasses / Broken CD. Any time."
  },
  {
    "id": "slime",
    "name": "Slime",
    "type": "monster",
    "seasons": ["all"],
    "source": "Drops from Slimes in the Mines, Secret Woods, Skull Cavern, or Slime Hutch. Krobus sells 50 on Mondays. Any time."
  },
  {
    "id": "bat-wing",
    "name": "Bat Wing",
    "type": "monster",
    "seasons": ["all"],
    "source": "Drops from Bats in the Mines and Skull Cavern. Krobus sells 10 on Sundays. Any time."
  },
  {
    "id": "bug-meat",
    "name": "Bug Meat",
    "type": "monster",
    "seasons": ["all"],
    "source": "Drops from Bugs, Grubs, and Cave Flies in Mines floors 1–29 and the Mutant Bug Lair. Any time."
  },
  {
    "id": "solar-essence",
    "name": "Solar Essence",
    "type": "monster",
    "seasons": ["all"],
    "source": "Drops from Ghosts, Metal Heads, Squid Kids, and Mummies, or buy 10 daily from Krobus (80g). Any time."
  },
  {
    "id": "void-essence",
    "name": "Void Essence",
    "type": "monster",
    "seasons": ["all"],
    "source": "Drops from Shadow Brutes, Shadow Shamans, and Serpents, or buy 10 daily from Krobus (100g). Any time."
  },
  {
    "id": "bone-fragment",
    "name": "Bone Fragment",
    "type": "monster",
    "seasons": ["all"],
    "source": "Drops from Skeletons (Mines 71–79) and Bone Nodes at the Ginger Island dig site. Any time."
  },
  {
    "id": "earth-crystal",
    "name": "Earth Crystal",
    "type": "gem",
    "seasons": ["all"],
    "source": "Forage in Mines floors 1–39, Geodes, Omni Geodes, or drops from Duggies. Any time."
  },
  {
    "id": "fire-quartz",
    "name": "Fire Quartz",
    "type": "gem",
    "seasons": ["all"],
    "source": "Forage in Mines floors 81–119, Magma Geodes, Omni Geodes, or Dust Sprites. Any time."
  },
  {
    "id": "frozen-tear",
    "name": "Frozen Tear",
    "type": "gem",
    "seasons": ["all"],
    "source": "Forage in Mines floors 41–79, Frozen Geodes, Omni Geodes, or Dust Sprites. Any time."
  },
  {
    "id": "aquamarine",
    "name": "Aquamarine",
    "type": "gem",
    "seasons": ["all"],
    "source": "Aquamarine Nodes (Mines 41+), Gem Nodes, Fishing Chests, or replicate in a Crystalarium. Any time."
  },
  {
    "id": "diamond",
    "name": "Diamond",
    "type": "gem",
    "seasons": ["all"],
    "source": "Diamond Nodes (Mines 50+), Gem Nodes, Panning, Fishing Chests, or replicate in a Crystalarium. Any time."
  },
  {
    "id": "marble",
    "name": "Marble",
    "type": "gem",
    "seasons": ["all"],
    "source": "Crack Frozen Geodes or Omni Geodes at Clint's Blacksmith or in a Geode Crusher. Any time."
  },
  {
    "id": "prismatic-shard",
    "name": "Prismatic Shard",
    "type": "gem",
    "seasons": ["all"],
    "source": "Iridium Nodes (Skull Cavern), Mystic Stones, Omni Geodes, Volcano Dungeon floor 10 chest, or rare monster drop after reaching Mine floor 120. Any time."
  },
  {
    "id": "cinder-shard",
    "name": "Cinder Shard",
    "type": "gem",
    "seasons": ["all"],
    "source": "Mine Cinder Shard nodes or defeat monsters in the Volcano Dungeon on Ginger Island, or from a Stingray Fish Pond. Any time."
  },
  {
    "id": "dwarf-gadget",
    "name": "Dwarf Gadget",
    "type": "gem",
    "seasons": ["all"],
    "source": "Magma Geodes, Omni Geodes, or till dirt in Mines floors 41–79. Any time."
  },
  {
    "id": "acorn",
    "name": "Acorn",
    "type": "tree",
    "seasons": ["all"],
    "source": "Chop or shake Oak trees, or dig seeds buried around them. Any time."
  },
  {
    "id": "maple-seed",
    "name": "Maple Seed",
    "type": "tree",
    "seasons": ["all"],
    "source": "Chop or shake Maple trees, or dig seeds buried around them. Any time."
  },
  {
    "id": "pine-cone",
    "name": "Pine Cone",
    "type": "tree",
    "seasons": ["all"],
    "source": "Chop or shake Pine trees, or dig seeds buried around them. Any time."
  },
  {
    "id": "mahogany-seed",
    "name": "Mahogany Seed",
    "type": "tree",
    "seasons": ["all"],
    "source": "Chop large stumps/logs in the Secret Woods, shake/chop Mahogany trees, or defeat Secret Woods Slimes. Any time."
  },
  {
    "id": "maple-syrup",
    "name": "Maple Syrup",
    "type": "tree",
    "seasons": ["all"],
    "source": "Tap a Maple tree (9 days; 4 days with Heavy Tapper). Any time."
  },
  {
    "id": "oak-resin",
    "name": "Oak Resin",
    "type": "tree",
    "seasons": ["all"],
    "source": "Tap an Oak tree (7 days; 3 days with Heavy Tapper). Any time."
  },
  {
    "id": "pine-tar",
    "name": "Pine Tar",
    "type": "tree",
    "seasons": ["all"],
    "source": "Tap a Pine tree (5 days; 2 days with Heavy Tapper). Any time."
  },
  {
    "id": "mystic-syrup",
    "name": "Mystic Syrup",
    "type": "tree",
    "seasons": ["all"],
    "source": "Tap a Mystic Tree (7 days; 3 days with Heavy Tapper). Plant a Mystic Tree Seed from Foraging Mastery. Any time."
  },
  {
    "id": "wild-horseradish",
    "name": "Wild Horseradish",
    "type": "forage",
    "seasons": ["spring"],
    "source": "Forage across Stardew Valley in spring, or grow Spring Seeds."
  },
  {
    "id": "daffodil",
    "name": "Daffodil",
    "type": "forage",
    "seasons": ["spring"],
    "source": "Forage across Stardew Valley in spring, grow Spring Seeds, or buy at the Flower Dance (50g)."
  },
  {
    "id": "leek",
    "name": "Leek",
    "type": "forage",
    "seasons": ["spring"],
    "source": "Forage across Stardew Valley in spring, or grow Spring Seeds."
  },
  {
    "id": "dandelion",
    "name": "Dandelion",
    "type": "forage",
    "seasons": ["spring"],
    "source": "Forage across Stardew Valley in spring, grow Spring Seeds, or buy at the Flower Dance (50g)."
  },
  {
    "id": "spice-berry",
    "name": "Spice Berry",
    "type": "forage",
    "seasons": ["summer"],
    "source": "Forage across Stardew Valley in summer, grow Summer Seeds, or from the Farm Fruit Bat Cave."
  },
  {
    "id": "grape",
    "name": "Grape",
    "type": "forage",
    "seasons": ["summer", "fall"],
    "source": "Forage in summer (or grow Summer Seeds), or grow Grape Starter trellis crops in fall."
  },
  {
    "id": "sweet-pea",
    "name": "Sweet Pea",
    "type": "forage",
    "seasons": ["summer"],
    "source": "Forage across Stardew Valley in summer, or grow Summer Seeds."
  },
  {
    "id": "common-mushroom",
    "name": "Common Mushroom",
    "type": "forage",
    "seasons": ["spring", "fall"],
    "source": "Forage in fall (and Secret Woods in spring), Mushroom Log, or Farm Mushroom Cave all year."
  },
  {
    "id": "wild-plum",
    "name": "Wild Plum",
    "type": "forage",
    "seasons": ["fall"],
    "source": "Forage across Stardew Valley in fall, grow Fall Seeds, or from the Farm Fruit Bat Cave."
  },
  {
    "id": "hazelnut",
    "name": "Hazelnut",
    "type": "forage",
    "seasons": ["fall"],
    "source": "Forage across Stardew Valley in fall, or grow Fall Seeds."
  },
  {
    "id": "blackberry",
    "name": "Blackberry",
    "type": "forage",
    "seasons": ["fall"],
    "source": "Forage across Stardew Valley in fall (bushes during Fall 8–11), grow Fall Seeds, or Fruit Bat Cave."
  },
  {
    "id": "winter-root",
    "name": "Winter Root",
    "type": "forage",
    "seasons": ["all"],
    "source": "Till snow in winter, or till dirt / defeat Blue Slimes in Mines floors 41–79 any time."
  },
  {
    "id": "crystal-fruit",
    "name": "Crystal Fruit",
    "type": "forage",
    "seasons": ["all"],
    "source": "Forage in winter, grow Winter Seeds, or drops from Dust Sprites in Mines floors 41–79 any time."
  },
  {
    "id": "snow-yam",
    "name": "Snow Yam",
    "type": "forage",
    "seasons": ["winter"],
    "source": "Till snow or artifact spots across Stardew Valley in winter, or grow Winter Seeds."
  },
  {
    "id": "crocus",
    "name": "Crocus",
    "type": "forage",
    "seasons": ["winter"],
    "source": "Forage across Stardew Valley in winter, or grow Winter Seeds."
  },
  {
    "id": "red-mushroom",
    "name": "Red Mushroom",
    "type": "forage",
    "seasons": ["all"],
    "source": "Mines mushroom floors, Secret Woods (summer/fall), Mushroom Log, or Farm Mushroom Cave. Any time."
  },
  {
    "id": "purple-mushroom",
    "name": "Purple Mushroom",
    "type": "forage",
    "seasons": ["all"],
    "source": "Mines floors 81+, Skull Cavern, Mushroom Log, or Farm Mushroom Cave. Any time."
  },
  {
    "id": "morel",
    "name": "Morel",
    "type": "forage",
    "seasons": ["spring"],
    "source": "Forage in Secret Woods in spring, Mushroom Log near oak trees, or Farm Mushroom Cave."
  },
  {
    "id": "chanterelle",
    "name": "Chanterelle",
    "type": "forage",
    "seasons": ["fall"],
    "source": "Forage in Secret Woods in fall, Mushroom Log near pine trees, or Farm Mushroom Cave."
  },
  {
    "id": "coral",
    "name": "Coral",
    "type": "forage",
    "seasons": ["all"],
    "source": "Forage on the east beach tide pools (repair the wooden bridge with 300 Wood). Any time."
  },
  {
    "id": "sea-urchin",
    "name": "Sea Urchin",
    "type": "forage",
    "seasons": ["all"],
    "source": "Forage on the east beach tide pools (repair the wooden bridge with 300 Wood). Any time."
  },
  {
    "id": "coconut",
    "name": "Coconut",
    "type": "forage",
    "seasons": ["all"],
    "source": "Forage in Calico Desert and on Ginger Island. Any time."
  },
  {
    "id": "ginger",
    "name": "Ginger",
    "type": "forage",
    "seasons": ["all"],
    "source": "Hoe ginger shoots on Ginger Island, or drops from Tiger Slimes. Any time."
  },
  {
    "id": "dragon-tooth",
    "name": "Dragon Tooth",
    "type": "forage",
    "seasons": ["all"],
    "source": "Forage near dragon skeletons in Volcano Dungeon, drop from Lava Lurks, or Stingray Fish Pond. Any time."
  },
  {
    "id": "garlic",
    "name": "Garlic",
    "type": "crop",
    "seasons": ["spring"],
    "source": "Spring crop (4 days). Seeds are sold at Pierre's starting in Year 2."
  },
  {
    "id": "pumpkin",
    "name": "Pumpkin",
    "type": "crop",
    "seasons": ["fall"],
    "source": "Fall crop (13 days). Seeds are sold at Pierre's in fall."
  },
  {
    "id": "fairy-rose",
    "name": "Fairy Rose",
    "type": "crop",
    "seasons": ["fall"],
    "source": "Fall flower crop (12 days). Seeds are sold at Pierre's in fall."
  },
  {
    "id": "mixed-seeds",
    "name": "Mixed Seeds",
    "type": "crop",
    "seasons": ["all"],
    "source": "Scythe weeds, dig artifact spots, or buy 10 from Krobus on Thursdays (30g). Any time."
  },
  {
    "id": "tulip-bulb",
    "name": "Tulip Bulb",
    "type": "crop",
    "seasons": ["spring"],
    "source": "Buy at Pierre's or JojaMart in spring (20g), or Night Market Magic Shop Boat on Winter 15."
  },
  {
    "id": "jazz-seeds",
    "name": "Jazz Seeds",
    "type": "crop",
    "seasons": ["spring"],
    "source": "Buy at Pierre's or JojaMart in spring (30g), or Night Market Magic Shop Boat on Winter 15."
  },
  {
    "id": "poppy-seeds",
    "name": "Poppy Seeds",
    "type": "crop",
    "seasons": ["summer"],
    "source": "Buy at Pierre's or JojaMart in summer (100g), or Night Market Magic Shop Boat on Winter 16."
  },
  {
    "id": "spangle-seeds",
    "name": "Spangle Seeds",
    "type": "crop",
    "seasons": ["summer"],
    "source": "Buy at Pierre's or JojaMart in summer (50g), or Night Market Magic Shop Boat on Winter 16."
  },
  {
    "id": "ancient-seed",
    "name": "Ancient Seed (Artifact)",
    "type": "crop",
    "seasons": ["all"],
    "source": "Artifact spots (Cindersap Forest / Mountains), drops from Bugs & Grubs (Mines 1–29), Fishing Chests, or Artifact Troves. Any time."
  },
  {
    "id": "wild-seeds-any",
    "name": "Wild Seeds (Any)",
    "type": "crop",
    "seasons": ["all"],
    "source": "Craft any seasonal Wild Seeds (Spring, Summer, Fall, or Winter — each craft yields 10), or earn from Community Center bundles. Any time."
  },
  {
    "id": "honey",
    "name": "Honey",
    "type": "artisan",
    "seasons": ["spring", "summer", "fall"],
    "source": "Bee House outdoors every 4 days in spring, summer, and fall, or buy at the Oasis on Fridays (200g)."
  },
  {
    "id": "cloth",
    "name": "Cloth",
    "type": "artisan",
    "seasons": ["all"],
    "source": "Loom from Wool, recycle Soggy Newspaper, or drops from Mummies in Skull Cavern. Any time."
  },
  {
    "id": "truffle-oil",
    "name": "Truffle Oil",
    "type": "artisan",
    "seasons": ["all"],
    "source": "Oil Maker from a Truffle (dug up by Pigs outdoors in spring, summer, and fall). Any time."
  },
  {
    "id": "oil",
    "name": "Oil",
    "type": "artisan",
    "seasons": ["all"],
    "source": "Buy at Pierre's General Store (200g), or process Corn, Sunflower, or Sunflower Seeds in an Oil Maker. Any time."
  },
  {
    "id": "battery-pack",
    "name": "Battery Pack",
    "type": "artisan",
    "seasons": ["all"],
    "source": "Lightning Rod after a thunderstorm, Solar Panel, Iridium Bats in Skull Cavern, or Traveling Cart. Any time."
  },
  {
    "id": "any-fish",
    "name": "Fish (any)",
    "type": "fish",
    "seasons": ["all"],
    "source": "Any fish counts, including crab-pot catches. Available any time."
  },
  {
    "id": "sea-jelly",
    "name": "Sea Jelly",
    "type": "fish",
    "seasons": ["all"],
    "source": "Fish in the Ocean (Beach, Ginger Island ocean, or Night Market Submarine), or Flounder Fish Pond. Any time."
  },
  {
    "id": "river-jelly",
    "name": "River Jelly",
    "type": "fish",
    "seasons": ["all"],
    "source": "Fish in rivers (Town, Cindersap Forest, Ginger Island river), or Midnight Carp Fish Pond. Any time."
  },
  {
    "id": "cave-jelly",
    "name": "Cave Jelly",
    "type": "fish",
    "seasons": ["all"],
    "source": "Fish in the Mines lakes (floors 20, 60, and 100), or Lava Eel Fish Pond. Any time."
  },
  {
    "id": "torch",
    "name": "Torch",
    "type": "crafted",
    "seasons": [],
    "source": "Craft the Torch recipe (1 Wood + 2 Sap), or pick up torches in the Mines. Also used in Jack-O-Lantern."
  },
  {
    "id": "furnace",
    "name": "Furnace",
    "type": "crafted",
    "seasons": [],
    "source": "Craft the Furnace recipe (20 Copper Ore + 25 Stone). 2 needed for Heavy Furnace."
  },
  {
    "id": "worm-bin",
    "name": "Worm Bin",
    "type": "crafted",
    "seasons": [],
    "source": "Craft the Worm Bin recipe. Also used in Deluxe Worm Bin."
  },
  {
    "id": "bait",
    "name": "Bait",
    "type": "crafted",
    "seasons": [],
    "source": "Craft the Bait recipe (1 Bug Meat yields 5 Bait), or buy from Willy (5g). 5 needed for Deluxe Bait."
  }
];
