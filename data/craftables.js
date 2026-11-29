/* Mirror of craftables.json so this page opens without a server. */
const CRAFTABLES = [
  {
    "id": "cherry-bomb",
    "name": "Cherry Bomb",
    "category": "bombs",
    "unlockType": "skill",
    "source": "Mining Level 1",
    "ingredients": [
      { "id": "copper-ore", "qty": 4 },
      { "id": "coal", "qty": 1 }
    ]
  },
  {
    "id": "bomb",
    "name": "Bomb",
    "category": "bombs",
    "unlockType": "skill",
    "source": "Mining Level 6",
    "ingredients": [
      { "id": "iron-ore", "qty": 4 },
      { "id": "coal", "qty": 1 }
    ]
  },
  {
    "id": "mega-bomb",
    "name": "Mega Bomb",
    "category": "bombs",
    "unlockType": "skill",
    "source": "Mining Level 8",
    "ingredients": [
      { "id": "gold-ore", "qty": 4 },
      { "id": "solar-essence", "qty": 1 },
      { "id": "void-essence", "qty": 1 }
    ]
  },
  {
    "id": "gate",
    "name": "Gate",
    "category": "fences",
    "unlockType": "starter",
    "source": "Known from the start",
    "ingredients": [
      { "id": "wood", "qty": 10 }
    ]
  },
  {
    "id": "wood-fence",
    "name": "Wood Fence",
    "category": "fences",
    "unlockType": "starter",
    "source": "Known from the start",
    "ingredients": [
      { "id": "wood", "qty": 2 }
    ]
  },
  {
    "id": "stone-fence",
    "name": "Stone Fence",
    "category": "fences",
    "unlockType": "skill",
    "source": "Farming Level 2",
    "ingredients": [
      { "id": "stone", "qty": 2 }
    ]
  },
  {
    "id": "iron-fence",
    "name": "Iron Fence",
    "category": "fences",
    "unlockType": "skill",
    "source": "Farming Level 4",
    "yield": 10,
    "ingredients": [
      { "id": "iron-bar", "qty": 1 }
    ]
  },
  {
    "id": "hardwood-fence",
    "name": "Hardwood Fence",
    "category": "fences",
    "unlockType": "skill",
    "source": "Farming Level 6",
    "ingredients": [
      { "id": "hardwood", "qty": 1 }
    ]
  },
  {
    "id": "sprinkler",
    "name": "Sprinkler",
    "category": "sprinklers",
    "unlockType": "skill",
    "source": "Farming Level 2",
    "ingredients": [
      { "id": "copper-bar", "qty": 1 },
      { "id": "iron-bar", "qty": 1 }
    ]
  },
  {
    "id": "quality-sprinkler",
    "name": "Quality Sprinkler",
    "category": "sprinklers",
    "unlockType": "skill",
    "source": "Farming Level 6",
    "ingredients": [
      { "id": "iron-bar", "qty": 1 },
      { "id": "gold-bar", "qty": 1 },
      { "id": "refined-quartz", "qty": 1 }
    ]
  },
  {
    "id": "iridium-sprinkler",
    "name": "Iridium Sprinkler",
    "category": "sprinklers",
    "unlockType": "skill",
    "source": "Farming Level 9",
    "ingredients": [
      { "id": "gold-bar", "qty": 1 },
      { "id": "iridium-bar", "qty": 1 },
      { "id": "battery-pack", "qty": 1 }
    ]
  },
  {
    "id": "mayonnaise-machine",
    "name": "Mayonnaise Machine",
    "category": "artisan",
    "unlockType": "skill",
    "source": "Farming Level 2",
    "ingredients": [
      { "id": "wood", "qty": 15 },
      { "id": "stone", "qty": 15 },
      { "id": "earth-crystal", "qty": 1 },
      { "id": "copper-bar", "qty": 1 }
    ]
  },
  {
    "id": "bee-house",
    "name": "Bee House",
    "category": "artisan",
    "unlockType": "skill",
    "source": "Farming Level 3",
    "ingredients": [
      { "id": "wood", "qty": 40 },
      { "id": "coal", "qty": 8 },
      { "id": "iron-bar", "qty": 1 },
      { "id": "maple-syrup", "qty": 1 }
    ]
  },
  {
    "id": "preserves-jar",
    "name": "Preserves Jar",
    "category": "artisan",
    "unlockType": "skill",
    "source": "Farming Level 4",
    "ingredients": [
      { "id": "wood", "qty": 50 },
      { "id": "stone", "qty": 40 },
      { "id": "coal", "qty": 8 }
    ]
  },
  {
    "id": "cheese-press",
    "name": "Cheese Press",
    "category": "artisan",
    "unlockType": "skill",
    "source": "Farming Level 6",
    "ingredients": [
      { "id": "wood", "qty": 45 },
      { "id": "stone", "qty": 45 },
      { "id": "hardwood", "qty": 10 },
      { "id": "copper-bar", "qty": 1 }
    ]
  },
  {
    "id": "loom",
    "name": "Loom",
    "category": "artisan",
    "unlockType": "skill",
    "source": "Farming Level 7",
    "ingredients": [
      { "id": "wood", "qty": 60 },
      { "id": "fiber", "qty": 30 },
      { "id": "pine-tar", "qty": 1 }
    ]
  },
  {
    "id": "keg",
    "name": "Keg",
    "category": "artisan",
    "unlockType": "skill",
    "source": "Farming Level 8",
    "ingredients": [
      { "id": "wood", "qty": 30 },
      { "id": "copper-bar", "qty": 1 },
      { "id": "iron-bar", "qty": 1 },
      { "id": "oak-resin", "qty": 1 }
    ]
  },
  {
    "id": "oil-maker",
    "name": "Oil Maker",
    "category": "artisan",
    "unlockType": "skill",
    "source": "Farming Level 8",
    "ingredients": [
      { "id": "slime", "qty": 50 },
      { "id": "hardwood", "qty": 20 },
      { "id": "gold-bar", "qty": 1 }
    ]
  },
  {
    "id": "cask",
    "name": "Cask",
    "category": "artisan",
    "unlockType": "milestone",
    "source": "Build the Farmhouse Cellar upgrade at Robin's Carpenter's Shop (3rd house upgrade, 100,000g).",
    "ingredients": [
      { "id": "wood", "qty": 20 },
      { "id": "hardwood", "qty": 1 }
    ]
  },
  {
    "id": "fish-smoker",
    "name": "Fish Smoker",
    "category": "artisan",
    "unlockType": "shop",
    "source": "Buy at Willy's Fish Shop for 10,000g.",
    "ingredients": [
      { "id": "hardwood", "qty": 10 },
      { "id": "sea-jelly", "qty": 1 },
      { "id": "river-jelly", "qty": 1 },
      { "id": "cave-jelly", "qty": 1 }
    ]
  },
  {
    "id": "dehydrator",
    "name": "Dehydrator",
    "category": "artisan",
    "unlockType": "shop",
    "source": "Buy at Pierre's General Store for 10,000g.",
    "ingredients": [
      { "id": "wood", "qty": 30 },
      { "id": "clay", "qty": 2 },
      { "id": "fire-quartz", "qty": 1 }
    ]
  },
  {
    "id": "basic-fertilizer",
    "name": "Basic Fertilizer",
    "category": "fertilizer",
    "unlockType": "skill",
    "source": "Farming Level 1",
    "ingredients": [
      { "id": "sap", "qty": 2 }
    ]
  },
  {
    "id": "quality-fertilizer",
    "name": "Quality Fertilizer",
    "category": "fertilizer",
    "unlockType": "skill",
    "source": "Farming Level 9",
    "yield": 2,
    "ingredients": [
      { "id": "sap", "qty": 4 },
      { "id": "any-fish", "qty": 1 }
    ]
  },
  {
    "id": "deluxe-fertilizer",
    "name": "Deluxe Fertilizer",
    "category": "fertilizer",
    "unlockType": "shop",
    "source": "Buy in Qi's Walnut Room (Ginger Island) for 20 Qi Gems.",
    "yield": 5,
    "ingredients": [
      { "id": "iridium-bar", "qty": 1 },
      { "id": "sap", "qty": 40 }
    ]
  },
  {
    "id": "speed-gro",
    "name": "Speed-Gro",
    "category": "fertilizer",
    "unlockType": "skill",
    "source": "Farming Level 3",
    "yield": 5,
    "ingredients": [
      { "id": "pine-tar", "qty": 1 },
      { "id": "moss", "qty": 5 }
    ]
  },
  {
    "id": "deluxe-speed-gro",
    "name": "Deluxe Speed-Gro",
    "category": "fertilizer",
    "unlockType": "skill",
    "source": "Farming Level 8",
    "yield": 5,
    "ingredients": [
      { "id": "oak-resin", "qty": 1 },
      { "id": "bone-fragment", "qty": 5 }
    ]
  },
  {
    "id": "hyper-speed-gro",
    "name": "Hyper Speed-Gro",
    "category": "fertilizer",
    "unlockType": "shop",
    "source": "Buy in Qi's Walnut Room (Ginger Island) for 30 Qi Gems.",
    "ingredients": [
      { "id": "radioactive-ore", "qty": 1 },
      { "id": "bone-fragment", "qty": 3 },
      { "id": "solar-essence", "qty": 1 }
    ]
  },
  {
    "id": "basic-retaining-soil",
    "name": "Basic Retaining Soil",
    "category": "fertilizer",
    "unlockType": "skill",
    "source": "Farming Level 4",
    "ingredients": [
      { "id": "stone", "qty": 2 }
    ]
  },
  {
    "id": "quality-retaining-soil",
    "name": "Quality Retaining Soil",
    "category": "fertilizer",
    "unlockType": "skill",
    "source": "Farming Level 7",
    "yield": 2,
    "ingredients": [
      { "id": "stone", "qty": 3 },
      { "id": "clay", "qty": 1 }
    ]
  },
  {
    "id": "deluxe-retaining-soil",
    "name": "Deluxe Retaining Soil",
    "category": "fertilizer",
    "unlockType": "shop",
    "source": "Buy from the Island Trader (Ginger Island) for 50 Cinder Shards.",
    "ingredients": [
      { "id": "stone", "qty": 5 },
      { "id": "fiber", "qty": 3 },
      { "id": "clay", "qty": 1 }
    ]
  },
  {
    "id": "tree-fertilizer",
    "name": "Tree Fertilizer",
    "category": "fertilizer",
    "unlockType": "skill",
    "source": "Foraging Level 7",
    "ingredients": [
      { "id": "fiber", "qty": 5 },
      { "id": "stone", "qty": 5 }
    ]
  },
  {
    "id": "wild-seeds-sp",
    "name": "Wild Seeds (Sp)",
    "category": "seeds",
    "unlockType": "skill",
    "source": "Foraging Level 1",
    "yield": 10,
    "ingredients": [
      { "id": "wild-horseradish", "qty": 1 },
      { "id": "daffodil", "qty": 1 },
      { "id": "leek", "qty": 1 },
      { "id": "dandelion", "qty": 1 }
    ]
  },
  {
    "id": "wild-seeds-su",
    "name": "Wild Seeds (Su)",
    "category": "seeds",
    "unlockType": "skill",
    "source": "Foraging Level 4",
    "yield": 10,
    "ingredients": [
      { "id": "spice-berry", "qty": 1 },
      { "id": "grape", "qty": 1 },
      { "id": "sweet-pea", "qty": 1 }
    ]
  },
  {
    "id": "wild-seeds-fa",
    "name": "Wild Seeds (Fa)",
    "category": "seeds",
    "unlockType": "skill",
    "source": "Foraging Level 6",
    "yield": 10,
    "ingredients": [
      { "id": "common-mushroom", "qty": 1 },
      { "id": "wild-plum", "qty": 1 },
      { "id": "hazelnut", "qty": 1 },
      { "id": "blackberry", "qty": 1 }
    ]
  },
  {
    "id": "wild-seeds-wi",
    "name": "Wild Seeds (Wi)",
    "category": "seeds",
    "unlockType": "skill",
    "source": "Foraging Level 7",
    "yield": 10,
    "ingredients": [
      { "id": "winter-root", "qty": 1 },
      { "id": "crystal-fruit", "qty": 1 },
      { "id": "snow-yam", "qty": 1 },
      { "id": "crocus", "qty": 1 }
    ]
  },
  {
    "id": "ancient-seeds",
    "name": "Ancient Seeds",
    "category": "seeds",
    "unlockType": "milestone",
    "source": "Donate an Ancient Seed artifact to Gunther at the Museum.",
    "ingredients": [
      { "id": "ancient-seed", "qty": 1 }
    ]
  },
  {
    "id": "grass-starter",
    "name": "Grass Starter",
    "category": "seeds",
    "unlockType": "shop",
    "source": "Buy at Pierre's General Store for 1,000g.",
    "ingredients": [
      { "id": "fiber", "qty": 10 }
    ]
  },
  {
    "id": "blue-grass-starter",
    "name": "Blue Grass Starter",
    "category": "seeds",
    "unlockType": "shop",
    "source": "Buy in Qi's Walnut Room (Ginger Island) for 40 Qi Gems.",
    "ingredients": [
      { "id": "fiber", "qty": 25 },
      { "id": "moss", "qty": 10 },
      { "id": "mystic-syrup", "qty": 1 }
    ]
  },
  {
    "id": "tea-sapling",
    "name": "Tea Sapling",
    "category": "seeds",
    "unlockType": "friendship",
    "source": "Mail the day after Caroline's 2-heart event (enter the sunroom door in Pierre's kitchen on a sunny day, 9am–5pm).",
    "ingredients": [
      { "id": "wild-seeds-any", "qty": 2 },
      { "id": "fiber", "qty": 5 },
      { "id": "wood", "qty": 5 }
    ]
  },
  {
    "id": "fiber-seeds",
    "name": "Fiber Seeds",
    "category": "seeds",
    "unlockType": "special-order",
    "source": "Complete Linus's Special Order 'Community Cleanup' (fish up 20 pieces of trash).",
    "yield": 4,
    "ingredients": [
      { "id": "mixed-seeds", "qty": 1 },
      { "id": "sap", "qty": 5 },
      { "id": "clay", "qty": 1 }
    ]
  },
  {
    "id": "mystic-tree-seed",
    "name": "Mystic Tree Seed",
    "category": "seeds",
    "unlockType": "mastery",
    "source": "Foraging Mastery (claim in the Mastery Cave in Cindersap Forest after reaching Level 10 in all skills).",
    "ingredients": [
      { "id": "acorn", "qty": 5 },
      { "id": "maple-seed", "qty": 5 },
      { "id": "pine-cone", "qty": 5 },
      { "id": "mahogany-seed", "qty": 5 }
    ]
  },
  {
    "id": "wood-floor",
    "name": "Wood Floor",
    "category": "decor",
    "unlockType": "shop",
    "source": "Buy at Robin's Carpenter's Shop for 100g.",
    "ingredients": [
      { "id": "wood", "qty": 1 }
    ]
  },
  {
    "id": "rustic-plank-floor",
    "name": "Rustic Plank Floor",
    "category": "decor",
    "unlockType": "shop",
    "source": "Buy at Robin's Carpenter's Shop for 200g.",
    "ingredients": [
      { "id": "wood", "qty": 1 }
    ]
  },
  {
    "id": "straw-floor",
    "name": "Straw Floor",
    "category": "decor",
    "unlockType": "shop",
    "source": "Buy at Robin's Carpenter's Shop for 200g.",
    "ingredients": [
      { "id": "wood", "qty": 1 },
      { "id": "fiber", "qty": 1 }
    ]
  },
  {
    "id": "weathered-floor",
    "name": "Weathered Floor",
    "category": "decor",
    "unlockType": "shop",
    "source": "Buy from the Dwarf in the Mines for 500g (requires Dwarvish Translation Guide from donating all 4 Dwarf Scrolls).",
    "ingredients": [
      { "id": "wood", "qty": 1 }
    ]
  },
  {
    "id": "crystal-floor",
    "name": "Crystal Floor",
    "category": "decor",
    "unlockType": "shop",
    "source": "Buy from Krobus in the Sewers for 500g (requires Rusty Key from donating 60 items to the Museum).",
    "yield": 5,
    "ingredients": [
      { "id": "refined-quartz", "qty": 1 }
    ]
  },
  {
    "id": "stone-floor",
    "name": "Stone Floor",
    "category": "decor",
    "unlockType": "shop",
    "source": "Buy at Robin's Carpenter's Shop for 100g.",
    "ingredients": [
      { "id": "stone", "qty": 1 }
    ]
  },
  {
    "id": "stone-walkway-floor",
    "name": "Stone Walkway Floor",
    "category": "decor",
    "unlockType": "shop",
    "source": "Buy at Robin's Carpenter's Shop for 200g.",
    "ingredients": [
      { "id": "stone", "qty": 1 }
    ]
  },
  {
    "id": "brick-floor",
    "name": "Brick Floor",
    "category": "decor",
    "unlockType": "shop",
    "source": "Buy at Robin's Carpenter's Shop for 500g.",
    "yield": 5,
    "ingredients": [
      { "id": "clay", "qty": 2 },
      { "id": "stone", "qty": 5 }
    ]
  },
  {
    "id": "wood-path",
    "name": "Wood Path",
    "category": "decor",
    "unlockType": "starter",
    "source": "Known from the start",
    "ingredients": [
      { "id": "wood", "qty": 1 }
    ]
  },
  {
    "id": "gravel-path",
    "name": "Gravel Path",
    "category": "decor",
    "unlockType": "starter",
    "source": "Known from the start",
    "ingredients": [
      { "id": "stone", "qty": 1 }
    ]
  },
  {
    "id": "cobblestone-path",
    "name": "Cobblestone Path",
    "category": "decor",
    "unlockType": "starter",
    "source": "Known from the start",
    "ingredients": [
      { "id": "stone", "qty": 1 }
    ]
  },
  {
    "id": "stepping-stone-path",
    "name": "Stepping Stone Path",
    "category": "decor",
    "unlockType": "shop",
    "source": "Buy at Robin's Carpenter's Shop for 100g.",
    "ingredients": [
      { "id": "stone", "qty": 1 }
    ]
  },
  {
    "id": "crystal-path",
    "name": "Crystal Path",
    "category": "decor",
    "unlockType": "shop",
    "source": "Buy at Robin's Carpenter's Shop for 200g.",
    "yield": 5,
    "ingredients": [
      { "id": "refined-quartz", "qty": 1 }
    ]
  },
  {
    "id": "spinner",
    "name": "Spinner",
    "category": "fishing",
    "unlockType": "skill",
    "source": "Fishing Level 6",
    "ingredients": [
      { "id": "iron-bar", "qty": 2 }
    ]
  },
  {
    "id": "trap-bobber",
    "name": "Trap Bobber",
    "category": "fishing",
    "unlockType": "skill",
    "source": "Fishing Level 6",
    "ingredients": [
      { "id": "copper-bar", "qty": 1 },
      { "id": "sap", "qty": 10 }
    ]
  },
  {
    "id": "sonar-bobber",
    "name": "Sonar Bobber",
    "category": "fishing",
    "unlockType": "skill",
    "source": "Fishing Level 6",
    "ingredients": [
      { "id": "iron-bar", "qty": 1 },
      { "id": "refined-quartz", "qty": 2 }
    ]
  },
  {
    "id": "cork-bobber",
    "name": "Cork Bobber",
    "category": "fishing",
    "unlockType": "skill",
    "source": "Fishing Level 7",
    "ingredients": [
      { "id": "wood", "qty": 10 },
      { "id": "hardwood", "qty": 5 },
      { "id": "slime", "qty": 10 }
    ]
  },
  {
    "id": "quality-bobber",
    "name": "Quality Bobber",
    "category": "fishing",
    "unlockType": "special-order",
    "source": "Complete Willy's Special Order 'Juicy Bugs Wanted!' (collect and deliver 100 Bug Meat).",
    "ingredients": [
      { "id": "copper-bar", "qty": 1 },
      { "id": "sap", "qty": 20 },
      { "id": "solar-essence", "qty": 5 }
    ]
  },
  {
    "id": "treasure-hunter",
    "name": "Treasure Hunter",
    "category": "fishing",
    "unlockType": "skill",
    "source": "Fishing Level 7",
    "ingredients": [
      { "id": "gold-bar", "qty": 2 }
    ]
  },
  {
    "id": "dressed-spinner",
    "name": "Dressed Spinner",
    "category": "fishing",
    "unlockType": "skill",
    "source": "Fishing Level 8",
    "ingredients": [
      { "id": "iron-bar", "qty": 2 },
      { "id": "cloth", "qty": 1 }
    ]
  },
  {
    "id": "barbed-hook",
    "name": "Barbed Hook",
    "category": "fishing",
    "unlockType": "skill",
    "source": "Fishing Level 8",
    "ingredients": [
      { "id": "copper-bar", "qty": 1 },
      { "id": "iron-bar", "qty": 1 },
      { "id": "gold-bar", "qty": 1 }
    ]
  },
  {
    "id": "magnet",
    "name": "Magnet",
    "category": "fishing",
    "unlockType": "skill",
    "source": "Fishing Level 9",
    "yield": 3,
    "ingredients": [
      { "id": "iron-bar", "qty": 1 }
    ]
  },
  {
    "id": "bait",
    "name": "Bait",
    "category": "fishing",
    "unlockType": "skill",
    "source": "Fishing Level 2",
    "yield": 5,
    "ingredients": [
      { "id": "bug-meat", "qty": 1 }
    ]
  },
  {
    "id": "deluxe-bait",
    "name": "Deluxe Bait",
    "category": "fishing",
    "unlockType": "skill",
    "source": "Fishing Level 4",
    "yield": 5,
    "ingredients": [
      { "id": "bait", "qty": 5 },
      { "id": "moss", "qty": 2 }
    ]
  },
  {
    "id": "wild-bait",
    "name": "Wild Bait",
    "category": "fishing",
    "unlockType": "friendship",
    "source": "Linus's 4-heart event (visit the Mountain Lake between 8pm and midnight when it is not raining).",
    "yield": 5,
    "ingredients": [
      { "id": "fiber", "qty": 10 },
      { "id": "bug-meat", "qty": 5 },
      { "id": "slime", "qty": 5 }
    ]
  },
  {
    "id": "magic-bait",
    "name": "Magic Bait",
    "category": "fishing",
    "unlockType": "shop",
    "source": "Buy in Qi's Walnut Room (Ginger Island) for 20 Qi Gems.",
    "yield": 5,
    "ingredients": [
      { "id": "radioactive-ore", "qty": 1 },
      { "id": "bug-meat", "qty": 3 }
    ]
  },
  {
    "id": "challenge-bait",
    "name": "Challenge Bait",
    "category": "fishing",
    "unlockType": "mastery",
    "source": "Fishing Mastery (claim in the Mastery Cave in Cindersap Forest after reaching Level 10 in all skills).",
    "yield": 5,
    "ingredients": [
      { "id": "bone-fragment", "qty": 5 },
      { "id": "moss", "qty": 2 }
    ]
  },
  {
    "id": "crab-pot",
    "name": "Crab Pot",
    "category": "fishing",
    "unlockType": "skill",
    "source": "Fishing Level 3",
    "note": "With the Trapper profession (Fishing Level 5), costs 25 Wood and 2 Copper Bars instead.",
    "ingredients": [
      { "id": "wood", "qty": 40 },
      { "id": "iron-bar", "qty": 3 }
    ]
  },
  {
    "id": "sturdy-ring",
    "name": "Sturdy Ring",
    "category": "rings",
    "unlockType": "skill",
    "source": "Combat Level 1",
    "ingredients": [
      { "id": "copper-bar", "qty": 2 },
      { "id": "bug-meat", "qty": 25 },
      { "id": "slime", "qty": 25 }
    ]
  },
  {
    "id": "warrior-ring",
    "name": "Warrior Ring",
    "category": "rings",
    "unlockType": "skill",
    "source": "Combat Level 4",
    "ingredients": [
      { "id": "iron-bar", "qty": 10 },
      { "id": "coal", "qty": 25 },
      { "id": "frozen-tear", "qty": 10 }
    ]
  },
  {
    "id": "ring-of-yoba",
    "name": "Ring of Yoba",
    "category": "rings",
    "unlockType": "skill",
    "source": "Combat Level 7",
    "ingredients": [
      { "id": "gold-bar", "qty": 5 },
      { "id": "iron-bar", "qty": 5 },
      { "id": "diamond", "qty": 1 }
    ]
  },
  {
    "id": "thorns-ring",
    "name": "Thorns Ring",
    "category": "rings",
    "unlockType": "skill",
    "source": "Combat Level 7",
    "ingredients": [
      { "id": "bone-fragment", "qty": 50 },
      { "id": "stone", "qty": 50 },
      { "id": "gold-bar", "qty": 1 }
    ]
  },
  {
    "id": "glowstone-ring",
    "name": "Glowstone Ring",
    "category": "rings",
    "unlockType": "skill",
    "source": "Mining Level 4",
    "ingredients": [
      { "id": "solar-essence", "qty": 5 },
      { "id": "iron-bar", "qty": 5 }
    ]
  },
  {
    "id": "iridium-band",
    "name": "Iridium Band",
    "category": "rings",
    "unlockType": "skill",
    "source": "Combat Level 9",
    "ingredients": [
      { "id": "iridium-bar", "qty": 5 },
      { "id": "solar-essence", "qty": 50 },
      { "id": "void-essence", "qty": 50 }
    ]
  },
  {
    "id": "wedding-ring",
    "name": "Wedding Ring",
    "category": "rings",
    "unlockType": "shop",
    "source": "Buy from the Traveling Cart (Cindersap Forest, Fridays & Sundays) for 500g in Multiplayer.",
    "optional": true,
    "note": "Multiplayer only — not required for the Craft Master achievement. Skipped by default so it won't add a Prismatic Shard to single-player lists.",
    "ingredients": [
      { "id": "iridium-bar", "qty": 5 },
      { "id": "prismatic-shard", "qty": 1 }
    ]
  },
  {
    "id": "field-snack",
    "name": "Field Snack",
    "category": "edible",
    "unlockType": "skill",
    "source": "Foraging Level 1",
    "ingredients": [
      { "id": "acorn", "qty": 1 },
      { "id": "maple-seed", "qty": 1 },
      { "id": "pine-cone", "qty": 1 }
    ]
  },
  {
    "id": "bug-steak",
    "name": "Bug Steak",
    "category": "edible",
    "unlockType": "skill",
    "source": "Combat Level 1",
    "ingredients": [
      { "id": "bug-meat", "qty": 10 }
    ]
  },
  {
    "id": "life-elixir",
    "name": "Life Elixir",
    "category": "edible",
    "unlockType": "skill",
    "source": "Combat Level 2",
    "ingredients": [
      { "id": "red-mushroom", "qty": 1 },
      { "id": "purple-mushroom", "qty": 1 },
      { "id": "morel", "qty": 1 },
      { "id": "chanterelle", "qty": 1 }
    ]
  },
  {
    "id": "oil-of-garlic",
    "name": "Oil of Garlic",
    "category": "edible",
    "unlockType": "skill",
    "source": "Combat Level 6",
    "ingredients": [
      { "id": "garlic", "qty": 10 },
      { "id": "oil", "qty": 1 }
    ]
  },
  {
    "id": "monster-musk",
    "name": "Monster Musk",
    "category": "consumables",
    "unlockType": "special-order",
    "source": "Complete the Wizard's Special Order 'Prismatic Jelly' (slay a Prismatic Slime and deliver its jelly).",
    "ingredients": [
      { "id": "bat-wing", "qty": 30 },
      { "id": "slime", "qty": 30 }
    ]
  },
  {
    "id": "fairy-dust",
    "name": "Fairy Dust",
    "category": "consumables",
    "unlockType": "quest",
    "source": "Complete 'The Pirate's Wife' quest on Ginger Island (start by talking to Birdie on Island West).",
    "ingredients": [
      { "id": "diamond", "qty": 1 },
      { "id": "fairy-rose", "qty": 1 }
    ]
  },
  {
    "id": "warp-totem-beach",
    "name": "Warp Totem: Beach",
    "category": "consumables",
    "unlockType": "skill",
    "source": "Foraging Level 6",
    "ingredients": [
      { "id": "hardwood", "qty": 1 },
      { "id": "coral", "qty": 2 },
      { "id": "fiber", "qty": 10 }
    ]
  },
  {
    "id": "warp-totem-mountains",
    "name": "Warp Totem: Mountains",
    "category": "consumables",
    "unlockType": "skill",
    "source": "Foraging Level 7",
    "ingredients": [
      { "id": "hardwood", "qty": 1 },
      { "id": "iron-bar", "qty": 1 },
      { "id": "stone", "qty": 25 }
    ]
  },
  {
    "id": "warp-totem-farm",
    "name": "Warp Totem: Farm",
    "category": "consumables",
    "unlockType": "skill",
    "source": "Foraging Level 8",
    "ingredients": [
      { "id": "hardwood", "qty": 1 },
      { "id": "honey", "qty": 1 },
      { "id": "fiber", "qty": 20 }
    ]
  },
  {
    "id": "warp-totem-desert",
    "name": "Warp Totem: Desert",
    "category": "consumables",
    "unlockType": "shop",
    "source": "Buy from the Desert Trader (Calico Desert) for 10 Iridium Bars.",
    "ingredients": [
      { "id": "hardwood", "qty": 2 },
      { "id": "coconut", "qty": 1 },
      { "id": "iridium-ore", "qty": 4 }
    ]
  },
  {
    "id": "warp-totem-island",
    "name": "Warp Totem: Island",
    "category": "consumables",
    "unlockType": "shop",
    "source": "Buy from the Volcano Dungeon Dwarf Shop (Floor 5) for 10,000g.",
    "ingredients": [
      { "id": "hardwood", "qty": 5 },
      { "id": "dragon-tooth", "qty": 1 },
      { "id": "ginger", "qty": 1 }
    ]
  },
  {
    "id": "rain-totem",
    "name": "Rain Totem",
    "category": "consumables",
    "unlockType": "skill",
    "source": "Foraging Level 9",
    "ingredients": [
      { "id": "hardwood", "qty": 1 },
      { "id": "truffle-oil", "qty": 1 },
      { "id": "pine-tar", "qty": 5 }
    ]
  },
  {
    "id": "treasure-totem",
    "name": "Treasure Totem",
    "category": "consumables",
    "unlockType": "mastery",
    "source": "Foraging Mastery (claim in the Mastery Cave in Cindersap Forest after reaching Level 10 in all skills).",
    "ingredients": [
      { "id": "hardwood", "qty": 5 },
      { "id": "mystic-syrup", "qty": 1 },
      { "id": "moss", "qty": 10 }
    ]
  },
  {
    "id": "torch",
    "name": "Torch",
    "category": "lighting",
    "unlockType": "starter",
    "source": "Known from the start",
    "ingredients": [
      { "id": "wood", "qty": 1 },
      { "id": "sap", "qty": 2 }
    ]
  },
  {
    "id": "campfire",
    "name": "Campfire",
    "category": "lighting",
    "unlockType": "starter",
    "source": "Known from the start",
    "ingredients": [
      { "id": "stone", "qty": 10 },
      { "id": "wood", "qty": 10 },
      { "id": "fiber", "qty": 10 }
    ]
  },
  {
    "id": "wooden-brazier",
    "name": "Wooden Brazier",
    "category": "lighting",
    "unlockType": "shop",
    "source": "Buy at Robin's Carpenter's Shop for 250g.",
    "ingredients": [
      { "id": "wood", "qty": 10 },
      { "id": "coal", "qty": 1 },
      { "id": "fiber", "qty": 5 }
    ]
  },
  {
    "id": "stone-brazier",
    "name": "Stone Brazier",
    "category": "lighting",
    "unlockType": "shop",
    "source": "Buy at Robin's Carpenter's Shop for 400g.",
    "ingredients": [
      { "id": "stone", "qty": 10 },
      { "id": "coal", "qty": 1 },
      { "id": "fiber", "qty": 5 }
    ]
  },
  {
    "id": "gold-brazier",
    "name": "Gold Brazier",
    "category": "lighting",
    "unlockType": "shop",
    "source": "Buy at Robin's Carpenter's Shop for 1,000g.",
    "ingredients": [
      { "id": "gold-bar", "qty": 1 },
      { "id": "coal", "qty": 1 },
      { "id": "fiber", "qty": 5 }
    ]
  },
  {
    "id": "carved-brazier",
    "name": "Carved Brazier",
    "category": "lighting",
    "unlockType": "shop",
    "source": "Buy at Robin's Carpenter's Shop for 2,000g.",
    "ingredients": [
      { "id": "hardwood", "qty": 10 },
      { "id": "coal", "qty": 1 }
    ]
  },
  {
    "id": "stump-brazier",
    "name": "Stump Brazier",
    "category": "lighting",
    "unlockType": "shop",
    "source": "Buy at Robin's Carpenter's Shop for 800g.",
    "ingredients": [
      { "id": "hardwood", "qty": 5 },
      { "id": "coal", "qty": 1 }
    ]
  },
  {
    "id": "barrel-brazier",
    "name": "Barrel Brazier",
    "category": "lighting",
    "unlockType": "shop",
    "source": "Buy at Robin's Carpenter's Shop for 800g.",
    "ingredients": [
      { "id": "wood", "qty": 50 },
      { "id": "solar-essence", "qty": 1 },
      { "id": "coal", "qty": 1 }
    ]
  },
  {
    "id": "skull-brazier",
    "name": "Skull Brazier",
    "category": "lighting",
    "unlockType": "shop",
    "source": "Buy at Robin's Carpenter's Shop for 3,000g.",
    "ingredients": [
      { "id": "bone-fragment", "qty": 10 }
    ]
  },
  {
    "id": "marble-brazier",
    "name": "Marble Brazier",
    "category": "lighting",
    "unlockType": "shop",
    "source": "Buy at Robin's Carpenter's Shop for 5,000g.",
    "ingredients": [
      { "id": "marble", "qty": 1 },
      { "id": "aquamarine", "qty": 1 },
      { "id": "stone", "qty": 100 }
    ]
  },
  {
    "id": "wood-lamp-post",
    "name": "Wood Lamp-post",
    "category": "lighting",
    "unlockType": "shop",
    "source": "Buy at Robin's Carpenter's Shop for 500g.",
    "ingredients": [
      { "id": "wood", "qty": 50 },
      { "id": "battery-pack", "qty": 1 }
    ]
  },
  {
    "id": "iron-lamp-post",
    "name": "Iron Lamp-post",
    "category": "lighting",
    "unlockType": "shop",
    "source": "Buy at Robin's Carpenter's Shop for 1,000g.",
    "ingredients": [
      { "id": "iron-bar", "qty": 1 },
      { "id": "battery-pack", "qty": 1 }
    ]
  },
  {
    "id": "jack-o-lantern",
    "name": "Jack-O-Lantern",
    "category": "lighting",
    "unlockType": "shop",
    "source": "Buy at Pierre's booth during the Spirit's Eve festival (Fall 27) for 2,000g.",
    "ingredients": [
      { "id": "pumpkin", "qty": 1 },
      { "id": "torch", "qty": 1 }
    ]
  },
  {
    "id": "charcoal-kiln",
    "name": "Charcoal Kiln",
    "category": "refining",
    "unlockType": "skill",
    "source": "Foraging Level 2",
    "ingredients": [
      { "id": "wood", "qty": 20 },
      { "id": "copper-bar", "qty": 2 }
    ]
  },
  {
    "id": "crystalarium",
    "name": "Crystalarium",
    "category": "refining",
    "unlockType": "skill",
    "source": "Mining Level 9",
    "ingredients": [
      { "id": "stone", "qty": 99 },
      { "id": "gold-bar", "qty": 5 },
      { "id": "iridium-bar", "qty": 2 },
      { "id": "battery-pack", "qty": 1 }
    ]
  },
  {
    "id": "furnace",
    "name": "Furnace",
    "category": "refining",
    "unlockType": "milestone",
    "source": "Clint visits your farmhouse the morning after you mine or collect your first Copper Ore.",
    "ingredients": [
      { "id": "copper-ore", "qty": 20 },
      { "id": "stone", "qty": 25 }
    ]
  },
  {
    "id": "heavy-furnace",
    "name": "Heavy Furnace",
    "category": "refining",
    "unlockType": "mastery",
    "source": "Mining Mastery (claim in the Mastery Cave in Cindersap Forest after reaching Level 10 in all skills).",
    "ingredients": [
      { "id": "furnace", "qty": 2 },
      { "id": "iron-bar", "qty": 3 },
      { "id": "stone", "qty": 50 }
    ]
  },
  {
    "id": "lightning-rod",
    "name": "Lightning Rod",
    "category": "refining",
    "unlockType": "skill",
    "source": "Foraging Level 6",
    "ingredients": [
      { "id": "iron-bar", "qty": 1 },
      { "id": "refined-quartz", "qty": 1 },
      { "id": "bat-wing", "qty": 5 }
    ]
  },
  {
    "id": "solar-panel",
    "name": "Solar Panel",
    "category": "refining",
    "unlockType": "special-order",
    "source": "Complete Caroline's Special Order 'Island Ingredients' (harvest and ship 100 Taro Root, Ginger, or Pineapple).",
    "ingredients": [
      { "id": "refined-quartz", "qty": 10 },
      { "id": "iron-bar", "qty": 5 },
      { "id": "gold-bar", "qty": 5 }
    ]
  },
  {
    "id": "recycling-machine",
    "name": "Recycling Machine",
    "category": "refining",
    "unlockType": "skill",
    "source": "Fishing Level 4",
    "ingredients": [
      { "id": "wood", "qty": 25 },
      { "id": "stone", "qty": 25 },
      { "id": "iron-bar", "qty": 1 }
    ]
  },
  {
    "id": "seed-maker",
    "name": "Seed Maker",
    "category": "refining",
    "unlockType": "skill",
    "source": "Farming Level 9",
    "ingredients": [
      { "id": "wood", "qty": 25 },
      { "id": "coal", "qty": 10 },
      { "id": "gold-bar", "qty": 1 }
    ]
  },
  {
    "id": "slime-incubator",
    "name": "Slime Incubator",
    "category": "refining",
    "unlockType": "skill",
    "source": "Combat Level 8",
    "ingredients": [
      { "id": "iridium-bar", "qty": 2 },
      { "id": "slime", "qty": 100 }
    ]
  },
  {
    "id": "ostrich-incubator",
    "name": "Ostrich Incubator",
    "category": "refining",
    "unlockType": "quest",
    "source": "Complete Professor Snail's Island Field Office collection on Ginger Island (all fossils & surveys).",
    "ingredients": [
      { "id": "bone-fragment", "qty": 50 },
      { "id": "hardwood", "qty": 50 },
      { "id": "cinder-shard", "qty": 20 }
    ]
  },
  {
    "id": "slime-egg-press",
    "name": "Slime Egg-Press",
    "category": "refining",
    "unlockType": "skill",
    "source": "Combat Level 6",
    "ingredients": [
      { "id": "coal", "qty": 25 },
      { "id": "fire-quartz", "qty": 1 },
      { "id": "battery-pack", "qty": 1 }
    ]
  },
  {
    "id": "tapper",
    "name": "Tapper",
    "category": "refining",
    "unlockType": "skill",
    "source": "Foraging Level 4",
    "ingredients": [
      { "id": "wood", "qty": 40 },
      { "id": "copper-bar", "qty": 2 }
    ]
  },
  {
    "id": "heavy-tapper",
    "name": "Heavy Tapper",
    "category": "refining",
    "unlockType": "shop",
    "source": "Buy in Qi's Walnut Room (Ginger Island) for 20 Qi Gems.",
    "ingredients": [
      { "id": "hardwood", "qty": 30 },
      { "id": "radioactive-bar", "qty": 1 }
    ]
  },
  {
    "id": "worm-bin",
    "name": "Worm Bin",
    "category": "refining",
    "unlockType": "skill",
    "source": "Fishing Level 4",
    "ingredients": [
      { "id": "hardwood", "qty": 15 },
      { "id": "gold-bar", "qty": 1 },
      { "id": "iron-bar", "qty": 1 },
      { "id": "fiber", "qty": 50 }
    ]
  },
  {
    "id": "deluxe-worm-bin",
    "name": "Deluxe Worm Bin",
    "category": "refining",
    "unlockType": "skill",
    "source": "Fishing Level 8",
    "ingredients": [
      { "id": "worm-bin", "qty": 1 },
      { "id": "moss", "qty": 30 }
    ]
  },
  {
    "id": "bone-mill",
    "name": "Bone Mill",
    "category": "refining",
    "unlockType": "special-order",
    "source": "Complete Gunther's Special Order 'Fragments of the Past' (collect 100 Bone Fragments).",
    "ingredients": [
      { "id": "bone-fragment", "qty": 10 },
      { "id": "clay", "qty": 3 },
      { "id": "stone", "qty": 20 }
    ]
  },
  {
    "id": "geode-crusher",
    "name": "Geode Crusher",
    "category": "refining",
    "unlockType": "special-order",
    "source": "Complete Clint's Special Order 'Cave Patrol' (slay 50 of the requested mine monster).",
    "ingredients": [
      { "id": "gold-bar", "qty": 2 },
      { "id": "stone", "qty": 50 },
      { "id": "diamond", "qty": 1 }
    ]
  },
  {
    "id": "mushroom-log",
    "name": "Mushroom Log",
    "category": "refining",
    "unlockType": "skill",
    "source": "Foraging Level 4",
    "ingredients": [
      { "id": "hardwood", "qty": 10 },
      { "id": "moss", "qty": 10 }
    ]
  },
  {
    "id": "bait-maker",
    "name": "Bait Maker",
    "category": "refining",
    "unlockType": "skill",
    "source": "Fishing Level 6",
    "ingredients": [
      { "id": "iron-bar", "qty": 3 },
      { "id": "coral", "qty": 3 },
      { "id": "sea-urchin", "qty": 1 }
    ]
  },
  {
    "id": "tub-o-flowers",
    "name": "Tub o' Flowers",
    "category": "furniture",
    "unlockType": "shop",
    "source": "Buy at Pierre's booth during the Flower Dance (Spring 24) for 1,000g.",
    "ingredients": [
      { "id": "wood", "qty": 15 },
      { "id": "tulip-bulb", "qty": 1 },
      { "id": "jazz-seeds", "qty": 1 },
      { "id": "poppy-seeds", "qty": 1 },
      { "id": "spangle-seeds", "qty": 1 }
    ]
  },
  {
    "id": "wicked-statue",
    "name": "Wicked Statue",
    "category": "furniture",
    "unlockType": "shop",
    "source": "Buy from Krobus in the Sewers for 1,000g (requires Rusty Key from donating 60 items to the Museum).",
    "ingredients": [
      { "id": "stone", "qty": 25 },
      { "id": "coal", "qty": 5 }
    ]
  },
  {
    "id": "flute-block",
    "name": "Flute Block",
    "category": "furniture",
    "unlockType": "friendship",
    "source": "Robin's 6-heart event (enter the Carpenter's Shop when Robin is inside).",
    "ingredients": [
      { "id": "wood", "qty": 10 },
      { "id": "copper-ore", "qty": 2 },
      { "id": "fiber", "qty": 20 }
    ]
  },
  {
    "id": "drum-block",
    "name": "Drum Block",
    "category": "furniture",
    "unlockType": "friendship",
    "source": "Robin's 6-heart event (enter the Carpenter's Shop when Robin is inside).",
    "ingredients": [
      { "id": "stone", "qty": 10 },
      { "id": "copper-ore", "qty": 2 },
      { "id": "fiber", "qty": 20 }
    ]
  },
  {
    "id": "chest",
    "name": "Chest",
    "category": "storage",
    "unlockType": "starter",
    "source": "Known from the start",
    "ingredients": [
      { "id": "wood", "qty": 50 }
    ]
  },
  {
    "id": "stone-chest",
    "name": "Stone Chest",
    "category": "storage",
    "unlockType": "special-order",
    "source": "Complete Robin's Special Order 'Robin's Resource Rush' (gather 1,000 Wood or Stone in 7 days).",
    "ingredients": [
      { "id": "stone", "qty": 50 }
    ]
  },
  {
    "id": "big-chest",
    "name": "Big Chest",
    "category": "storage",
    "unlockType": "shop",
    "source": "Buy at Robin's Carpenter's Shop for 5,000g.",
    "ingredients": [
      { "id": "wood", "qty": 120 },
      { "id": "copper-bar", "qty": 2 }
    ]
  },
  {
    "id": "big-stone-chest",
    "name": "Big Stone Chest",
    "category": "storage",
    "unlockType": "shop",
    "source": "Buy from the Dwarf in the Mines for 5,000g (requires Dwarvish Translation Guide from donating all 4 Dwarf Scrolls).",
    "ingredients": [
      { "id": "stone", "qty": 250 }
    ]
  },
  {
    "id": "wood-sign",
    "name": "Wood Sign",
    "category": "signs",
    "unlockType": "starter",
    "source": "Known from the start",
    "ingredients": [
      { "id": "wood", "qty": 25 }
    ]
  },
  {
    "id": "stone-sign",
    "name": "Stone Sign",
    "category": "signs",
    "unlockType": "starter",
    "source": "Known from the start",
    "ingredients": [
      { "id": "stone", "qty": 25 }
    ]
  },
  {
    "id": "dark-sign",
    "name": "Dark Sign",
    "category": "signs",
    "unlockType": "friendship",
    "source": "Mail from Krobus after reaching 3+ hearts.",
    "ingredients": [
      { "id": "bat-wing", "qty": 5 },
      { "id": "bone-fragment", "qty": 5 }
    ]
  },
  {
    "id": "text-sign",
    "name": "Text Sign",
    "category": "signs",
    "unlockType": "starter",
    "source": "Known from the start",
    "ingredients": [
      { "id": "wood", "qty": 25 }
    ]
  },
  {
    "id": "garden-pot",
    "name": "Garden Pot",
    "category": "misc",
    "unlockType": "milestone",
    "source": "Evelyn visits your farmhouse in the morning after completing the Greenhouse.",
    "ingredients": [
      { "id": "clay", "qty": 1 },
      { "id": "stone", "qty": 10 },
      { "id": "refined-quartz", "qty": 1 }
    ]
  },
  {
    "id": "scarecrow",
    "name": "Scarecrow",
    "category": "misc",
    "unlockType": "skill",
    "source": "Farming Level 1",
    "ingredients": [
      { "id": "wood", "qty": 50 },
      { "id": "coal", "qty": 1 },
      { "id": "fiber", "qty": 20 }
    ]
  },
  {
    "id": "deluxe-scarecrow",
    "name": "Deluxe Scarecrow",
    "category": "misc",
    "unlockType": "milestone",
    "source": "Mail from the Z.C. Rarecrow Society the day after collecting all 8 Rarecrows.",
    "ingredients": [
      { "id": "wood", "qty": 50 },
      { "id": "fiber", "qty": 40 },
      { "id": "iridium-ore", "qty": 1 }
    ]
  },
  {
    "id": "staircase",
    "name": "Staircase",
    "category": "misc",
    "unlockType": "skill",
    "source": "Mining Level 2",
    "ingredients": [
      { "id": "stone", "qty": 99 }
    ]
  },
  {
    "id": "explosive-ammo",
    "name": "Explosive Ammo",
    "category": "misc",
    "unlockType": "skill",
    "source": "Combat Level 8",
    "yield": 5,
    "ingredients": [
      { "id": "iron-bar", "qty": 1 },
      { "id": "coal", "qty": 2 }
    ]
  },
  {
    "id": "transmute-fe",
    "name": "Transmute (Fe)",
    "category": "misc",
    "unlockType": "skill",
    "source": "Mining Level 4",
    "ingredients": [
      { "id": "copper-bar", "qty": 3 }
    ]
  },
  {
    "id": "transmute-au",
    "name": "Transmute (Au)",
    "category": "misc",
    "unlockType": "skill",
    "source": "Mining Level 7",
    "ingredients": [
      { "id": "iron-bar", "qty": 2 }
    ]
  },
  {
    "id": "mini-jukebox",
    "name": "Mini-Jukebox",
    "category": "misc",
    "unlockType": "friendship",
    "source": "Gus's 5-heart event (Gus visits your farmhouse in the morning after reaching 5 hearts).",
    "ingredients": [
      { "id": "iron-bar", "qty": 2 },
      { "id": "battery-pack", "qty": 1 }
    ]
  },
  {
    "id": "mini-obelisk",
    "name": "Mini-Obelisk",
    "category": "misc",
    "unlockType": "special-order",
    "source": "Complete the Wizard's Special Order 'A Curious Substance' (find and deliver Ectoplasm from Ghosts).",
    "ingredients": [
      { "id": "hardwood", "qty": 30 },
      { "id": "solar-essence", "qty": 20 },
      { "id": "gold-bar", "qty": 3 }
    ]
  },
  {
    "id": "farm-computer",
    "name": "Farm Computer",
    "category": "misc",
    "unlockType": "special-order",
    "source": "Complete Demetrius's Special Order 'Aquatic Overpopulation' or 'Biome Balance' (catch the requested fish).",
    "ingredients": [
      { "id": "dwarf-gadget", "qty": 1 },
      { "id": "battery-pack", "qty": 1 },
      { "id": "refined-quartz", "qty": 10 }
    ]
  },
  {
    "id": "hopper",
    "name": "Hopper",
    "category": "misc",
    "unlockType": "shop",
    "source": "Buy in Qi's Walnut Room (Ginger Island) for 50 Qi Gems.",
    "ingredients": [
      { "id": "hardwood", "qty": 10 },
      { "id": "iridium-bar", "qty": 1 },
      { "id": "radioactive-bar", "qty": 1 }
    ]
  },
  {
    "id": "cookout-kit",
    "name": "Cookout Kit",
    "category": "misc",
    "unlockType": "skill",
    "source": "Foraging Level 3",
    "ingredients": [
      { "id": "wood", "qty": 15 },
      { "id": "fiber", "qty": 10 },
      { "id": "coal", "qty": 3 }
    ]
  },
  {
    "id": "tent-kit",
    "name": "Tent Kit",
    "category": "misc",
    "unlockType": "skill",
    "source": "Foraging Level 8",
    "ingredients": [
      { "id": "hardwood", "qty": 10 },
      { "id": "fiber", "qty": 25 },
      { "id": "cloth", "qty": 1 }
    ]
  },
  {
    "id": "statue-of-the-dwarf-king",
    "name": "Statue Of The Dwarf King",
    "category": "misc",
    "unlockType": "mastery",
    "source": "Mining Mastery (claim in the Mastery Cave in Cindersap Forest after reaching Level 10 in all skills).",
    "ingredients": [
      { "id": "iridium-bar", "qty": 20 }
    ]
  },
  {
    "id": "statue-of-blessings",
    "name": "Statue Of Blessings",
    "category": "misc",
    "unlockType": "mastery",
    "source": "Farming Mastery (claim in the Mastery Cave in Cindersap Forest after reaching Level 10 in all skills).",
    "ingredients": [
      { "id": "sap", "qty": 999 },
      { "id": "fiber", "qty": 999 },
      { "id": "stone", "qty": 999 },
      { "id": "moss", "qty": 333 }
    ]
  },
  {
    "id": "anvil",
    "name": "Anvil",
    "category": "misc",
    "unlockType": "mastery",
    "source": "Combat Mastery (claim in the Mastery Cave in Cindersap Forest after reaching Level 10 in all skills).",
    "ingredients": [
      { "id": "iron-bar", "qty": 50 }
    ]
  },
  {
    "id": "mini-forge",
    "name": "Mini-Forge",
    "category": "misc",
    "unlockType": "mastery",
    "source": "Combat Mastery (claim in the Mastery Cave in Cindersap Forest after reaching Level 10 in all skills).",
    "ingredients": [
      { "id": "dragon-tooth", "qty": 5 },
      { "id": "iron-bar", "qty": 10 },
      { "id": "gold-bar", "qty": 10 },
      { "id": "iridium-bar", "qty": 5 }
    ]
  }
];
