const STORAGE_KEY = "stardew-cook-progress";

const SEASON_ORDER = ["spring", "summer", "fall", "winter", "all", "none"];
const CALENDAR_SEASONS = ["spring", "summer", "fall", "winter"];

const SEASON_LABELS = {
  spring: "Spring",
  summer: "Summer",
  fall: "Fall",
  winter: "Winter",
  all: "All season",
  none: "Any time",
};

const SEASON_FILTERS = [
  ["any", "All seasons"],
  ["spring", "Spring"],
  ["summer", "Summer"],
  ["fall", "Fall"],
  ["winter", "Winter"],
];

const CRAFT_CATEGORIES = [
  ["bombs", "Bombs"],
  ["fences", "Fences"],
  ["sprinklers", "Sprinklers"],
  ["artisan", "Artisan Equipment"],
  ["fertilizer", "Fertilizer"],
  ["seeds", "Seeds"],
  ["decor", "Decor & Flooring"],
  ["fishing", "Fishing"],
  ["rings", "Rings"],
  ["edible", "Edible Items"],
  ["consumables", "Consumables"],
  ["lighting", "Lighting"],
  ["refining", "Refining Equipment"],
  ["furniture", "Furniture"],
  ["storage", "Storage Equipment"],
  ["signs", "Signs"],
  ["misc", "Misc"],
];

const CRAFT_CATEGORY_LABELS = Object.fromEntries(CRAFT_CATEGORIES);

const UNLOCK_TYPES = [
  ["starter", "Starter"],
  ["skill", "Skill level"],
  ["shop", "Shop / Festival"],
  ["special-order", "Special Order"],
  ["friendship", "Friendship"],
  ["mastery", "Mastery"],
  ["quest", "Quest"],
  ["milestone", "Milestone"],
];

const UNLOCK_LABELS = Object.fromEntries(UNLOCK_TYPES);

const UNIVERSAL_LOVES = [
  { name: "Golden Pumpkin", note: "Spirit's Eve maze / Artifact Trove" },
  { name: "Magic Rock Candy", note: "Desert Trader / Skull Cavern" },
  { name: "Pearl", note: "Night Market / Fish Ponds" },
  { name: "Prismatic Shard", note: "Everyone except Haley" },
  { name: "Rabbit's Foot", note: "Everyone except Penny" },
  { name: "Stardrop Tea", note: "+250 pts · ignores gift limits" },
];

const TRACKERS = {
  cook: {
    id: "cook",
    name: "Cooking",
    shopLabel: "Shopping list",
    recipesLabel: "Recipes",
    verb: "Cook",
    doneVerb: "cooked",
    pendingLabel: "Still cooking",
    itemWord: "ingredient",
    itemWordPlural: "ingredients",
    recipeWord: "recipe",
    recipeWordPlural: "recipes",
    chainedType: "cooked",
    typeOrder: [
      "crop",
      "tree-fruit",
      "forage",
      "fish",
      "crab-pot",
      "animal",
      "artisan",
      "shop",
      "misc",
      "cooked",
    ],
    typeLabels: {
      crop: "Crops",
      "tree-fruit": "Tree fruit",
      forage: "Forage",
      fish: "Fish",
      "crab-pot": "Crab pot",
      animal: "Animal products",
      artisan: "Artisan goods",
      shop: "General store",
      misc: "Other",
      cooked: "Cooked dishes",
    },
    defaultSkipped: [],
    shopPlaceholder: "Search ingredients, sources, or recipes",
    recipePlaceholder: "Search recipes, unlock sources, or ingredients",
  },
  craft: {
    id: "craft",
    name: "Crafting",
    shopLabel: "Items to collect",
    recipesLabel: "Craftables",
    verb: "Craft",
    doneVerb: "crafted",
    pendingLabel: "Still crafting",
    itemWord: "material",
    itemWordPlural: "materials",
    recipeWord: "craftable",
    recipeWordPlural: "craftables",
    chainedType: "crafted",
    typeOrder: [
      "raw",
      "metal",
      "monster",
      "gem",
      "tree",
      "forage",
      "crop",
      "artisan",
      "fish",
      "crafted",
    ],
    typeLabels: {
      raw: "Raw resources",
      metal: "Ores & bars",
      monster: "Monster drops",
      gem: "Minerals & gems",
      tree: "Tree seeds & tapper",
      forage: "Forage & wild",
      crop: "Crops & seeds",
      artisan: "Artisan & farm goods",
      fish: "Fish & jellies",
      crafted: "Crafted items",
    },
    defaultSkipped: ["wedding-ring"],
    shopPlaceholder: "Search materials, sources, or craftables",
    recipePlaceholder: "Search craftables, unlock sources, or materials",
  },
};

const ROUTE_TO_HASH = {
  home: "#home",
  cook: "#cooking",
  craft: "#crafting",
  friendship: "#friendship",
};

const HASH_TO_ROUTE = {
  "#home": "home",
  "#cooking": "cook",
  "#cook": "cook",
  "#crafting": "craft",
  "#craft": "craft",
  "#friendship": "friendship",
  "#villagers": "friendship",
};

function makeItemUiState() {
  return {
    view: "primary",
    season: "any",
    itemType: "all",
    shopQuery: "",
    recipeQuery: "",
    recipeFilter: "all",
    category: "all",
    unlockFilter: "all",
    handledOpen: false,
  };
}

function makeFriendshipUiState() {
  return {
    view: "primary",
    query: "",
    season: "any",
    filter: "all",
    sort: "name",
  };
}

let store = loadStore();
let route = routeFromHash();
const uiState = {
  cook: makeItemUiState(),
  craft: makeItemUiState(),
  friendship: makeFriendshipUiState(),
};

const dataSets = {
  cook: { items: [], recipes: [], itemById: new Map(), recipeById: new Map() },
  craft: { items: [], recipes: [], itemById: new Map(), recipeById: new Map() },
  villagers: [],
  villagerById: new Map(),
};

function routeFromHash() {
  const hash = (window.location.hash || "").toLowerCase();
  return HASH_TO_ROUTE[hash] || "home";
}

function setRoute(nextRoute, options) {
  if (!ROUTE_TO_HASH[nextRoute]) nextRoute = "home";
  route = nextRoute;
  if (options && options.view && uiState[route]) {
    uiState[route].view = options.view;
  }
  const targetHash = ROUTE_TO_HASH[route];
  if (window.location.hash.toLowerCase() !== targetHash) {
    try {
      window.history.pushState(null, "", targetHash);
    } catch {
      window.location.hash = targetHash;
    }
  }
  refresh();
  if (!options || options.scrollTop !== false) {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}

function emptyBucket(trackerId) {
  return {
    have: {},
    skipped: [],
    recipesDone: [],
    recipesSkipped: TRACKERS[trackerId].defaultSkipped.slice(),
    recipesLocked: [],
  };
}

function emptyFriendship() {
  return {
    hearts: {},
    weeklyGifts: {},
    birthdayGifted: [],
  };
}

function emptyStore() {
  return {
    cook: emptyBucket("cook"),
    craft: emptyBucket("craft"),
    friendship: emptyFriendship(),
  };
}

function cleanCountMap(raw, maxVal) {
  const out = {};
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
  for (const [id, value] of Object.entries(raw)) {
    let count = Math.floor(Number(value));
    if (maxVal !== undefined) count = Math.min(maxVal, count);
    if (count > 0) out[id] = count;
  }
  return out;
}

function stringList(value) {
  if (!Array.isArray(value)) return [];
  const unique = [];
  for (const item of value) {
    if (typeof item === "string" && !unique.includes(item)) unique.push(item);
  }
  return unique;
}

function bucketFromData(raw, trackerId) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return emptyBucket(trackerId);
  }
  const hasExplicitSkipped = Array.isArray(raw.recipesSkipped);
  const next = {
    have: cleanCountMap(raw.have),
    skipped: stringList(raw.skipped),
    recipesDone: stringList(raw.recipesDone),
    recipesSkipped: hasExplicitSkipped
      ? stringList(raw.recipesSkipped)
      : TRACKERS[trackerId].defaultSkipped.slice(),
    recipesLocked: stringList(raw.recipesLocked),
  };
  if (!raw.have && Array.isArray(raw.collected)) next.legacyCollected = raw.collected;
  return next;
}

function friendshipFromData(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return emptyFriendship();
  }
  return {
    hearts: cleanCountMap(raw.hearts, 10),
    weeklyGifts: cleanCountMap(raw.weeklyGifts, 2),
    birthdayGifted: stringList(raw.birthdayGifted),
  };
}

