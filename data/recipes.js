/* Mirror of recipes.json so this page opens without a server. */
const RECIPES = [
  {
    "id": "fried-egg",
    "name": "Fried Egg",
    "source": "Known from the start",
    "ingredients": [{ "id": "egg", "qty": 1 }]
  },
  {
    "id": "omelet",
    "name": "Omelet",
    "source": "Queen of Sauce, Spring 28, Year 1. Also sold at the Saloon for 100g.",
    "ingredients": [
      { "id": "egg", "qty": 1 },
      { "id": "milk", "qty": 1 }
    ]
  },
  {
    "id": "salad",
    "name": "Salad",
    "source": "Emily, 3 hearts",
    "ingredients": [
      { "id": "leek", "qty": 1 },
      { "id": "dandelion", "qty": 1 },
      { "id": "vinegar", "qty": 1 }
    ]
  },
  {
    "id": "cheese-cauliflower",
    "name": "Cheese Cauliflower",
    "source": "Pam, 3 hearts",
    "ingredients": [
      { "id": "cauliflower", "qty": 1 },
      { "id": "cheese", "qty": 1 }
    ]
  },
  {
    "id": "baked-fish",
    "name": "Baked Fish",
    "source": "Queen of Sauce, Summer 7, Year 1",
    "ingredients": [
      { "id": "sunfish", "qty": 1 },
      { "id": "bream", "qty": 1 },
      { "id": "wheat-flour", "qty": 1 }
    ]
  },
  {
    "id": "parsnip-soup",
    "name": "Parsnip Soup",
    "source": "Caroline, 3 hearts",
    "ingredients": [
      { "id": "parsnip", "qty": 1 },
      { "id": "milk", "qty": 1 },
      { "id": "vinegar", "qty": 1 }
    ]
  },
  {
    "id": "vegetable-medley",
    "name": "Vegetable Medley",
    "source": "Caroline, 7 hearts",
    "ingredients": [
      { "id": "tomato", "qty": 1 },
      { "id": "beet", "qty": 1 }
    ]
  },
  {
    "id": "complete-breakfast",
    "name": "Complete Breakfast",
    "source": "Queen of Sauce, Spring 21, Year 2",
    "ingredients": [
      { "id": "fried-egg", "qty": 1 },
      { "id": "milk", "qty": 1 },
      { "id": "hashbrowns", "qty": 1 },
      { "id": "pancakes", "qty": 1 }
    ]
  },
  {
    "id": "fried-calamari",
    "name": "Fried Calamari",
    "source": "Jodi, 3 hearts",
    "ingredients": [
      { "id": "squid", "qty": 1 },
      { "id": "wheat-flour", "qty": 1 },
      { "id": "oil", "qty": 1 }
    ]
  },
  {
    "id": "strange-bun",
    "name": "Strange Bun",
    "source": "Shane, 7 hearts",
    "ingredients": [
      { "id": "wheat-flour", "qty": 1 },
      { "id": "periwinkle", "qty": 1 },
      { "id": "void-mayonnaise", "qty": 1 }
    ]
  },
  {
    "id": "lucky-lunch",
    "name": "Lucky Lunch",
    "source": "Queen of Sauce, Spring 28, Year 2",
    "ingredients": [
      { "id": "sea-cucumber", "qty": 1 },
      { "id": "tortilla", "qty": 1 },
      { "id": "blue-jazz", "qty": 1 }
    ]
  },
  {
    "id": "fried-mushroom",
    "name": "Fried Mushroom",
    "source": "Demetrius, 3 hearts",
    "ingredients": [
      { "id": "common-mushroom", "qty": 1 },
      { "id": "morel", "qty": 1 },
      { "id": "oil", "qty": 1 }
    ]
  },
  {
    "id": "pizza",
    "name": "Pizza",
    "source": "Queen of Sauce, Spring 7, Year 2. Also sold at the Saloon for 150g.",
    "ingredients": [
      { "id": "wheat-flour", "qty": 1 },
      { "id": "tomato", "qty": 1 },
      { "id": "cheese", "qty": 1 }
    ]
  },
  {
    "id": "bean-hotpot",
    "name": "Bean Hotpot",
    "source": "Clint, 7 hearts",
    "ingredients": [{ "id": "green-bean", "qty": 2 }]
  },
  {
    "id": "glazed-yams",
    "name": "Glazed Yams",
    "source": "Queen of Sauce, Fall 21, Year 1",
    "ingredients": [
      { "id": "yam", "qty": 1 },
      { "id": "sugar", "qty": 1 }
    ]
  },
  {
    "id": "carp-surprise",
    "name": "Carp Surprise",
    "source": "Queen of Sauce, Summer 7, Year 2",
    "ingredients": [{ "id": "carp", "qty": 4 }]
  },
  {
    "id": "hashbrowns",
    "name": "Hashbrowns",
    "source": "Queen of Sauce, Spring 14, Year 2. Also sold at the Saloon for 50g.",
    "ingredients": [
      { "id": "potato", "qty": 1 },
      { "id": "oil", "qty": 1 }
    ]
  },
  {
    "id": "pancakes",
    "name": "Pancakes",
    "source": "Queen of Sauce, Summer 14, Year 1. Also sold at the Saloon for 100g.",
    "ingredients": [
      { "id": "wheat-flour", "qty": 1 },
      { "id": "egg", "qty": 1 }
    ]
  },
  {
    "id": "salmon-dinner",
    "name": "Salmon Dinner",
    "source": "Gus, 3 hearts",
    "ingredients": [
      { "id": "salmon", "qty": 1 },
      { "id": "amaranth", "qty": 1 },
      { "id": "kale", "qty": 1 }
    ]
  },
  {
    "id": "fish-taco",
    "name": "Fish Taco",
    "source": "Linus, 7 hearts",
    "ingredients": [
      { "id": "tuna", "qty": 1 },
      { "id": "tortilla", "qty": 1 },
      { "id": "red-cabbage", "qty": 1 },
      { "id": "mayonnaise", "qty": 1 }
    ]
  },
  {
    "id": "crispy-bass",
    "name": "Crispy Bass",
    "source": "Kent, 3 hearts",
    "ingredients": [
      { "id": "largemouth-bass", "qty": 1 },
      { "id": "wheat-flour", "qty": 1 },
      { "id": "oil", "qty": 1 }
    ]
  },
  {
    "id": "pepper-poppers",
    "name": "Pepper Poppers",
    "source": "Shane, 3 hearts",
    "ingredients": [
      { "id": "hot-pepper", "qty": 1 },
      { "id": "cheese", "qty": 1 }
    ]
  },
  {
    "id": "bread",
    "name": "Bread",
    "source": "Queen of Sauce, Summer 28, Year 1. Also sold at the Saloon for 100g.",
    "ingredients": [{ "id": "wheat-flour", "qty": 1 }]
  },
  {
    "id": "tom-kha-soup",
    "name": "Tom Kha Soup",
    "source": "Sandy, 7 hearts",
    "ingredients": [
      { "id": "coconut", "qty": 1 },
      { "id": "shrimp", "qty": 1 },
      { "id": "common-mushroom", "qty": 1 }
    ]
  },
  {
    "id": "trout-soup",
    "name": "Trout Soup",
    "source": "Queen of Sauce, Fall 14, Year 1",
    "ingredients": [
      { "id": "rainbow-trout", "qty": 1 },
      { "id": "green-algae", "qty": 1 }
    ]
  },
  {
    "id": "chocolate-cake",
    "name": "Chocolate Cake",
    "source": "Queen of Sauce, Winter 14, Year 1",
    "ingredients": [
      { "id": "wheat-flour", "qty": 1 },
      { "id": "sugar", "qty": 1 },
      { "id": "egg", "qty": 1 }
    ]
  },
  {
    "id": "pink-cake",
    "name": "Pink Cake",
    "source": "Queen of Sauce, Summer 21, Year 2",
    "ingredients": [
      { "id": "melon", "qty": 1 },
      { "id": "wheat-flour", "qty": 1 },
      { "id": "sugar", "qty": 1 },
      { "id": "egg", "qty": 1 }
    ]
  },
  {
    "id": "rhubarb-pie",
    "name": "Rhubarb Pie",
    "source": "Marnie, 7 hearts",
    "ingredients": [
      { "id": "rhubarb", "qty": 1 },
      { "id": "wheat-flour", "qty": 1 },
      { "id": "sugar", "qty": 1 }
    ]
  },
  {
    "id": "cookie",
    "name": "Cookie",
    "source": "Evelyn, 4-heart event",
    "ingredients": [
      { "id": "wheat-flour", "qty": 1 },
      { "id": "sugar", "qty": 1 },
      { "id": "egg", "qty": 1 }
    ]
  },
  {
    "id": "spaghetti",
    "name": "Spaghetti",
    "source": "Lewis, 3 hearts",
    "ingredients": [
      { "id": "wheat-flour", "qty": 1 },
      { "id": "tomato", "qty": 1 }
    ]
  },
  {
    "id": "fried-eel",
    "name": "Fried Eel",
    "source": "George, 3 hearts",
    "ingredients": [
      { "id": "eel", "qty": 1 },
      { "id": "oil", "qty": 1 }
    ]
  },
  {
    "id": "spicy-eel",
    "name": "Spicy Eel",
    "source": "George, 7 hearts",
    "ingredients": [
      { "id": "eel", "qty": 1 },
      { "id": "hot-pepper", "qty": 1 }
    ]
  },
  {
    "id": "sashimi",
    "name": "Sashimi",
    "source": "Linus, 3 hearts",
    "ingredients": [{ "id": "any-fish", "qty": 1 }]
  },
  {
    "id": "maki-roll",
    "name": "Maki Roll",
    "source": "Queen of Sauce, Summer 21, Year 1. Also sold at the Saloon for 300g.",
    "ingredients": [
      { "id": "any-fish", "qty": 1 },
      { "id": "seaweed", "qty": 1 },
      { "id": "rice", "qty": 1 }
    ]
  },
  {
    "id": "tortilla",
    "name": "Tortilla",
    "source": "Queen of Sauce, Fall 7, Year 1. Also sold at the Saloon for 100g.",
    "ingredients": [{ "id": "corn", "qty": 1 }]
  },
  {
    "id": "red-plate",
    "name": "Red Plate",
    "source": "Emily, 7 hearts",
    "ingredients": [
      { "id": "red-cabbage", "qty": 1 },
      { "id": "radish", "qty": 1 }
    ]
  },
  {
    "id": "eggplant-parmesan",
    "name": "Eggplant Parmesan",
    "source": "Lewis, 7 hearts",
    "ingredients": [
      { "id": "eggplant", "qty": 1 },
      { "id": "tomato", "qty": 1 }
    ]
  },
  {
    "id": "rice-pudding",
    "name": "Rice Pudding",
    "source": "Evelyn, 7 hearts",
    "ingredients": [
      { "id": "milk", "qty": 1 },
      { "id": "sugar", "qty": 1 },
      { "id": "rice", "qty": 1 }
    ]
  },
  {
    "id": "ice-cream",
    "name": "Ice Cream",
    "source": "Jodi, 7 hearts",
    "ingredients": [
      { "id": "milk", "qty": 1 },
      { "id": "sugar", "qty": 1 }
    ]
  },
  {
    "id": "blueberry-tart",
    "name": "Blueberry Tart",
    "source": "Pierre, 3 hearts",
    "ingredients": [
      { "id": "blueberry", "qty": 1 },
      { "id": "wheat-flour", "qty": 1 },
      { "id": "sugar", "qty": 1 },
      { "id": "egg", "qty": 1 }
    ]
  },
  {
    "id": "autumns-bounty",
    "name": "Autumn's Bounty",
    "source": "Demetrius, 7 hearts",
    "ingredients": [
      { "id": "yam", "qty": 1 },
      { "id": "pumpkin", "qty": 1 }
    ]
  },
  {
    "id": "pumpkin-soup",
    "name": "Pumpkin Soup",
    "source": "Robin, 7 hearts",
    "ingredients": [
      { "id": "pumpkin", "qty": 1 },
      { "id": "milk", "qty": 1 }
    ]
  },
  {
    "id": "super-meal",
    "name": "Super Meal",
    "source": "Kent, 7 hearts",
    "ingredients": [
      { "id": "bok-choy", "qty": 1 },
      { "id": "cranberries", "qty": 1 },
      { "id": "artichoke", "qty": 1 }
    ]
  },
  {
    "id": "cranberry-sauce",
    "name": "Cranberry Sauce",
    "source": "Gus, 7 hearts",
    "ingredients": [
      { "id": "cranberries", "qty": 1 },
      { "id": "sugar", "qty": 1 }
    ]
  },
  {
    "id": "stuffing",
    "name": "Stuffing",
    "source": "Pam, 7 hearts",
    "ingredients": [
      { "id": "bread", "qty": 1 },
      { "id": "cranberries", "qty": 1 },
      { "id": "hazelnut", "qty": 1 }
    ]
  },
  {
    "id": "farmers-lunch",
    "name": "Farmer's Lunch",
    "source": "Farming level 3",
    "ingredients": [
      { "id": "omelet", "qty": 1 },
      { "id": "parsnip", "qty": 1 }
    ]
  },
  {
    "id": "survival-burger",
    "name": "Survival Burger",
    "source": "Foraging level 8",
    "ingredients": [
      { "id": "bread", "qty": 1 },
      { "id": "cave-carrot", "qty": 1 },
      { "id": "eggplant", "qty": 1 }
    ]
  },
  {
    "id": "dish-o-the-sea",
    "name": "Dish O' The Sea",
    "source": "Fishing level 3",
    "ingredients": [
      { "id": "sardine", "qty": 2 },
      { "id": "hashbrowns", "qty": 1 }
    ]
  },
  {
    "id": "miners-treat",
    "name": "Miner's Treat",
    "source": "Mining level 3",
    "ingredients": [
      { "id": "cave-carrot", "qty": 2 },
      { "id": "sugar", "qty": 1 },
      { "id": "milk", "qty": 1 }
    ]
  },
  {
    "id": "roots-platter",
    "name": "Roots Platter",
    "source": "Combat level 3",
    "ingredients": [
      { "id": "cave-carrot", "qty": 1 },
      { "id": "winter-root", "qty": 1 }
    ]
  },
  {
    "id": "triple-shot-espresso",
    "name": "Triple Shot Espresso",
    "source": "Stardrop Saloon for 5,000g",
    "ingredients": [{ "id": "coffee", "qty": 3 }]
  },
  {
    "id": "seafoam-pudding",
    "name": "Seafoam Pudding",
    "source": "Fishing level 9",
    "ingredients": [
      { "id": "flounder", "qty": 1 },
      { "id": "midnight-carp", "qty": 1 },
      { "id": "squid-ink", "qty": 1 }
    ]
  },
  {
    "id": "algae-soup",
    "name": "Algae Soup",
    "source": "Clint, 3 hearts",
    "ingredients": [{ "id": "green-algae", "qty": 4 }]
  },
  {
    "id": "pale-broth",
    "name": "Pale Broth",
    "source": "Marnie, 3 hearts",
    "ingredients": [{ "id": "white-algae", "qty": 2 }]
  },
  {
    "id": "plum-pudding",
    "name": "Plum Pudding",
    "source": "Queen of Sauce, Winter 7, Year 1",
    "ingredients": [
      { "id": "wild-plum", "qty": 2 },
      { "id": "wheat-flour", "qty": 1 },
      { "id": "sugar", "qty": 1 }
    ]
  },
  {
    "id": "artichoke-dip",
    "name": "Artichoke Dip",
    "source": "Queen of Sauce, Fall 28, Year 1",
    "ingredients": [
      { "id": "artichoke", "qty": 1 },
      { "id": "milk", "qty": 1 }
    ]
  },
  {
    "id": "stir-fry",
    "name": "Stir Fry",
    "source": "Queen of Sauce, Spring 7, Year 1",
    "ingredients": [
      { "id": "cave-carrot", "qty": 1 },
      { "id": "common-mushroom", "qty": 1 },
      { "id": "kale", "qty": 1 },
      { "id": "oil", "qty": 1 }
    ]
  },
  {
    "id": "roasted-hazelnuts",
    "name": "Roasted Hazelnuts",
    "source": "Queen of Sauce, Summer 28, Year 2",
    "ingredients": [{ "id": "hazelnut", "qty": 3 }]
  },
  {
    "id": "pumpkin-pie",
    "name": "Pumpkin Pie",
    "source": "Queen of Sauce, Winter 21, Year 1",
    "ingredients": [
      { "id": "pumpkin", "qty": 1 },
      { "id": "wheat-flour", "qty": 1 },
      { "id": "milk", "qty": 1 },
      { "id": "sugar", "qty": 1 }
    ]
  },
  {
    "id": "radish-salad",
    "name": "Radish Salad",
    "source": "Queen of Sauce, Spring 21, Year 1",
    "ingredients": [
      { "id": "oil", "qty": 1 },
      { "id": "vinegar", "qty": 1 },
      { "id": "radish", "qty": 1 }
    ]
  },
  {
    "id": "fruit-salad",
    "name": "Fruit Salad",
    "source": "Queen of Sauce, Fall 7, Year 2",
    "ingredients": [
      { "id": "blueberry", "qty": 1 },
      { "id": "melon", "qty": 1 },
      { "id": "apricot", "qty": 1 }
    ]
  },
  {
    "id": "blackberry-cobbler",
    "name": "Blackberry Cobbler",
    "source": "Queen of Sauce, Fall 14, Year 2",
    "ingredients": [
      { "id": "blackberry", "qty": 2 },
      { "id": "sugar", "qty": 1 },
      { "id": "wheat-flour", "qty": 1 }
    ]
  },
  {
    "id": "cranberry-candy",
    "name": "Cranberry Candy",
    "source": "Queen of Sauce, Winter 28, Year 1",
    "ingredients": [
      { "id": "cranberries", "qty": 1 },
      { "id": "apple", "qty": 1 },
      { "id": "sugar", "qty": 1 }
    ]
  },
  {
    "id": "bruschetta",
    "name": "Bruschetta",
    "source": "Queen of Sauce, Winter 21, Year 2",
    "ingredients": [
      { "id": "bread", "qty": 1 },
      { "id": "oil", "qty": 1 },
      { "id": "tomato", "qty": 1 }
    ]
  },
  {
    "id": "coleslaw",
    "name": "Coleslaw",
    "source": "Queen of Sauce, Spring 14, Year 1",
    "ingredients": [
      { "id": "red-cabbage", "qty": 1 },
      { "id": "vinegar", "qty": 1 },
      { "id": "mayonnaise", "qty": 1 }
    ]
  },
  {
    "id": "fiddlehead-risotto",
    "name": "Fiddlehead Risotto",
    "source": "Queen of Sauce, Fall 28, Year 2",
    "ingredients": [
      { "id": "oil", "qty": 1 },
      { "id": "fiddlehead-fern", "qty": 1 },
      { "id": "garlic", "qty": 1 }
    ]
  },
  {
    "id": "poppyseed-muffin",
    "name": "Poppyseed Muffin",
    "source": "Queen of Sauce, Winter 7, Year 2",
    "ingredients": [
      { "id": "poppy", "qty": 1 },
      { "id": "wheat-flour", "qty": 1 },
      { "id": "sugar", "qty": 1 }
    ]
  },
  {
    "id": "chowder",
    "name": "Chowder",
    "source": "Willy, 3 hearts",
    "ingredients": [
      { "id": "clam", "qty": 1 },
      { "id": "milk", "qty": 1 }
    ]
  },
  {
    "id": "fish-stew",
    "name": "Fish Stew",
    "source": "Willy, 7 hearts",
    "ingredients": [
      { "id": "crayfish", "qty": 1 },
      { "id": "mussel", "qty": 1 },
      { "id": "periwinkle", "qty": 1 },
      { "id": "tomato", "qty": 1 }
    ]
  },
  {
    "id": "escargot",
    "name": "Escargot",
    "source": "Willy, 5 hearts",
    "ingredients": [
      { "id": "snail", "qty": 1 },
      { "id": "garlic", "qty": 1 }
    ]
  },
  {
    "id": "lobster-bisque",
    "name": "Lobster Bisque",
    "source": "Queen of Sauce, Winter 14, Year 2. Also Willy, 9 hearts.",
    "ingredients": [
      { "id": "lobster", "qty": 1 },
      { "id": "milk", "qty": 1 }
    ]
  },
  {
    "id": "maple-bar",
    "name": "Maple Bar",
    "source": "Queen of Sauce, Summer 14, Year 2",
    "ingredients": [
      { "id": "maple-syrup", "qty": 1 },
      { "id": "sugar", "qty": 1 },
      { "id": "wheat-flour", "qty": 1 }
    ]
  },
  {
    "id": "crab-cakes",
    "name": "Crab Cakes",
    "source": "Queen of Sauce, Fall 21, Year 2",
    "ingredients": [
      { "id": "crab", "qty": 1 },
      { "id": "wheat-flour", "qty": 1 },
      { "id": "egg", "qty": 1 },
      { "id": "oil", "qty": 1 }
    ]
  },
  {
    "id": "shrimp-cocktail",
    "name": "Shrimp Cocktail",
    "source": "Queen of Sauce, Winter 28, Year 2",
    "ingredients": [
      { "id": "tomato", "qty": 1 },
      { "id": "shrimp", "qty": 1 },
      { "id": "wild-horseradish", "qty": 1 }
    ]
  },
  {
    "id": "ginger-ale",
    "name": "Ginger Ale",
    "source": "Dwarf shop in the Volcano Dungeon for 1,000g",
    "ingredients": [
      { "id": "ginger", "qty": 3 },
      { "id": "sugar", "qty": 1 }
    ]
  },
  {
    "id": "banana-pudding",
    "name": "Banana Pudding",
    "source": "Island Trader for 30 bone fragments",
    "ingredients": [
      { "id": "banana", "qty": 1 },
      { "id": "milk", "qty": 1 },
      { "id": "sugar", "qty": 1 }
    ]
  },
  {
    "id": "mango-sticky-rice",
    "name": "Mango Sticky Rice",
    "source": "Leo, 7 hearts",
    "ingredients": [
      { "id": "mango", "qty": 1 },
      { "id": "coconut", "qty": 1 },
      { "id": "rice", "qty": 1 }
    ]
  },
  {
    "id": "poi",
    "name": "Poi",
    "source": "Leo, 3 hearts",
    "ingredients": [{ "id": "taro-root", "qty": 4 }]
  },
  {
    "id": "tropical-curry",
    "name": "Tropical Curry",
    "source": "Ginger Island Resort for 2,000g",
    "ingredients": [
      { "id": "coconut", "qty": 1 },
      { "id": "pineapple", "qty": 1 },
      { "id": "hot-pepper", "qty": 1 }
    ]
  },
  {
    "id": "squid-ink-ravioli",
    "name": "Squid Ink Ravioli",
    "source": "Combat level 9",
    "ingredients": [
      { "id": "squid-ink", "qty": 1 },
      { "id": "wheat-flour", "qty": 1 },
      { "id": "tomato", "qty": 1 }
    ]
  },
  {
    "id": "moss-soup",
    "name": "Moss Soup",
    "source": "Foraging level 3",
    "ingredients": [{ "id": "moss", "qty": 20 }]
  }
];
