/* Mirror of villagers.json so this page opens without a server. */
const VILLAGERS = [
  {
    "id": "abigail",
    "name": "Abigail",
    "marriageable": true,
    "targetHearts": 8,
    "birthday": { "season": "fall", "day": 13 },
    "lovedItems": [
      "Amethyst",
      "Banana Pudding",
      "Blackberry Cobbler",
      "Chocolate Cake",
      "Monster Compendium",
      "Pufferfish",
      "Pumpkin",
      "Spicy Eel"
    ]
  },
  {
    "id": "alex",
    "name": "Alex",
    "marriageable": true,
    "targetHearts": 8,
    "birthday": { "season": "summer", "day": 13 },
    "lovedItems": [
      "Complete Breakfast",
      "Jack Be Nimble, Jack Be Thick",
      "Salmon Dinner"
    ]
  },
  {
    "id": "caroline",
    "name": "Caroline",
    "marriageable": false,
    "targetHearts": 10,
    "birthday": { "season": "winter", "day": 7 },
    "lovedItems": [
      "Fish Taco",
      "Green Tea",
      "Summer Spangle",
      "Tropical Curry"
    ]
  },
  {
    "id": "clint",
    "name": "Clint",
    "marriageable": false,
    "targetHearts": 10,
    "birthday": { "season": "winter", "day": 26 },
    "lovedItems": [
      "Amethyst",
      "Aquamarine",
      "Artichoke Dip",
      "Emerald",
      "Fiddlehead Risotto",
      "Gold Bar",
      "Iridium Bar",
      "Jade",
      "Omni Geode",
      "Ruby",
      "Topaz"
    ]
  },
  {
    "id": "demetrius",
    "name": "Demetrius",
    "marriageable": false,
    "targetHearts": 10,
    "birthday": { "season": "summer", "day": 19 },
    "lovedItems": [
      "Bean Hotpot",
      "Ice Cream",
      "Rice Pudding",
      "Strawberry"
    ]
  },
  {
    "id": "dwarf",
    "name": "Dwarf",
    "marriageable": false,
    "targetHearts": 10,
    "birthday": { "season": "summer", "day": 22 },
    "lovedItems": [
      "Amethyst",
      "Aquamarine",
      "Emerald",
      "Jade",
      "Lava Eel",
      "Lemon Stone",
      "Omni Geode",
      "Ruby",
      "Topaz"
    ],
    "note": "In the Mines entrance (east wall). Requires the Dwarvish Translation Guide (donate all 4 Dwarf Scrolls) to gain friendship."
  },
  {
    "id": "elliott",
    "name": "Elliott",
    "marriageable": true,
    "targetHearts": 8,
    "birthday": { "season": "fall", "day": 5 },
    "lovedItems": [
      "Crab Cakes",
      "Duck Feather",
      "Lobster",
      "Pomegranate",
      "Squid Ink",
      "Tom Kha Soup"
    ]
  },
  {
    "id": "emily",
    "name": "Emily",
    "marriageable": true,
    "targetHearts": 8,
    "birthday": { "season": "spring", "day": 27 },
    "lovedItems": [
      "Amethyst",
      "Aquamarine",
      "Cloth",
      "Emerald",
      "Jade",
      "Parrot Egg",
      "Ruby",
      "Survival Burger",
      "Topaz",
      "Wool"
    ]
  },
  {
    "id": "evelyn",
    "name": "Evelyn",
    "marriageable": false,
    "targetHearts": 10,
    "birthday": { "season": "winter", "day": 20 },
    "lovedItems": [
      "Beet",
      "Chocolate Cake",
      "Diamond",
      "Fairy Rose",
      "Raisins",
      "Stuffing",
      "Tulip"
    ]
  },
  {
    "id": "george",
    "name": "George",
    "marriageable": false,
    "targetHearts": 10,
    "birthday": { "season": "fall", "day": 24 },
    "lovedItems": [
      "Fried Mushroom",
      "Leek"
    ]
  },
  {
    "id": "gus",
    "name": "Gus",
    "marriageable": false,
    "targetHearts": 10,
    "birthday": { "season": "summer", "day": 8 },
    "lovedItems": [
      "Diamond",
      "Escargot",
      "Fish Taco",
      "Orange",
      "Tropical Curry"
    ]
  },
  {
    "id": "haley",
    "name": "Haley",
    "marriageable": true,
    "targetHearts": 8,
    "birthday": { "season": "spring", "day": 14 },
    "lovedItems": [
      "Coconut",
      "Fruit Salad",
      "Pink Cake",
      "Sunflower"
    ],
    "universalExceptions": ["Hates Prismatic Shard"]
  },
  {
    "id": "harvey",
    "name": "Harvey",
    "marriageable": true,
    "targetHearts": 8,
    "birthday": { "season": "winter", "day": 14 },
    "lovedItems": [
      "Coffee",
      "Pickles",
      "Super Meal",
      "Truffle Oil",
      "Wine"
    ]
  },
  {
    "id": "jas",
    "name": "Jas",
    "marriageable": false,
    "targetHearts": 10,
    "birthday": { "season": "summer", "day": 4 },
    "lovedItems": [
      "Ancient Doll",
      "Fairy Box",
      "Fairy Rose",
      "Pink Cake",
      "Plum Pudding",
      "Strange Doll (green)",
      "Strange Doll (yellow)"
    ]
  },
  {
    "id": "jodi",
    "name": "Jodi",
    "marriageable": false,
    "targetHearts": 10,
    "birthday": { "season": "fall", "day": 11 },
    "lovedItems": [
      "Chocolate Cake",
      "Crispy Bass",
      "Diamond",
      "Eggplant Parmesan",
      "Fried Eel",
      "Pancakes",
      "Rhubarb Pie",
      "Vegetable Medley"
    ]
  },
  {
    "id": "kent",
    "name": "Kent",
    "marriageable": false,
    "targetHearts": 10,
    "birthday": { "season": "spring", "day": 4 },
    "lovedItems": [
      "Fiddlehead Risotto",
      "Roasted Hazelnuts"
    ],
    "note": "Arrives in Pelican Town on Spring 1, Year 2."
  },
  {
    "id": "krobus",
    "name": "Krobus",
    "marriageable": false,
    "targetHearts": 10,
    "birthday": { "season": "winter", "day": 1 },
    "lovedItems": [
      "Diamond",
      "Iridium Bar",
      "Monster Compendium",
      "Monster Musk",
      "Pumpkin",
      "Void Egg",
      "Void Mayonnaise",
      "Wild Horseradish"
    ],
    "note": "Lives in the Sewers (unlocks with the Rusty Key after donating 60 items to the Museum)."
  },
  {
    "id": "leah",
    "name": "Leah",
    "marriageable": true,
    "targetHearts": 8,
    "birthday": { "season": "winter", "day": 23 },
    "lovedItems": [
      "Goat Cheese",
      "Poppyseed Muffin",
      "Salad",
      "Stir Fry",
      "Truffle",
      "Vegetable Medley",
      "Wine"
    ]
  },
  {
    "id": "leo",
    "name": "Leo",
    "marriageable": false,
    "targetHearts": 10,
    "birthday": { "season": "summer", "day": 26 },
    "lovedItems": [
      "Duck Feather",
      "Mango",
      "Ostrich Egg",
      "Parrot Egg",
      "Poi"
    ],
    "note": "Found on Ginger Island (moves to the Mountain north of Linus's tent after his 6-heart event)."
  },
  {
    "id": "lewis",
    "name": "Lewis",
    "marriageable": false,
    "targetHearts": 10,
    "birthday": { "season": "spring", "day": 7 },
    "lovedItems": [
      "Autumn's Bounty",
      "Glazed Yams",
      "Green Tea",
      "Hot Pepper",
      "Vegetable Medley"
    ]
  },
  {
    "id": "linus",
    "name": "Linus",
    "marriageable": false,
    "targetHearts": 10,
    "birthday": { "season": "winter", "day": 3 },
    "lovedItems": [
      "Blueberry Tart",
      "Cactus Fruit",
      "Coconut",
      "Dish O' The Sea",
      "The Alleyway Buffet",
      "Yam"
    ]
  },
  {
    "id": "marnie",
    "name": "Marnie",
    "marriageable": false,
    "targetHearts": 10,
    "birthday": { "season": "fall", "day": 18 },
    "lovedItems": [
      "Diamond",
      "Farmer's Lunch",
      "Pink Cake",
      "Pumpkin Pie"
    ]
  },
  {
    "id": "maru",
    "name": "Maru",
    "marriageable": true,
    "targetHearts": 8,
    "birthday": { "season": "summer", "day": 10 },
    "lovedItems": [
      "Battery Pack",
      "Cauliflower",
      "Cheese Cauliflower",
      "Diamond",
      "Dwarf Gadget",
      "Gold Bar",
      "Iridium Bar",
      "Miner's Treat",
      "Pepper Poppers",
      "Radioactive Bar",
      "Rhubarb Pie",
      "Strawberry"
    ]
  },
  {
    "id": "pam",
    "name": "Pam",
    "marriageable": false,
    "targetHearts": 10,
    "birthday": { "season": "spring", "day": 18 },
    "lovedItems": [
      "Beer",
      "Cactus Fruit",
      "Glazed Yams",
      "Mead",
      "Pale Ale",
      "Parsnip",
      "Parsnip Soup",
      "Piña Colada"
    ]
  },
  {
    "id": "penny",
    "name": "Penny",
    "marriageable": true,
    "targetHearts": 8,
    "birthday": { "season": "fall", "day": 2 },
    "lovedItems": [
      "All Books",
      "Diamond",
      "Emerald",
      "Melon",
      "Poppy",
      "Poppyseed Muffin",
      "Red Plate",
      "Roots Platter",
      "Sandfish",
      "Tom Kha Soup"
    ],
    "universalExceptions": ["Hates Rabbit's Foot"]
  },
  {
    "id": "pierre",
    "name": "Pierre",
    "marriageable": false,
    "targetHearts": 10,
    "birthday": { "season": "spring", "day": 26 },
    "lovedItems": [
      "Fried Calamari",
      "Price Catalogue"
    ]
  },
  {
    "id": "robin",
    "name": "Robin",
    "marriageable": false,
    "targetHearts": 10,
    "birthday": { "season": "fall", "day": 21 },
    "lovedItems": [
      "Goat Cheese",
      "Peach",
      "Spaghetti",
      "Woody's Secret"
    ]
  },
  {
    "id": "sam",
    "name": "Sam",
    "marriageable": true,
    "targetHearts": 8,
    "birthday": { "season": "summer", "day": 17 },
    "lovedItems": [
      "Cactus Fruit",
      "Maple Bar",
      "Pizza",
      "Tigerseye"
    ]
  },
  {
    "id": "sandy",
    "name": "Sandy",
    "marriageable": false,
    "targetHearts": 10,
    "birthday": { "season": "fall", "day": 15 },
    "lovedItems": [
      "Crocus",
      "Daffodil",
      "Mango Sticky Rice",
      "Sweet Pea"
    ],
    "note": "Runs the Oasis in Calico Desert (unlocks after repairing the Bus)."
  },
  {
    "id": "sebastian",
    "name": "Sebastian",
    "marriageable": true,
    "targetHearts": 8,
    "birthday": { "season": "winter", "day": 10 },
    "lovedItems": [
      "Frog Egg",
      "Frozen Tear",
      "Obsidian",
      "Pumpkin Soup",
      "Sashimi",
      "Void Egg"
    ]
  },
  {
    "id": "shane",
    "name": "Shane",
    "marriageable": true,
    "targetHearts": 8,
    "birthday": { "season": "spring", "day": 20 },
    "lovedItems": [
      "Beer",
      "Hot Pepper",
      "Pepper Poppers",
      "Pizza"
    ]
  },
  {
    "id": "vincent",
    "name": "Vincent",
    "marriageable": false,
    "targetHearts": 10,
    "birthday": { "season": "spring", "day": 10 },
    "lovedItems": [
      "Cranberry Candy",
      "Frog Egg",
      "Ginger Ale",
      "Grape",
      "Pink Cake",
      "Snail"
    ]
  },
  {
    "id": "willy",
    "name": "Willy",
    "marriageable": false,
    "targetHearts": 10,
    "birthday": { "season": "summer", "day": 24 },
    "lovedItems": [
      "Catfish",
      "Diamond",
      "Gold Bar",
      "Iridium Bar",
      "Jewels Of The Sea",
      "Mead",
      "Octopus",
      "Pumpkin",
      "Sea Cucumber",
      "Sturgeon",
      "The Art O' Crabbing"
    ]
  },
  {
    "id": "wizard",
    "name": "Wizard",
    "marriageable": false,
    "targetHearts": 10,
    "birthday": { "season": "winter", "day": 17 },
    "lovedItems": [
      "Book of Mysteries",
      "Purple Mushroom",
      "Solar Essence",
      "Super Cucumber",
      "Void Essence"
    ]
  }
];