function storeFromData(parsed) {
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("That file is not a progress save.");
  }
  const hasCookRoot =
    parsed.have ||
    parsed.skipped ||
    parsed.recipesDone ||
    parsed.recipesSkipped ||
    parsed.collected;
  const hasCookNested = parsed.cook && typeof parsed.cook === "object" && !Array.isArray(parsed.cook);
  const hasCraftNested = parsed.craft && typeof parsed.craft === "object" && !Array.isArray(parsed.craft);
  const hasFriendNested =
    parsed.friendship && typeof parsed.friendship === "object" && !Array.isArray(parsed.friendship);

  if (!hasCookRoot && !hasCookNested && !hasCraftNested && !hasFriendNested) {
    throw new Error("That file is not a progress save.");
  }

  return {
    cook: bucketFromData(hasCookNested ? parsed.cook : parsed, "cook"),
    craft: hasCraftNested ? bucketFromData(parsed.craft, "craft") : emptyBucket("craft"),
    friendship: hasFriendNested ? friendshipFromData(parsed.friendship) : emptyFriendship(),
  };
}

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyStore();
    return storeFromData(JSON.parse(raw));
  } catch {
    return emptyStore();
  }
}

function exportPayload() {
  return {
    have: store.cook.have,
    skipped: store.cook.skipped,
    recipesDone: store.cook.recipesDone,
    recipesSkipped: store.cook.recipesSkipped,
    recipesLocked: store.cook.recipesLocked,
    craft: {
      have: store.craft.have,
      skipped: store.craft.skipped,
      recipesDone: store.craft.recipesDone,
      recipesSkipped: store.craft.recipesSkipped,
      recipesLocked: store.craft.recipesLocked,
    },
    friendship: {
      hearts: store.friendship.hearts,
      weeklyGifts: store.friendship.weeklyGifts,
      birthdayGifted: store.friendship.birthdayGifted,
    },
  };
}

function saveStore() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(exportPayload()));
}

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isItemTracker(id) {
  return id === "cook" || id === "craft";
}

function currentTracker() {
  return TRACKERS[route];
}

function currentBucket() {
  return store[route];
}

function currentUi() {
  return uiState[route];
}

function isStarter(recipe) {
  return recipe.unlockType === "starter" || recipe.source === "Known from the start";
}

function recipeYield(recipe) {
  return recipe && recipe.yield > 1 ? recipe.yield : 1;
}

function isChained(trackerId, itemId) {
  const item = dataSets[trackerId].itemById.get(itemId);
  return Boolean(item && item.type === TRACKERS[trackerId].chainedType);
}

function haveOf(bucket, id) {
  return bucket.have[id] || 0;
}

function recipeState(bucket, id) {
  if (bucket.recipesDone.includes(id)) return "done";
  if (bucket.recipesSkipped.includes(id)) return "skipped";
  return "open";
}

function parentUses(trackerId, bucket, itemId) {
  let total = 0;
  const usedBy = [];
  for (const recipe of dataSets[trackerId].recipes) {
    if (recipeState(bucket, recipe.id) !== "open") continue;
    const ing = recipe.ingredients.find((item) => item.id === itemId);
    if (!ing) continue;
    total += ing.qty;
    usedBy.push({ recipeName: recipe.name, qty: ing.qty });
  }
  return { qty: total, total, usedBy };
}

function extraCrafts(trackerId, bucket, itemId) {
  if (!isChained(trackerId, itemId) || recipeState(bucket, itemId) === "skipped") return 0;
  const recipe = dataSets[trackerId].recipeById.get(itemId);
  if (!recipe) return 0;
  const parents = parentUses(trackerId, bucket, itemId).total;
  const yieldCount = recipeYield(recipe);
  const openYield = recipeState(bucket, itemId) === "open" ? yieldCount : 0;
  const shortfall = Math.max(0, parents - haveOf(bucket, itemId) - openYield);
  return Math.ceil(shortfall / yieldCount);
}

function needOf(trackerId, bucket, itemId) {
  let qty = 0;
  const usedBy = [];
  const recipes = dataSets[trackerId].recipes;
  for (const recipe of recipes) {
    if (recipeState(bucket, recipe.id) !== "open") continue;
    const ing = recipe.ingredients.find((item) => item.id === itemId);
    if (!ing) continue;
    qty += ing.qty;
    usedBy.push({ recipeName: recipe.name, qty: ing.qty });
  }
  for (const recipe of recipes) {
    const crafts = extraCrafts(trackerId, bucket, recipe.id);
    if (!crafts) continue;
    const ing = recipe.ingredients.find((item) => item.id === itemId);
    if (!ing) continue;
    const amount = crafts * ing.qty;
    qty += amount;
    const suffix = crafts > 1 ? ` (×${crafts} extra)` : " (another)";
    usedBy.push({ recipeName: `${recipe.name}${suffix}`, qty: amount });
  }
  return { qty, usedBy };
}

function ingredientCovered(trackerId, bucket, id, qty) {
  if (bucket.skipped.includes(id)) return true;
  if (isChained(trackerId, id) && recipeState(bucket, id) === "skipped") return true;
  return haveOf(bucket, id) >= qty;
}

function buildItemModel(trackerId, bucketOverride) {
  const tracker = TRACKERS[trackerId];
  const bucket = bucketOverride || store[trackerId];
  const data = dataSets[trackerId];

  const lines = data.items.map((ingredient) => {
    const skippedItem = bucket.skipped.includes(ingredient.id);
    const chained = ingredient.type === tracker.chainedType;
    const skippedChained = chained && recipeState(bucket, ingredient.id) === "skipped";
    const needInfo = chained
      ? parentUses(trackerId, bucket, ingredient.id)
      : needOf(trackerId, bucket, ingredient.id);
    const need = skippedChained ? 0 : needInfo.qty;
    const have = haveOf(bucket, ingredient.id);
    const left = skippedItem || skippedChained ? 0 : Math.max(0, need - have);
    let status = "needed";
    let auto = false;
    if (skippedItem || skippedChained) status = "skipped";
    else if (need === 0 || have >= need) {
      status = "collected";
      auto = need === 0 && have === 0;
    }
    return { ingredient, need, have, left, usedBy: needInfo.usedBy, status, auto };
  });

  const byId = new Map(lines.map((line) => [line.ingredient.id, line]));
  const recipeViews = data.recipes.map((recipe) => {
    const state = recipeState(bucket, recipe.id);
    const locked = state === "open" && bucket.recipesLocked.includes(recipe.id);
    const ingredients = recipe.ingredients.map((ing) => ({
      qty: ing.qty,
      line: byId.get(ing.id),
      covered: ingredientCovered(trackerId, bucket, ing.id, ing.qty),
    }));
    const materialsReady = ingredients.every((ing) => ing.covered);
    return {
      recipe,
      starter: isStarter(recipe),
      done: state === "done",
      skipped: state === "skipped",
      locked,
      materialsReady,
      ready: state === "open" && !locked && materialsReady,
      pending: state === "open" && !locked && !materialsReady,
      ingredients,
    };
  });

  const goalRecipes = recipeViews.filter((entry) => !entry.recipe.optional || !entry.skipped);
  const doneCount = recipeViews.filter((entry) => entry.done).length;

  return {
    tracker,
    lines,
    recipeViews,
    itemsLeft: lines.filter((line) => line.left > 0).length,
    readyCount: recipeViews.filter((entry) => entry.ready).length,
    pendingCount: recipeViews.filter((entry) => entry.pending).length,
    lockedCount: recipeViews.filter((entry) => entry.locked).length,
    doneCount,
    skippedCount: recipeViews.filter((entry) => entry.skipped).length,
    goalTotal: goalRecipes.length,
    goalDone: goalRecipes.filter((entry) => entry.done).length,
  };
}

function birthdayOrder(birthday) {
  const sIdx = CALENDAR_SEASONS.indexOf(birthday.season);
  return (sIdx < 0 ? 9 : sIdx) * 100 + birthday.day;
}

function formatBirthday(birthday) {
  return `${SEASON_LABELS[birthday.season]} ${birthday.day}`;
}

function buildFriendshipModel() {
  const f = store.friendship;
  const entries = dataSets.villagers.map((villager) => {
    const hearts = f.hearts[villager.id] || 0;
    const weeklyGifts = f.weeklyGifts[villager.id] || 0;
    const birthdayDone = f.birthdayGifted.includes(villager.id);
    const maxed = hearts >= villager.targetHearts;
    return {
      villager,
      hearts,
      weeklyGifts,
      birthdayDone,
      maxed,
      giftsLeft: Math.max(0, 2 - weeklyGifts),
      bdayOrder: birthdayOrder(villager.birthday),
      bdayLabel: formatBirthday(villager.birthday),
    };
  });

  const maxedCount = entries.filter((e) => e.maxed).length;
  const totalHearts = entries.reduce((sum, e) => sum + e.hearts, 0);
  const targetHeartsTotal = entries.reduce((sum, e) => sum + e.villager.targetHearts, 0);
  const cappedHearts = entries.reduce(
    (sum, e) => sum + Math.min(e.hearts, e.villager.targetHearts),
    0
  );
  const weeklyGiftedCount = entries.reduce((sum, e) => sum + e.weeklyGifts, 0);
  const giftsRemainingVillagers = entries.filter((e) => !e.maxed && e.weeklyGifts < 2).length;

  return {
    entries,
    total: entries.length,
    maxedCount,
    notMaxedCount: entries.length - maxedCount,
    marriageableCount: entries.filter((e) => e.villager.marriageable).length,
    totalHearts,
    cappedHearts,
    targetHeartsTotal,
    weeklyGiftedCount,
    giftsRemainingVillagers,
  };
}

