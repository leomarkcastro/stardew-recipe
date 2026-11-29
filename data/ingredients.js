/* Mirror of ingredients.json so this page opens without a server. */
const INGREDIENTS = [
  {
    "id": "parsnip",
    "name": "Parsnip",
    "type": "crop",
    "seasons": ["spring"],
    "source": "Spring crop. Grows in 4 days."
  },
  {
    "id": "kale",
    "name": "Kale",
    "type": "crop",
    "seasons": ["spring"],
    "source": "Spring crop. Grows in 6 days. Harvest with a scythe."
  },
  {
    "id": "potato",
    "name": "Potato",
    "type": "crop",
    "seasons": ["spring"],
    "source": "Spring crop. Grows in 6 days. Sometimes yields an extra potato."
  },
  {
    "id": "blue-jazz",
    "name": "Blue Jazz",
    "type": "crop",
    "seasons": ["spring"],
    "source": "Spring flower. Grows in 7 days."
  },
  {
    "id": "green-bean",
    "name": "Green Bean",
    "type": "crop",
    "seasons": ["spring"],
    "source": "Spring trellis crop. First harvest in 10 days, then every 3 days."
  },
  {
    "id": "cauliflower",
    "name": "Cauliflower",
    "type": "crop",
    "seasons": ["spring"],
    "source": "Spring crop. Grows in 12 days. Can become a giant crop."
  },
  {
    "id": "rhubarb",
    "name": "Rhubarb",
    "type": "crop",
    "seasons": ["spring"],
    "source": "Spring crop. Grows in 13 days. Seeds are sold at the Oasis."
  },
  {
    "id": "garlic",
    "name": "Garlic",
    "type": "crop",
    "seasons": ["spring"],
    "source": "Spring crop. Grows in 4 days. Seeds are sold from year 2."
  },
  {
    "id": "hot-pepper",
    "name": "Hot Pepper",
    "type": "crop",
    "seasons": ["summer"],
    "source": "Summer crop. First harvest in 5 days, then every 3 days."
  },
  {
    "id": "radish",
    "name": "Radish",
    "type": "crop",
    "seasons": ["summer"],
    "source": "Summer crop. Grows in 6 days."
  },
  {
    "id": "poppy",
    "name": "Poppy",
    "type": "crop",
    "seasons": ["summer"],
    "source": "Summer flower. Grows in 7 days."
  },
  {
    "id": "tomato",
    "name": "Tomato",
    "type": "crop",
    "seasons": ["summer"],
    "source": "Summer crop. First harvest in 11 days, then every 4 days."
  },
  {
    "id": "melon",
    "name": "Melon",
    "type": "crop",
    "seasons": ["summer"],
    "source": "Summer crop. Grows in 12 days. Can become a giant crop."
  },
  {
    "id": "blueberry",
    "name": "Blueberry",
    "type": "crop",
    "seasons": ["summer"],
    "source": "Summer crop. First harvest in 13 days, then every 4 days. Drops several berries."
  },
  {
    "id": "corn",
    "name": "Corn",
    "type": "crop",
    "seasons": ["summer", "fall"],
    "source": "Summer and fall crop. First harvest in 14 days, then every 4 days."
  },
  {
    "id": "red-cabbage",
    "name": "Red Cabbage",
    "type": "crop",
    "seasons": ["summer"],
    "source": "Summer crop. Grows in 9 days. Seeds are sold from year 2."
  },
  {
    "id": "bok-choy",
    "name": "Bok Choy",
    "type": "crop",
    "seasons": ["fall"],
    "source": "Fall crop. Grows in 4 days."
  },
  {
    "id": "eggplant",
    "name": "Eggplant",
    "type": "crop",
    "seasons": ["fall"],
    "source": "Fall crop. First harvest in 5 days, then every 5 days."
  },
  {
    "id": "amaranth",
    "name": "Amaranth",
    "type": "crop",
    "seasons": ["fall"],
    "source": "Fall crop. Grows in 7 days. Harvest with a scythe."
  },
  {
    "id": "cranberries",
    "name": "Cranberries",
    "type": "crop",
    "seasons": ["fall"],
    "source": "Fall crop. First harvest in 7 days, then every 5 days. Drops two berries."
  },
  {
    "id": "yam",
    "name": "Yam",
    "type": "crop",
    "seasons": ["fall"],
    "source": "Fall crop. Grows in 10 days."
  },
  {
    "id": "pumpkin",
    "name": "Pumpkin",
    "type": "crop",
    "seasons": ["fall"],
    "source": "Fall crop. Grows in 13 days. Can become a giant crop."
  },
  {
    "id": "beet",
    "name": "Beet",
    "type": "crop",
    "seasons": ["fall"],
    "source": "Fall crop. Grows in 6 days. Seeds are sold at the Oasis."
  },
  {
    "id": "artichoke",
    "name": "Artichoke",
    "type": "crop",
    "seasons": ["fall"],
    "source": "Fall crop. Grows in 8 days. Seeds are sold from year 2."
  },
  {
    "id": "pineapple",
    "name": "Pineapple",
    "type": "crop",
    "seasons": ["all"],
    "source": "Ginger Island crop. The island has no seasons, so it can grow any time."
  },
  {
    "id": "taro-root",
    "name": "Taro Root",
    "type": "crop",
    "seasons": ["all"],
    "source": "Ginger Island crop. The island has no seasons, so it can grow any time."
  },
  {
    "id": "blackberry",
    "name": "Blackberry",
    "type": "forage",
    "seasons": ["fall"],
    "source": "Forage across Stardew Valley in fall. Bushes produce them during Blackberry Season."
  },
  {
    "id": "cave-carrot",
    "name": "Cave Carrot",
    "type": "forage",
    "seasons": ["all"],
    "source": "Till dirt in the mines. Available any time."
  },
  {
    "id": "common-mushroom",
    "name": "Common Mushroom",
    "type": "forage",
    "seasons": ["spring", "fall"],
    "source": "Forage in spring and fall. The farm mushroom cave also produces them all year."
  },
  {
    "id": "dandelion",
    "name": "Dandelion",
    "type": "forage",
    "seasons": ["spring"],
    "source": "Forage across Stardew Valley in spring."
  },
  {
    "id": "coconut",
    "name": "Coconut",
    "type": "forage",
    "seasons": ["all"],
    "source": "Forage in the desert and on Ginger Island. Available any time."
  },
  {
    "id": "fiddlehead-fern",
    "name": "Fiddlehead Fern",
    "type": "forage",
    "seasons": ["summer"],
    "source": "Forage in the Secret Woods in summer."
  },
  {
    "id": "hazelnut",
    "name": "Hazelnut",
    "type": "forage",
    "seasons": ["fall"],
    "source": "Forage across Stardew Valley in fall."
  },
  {
    "id": "wild-horseradish",
    "name": "Wild Horseradish",
    "type": "forage",
    "seasons": ["spring"],
    "source": "Forage across Stardew Valley in spring."
  },
  {
    "id": "leek",
    "name": "Leek",
    "type": "forage",
    "seasons": ["spring"],
    "source": "Forage across Stardew Valley in spring."
  },
  {
    "id": "morel",
    "name": "Morel",
    "type": "forage",
    "seasons": ["spring"],
    "source": "Forage in the Secret Woods and the mushroom cave in spring."
  },
  {
    "id": "wild-plum",
    "name": "Wild Plum",
    "type": "forage",
    "seasons": ["fall"],
    "source": "Forage across Stardew Valley in fall."
  },
  {
    "id": "winter-root",
    "name": "Winter Root",
    "type": "forage",
    "seasons": ["all"],
    "source": "Winter forage, or till dirt in the mines any time."
  },
  {
    "id": "ginger",
    "name": "Ginger",
    "type": "forage",
    "seasons": ["all"],
    "source": "Dig on Ginger Island, or as a drop from tiger slimes. Available any time."
  },
  {
    "id": "apple",
    "name": "Apple",
    "type": "tree-fruit",
    "seasons": ["fall"],
    "source": "Apple tree. Bears fruit in fall."
  },
  {
    "id": "apricot",
    "name": "Apricot",
    "type": "tree-fruit",
    "seasons": ["spring"],
    "source": "Apricot tree. Bears fruit in spring."
  },
  {
    "id": "banana",
    "name": "Banana",
    "type": "tree-fruit",
    "seasons": ["all"],
    "source": "Banana tree on Ginger Island. The island has no seasons, so it fruits any time."
  },
  {
    "id": "mango",
    "name": "Mango",
    "type": "tree-fruit",
    "seasons": ["all"],
    "source": "Mango tree on Ginger Island. The island has no seasons, so it fruits any time."
  },
  {
    "id": "egg",
    "name": "Egg (any)",
    "type": "animal",
    "seasons": ["all"],
    "source": "Chickens, ducks, void chickens, golden chickens, or ostriches. Any egg works, any time."
  },
  {
    "id": "milk",
    "name": "Milk (any)",
    "type": "animal",
    "seasons": ["all"],
    "source": "Cows or goats, including large milk. Any milk works, any time."
  },
  {
    "id": "cheese",
    "name": "Cheese",
    "type": "artisan",
    "seasons": ["all"],
    "source": "Cheese Press from any milk. About 3.3 hours. Any time."
  },
  {
    "id": "mayonnaise",
    "name": "Mayonnaise",
    "type": "artisan",
    "seasons": ["all"],
    "source": "Mayonnaise Machine from a chicken egg. About 3 hours. Any time."
  },
  {
    "id": "void-mayonnaise",
    "name": "Void Mayonnaise",
    "type": "artisan",
    "seasons": ["all"],
    "source": "Mayonnaise Machine from a void egg. About 3 hours. Any time."
  },
  {
    "id": "coffee",
    "name": "Coffee",
    "type": "artisan",
    "seasons": ["all"],
    "source": "Keg from 5 coffee beans, or buy at the Stardrop Saloon for 300g. Any time."
  },
  {
    "id": "maple-syrup",
    "name": "Maple Syrup",
    "type": "misc",
    "seasons": ["all"],
    "source": "Tap a maple tree. Takes 7 to 8 days. Any time."
  },
  {
    "id": "squid-ink",
    "name": "Squid Ink",
    "type": "misc",
    "seasons": ["all"],
    "source": "Drop from Squid Kid or Blue Squid, or a fish pond with squid. Any time."
  },
  {
    "id": "moss",
    "name": "Moss",
    "type": "misc",
    "seasons": ["all"],
    "source": "Scrape mossy trees. Grows in every season."
  },
  {
    "id": "tuna",
    "name": "Tuna",
    "type": "fish",
    "seasons": ["all"],
    "source": "Ocean in summer and winter, 6am–7pm. Ginger Island ocean any day."
  },
  {
    "id": "sardine",
    "name": "Sardine",
    "type": "fish",
    "seasons": ["spring", "fall", "winter"],
    "source": "Ocean, 6am–7pm, in spring, fall, and winter."
  },
  {
    "id": "bream",
    "name": "Bream",
    "type": "fish",
    "seasons": ["all"],
    "source": "Town and forest rivers, 6pm–2am. Any season."
  },
  {
    "id": "largemouth-bass",
    "name": "Largemouth Bass",
    "type": "fish",
    "seasons": ["all"],
    "source": "Mountain lake, 6am–7pm. Any season."
  },
  {
    "id": "rainbow-trout",
    "name": "Rainbow Trout",
    "type": "fish",
    "seasons": ["summer"],
    "source": "Rivers and the mountain lake in summer, on sunny days, 6am–7pm."
  },
  {
    "id": "salmon",
    "name": "Salmon",
    "type": "fish",
    "seasons": ["fall"],
    "source": "Town river, forest river, and the waterfall in fall, 6am–7pm."
  },
  {
    "id": "flounder",
    "name": "Flounder",
    "type": "fish",
    "seasons": ["all"],
    "source": "Ocean in spring and summer, 6am–8pm. Ginger Island ocean any day."
  },
  {
    "id": "midnight-carp",
    "name": "Midnight Carp",
    "type": "fish",
    "seasons": ["all"],
    "source": "Mountain lake and forest pond in fall and winter, 10pm–2am. Ginger Island rivers any day."
  },
  {
    "id": "carp",
    "name": "Carp",
    "type": "fish",
    "seasons": ["all"],
    "source": "Mountain lake, forest pond, sewers, Secret Woods, and the Mutant Bug Lair. Any time."
  },
  {
    "id": "sunfish",
    "name": "Sunfish",
    "type": "fish",
    "seasons": ["spring", "summer"],
    "source": "Town and forest rivers in spring and summer, on sun or wind, 6am–7pm."
  },
  {
    "id": "eel",
    "name": "Eel",
    "type": "fish",
    "seasons": ["spring", "fall"],
    "source": "Ocean in spring and fall, while it is raining, 4pm–2am."
  },
  {
    "id": "squid",
    "name": "Squid",
    "type": "fish",
    "seasons": ["winter"],
    "source": "Ocean in winter, 6pm–2am."
  },
  {
    "id": "sea-cucumber",
    "name": "Sea Cucumber",
    "type": "fish",
    "seasons": ["fall", "winter"],
    "source": "Ocean in fall and winter, 6am–7pm."
  },
  {
    "id": "any-fish",
    "name": "Fish (any)",
    "type": "fish",
    "seasons": ["all"],
    "source": "Any fish counts, including crab-pot catches. Available any time."
  },
  {
    "id": "seaweed",
    "name": "Seaweed",
    "type": "fish",
    "seasons": ["all"],
    "source": "Ocean fishing, or forage in the Ginger Island tide pools. Any time."
  },
  {
    "id": "green-algae",
    "name": "Green Algae",
    "type": "fish",
    "seasons": ["all"],
    "source": "Freshwater fishing, or monster drops in the mines and Secret Woods. Any time."
  },
  {
    "id": "white-algae",
    "name": "White Algae",
    "type": "fish",
    "seasons": ["all"],
    "source": "Mines, sewers, Mutant Bug Lair, and Witch's Swamp. Any time."
  },
  {
    "id": "lobster",
    "name": "Lobster",
    "type": "crab-pot",
    "seasons": ["all"],
    "source": "Ocean crab pot. Any time."
  },
  {
    "id": "clam",
    "name": "Clam",
    "type": "crab-pot",
    "seasons": ["all"],
    "source": "Ocean crab pot, or forage on the beach. Any time."
  },
  {
    "id": "crayfish",
    "name": "Crayfish",
    "type": "crab-pot",
    "seasons": ["all"],
    "source": "Freshwater crab pot. Any time."
  },
  {
    "id": "crab",
    "name": "Crab",
    "type": "crab-pot",
    "seasons": ["all"],
    "source": "Ocean crab pot, or a drop from rock crabs and lava crabs. Any time."
  },
  {
    "id": "mussel",
    "name": "Mussel",
    "type": "crab-pot",
    "seasons": ["all"],
    "source": "Ocean crab pot, or forage on the beach. Any time."
  },
  {
    "id": "shrimp",
    "name": "Shrimp",
    "type": "crab-pot",
    "seasons": ["all"],
    "source": "Ocean crab pot. Any time."
  },
  {
    "id": "snail",
    "name": "Snail",
    "type": "crab-pot",
    "seasons": ["all"],
    "source": "Freshwater crab pot. Any time."
  },
  {
    "id": "periwinkle",
    "name": "Periwinkle",
    "type": "crab-pot",
    "seasons": ["all"],
    "source": "Freshwater crab pot. Any time."
  },
  {
    "id": "sugar",
    "name": "Sugar",
    "type": "shop",
    "seasons": ["all"],
    "source": "Pierre's for 100g, or mill beets. Any time."
  },
  {
    "id": "wheat-flour",
    "name": "Wheat Flour",
    "type": "shop",
    "seasons": ["all"],
    "source": "Pierre's for 100g, or mill wheat. Any time."
  },
  {
    "id": "rice",
    "name": "Rice",
    "type": "shop",
    "seasons": ["all"],
    "source": "Pierre's for 200g, or mill unmilled rice. Any time."
  },
  {
    "id": "oil",
    "name": "Oil",
    "type": "shop",
    "seasons": ["all"],
    "source": "Pierre's for 200g, or the Oil Maker. Any time."
  },
  {
    "id": "vinegar",
    "name": "Vinegar",
    "type": "shop",
    "seasons": ["all"],
    "source": "Pierre's for 200g, or rice in a keg. Any time."
  },
  {
    "id": "fried-egg",
    "name": "Fried Egg",
    "type": "cooked",
    "seasons": [],
    "source": "Cook the Fried Egg recipe. Also used in Complete Breakfast."
  },
  {
    "id": "hashbrowns",
    "name": "Hashbrowns",
    "type": "cooked",
    "seasons": [],
    "source": "Cook the Hashbrowns recipe. Also used in Complete Breakfast and Dish O' The Sea."
  },
  {
    "id": "pancakes",
    "name": "Pancakes",
    "type": "cooked",
    "seasons": [],
    "source": "Cook the Pancakes recipe. Also used in Complete Breakfast."
  },
  {
    "id": "tortilla",
    "name": "Tortilla",
    "type": "cooked",
    "seasons": [],
    "source": "Cook the Tortilla recipe. Also used in Fish Taco and Lucky Lunch."
  },
  {
    "id": "bread",
    "name": "Bread",
    "type": "cooked",
    "seasons": [],
    "source": "Cook the Bread recipe. Also used in Bruschetta, Stuffing, and Survival Burger."
  },
  {
    "id": "omelet",
    "name": "Omelet",
    "type": "cooked",
    "seasons": [],
    "source": "Cook the Omelet recipe. Also used in Farmer's Lunch."
  }
];
