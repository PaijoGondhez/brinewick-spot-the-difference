// BRINEWICK — Seven Gates Before the Moonmarket
// A tide-surveyor compares the Morning Tide with the Night Tide in the
// floating city of Brinewick: COMPARE the two panels, CHART each
// difference pattern in the logbook, MEND landmarks with Salt Ink,
// choose a FORECAST before every scene, and FERRY between districts
// spending Ferry Steps. Open all Seven Tidegates before the Moonmarket.
//
// Locked volume: 2,880 scenes · 20,160 differences (7 per scene) ·
// 48 chapters · 42 modes · 144 districts · 168 landmark kinds ·
// 36 bosses/rivals · 648 medals · 432 quests · 56 citizens · 8 endings.

const VOLUME = {
  scenes: 2880, differences: 20160, diffPerScene: 7, chapters: 48,
  modes: 42, districts: 144, kinds: 168, bosses: 36, medals: 648,
  quests: 432, citizens: 56, endings: 8, gates: 7, acts: 5,
};

// ---- Difference patterns (the CHART catalogue) ----
const PATTERNS = [
  ["SHIFTED", "landmark slides one grid step overnight"],
  ["VANISHED", "landmark is gone from the Night Tide"],
  ["GROWN", "landmark sprouts, stacks or swells"],
  ["TURNED", "landmark flips direction and accent colour"],
  ["LIT", "a lantern wakes or goes dark"],
  ["FLOODED", "night water covers half the landmark"],
  ["DECOY", "a neat symmetric False Shore — not a true pattern"],
];

// ---- 21 landmark kinds x 8 tide-variants = 168 kinds ----
const LANDMARKS = [
  ["Tide Bell", "🔔"], ["Anchor", "⚓"], ["Ferry Boat", "⛵"], ["Market Stall", "🏪"],
  ["Lantern", "🏮"], ["Stone Stairs", "🪜"], ["Rope Bridge", "🌉"], ["Tide Mill", "🎡"],
  ["Salt Crate", "📦"], ["Fishing Net", "🕸"], ["Flag Pole", "🚩"], ["Tide Well", "⛲"],
  ["Small Gate", "⛩"], ["Gull Statue", "🕊"], ["Water Wheel", "☸"], ["Barrel", "🛢"],
  ["Market Umbrella", "⛱"], ["Mini Lighthouse", "🗼"], ["Spice Stall", "🧂"],
  ["Shell Cart", "🐚"], ["Compass Rose", "🧭"],
];
const VARIANTS = ["Dawn", "Brine", "Moonlit", "Fogbound", "Gilded", "Weathered", "Festival", "Sunken"];
const KINDS = LANDMARKS.flatMap(([name, icon]) =>
  VARIANTS.map((v) => ({ name: `${v} ${name}`, icon })));

// ---- 16 district bases x 9 quarters = 144 districts ----
const DISTRICT_BASES = [
  "Forgetful Dock", "Floating Market", "Salt Canals", "Reed Gardens",
  "Bell Foundry", "Net-Menders' Row", "Gull Roost", "Tide Mills",
  "Archive Steps", "Lighthouse Shore", "Moonmarket Square", "Sunken Chapel",
  "Oyster Beds", "Rope Bridge Quarter", "Lantern Alley", "Kelp Terraces",
];
const QUARTERS = ["North", "South", "East", "West", "Upper", "Lower", "Inner", "Outer", "Old"];
const DISTRICTS = DISTRICT_BASES.flatMap((b) => QUARTERS.map((q) => `${q} ${b}`));

// ---- 5 acts, 48 chapters (15 named + 33 charted) ----
const ACTS = [
  ["Act I — The Forgetful Dock", "Learn to compare; the shoreline forgets itself nightly."],
  ["Act II — Floating Market & Salt Canals", "Forecasts and ferry routes decide your ink."],
  ["Act III — The Underwater Archive", "Decoy False Shores guard the Auditor's ledger."],
  ["Act IV — The Upside-Down Lighthouse", "Extreme tides move differences while you hunt."],
  ["Act V — The Moonmarket", "Seven gates, one giant scene, the Keeper's bargain."],
];
const NAMED_CHAPTERS = [
  "First Bell", "Low Water Lessons", "The Ferryman's Price",
  "Stalls at Dawn", "Canal of Mirrors", "Fog Over the Barges",
  "Reading Rooms Below", "Ink That Swims", "The Auditor's Ledger",
  "Stairs to the Sea", "Lanterns in Reverse", "Mother Undertow",
  "Seven Gates", "The Keeper's Bargain", "Dawn Over Brinewick",
];
const TIDE_EVENTS = ["Spring Tide", "Neap Tide", "Fog Bell", "Gull Storm", "Salt Rain",
  "Moonrise", "Low Water", "High Water", "Still Air", "Lantern Night", "First Frost"];
const CHAPTERS = Array.from({ length: 48 }, (_, i) => ({
  n: i + 1,
  act: ACTS[Math.min(4, Math.floor(i / 10))][0],
  name: NAMED_CHAPTERS[i] ?? `${DISTRICT_BASES[i % 16]} — ${TIDE_EVENTS[i % 11]}`,
  scenes: 60,
}));