/* ---------- Landing Page ---------- */

function homeHtml(cookModel, craftModel, friendModel) {
  const cookPct = cookModel.goalTotal ? Math.round((cookModel.goalDone / cookModel.goalTotal) * 100) : 0;
  const craftPct = craftModel.goalTotal
    ? Math.round((craftModel.goalDone / craftModel.goalTotal) * 100)
    : 0;
  const friendPct = friendModel.total
    ? Math.round((friendModel.maxedCount / friendModel.total) * 100)
    : 0;

  const overallDone = cookModel.goalDone + craftModel.goalDone + friendModel.maxedCount;
  const overallTotal = cookModel.goalTotal + craftModel.goalTotal + friendModel.total;
  const overallPct = overallTotal ? Math.round((overallDone / overallTotal) * 100) : 0;

  return `
    <section class="home-header">
      <div class="home-header-row">
        <h1>Farm progress</h1>
        <span class="home-total">${overallDone} / ${overallTotal} (${overallPct}%)</span>
      </div>
      <div class="progress-track wide" aria-hidden="true">
        <div class="progress-fill" style="width: ${overallPct}%"></div>
      </div>
    </section>

    <section class="hub-grid" aria-label="Trackers">
      <article class="hub-card accent-cook">
        <div class="hub-card-top">
          <h2>Cooking</h2>
          <span class="hub-pct">${cookPct}%</span>
        </div>
        <div class="progress-track" aria-hidden="true">
          <div class="progress-fill" style="width: ${cookPct}%"></div>
        </div>
        <dl class="hub-stats">
          <div><dt>Cooked</dt><dd>${cookModel.goalDone} / ${cookModel.goalTotal}</dd></div>
          <div><dt>To gather</dt><dd>${cookModel.itemsLeft}</dd></div>
          <div><dt>Ready</dt><dd>${cookModel.readyCount}</dd></div>
        </dl>
        <div class="hub-actions">
          <button type="button" class="hub-cta" data-action="route" data-id="cook" data-view="primary">
            Shopping list
          </button>
          <button type="button" class="hub-secondary" data-action="route" data-id="cook" data-view="secondary">
            Recipes
          </button>
        </div>
      </article>

      <article class="hub-card accent-craft">
        <div class="hub-card-top">
          <h2>Crafting</h2>
          <span class="hub-pct">${craftPct}%</span>
        </div>
        <div class="progress-track" aria-hidden="true">
          <div class="progress-fill" style="width: ${craftPct}%"></div>
        </div>
        <dl class="hub-stats">
          <div><dt>Crafted</dt><dd>${craftModel.goalDone} / ${craftModel.goalTotal}</dd></div>
          <div><dt>To collect</dt><dd>${craftModel.itemsLeft}</dd></div>
          <div><dt>Missing</dt><dd>${craftModel.lockedCount}</dd></div>
        </dl>
        <div class="hub-actions">
          <button type="button" class="hub-cta" data-action="route" data-id="craft" data-view="primary">
            Items to collect
          </button>
          <button type="button" class="hub-secondary" data-action="route" data-id="craft" data-view="secondary">
            Craftables
          </button>
        </div>
      </article>

      <article class="hub-card accent-friendship">
        <div class="hub-card-top">
          <h2>Friendship</h2>
          <span class="hub-pct">${friendPct}%</span>
        </div>
        <div class="progress-track" aria-hidden="true">
          <div class="progress-fill rose" style="width: ${friendPct}%"></div>
        </div>
        <dl class="hub-stats">
          <div><dt>Maxed</dt><dd>${friendModel.maxedCount} / ${friendModel.total}</dd></div>
          <div><dt>Hearts</dt><dd>${friendModel.cappedHearts} / ${friendModel.targetHeartsTotal}</dd></div>
          <div><dt>Gifts</dt><dd>${friendModel.weeklyGiftedCount}</dd></div>
        </dl>
        <div class="hub-actions">
          <button type="button" class="hub-cta" data-action="route" data-id="friendship" data-view="primary">
            Villagers
          </button>
          <button type="button" class="hub-secondary" data-action="route" data-id="friendship" data-view="secondary">
            Birthdays
          </button>
        </div>
      </article>
    </section>`;
}

/* ---------- Cooking & Crafting Views ---------- */

function matchesQuery(line, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  if (line.ingredient.name.toLowerCase().includes(q)) return true;
  if (line.ingredient.source.toLowerCase().includes(q)) return true;
  return line.usedBy.some((use) => use.recipeName.toLowerCase().includes(q));
}

function matchesSeason(tracker, ingredient, filter) {
  if (filter === "any") return true;
  if (ingredient.type === tracker.chainedType || ingredient.seasons.length === 0) return true;
  if (ingredient.seasons.includes("all")) return true;
  return ingredient.seasons.includes(filter);
}

function bucketsFor(tracker, ingredient, filter) {
  if (ingredient.type === tracker.chainedType || ingredient.seasons.length === 0) return ["none"];
  if (ingredient.seasons.includes("all")) return ["all"];
  if (filter === "any") return ingredient.seasons.slice();
  return ingredient.seasons.filter((item) => item === filter);
}

function groupActive(model, seasonFilter, typeFilter, query) {
  const groups = new Map();
  for (const line of model.lines) {
    if (line.status !== "needed" || line.left <= 0) continue;
    if (typeFilter !== "all" && line.ingredient.type !== typeFilter) continue;
    if (!matchesQuery(line, query)) continue;
    for (const bucket of bucketsFor(model.tracker, line.ingredient, seasonFilter)) {
      if (!groups.has(line.ingredient.type)) groups.set(line.ingredient.type, new Map());
      const seasons = groups.get(line.ingredient.type);
      if (!seasons.has(bucket)) seasons.set(bucket, []);
      seasons.get(bucket).push(line);
    }
  }

  return model.tracker.typeOrder
    .filter((type) => groups.has(type))
    .map((type) => ({
      type,
      label: model.tracker.typeLabels[type],
      seasons: SEASON_ORDER.filter((item) => groups.get(type).has(item)).map((item) => ({
        season: item,
        label: SEASON_LABELS[item],
        items: groups.get(type).get(item),
      })),
    }));
}

function statusBadge(line) {
  if (line.status === "skipped") return '<span class="badge skipped">Skipped</span>';
  if (line.status === "collected") return '<span class="badge collected">Collected</span>';
  return `<span class="badge needed">${line.left} to get</span>`;
}

function stepperHtml(id, name, have) {
  return `
    <div class="stepper">
      <button type="button" data-action="have" data-id="${id}" data-delta="-1" aria-label="One less ${name}">−</button>
      <input data-have="1" data-id="${id}" inputmode="numeric" value="${have}" aria-label="${name} on hand" />
      <button type="button" data-action="have" data-id="${id}" data-delta="1" aria-label="One more ${name}">+</button>
    </div>`;
}

function addCollectedHtml(id, name) {
  return `
    <form class="add-collected" data-add-form="${id}">
      <label>
        <span>Collected</span>
        <input data-add="1" data-id="${id}" inputmode="numeric" placeholder="0" aria-label="How many ${name} you just collected" />
      </label>
      <button type="submit" class="action collect">Add</button>
    </form>`;
}

function itemActions(line, options) {
  const id = esc(line.ingredient.id);
  const name = esc(line.ingredient.name);
  if (line.auto) return `<span class="quiet">No open ${esc(currentTracker().recipeWord)} needs this.</span>`;
  const skipLabel = line.status === "skipped" ? "Undo skip" : "Skip";
  const skipAction = line.status === "skipped" ? "clear" : "skip";
  const add = options && options.collect ? addCollectedHtml(id, name) : "";
  const fillTarget = options && options.fillTarget ? options.fillTarget : line.need;
  const showFill = line.status !== "skipped" && fillTarget > line.have;
  const fillLabel = options && options.fillLabel ? options.fillLabel : "Got all";
  const fillBtn = showFill
    ? `<button type="button" class="action fill" data-action="fill" data-id="${id}" data-target="${fillTarget}" aria-label="${esc(fillLabel)} ${name}">${esc(fillLabel)}</button>`
    : "";
  return `
    ${stepperHtml(id, name, line.have)}
    ${add}
    ${fillBtn}
    <button type="button" class="action skip" data-action="${skipAction}" data-id="${id}" aria-label="${skipLabel} ${name}">${skipLabel}</button>`;
}

function alsoText(ingredient, bucket) {
  const others = ingredient.seasons.filter((item) => item !== bucket && item !== "all");
  if (!others.length || bucket === "all" || bucket === "none") return "";
  return `Also ${others.map((item) => SEASON_LABELS[item]).join(" and ")}`;
}

function usesHtml(line) {
  if (!line.usedBy.length) return "";
  return `<ul class="uses">${line.usedBy
    .map((use) => `<li>${esc(use.recipeName)} ×${use.qty}</li>`)
    .join("")}</ul>`;
}

function itemHtml(line, bucket) {
  const also = bucket ? alsoText(line.ingredient, bucket) : "";
  const count = line.auto
    ? ""
    : `<p class="countline">${line.have} on hand · ${line.need} needed · ${line.left} to get</p>`;
  return `
    <article class="item">
      <div class="item-top">
        <p class="item-name">${esc(line.ingredient.name)} ${statusBadge(line)}</p>
        <div class="actions">${itemActions(line, { collect: true })}</div>
      </div>
      ${count}
      <p class="source">${esc(line.ingredient.source)}</p>
      ${also ? `<p class="also">${esc(also)}</p>` : ""}
      ${usesHtml(line)}
    </article>`;
}

function shoppingHtml(model) {
  const ui = currentUi();
  const groups = groupActive(model, ui.season, ui.itemType, ui.shopQuery);
  const handled = model.lines.filter((line) => {
    if (line.status === "needed") return false;
    if (ui.itemType !== "all" && line.ingredient.type !== ui.itemType) return false;
    if (!matchesSeason(model.tracker, line.ingredient, ui.season)) return false;
    return matchesQuery(line, ui.shopQuery);
  });

  let html = "";
  if (!groups.length) {
    html += `<p class="empty">${
      ui.shopQuery.trim() || ui.itemType !== "all" || ui.season !== "any"
        ? "Nothing matches those filters."
        : "Nothing left to gather for this view."
    }</p>`;
  } else {
    html += groups
      .map(
        (group) => `
        <section class="type-block">
          <h2>${esc(group.label)}</h2>
          ${group.seasons
            .map(
              (block) => `
              <div class="season-block season-${esc(block.season)}">
                <h3>${esc(block.label)}</h3>
                ${block.items.map((line) => itemHtml(line, block.season)).join("")}
              </div>`
            )
            .join("")}
        </section>`
      )
      .join("");
  }

  if (handled.length) {
    html += `
      <details class="handled" id="handled" ${ui.handledOpen ? "open" : ""}>
        <summary>Handled (${handled.length})</summary>
        ${handled.map((line) => itemHtml(line)).join("")}
      </details>`;
  }
  return html;
}

function recipeSourceHtml(entry) {
  const recipe = entry.recipe;
  const unlockTag = recipe.unlockType
    ? `<span class="unlock-tag unlock-${esc(recipe.unlockType)}">${esc(UNLOCK_LABELS[recipe.unlockType] || recipe.unlockType)}</span>`
    : "";
  const categoryTag = recipe.category
    ? `<span class="cat-tag">${esc(CRAFT_CATEGORY_LABELS[recipe.category] || recipe.category)}</span>`
    : "";

  if (entry.locked) {
    return `
      <div class="unlock-box is-locked">
        <div class="unlock-box-head">
          <strong>Recipe missing — where to get it</strong>
          <span class="meta-tags">${unlockTag}${categoryTag}</span>
        </div>
        <p class="unlock-text">${esc(recipe.source)}</p>
      </div>`;
  }

  const label = route === "craft" ? (entry.starter ? "Recipe" : "Where to get recipe") : "Recipe source";
  return `
    <div class="recipe-source-row">
      <div class="meta-tags">${unlockTag}${categoryTag}</div>
      <p class="source"><span class="source-label">${label}:</span> ${esc(recipe.source)}</p>
    </div>`;
}

function recipeHtml(model) {
  const ui = currentUi();
  const q = ui.recipeQuery.trim().toLowerCase();
  const list = model.recipeViews.filter((entry) => {
    if (ui.recipeFilter === "ready" && !entry.ready) return false;
    if (ui.recipeFilter === "pending" && !entry.pending) return false;
    if (ui.recipeFilter === "locked" && !entry.locked) return false;
    if (ui.recipeFilter === "done" && !entry.done) return false;
    if (ui.recipeFilter === "skipped" && !entry.skipped) return false;
    if (route === "craft" && ui.category !== "all" && entry.recipe.category !== ui.category) {
      return false;
    }
    if (route === "craft" && ui.unlockFilter !== "all" && entry.recipe.unlockType !== ui.unlockFilter) {
      return false;
    }
    if (!q) return true;
    if (entry.recipe.name.toLowerCase().includes(q)) return true;
    if (entry.recipe.source.toLowerCase().includes(q)) return true;
    if (entry.recipe.note && entry.recipe.note.toLowerCase().includes(q)) return true;
    if (
      entry.recipe.category &&
      (CRAFT_CATEGORY_LABELS[entry.recipe.category] || "").toLowerCase().includes(q)
    ) {
      return true;
    }
    if (
      entry.recipe.unlockType &&
      (UNLOCK_LABELS[entry.recipe.unlockType] || "").toLowerCase().includes(q)
    ) {
      return true;
    }
    return entry.ingredients.some((ing) => ing.line.ingredient.name.toLowerCase().includes(q));
  });

  if (!list.length) {
    return `<p class="empty">No ${esc(model.tracker.recipeWordPlural)} match those filters.</p>`;
  }

  return list
    .map((entry) => {
      const badges = [];
      if (entry.done) badges.push('<span class="badge done">Done</span>');
      else if (entry.skipped) badges.push('<span class="badge skipped">Skipped</span>');
      else if (entry.locked) {
        badges.push('<span class="badge locked">Missing recipe</span>');
        if (entry.materialsReady) {
          badges.push('<span class="badge collected">Materials ready</span>');
        }
      } else if (entry.ready) {
        badges.push('<span class="badge ready">Ready</span>');
      }
      if (recipeYield(entry.recipe) > 1) {
        badges.push(`<span class="badge meta">Yields ×${recipeYield(entry.recipe)}</span>`);
      }
      if (entry.recipe.optional) {
        badges.push('<span class="badge meta">Multiplayer only</span>');
      }

      const id = esc(entry.recipe.id);
      const lockBtn =
        !entry.starter && !entry.done && !entry.skipped
          ? `<button type="button" class="action lock-toggle${entry.locked ? " is-locked" : ""}" data-action="recipe-lock" data-id="${id}">${
              entry.locked ? "Have recipe" : "Missing recipe"
            }</button>`
          : "";

      const actions = entry.done
        ? `<button type="button" class="action done-toggle" data-action="recipe-done" data-id="${id}">Undo done</button>`
        : entry.skipped
          ? `<button type="button" class="action undo" data-action="recipe-skip" data-id="${id}">${
              entry.recipe.optional ? "Include recipe" : "Undo skip"
            }</button>`
          : `<button type="button" class="action done-toggle" data-action="recipe-done" data-id="${id}">Mark done</button>
             ${lockBtn}
             <button type="button" class="action skip" data-action="recipe-skip" data-id="${id}">Skip</button>`;

      const cardClasses = ["recipe"];
      if (entry.done || entry.skipped) cardClasses.push("done");
      if (entry.locked) cardClasses.push("locked-card");

      return `
        <article class="${cardClasses.join(" ")}">
          <div class="recipe-top">
            <h2>${esc(entry.recipe.name)} ${badges.join(" ")}</h2>
            <div class="actions">${actions}</div>
          </div>
          ${recipeSourceHtml(entry)}
          ${entry.recipe.note ? `<p class="recipe-note">${esc(entry.recipe.note)}</p>` : ""}
          <ul class="ingredients">
            ${entry.ingredients
              .map((ing) => {
                const line = ing.line;
                const short = Math.max(0, ing.qty - line.have);
                const state = ing.covered
                  ? '<span class="badge collected">Enough</span>'
                  : `<span class="badge needed">Short ${short}</span>`;
                return `
                  <li class="ing">
                    <div class="ing-name">${esc(line.ingredient.name)} <span class="qty">×${ing.qty}</span> ${state}</div>
                    <div class="actions">${itemActions(line, {
                      fillTarget: ing.qty,
                      fillLabel: `Have ×${ing.qty}`,
                    })}</div>
                  </li>`;
              })
              .join("")}
          </ul>
        </article>`;
    })
    .join("");
}