// ---- 36 bosses/rivals: 5 named with motives + 31 charted rivals ----
const NAMED_BOSSES = [
  ["Old Tam the Ferryman", "the old route is his whole life", "Ferry Steps are limited this scene"],
  ["Sella Vane, Archive Cartographer", "she shifts maps to protect the Archive's name", "symmetric DECOY False Shores appear"],
  ["The Salt Auditor", "only fully stamped evidence is accepted", "CHART every pattern before the tide runs out"],
  ["Mother Undertow", "the current swallows shoreline marks", "one difference moves after every 3 finds"],
  ["The Moonmarket Keeper", "she trades in the city's memories", "final giant scene + Evidence-or-Memory choice"],
];
const RIVAL_ROLES = ["Tide Clerk", "Fog Warden", "Net Mender", "Bell Keeper", "Salt Factor",
  "Canal Pilot", "Archive Runner", "Gull Speaker", "Millwright", "Lamp Lighter"];
const RIVAL_NAMES = ["Pell", "Moss", "Ivo", "Sanna", "Bram", "Tilde", "Odo", "Fenna",
  "Kasper", "Lotte", "Rune", "Alba", "Joris", "Mieke", "Stijn", "Wren"];
const BOSSES = [
  ...NAMED_BOSSES.map(([name, motive, rule]) => ({ name, motive, rule })),
  ...Array.from({ length: 31 }, (_, i) => ({
    name: `${RIVAL_NAMES[i % 16]} the ${RIVAL_ROLES[i % 10]}`,
    motive: ["guards a favourite shortcut", "owes the Archive a favour", "never trusts a morning map",
      "collects compass shards", "swore the tide never lies"][i % 5],
    rule: ["one DECOY hides in the scene", "forecast is locked to Fog", "Ferry Steps cost double",
      "hint costs 2 ink", "patterns must be charted in order"][i % 5],
  })),
];

// ---- 42 modes: 7 core x 6 forecast twists ----
const CORE_MODES = ["Story Campaign", "Daily Tide", "Fog Chart", "Auditor's Audit",
  "New Tide+", "Cozy Drift", "Keeper's Bargain"];
const FORECASTS = [
  ["Calm", "×1 evidence", 1], ["Fogbound", "colours hidden, evidence ×2", 2],
  ["Windy", "one difference drifts, ink ×2", 2], ["Full Moon", "lanterns glow, evidence ×3", 3],
  ["Salt Rain", "flooded landmarks, ink ×3", 3], ["Still Air", "no timer, no penalty", 1],
];
const MODES = CORE_MODES.flatMap((m) => FORECASTS.map(([f]) => `${m} · ${f}`));

// ---- 648 medals, 432 quests, 56 citizens, 8 endings ----
const MEDAL_VERBS = ["Charted", "Mended", "Ferried", "Forecast", "Compared", "Stamped",
  "Recovered", "Opened", "Remembered"];
const MEDAL_WHEN = ["at Dawn", "in Fog", "by Moonlight", "in Salt Rain", "at Low Water",
  "at High Water", "without a False Shore", "before the Bell"];
const MEDALS = MEDAL_VERBS.flatMap((v) =>
  MEDAL_WHEN.flatMap((w) => DISTRICT_BASES.slice(0, 9).map((d) => `${v} ${w} — ${d}`)));
// 9 verbs x 8 conditions x 9 districts = 648 named medals
const QUEST_TEMPLATES = [
  (d, p) => `Chart 5 ${p} differences in ${d}`,
  (d) => `Mend a landmark in ${d} before the Fog Bell`,
  (d) => `Ferry to ${d} spending at most 2 steps`,
  (d) => `Forecast Fogbound and clear ${d} with no False Shore`,
  (d) => `Recover 3 compass shards around ${d}`,
  (d) => `Pin 7 evidence cards from ${d} in one chapter`,
  (d) => `Open a tidegate route through ${d}`,
  (d) => `Beat the rival of ${d} without a hint`,
  (d) => `Chart every pattern once in ${d}`,
];
const QUESTS = CHAPTERS.flatMap((c, i) =>
  QUEST_TEMPLATES.map((t) => t(DISTRICTS[(i * 9) % 144], PATTERNS[i % 6][0])));
// 48 chapters x 9 templates = 432 quests
const CITIZEN_FIRST = ["Maren", "Joris", "Sanna", "Pell", "Tilde", "Odo", "Fenna", "Bram",
  "Lotte", "Rune", "Alba", "Kasper", "Mieke", "Stijn", "Wren", "Ivo"];
const CITIZEN_JOBS = ["ferry hand", "salt grader", "net mender", "bell ringer",
  "archive runner", "oyster diver", "lamp lighter"];
const CITIZENS = Array.from({ length: 56 }, (_, i) => ({
  name: `${CITIZEN_FIRST[i % 16]} the ${CITIZEN_JOBS[i % 7]}`,
  home: DISTRICTS[(i * 13) % 144],
  wish: ["wants the morning map back", "misses the Seventh Gate bell", "trades compass shards",
    "remembers every shoreline"][i % 4],
}));
const ENDINGS = [
  "Evidence Ending — the Archive stamps the true map",
  "Memory Ending — the Keeper keeps one dawn, the city keeps its docks",
  "Ferryman Ending — Old Tam charts the new route himself",
  "Auditor Ending — every pattern filed, every gate stamped",
  "Sella Ending — the rival becomes the key witness",
  "Undertow Ending — Mother Undertow returns the marks",
  "Moonmarket Ending — all seven gates open at moonrise",
  "Cozy Ending — no timer, tea on the Forgetful Dock",
];
const TOOLS = [
  ["Tide Glass", "hint shows the pattern category"],
  ["Measuring Rope", "mark one grid cell"],
  ["Fog Bell", "reveal colours through fog"],
  ["Auditor's Stamp", "instant CHART once per chapter"],
  ["Keeper's Key", "opens the final Moonmarket scene"],
];