function itemTrackerHtml(model) {
  const ui = currentUi();
  const tracker = model.tracker;

  if (ui.view === "primary") {
    const typeOptions = tracker.typeOrder
      .map(
        (id) =>
          `<option value="${esc(id)}" ${ui.itemType === id ? "selected" : ""}>${esc(tracker.typeLabels[id])}</option>`
      )
      .join("");
    return `
      <div class="toolbar">
        <div class="search-row">
          <label class="search">
            <span class="sr-only">Search ${esc(tracker.itemWordPlural)}</span>
            <input id="search" type="search" placeholder="${esc(tracker.shopPlaceholder)}" value="${esc(ui.shopQuery)}" autocomplete="off" />
          </label>
          <label class="select-wrap">
            <span class="sr-only">Filter by type</span>
            <select id="type-filter" aria-label="Filter by item type">
              <option value="all" ${ui.itemType === "all" ? "selected" : ""}>All types</option>
              ${typeOptions}
            </select>
          </label>
        </div>
        <div class="chips" role="group" aria-label="Season">
          ${SEASON_FILTERS.map(
            ([id, label]) =>
              `<button type="button" data-action="season" data-id="${id}" aria-pressed="${ui.season === id}">${label}</button>`
          ).join("")}
        </div>
      </div>
      <div id="results">${shoppingHtml(model)}</div>`;
  }

  const recipeFilters = [
    ["all", "All", model.recipeViews.length],
    ["ready", "Ready", model.readyCount],
    ["pending", tracker.pendingLabel, model.pendingCount],
    ["locked", "Missing recipe", model.lockedCount],
    ["done", "Done", model.doneCount],
    ["skipped", "Skipped", model.skippedCount],
  ];

  const craftSelects =
    route === "craft"
      ? `
        <label class="select-wrap">
          <span class="sr-only">Category</span>
          <select id="category-filter" aria-label="Filter by category">
            <option value="all" ${ui.category === "all" ? "selected" : ""}>All categories</option>
            ${CRAFT_CATEGORIES.map(
              ([id, label]) =>
                `<option value="${esc(id)}" ${ui.category === id ? "selected" : ""}>${esc(label)}</option>`
            ).join("")}
          </select>
        </label>
        <label class="select-wrap">
          <span class="sr-only">Unlock method</span>
          <select id="unlock-filter" aria-label="Filter by unlock method">
            <option value="all" ${ui.unlockFilter === "all" ? "selected" : ""}>All unlock sources</option>
            ${UNLOCK_TYPES.map(
              ([id, label]) =>
                `<option value="${esc(id)}" ${ui.unlockFilter === id ? "selected" : ""}>${esc(label)}</option>`
            ).join("")}
          </select>
        </label>`
      : "";

  return `
    <div class="toolbar">
      <div class="search-row${route === "craft" ? " with-two-selects" : ""}">
        <label class="search">
          <span class="sr-only">Search ${esc(tracker.recipeWordPlural)}</span>
          <input id="search" type="search" placeholder="${esc(tracker.recipePlaceholder)}" value="${esc(ui.recipeQuery)}" autocomplete="off" />
        </label>
        ${craftSelects}
      </div>
      <div class="chips" role="group" aria-label="Status">
        ${recipeFilters
          .map(
            ([id, label, count]) =>
              `<button type="button" data-action="recipe-filter" data-id="${id}" aria-pressed="${ui.recipeFilter === id}">${esc(label)} (${count})</button>`
          )
          .join("")}
      </div>
    </div>
    <div id="results">${recipeHtml(model)}</div>`;
}

/* ---------- Friendship Tracker ---------- */

function heartMeterHtml(entry) {
  const id = esc(entry.villager.id);
  const name = esc(entry.villager.name);
  const target = entry.villager.targetHearts;
  let hearts = "";
  for (let i = 1; i <= 10; i++) {
    const filled = i <= entry.hearts;
    const extra = i > target;
    const cls = [
      "heart-btn",
      filled ? "filled" : "unfilled",
      extra ? "extra" : "",
    ]
      .filter(Boolean)
      .join(" ");
    hearts += `<button type="button" class="${cls}" data-action="heart-set" data-id="${id}" data-value="${i}" aria-label="Set ${name} to ${i} ${i === 1 ? "heart" : "hearts"}" title="${i}${extra ? " (dating/bouquet)" : ""} hearts">${filled ? "♥" : "♡"}</button>`;
  }
  return `
    <div class="heart-row">
      <div class="hearts-meter" role="group" aria-label="${name} hearts">${hearts}</div>
      <div class="heart-controls">
        <span class="heart-count">${entry.hearts}/${target}♥</span>
        <div class="stepper compact">
          <button type="button" data-action="heart-step" data-id="${id}" data-delta="-1" aria-label="Remove one heart from ${name}">−</button>
          <button type="button" data-action="heart-step" data-id="${id}" data-delta="1" aria-label="Add one heart to ${name}">+</button>
        </div>
        ${
          entry.hearts < target
            ? `<button type="button" class="action fill" data-action="heart-max" data-id="${id}">Max (${target}♥)</button>`
            : ""
        }
      </div>
    </div>`;
}

function villagerCardHtml(entry) {
  const v = entry.villager;
  const id = esc(v.id);
  const name = esc(v.name);
  const badges = [
    `<span class="bday-pill bday-${esc(v.birthday.season)}">${esc(entry.bdayLabel)}</span>`,
  ];
  if (v.marriageable) badges.push('<span class="badge meta">Marriageable</span>');
  if (entry.maxed) badges.push('<span class="badge collected">Maxed</span>');

  const giftDots = [1, 2]
    .map((n) => {
      const active = entry.weeklyGifts >= n;
      return `<button type="button" class="gift-pill${active ? " given" : ""}" data-action="weekly-gift" data-id="${id}" data-slot="${n}" aria-pressed="${active}" aria-label="Weekly gift ${n} for ${name}">Gift ${n}</button>`;
    })
    .join("");

  const exceptionsHtml =
    v.universalExceptions && v.universalExceptions.length
      ? `<p class="gift-warning">Universal exception: ${esc(v.universalExceptions.join(" · "))}</p>`
      : "";

  return `
    <article class="villager-card${entry.maxed ? " maxed" : ""}">
      <div class="villager-top">
        <h2>${name} ${badges.join(" ")}</h2>
        <div class="gift-track">
          <span class="gift-label">This week:</span>
          ${giftDots}
          <button type="button" class="gift-pill bday-gift${entry.birthdayDone ? " given" : ""}" data-action="bday-gift" data-id="${id}" aria-pressed="${entry.birthdayDone}">
            Birthday gift
          </button>
        </div>
      </div>
      ${heartMeterHtml(entry)}
      <div class="loved-block">
        <span class="loved-label">Loved gifts (+80 pts):</span>
        <div class="loved-list">
          ${v.lovedItems
            .map(
              (item) =>
                `<button type="button" class="loved-chip" data-action="gift-search" data-query="${esc(item)}" title="Filter villagers who love ${esc(item)}">${esc(item)}</button>`
            )
            .join("")}
        </div>
      </div>
      ${exceptionsHtml}
      ${v.note ? `<p class="recipe-note">${esc(v.note)}</p>` : ""}
    </article>`;
}

function matchesVillager(entry, ui) {
  if (ui.season !== "any" && entry.villager.birthday.season !== ui.season) return false;
  if (ui.filter === "open" && entry.maxed) return false;
  if (ui.filter === "maxed" && !entry.maxed) return false;
  if (ui.filter === "gifts" && (entry.maxed || entry.weeklyGifts >= 2)) return false;
  if (ui.filter === "marriageable" && !entry.villager.marriageable) return false;
  const q = ui.query.trim().toLowerCase();
  if (!q) return true;
  if (entry.villager.name.toLowerCase().includes(q)) return true;
  if (entry.bdayLabel.toLowerCase().includes(q)) return true;
  if (entry.villager.note && entry.villager.note.toLowerCase().includes(q)) return true;
  return entry.villager.lovedItems.some((item) => item.toLowerCase().includes(q));
}

function friendshipResultsHtml(model) {
  const ui = uiState.friendship;
  const filtered = model.entries.filter((entry) => matchesVillager(entry, ui));

  if (!filtered.length) {
    return '<p class="empty">No villagers match those filters.</p>';
  }

  if (ui.view === "secondary") {
    return CALENDAR_SEASONS.map((seasonKey) => {
      const items = filtered
        .filter((e) => e.villager.birthday.season === seasonKey)
        .sort((a, b) => a.villager.birthday.day - b.villager.birthday.day);
      if (!items.length) return "";
      return `
        <section class="type-block">
          <h2>${esc(SEASON_LABELS[seasonKey])} birthdays (${items.length})</h2>
          <div class="season-block season-${esc(seasonKey)}">
            ${items.map((entry) => villagerCardHtml(entry)).join("")}
          </div>
        </section>`;
    }).join("");
  }

  const sorted = filtered.slice().sort((a, b) => {
    if (ui.sort === "birthday") return a.bdayOrder - b.bdayOrder;
    if (ui.sort === "hearts-asc") {
      return a.hearts - b.hearts || a.villager.name.localeCompare(b.villager.name);
    }
    if (ui.sort === "hearts-desc") {
      return b.hearts - a.hearts || a.villager.name.localeCompare(b.villager.name);
    }
    return a.villager.name.localeCompare(b.villager.name);
  });

  return sorted.map((entry) => villagerCardHtml(entry)).join("");
}

function universalLovesHtml() {
  return `
    <details class="universal-box">
      <summary>Universal loved gifts (+80 pts for everyone, with 2 exceptions)</summary>
      <div class="universal-grid">
        ${UNIVERSAL_LOVES.map(
          (item) => `
            <div class="universal-item">
              <strong>${esc(item.name)}</strong>
              <span>${esc(item.note)}</span>
            </div>`
        ).join("")}
      </div>
    </details>`;
}

function friendshipHtml(model) {
  const ui = uiState.friendship;
  const filters = [
    ["all", "All", model.total],
    ["open", "Not maxed", model.notMaxedCount],
    ["maxed", "Maxed", model.maxedCount],
    ["gifts", "Gifts left", model.giftsRemainingVillagers],
    ["marriageable", "Marriageable", model.marriageableCount],
  ];

  const sortSelect =
    ui.view === "primary"
      ? `
        <label class="select-wrap">
          <span class="sr-only">Sort villagers</span>
          <select id="friend-sort" aria-label="Sort villagers">
            <option value="name" ${ui.sort === "name" ? "selected" : ""}>Sort: A–Z</option>
            <option value="birthday" ${ui.sort === "birthday" ? "selected" : ""}>Sort: Birthday order</option>
            <option value="hearts-asc" ${ui.sort === "hearts-asc" ? "selected" : ""}>Sort: Lowest hearts</option>
            <option value="hearts-desc" ${ui.sort === "hearts-desc" ? "selected" : ""}>Sort: Highest hearts</option>
          </select>
        </label>`
      : "";

  return `
    <div class="toolbar">
      ${universalLovesHtml()}
      <div class="search-row${ui.view === "primary" ? "" : " single-col"}">
        <label class="search">
          <span class="sr-only">Search villagers or loved gifts</span>
          <input id="search" type="search" placeholder="Search villager, loved item, or birthday" value="${esc(ui.query)}" autocomplete="off" />
        </label>
        ${sortSelect}
      </div>
      <div class="chips-row">
        <div class="chips" role="group" aria-label="Friendship status">
          ${filters
            .map(
              ([id, label, count]) =>
                `<button type="button" data-action="friend-filter" data-id="${id}" aria-pressed="${ui.filter === id}">${esc(label)} (${count})</button>`
            )
            .join("")}
        </div>
        ${
          model.weeklyGiftedCount > 0
            ? `<button type="button" class="action skip" data-action="reset-week">Start new week (${model.weeklyGiftedCount})</button>`
            : ""
        }
      </div>
      <div class="chips" role="group" aria-label="Birthday season">
        ${SEASON_FILTERS.map(
          ([id, label]) =>
            `<button type="button" data-action="friend-season" data-id="${id}" aria-pressed="${ui.season === id}">${label}</button>`
        ).join("")}
      </div>
    </div>
    <div id="results">${friendshipResultsHtml(model)}</div>`;
}

/* ---------- Header & Rendering ---------- */

function updateChrome(cookModel, craftModel, friendModel) {
  document.getElementById("nav-cook-count").textContent = `${cookModel.goalDone}/${cookModel.goalTotal}`;
  document.getElementById("nav-craft-count").textContent = `${craftModel.goalDone}/${craftModel.goalTotal}`;
  document.getElementById("nav-friendship-count").textContent = `${friendModel.maxedCount}/${friendModel.total}`;

  for (const id of ["home", "cook", "craft", "friendship"]) {
    const el = document.getElementById(`nav-${id}`);
    if (el) el.setAttribute("aria-selected", String(route === id));
  }

  const header = document.getElementById("tracker-header");
  if (route === "home") {
    header.hidden = true;
    document.title = "Stardew Valley";
    return;
  }

  header.hidden = false;
  const primaryBtn = document.getElementById("view-primary");
  const secondaryBtn = document.getElementById("view-secondary");
  const fillEl = document.getElementById("progress-fill");

  if (route === "friendship") {
    const ui = uiState.friendship;
    document.title = "Friendship — Stardew Valley";
    document.getElementById("page-title").textContent = "Friendship";
    primaryBtn.textContent = "Villagers";
    secondaryBtn.textContent = "Birthday calendar";
    primaryBtn.setAttribute("aria-pressed", String(ui.view === "primary"));
    secondaryBtn.setAttribute("aria-pressed", String(ui.view === "secondary"));
    document.getElementById("summary").textContent =
      `${friendModel.maxedCount} of ${friendModel.total} maxed · ${friendModel.cappedHearts} of ${friendModel.targetHeartsTotal} hearts · ${countText(friendModel.weeklyGiftedCount, "gift", "gifts")} this week`;
    const pct = friendModel.total
      ? Math.round((friendModel.maxedCount / friendModel.total) * 100)
      : 0;
    fillEl.style.width = `${pct}%`;
    fillEl.classList.add("rose");
    return;
  }

  fillEl.classList.remove("rose");
  const activeModel = route === "cook" ? cookModel : craftModel;
  const ui = currentUi();
  document.title = `${activeModel.tracker.name} — Stardew Valley`;
  document.getElementById("page-title").textContent = activeModel.tracker.name;
  primaryBtn.textContent = activeModel.tracker.shopLabel;
  secondaryBtn.textContent = activeModel.tracker.recipesLabel;
  primaryBtn.setAttribute("aria-pressed", String(ui.view === "primary"));
  secondaryBtn.setAttribute("aria-pressed", String(ui.view === "secondary"));

  const parts = [
    `${activeModel.goalDone} of ${activeModel.goalTotal} ${activeModel.tracker.doneVerb}`,
    `${activeModel.itemsLeft} still to gather`,
    `${activeModel.readyCount} ready`,
  ];
  if (activeModel.lockedCount > 0) {
    parts.push(`${activeModel.lockedCount} missing ${activeModel.lockedCount === 1 ? "recipe" : "recipes"}`);
  }
  document.getElementById("summary").textContent = parts.join(" · ");
  const pct = activeModel.goalTotal
    ? Math.round((activeModel.goalDone / activeModel.goalTotal) * 100)
    : 0;
  fillEl.style.width = `${pct}%`;
}

function renderPanel(cookModel, craftModel, friendModel) {
  const main = document.getElementById("main");
  if (route === "home") {
    main.innerHTML = homeHtml(cookModel, craftModel, friendModel);
    return;
  }
  if (route === "friendship") {
    main.innerHTML = friendshipHtml(friendModel);
    return;
  }
  const activeModel = route === "cook" ? cookModel : craftModel;
  main.innerHTML = itemTrackerHtml(activeModel);
}

function renderResults(cookModel, craftModel, friendModel) {
  const results = document.getElementById("results");
  if (!results) return;
  if (route === "friendship") {
    results.innerHTML = friendshipResultsHtml(friendModel);
    return;
  }
  const activeModel = route === "cook" ? cookModel : craftModel;
  results.innerHTML =
    currentUi().view === "primary" ? shoppingHtml(activeModel) : recipeHtml(activeModel);
}

function refresh(options) {
  const cookModel = buildItemModel("cook");
  const craftModel = buildItemModel("craft");
  const friendModel = buildFriendshipModel();
  updateChrome(cookModel, craftModel, friendModel);
  if (options && options.resultsOnly && route !== "home") {
    renderResults(cookModel, craftModel, friendModel);
  } else {
    renderPanel(cookModel, craftModel, friendModel);
  }
  if (options && options.focusId && window.CSS && CSS.escape) {
    const field = document.querySelector(`input[data-have][data-id="${CSS.escape(options.focusId)}"]`);
    if (field) {
      field.focus();
      const end = field.value.length;
      field.setSelectionRange(end, end);
    }
  }
}

/* ---------- Mutations & Dialogs ---------- */

function assignHave(bucket, id, value) {
  const count = Math.max(0, Math.floor(Number(value) || 0));
  if (count === 0) delete bucket.have[id];
  else bucket.have[id] = count;
}

function setHave(id, value) {
  assignHave(currentBucket(), id, value);
  saveStore();
}

function addHave(id, delta) {
  setHave(id, haveOf(currentBucket(), id) + delta);
}

function findRecipe(trackerId, id) {
  return dataSets[trackerId].recipeById.get(id);
}

function applyDone(trackerId, bucket, recipe, isDone) {
  const sign = isDone ? -1 : 1;
  for (const ing of recipe.ingredients) {
    assignHave(bucket, ing.id, haveOf(bucket, ing.id) + sign * ing.qty);
  }
  if (isChained(trackerId, recipe.id)) {
    const produced = recipeYield(recipe);
    assignHave(bucket, recipe.id, haveOf(bucket, recipe.id) + (isDone ? produced : -produced));
  }
}

function previewDone(trackerId, recipe) {
  const bucket = store[trackerId];
  const before = buildItemModel(trackerId, bucket);
  const draft = {
    have: { ...bucket.have },
    skipped: bucket.skipped.slice(),
    recipesDone: bucket.recipesDone.slice(),
    recipesSkipped: bucket.recipesSkipped.filter((item) => item !== recipe.id),
    recipesLocked: bucket.recipesLocked.filter((item) => item !== recipe.id),
  };
  applyDone(trackerId, draft, recipe, true);
  draft.recipesDone.push(recipe.id);
  const after = buildItemModel(trackerId, draft);

  const rows = recipe.ingredients.map((ing) => {
    const earlier = before.lines.find((line) => line.ingredient.id === ing.id);
    const later = after.lines.find((line) => line.ingredient.id === ing.id);
    return {
      name: earlier.ingredient.name,
      use: ing.qty,
      have: earlier.have,
      haveAfter: later.have,
      need: earlier.need,
      needAfter: later.need,
    };
  });

  const yieldsChained = isChained(trackerId, recipe.id) ? recipeYield(recipe) : 0;
  return { rows, yieldsChained };
}

function ensureActionDialog() {
  if (document.getElementById("cook-dialog")) return;
  const wrap = document.createElement("div");
  wrap.id = "cook-dialog";
  wrap.className = "dialog-backdrop";
  wrap.hidden = true;
  wrap.innerHTML = `
    <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="cook-title">
      <h2 id="cook-title"></h2>
      <p id="cook-lead"></p>
      <ul id="cook-lines" class="deduct-list"></ul>
      <p id="cook-extra" class="dialog-note" hidden></p>
      <div class="dialog-actions">
        <button type="button" class="action collect" data-action="cook-confirm">Deduct and mark done</button>
        <button type="button" class="action undo" data-action="cook-cancel">Cancel</button>
      </div>
    </div>`;
  document.body.appendChild(wrap);
}

let pendingAction = null;

function openActionDialog(recipe) {
  if (!recipe || !isItemTracker(route)) return;
  ensureActionDialog();
  const tracker = currentTracker();
  pendingAction = { mode: route, id: recipe.id };
  const { rows, yieldsChained } = previewDone(route, recipe);
  document.getElementById("cook-title").textContent = `${tracker.verb} ${recipe.name}?`;
  document.getElementById("cook-lead").textContent =
    `Deduct these from what you have on your ${tracker.shopLabel.toLowerCase()}?`;
  document.getElementById("cook-lines").innerHTML = rows
    .map(
      (row) => `
        <li>
          <strong>${esc(row.name)} ×${row.use}</strong>
          <span>You have ${row.have}, so ${row.haveAfter} would remain. Needed goes from ${row.need} to ${row.needAfter}.</span>
        </li>`
    )
    .join("");
  const extraEl = document.getElementById("cook-extra");
  if (yieldsChained > 0) {
    extraEl.textContent = `This also adds ${yieldsChained} ${recipe.name} to your ${tracker.itemWordPlural} on hand for recipes that use it.`;
    extraEl.hidden = false;
  } else {
    extraEl.hidden = true;
  }
  const dialog = document.getElementById("cook-dialog");
  dialog.hidden = false;
  dialog.querySelector("[data-action='cook-confirm']").focus();
}

function closeActionDialog() {
  pendingAction = null;
  const dialog = document.getElementById("cook-dialog");
  if (dialog) dialog.hidden = true;
}

function closeResetDialog() {
  const dialog = document.getElementById("reset-dialog");
  if (dialog) dialog.hidden = true;
}

let pendingImport = null;

function closeImportDialog() {
  pendingImport = null;
  const dialog = document.getElementById("import-dialog");
  if (dialog) dialog.hidden = true;
}

function closeDialogs() {
  closeActionDialog();
  closeResetDialog();
  closeImportDialog();
}

function openResetDialog() {
  closeActionDialog();
  closeImportDialog();
  const modeBtn = document.getElementById("reset-mode-btn");
  const lead = document.getElementById("reset-lead");
  if (route === "home") {
    modeBtn.hidden = true;
    lead.textContent = "This clears Cooking, Crafting, and Friendship progress on this browser.";
  } else {
    const label = route === "friendship" ? "friendship" : currentTracker().name.toLowerCase();
    modeBtn.hidden = false;
    modeBtn.textContent = `Reset ${label} only`;
    lead.textContent = `Choose whether to clear only your ${label} progress or reset all three trackers on this browser.`;
  }
  const dialog = document.getElementById("reset-dialog");
  dialog.hidden = false;
  (modeBtn.hidden ? dialog.querySelector("[data-action='reset-all']") : modeBtn).focus();
}

function countText(count, singular, plural) {
  return `${count} ${count === 1 ? singular : plural}`;
}

function bucketSummary(bucket, tracker) {
  const held = Object.keys(bucket.have).length;
  const heldText = bucket.legacyCollected
    ? countText(bucket.legacyCollected.length, "older collected mark", "older collected marks")
    : countText(held, `${tracker.itemWord} on hand`, `${tracker.itemWordPlural} on hand`);
  return `${heldText}, ${countText(bucket.recipesDone.length, tracker.recipeWord, tracker.recipeWordPlural)} ${tracker.doneVerb}`;
}

function friendshipSummary(f) {
  const tracked = Object.keys(f.hearts).length;
  const totalHearts = Object.values(f.hearts).reduce((sum, n) => sum + n, 0);
  return `${countText(tracked, "villager", "villagers")} with hearts (${totalHearts} total)`;
}

function progressSummary(data) {
  return `Cooking: ${bucketSummary(data.cook, TRACKERS.cook)}. Crafting: ${bucketSummary(data.craft, TRACKERS.craft)}. Friendship: ${friendshipSummary(data.friendship)}. This replaces the progress on this browser.`;
}

function openImportDialog(data, error) {
  closeActionDialog();
  closeResetDialog();
  pendingImport = error ? null : data;
  const dialog = document.getElementById("import-dialog");
  document.getElementById("import-title").textContent = error ? "Could not import" : "Import progress?";
  document.getElementById("import-lead").textContent = error || progressSummary(data);
  dialog.querySelector("[data-action='import-confirm']").hidden = Boolean(error);
  dialog.hidden = false;
  const focus = error
    ? dialog.querySelector("[data-action='import-cancel']")
    : dialog.querySelector("[data-action='import-confirm']");
  focus.focus();
}

function absorbLegacyBucket(trackerId, bucket) {
  if (!bucket.legacyCollected) return bucket;
  const snapshot = buildItemModel(trackerId, bucket);
  for (const id of bucket.legacyCollected) {
    const line = snapshot.lines.find((item) => item.ingredient.id === id);
    if (line && line.need > 0) bucket.have[id] = line.need;
  }
  delete bucket.legacyCollected;
  return bucket;
}

function absorbLegacyStore(data) {
  absorbLegacyBucket("cook", data.cook);
  absorbLegacyBucket("craft", data.craft);
  return data;
}

function exportProgress() {
  const blob = new Blob([JSON.stringify(exportPayload(), null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "stardew-tracker-progress.json";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function onImportFile(event) {
  const file = event.target.files && event.target.files[0];
  event.target.value = "";
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      openImportDialog(storeFromData(JSON.parse(String(reader.result))));
    } catch (error) {
      openImportError(error);
    }
  };
  reader.onerror = () => openImportError(reader.error);
  reader.readAsText(file);
}

function openImportError(error) {
  const message = error && error.message ? error.message : "Could not read that file.";
  openImportDialog(
    null,
    message === "That file is not a progress save." ? message : "Could not read that file."
  );
}

function setItem(id, next) {
  const bucket = currentBucket();
  bucket.skipped = bucket.skipped.filter((item) => item !== id);
  if (next === "skipped") bucket.skipped.push(id);
  saveStore();
  refresh();
}

function toggleRecipeDone(trackerId, id) {
  const recipe = findRecipe(trackerId, id);
  if (!recipe) return;
  const bucket = store[trackerId];
  if (recipeState(bucket, id) === "done") {
    bucket.recipesDone = bucket.recipesDone.filter((item) => item !== id);
    applyDone(trackerId, bucket, recipe, false);
  } else {
    bucket.recipesSkipped = bucket.recipesSkipped.filter((item) => item !== id);
    bucket.recipesLocked = bucket.recipesLocked.filter((item) => item !== id);
    applyDone(trackerId, bucket, recipe, true);
    bucket.recipesDone.push(id);
  }
  saveStore();
  refresh();
}

function toggleRecipeSkip(id) {
  const recipe = findRecipe(route, id);
  if (!recipe) return;
  const bucket = currentBucket();
  if (recipeState(bucket, id) === "skipped") {
    bucket.recipesSkipped = bucket.recipesSkipped.filter((item) => item !== id);
  } else {
    if (recipeState(bucket, id) === "done") {
      bucket.recipesDone = bucket.recipesDone.filter((item) => item !== id);
      applyDone(route, bucket, recipe, false);
    }
    bucket.recipesLocked = bucket.recipesLocked.filter((item) => item !== id);
    bucket.recipesSkipped.push(id);
  }
  saveStore();
  refresh();
}

function toggleRecipeLocked(id) {
  const recipe = findRecipe(route, id);
  if (!recipe || isStarter(recipe)) return;
  const bucket = currentBucket();
  if (recipeState(bucket, id) !== "open") return;
  if (bucket.recipesLocked.includes(id)) {
    bucket.recipesLocked = bucket.recipesLocked.filter((item) => item !== id);
  } else {
    bucket.recipesLocked.push(id);
  }
  saveStore();
  refresh();
}

function setHearts(id, value) {
  const next = Math.max(0, Math.min(10, Math.floor(Number(value) || 0)));
  if (next === 0) delete store.friendship.hearts[id];
  else store.friendship.hearts[id] = next;
  saveStore();
  refresh();
}

function toggleWeeklyGift(id, slot) {
  const current = store.friendship.weeklyGifts[id] || 0;
  const next = current >= slot ? slot - 1 : slot;
  if (next <= 0) delete store.friendship.weeklyGifts[id];
  else store.friendship.weeklyGifts[id] = next;
  saveStore();
  refresh();
}

function toggleBirthdayGift(id) {
  const list = store.friendship.birthdayGifted;
  if (list.includes(id)) {
    store.friendship.birthdayGifted = list.filter((item) => item !== id);
  } else {
    store.friendship.birthdayGifted.push(id);
  }
  saveStore();
  refresh();
}

function onClick(event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  const id = button.dataset.id;

  if (action === "route") {
    setRoute(id, { view: button.dataset.view });
    return;
  }
  if (action === "view") {
    if (uiState[route]) {
      uiState[route].view = id;
      refresh();
    }
    return;
  }
  if (action === "season") {
    currentUi().season = id;
    refresh();
    return;
  }
  if (action === "recipe-filter") {
    currentUi().recipeFilter = id;
    refresh();
    return;
  }
  if (action === "friend-filter") {
    uiState.friendship.filter = id;
    refresh();
    return;
  }
  if (action === "friend-season") {
    uiState.friendship.season = id;
    refresh();
    return;
  }
  if (action === "gift-search") {
    const query = button.dataset.query || "";
    uiState.friendship.query = uiState.friendship.query === query ? "" : query;
    refresh();
    return;
  }
  if (action === "heart-set") {
    const val = Number(button.dataset.value);
    const cur = store.friendship.hearts[id] || 0;
    setHearts(id, cur === val ? val - 1 : val);
    return;
  }
  if (action === "heart-step") {
    const cur = store.friendship.hearts[id] || 0;
    setHearts(id, cur + Number(button.dataset.delta));
    return;
  }
  if (action === "heart-max") {
    const villager = dataSets.villagerById.get(id);
    if (villager) setHearts(id, villager.targetHearts);
    return;
  }
  if (action === "weekly-gift") {
    toggleWeeklyGift(id, Number(button.dataset.slot));
    return;
  }
  if (action === "bday-gift") {
    toggleBirthdayGift(id);
    return;
  }
  if (action === "reset-week") {
    store.friendship.weeklyGifts = {};
    saveStore();
    refresh();
    return;
  }
  if (action === "reset") {
    openResetDialog();
    return;
  }
  if (action === "reset-mode") {
    closeResetDialog();
    if (route === "friendship") store.friendship = emptyFriendship();
    else if (isItemTracker(route)) store[route] = emptyBucket(route);
    saveStore();
    refresh();
    return;
  }
  if (action === "reset-all") {
    closeResetDialog();
    store = emptyStore();
    saveStore();
    refresh();
    return;
  }
  if (action === "reset-cancel") {
    closeResetDialog();
    return;
  }
  if (action === "export") {
    exportProgress();
    return;
  }
  if (action === "import") {
    document.getElementById("import-file").click();
    return;
  }
  if (action === "import-confirm") {
    const incoming = pendingImport;
    closeImportDialog();
    if (!incoming) return;
    store = absorbLegacyStore(incoming);
    saveStore();
    refresh();
    return;
  }
  if (action === "import-cancel") {
    closeImportDialog();
    return;
  }
  if (action === "have") {
    setHave(id, haveOf(currentBucket(), id) + Number(button.dataset.delta));
    refresh();
    return;
  }
  if (action === "fill") {
    const target = Math.max(0, Math.floor(Number(button.dataset.target) || 0));
    if (target > haveOf(currentBucket(), id)) {
      setHave(id, target);
      refresh();
    }
    return;
  }
  if (action === "skip") {
    setItem(id, "skipped");
    return;
  }
  if (action === "clear") {
    setItem(id, "clear");
    return;
  }
  if (action === "recipe-done") {
    if (recipeState(currentBucket(), id) === "done") toggleRecipeDone(route, id);
    else openActionDialog(findRecipe(route, id));
    return;
  }
  if (action === "cook-confirm") {
    const target = pendingAction;
    closeActionDialog();
    if (target) toggleRecipeDone(target.mode, target.id);
    return;
  }
  if (action === "cook-cancel") {
    closeActionDialog();
    return;
  }
  if (action === "recipe-skip") {
    toggleRecipeSkip(id);
    return;
  }
  if (action === "recipe-lock") {
    toggleRecipeLocked(id);
  }
}

function onSubmit(event) {
  const form = event.target.closest("[data-add-form]");
  if (!form || !isItemTracker(route)) return;
  event.preventDefault();
  const field = form.querySelector("[data-add]");
  const amount = Math.floor(Number(field.value));
  if (!amount || amount < 1) return;
  addHave(form.dataset.addForm, amount);
  refresh();
}

function onInput(event) {
  const field = event.target;
  if (field.dataset.have === "1" && isItemTracker(route)) {
    if (field.value.trim() === "") return;
    const count = Math.max(0, Math.floor(Number(field.value) || 0));
    assignHave(currentBucket(), field.dataset.id, count);
    saveStore();
    refresh({ resultsOnly: true, focusId: field.dataset.id });
    return;
  }
  if (field.id !== "search") return;
  if (route === "friendship") {
    uiState.friendship.query = field.value;
    refresh({ resultsOnly: true });
    return;
  }
  if (isItemTracker(route)) {
    if (currentUi().view === "primary") currentUi().shopQuery = field.value;
    else currentUi().recipeQuery = field.value;
    refresh({ resultsOnly: true });
  }
}

function onChange(event) {
  const target = event.target;
  if (target.id === "type-filter") {
    currentUi().itemType = target.value;
    refresh({ resultsOnly: true });
    return;
  }
  if (target.id === "category-filter") {
    currentUi().category = target.value;
    refresh({ resultsOnly: true });
    return;
  }
  if (target.id === "unlock-filter") {
    currentUi().unlockFilter = target.value;
    refresh({ resultsOnly: true });
    return;
  }
  if (target.id === "friend-sort") {
    uiState.friendship.sort = target.value;
    refresh({ resultsOnly: true });
  }
}

function init() {
  const main = document.getElementById("main");
  if (
    typeof RECIPES === "undefined" ||
    typeof INGREDIENTS === "undefined" ||
    typeof CRAFTABLES === "undefined" ||
    typeof CRAFT_MATERIALS === "undefined" ||
    typeof VILLAGERS === "undefined"
  ) {
    main.textContent = "Tracker data did not load.";
    return;
  }

  dataSets.cook = {
    items: INGREDIENTS,
    recipes: RECIPES,
    itemById: new Map(INGREDIENTS.map((item) => [item.id, item])),
    recipeById: new Map(RECIPES.map((recipe) => [recipe.id, recipe])),
  };
  dataSets.craft = {
    items: CRAFT_MATERIALS,
    recipes: CRAFTABLES,
    itemById: new Map(CRAFT_MATERIALS.map((item) => [item.id, item])),
    recipeById: new Map(CRAFTABLES.map((recipe) => [recipe.id, recipe])),
  };
  dataSets.villagers = VILLAGERS;
  dataSets.villagerById = new Map(VILLAGERS.map((villager) => [villager.id, villager]));

  if (store.cook.legacyCollected || store.craft.legacyCollected) {
    store = absorbLegacyStore(store);
    saveStore();
  }

  document.body.addEventListener("click", onClick);
  document.body.addEventListener("submit", onSubmit);
  document.body.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeDialogs();
  });
  window.addEventListener("hashchange", () => {
    route = routeFromHash();
    refresh();
  });
  document.getElementById("import-file").addEventListener("change", onImportFile);
  main.addEventListener("input", onInput);
  main.addEventListener("change", onChange);
  main.addEventListener(
    "toggle",
    (event) => {
      if (event.target.id === "handled" && isItemTracker(route)) {
        currentUi().handledOpen = event.target.open;
      }
    },
    true
  );
  refresh();
}

init();
