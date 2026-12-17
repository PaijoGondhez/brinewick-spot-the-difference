// BRINEWICK engine — COMPARE -> CHART -> MEND, FORECAST, FERRY.
// Deterministic seeded scenes: 48 chapters x 60 scenes = 2,880 scenes,
// 7 differences each = 20,160 differences. No network, no assets.
// Catalogue globals (VOLUME, PATTERNS, CHAPTERS, BOSSES, ...) load from src/data.js

const $ = (id) => document.getElementById(id);
const rng = (seed) => { let a = seed >>> 0; return () => {
  a |= 0; a = (a + 0x6D2B79F5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

const state = {
  chapter: 0, scene: 0, found: new Set(), ink: 14, ferry: 6, evidence: 0,
  forecast: 0, gatesOpen: 0, chart: {}, medals: [], falseShores: 0,
  mended: [], compass: 0, mode: "Story Campaign · Calm",
};
let cells = []; // {kind, icon, x, y, diff: pattern|null, decoy}

function buildScene() {
  const seed = 1000 + state.chapter * 60 + state.scene;
  const r = rng(seed);
  const order = [...LANDMARKS.keys()].sort(() => r() - 0.5);
  cells = [];
  for (let i = 0; i < 24; i++) {
    const [name, icon] = LANDMARKS[order[i % LANDMARKS.length]];
    cells.push({ name, icon, col: i % 6, row: Math.floor(i / 6),
      jitter: (r() - 0.5) * 4, diff: null, decoy: false });
  }
  const picks = [...cells.keys()].sort(() => r() - 0.5).slice(0, VOLUME.diffPerScene);
  picks.forEach((idx, k) => { cells[idx].diff = PATTERNS[k % 6][0]; });
  if (state.chapter >= 12) { // Act III+: a symmetric False Shore decoy
    const rest = cells.findIndex((c) => !c.diff);
    if (rest >= 0) cells[rest].decoy = true;
  }
  state.found = new Set();
}

function district() { return DISTRICTS[(state.chapter * 3 + Math.floor(state.scene / 20)) % 144]; }
function boss() { // named bosses guard act finales; rivals elsewhere
  const namedAt = { 2: 0, 13: 1, 23: 2, 33: 3, 47: 4 };
  return namedAt[state.chapter] !== undefined
    ? BOSSES[namedAt[state.chapter]] : BOSSES[5 + (state.chapter % 31)]; }

function chipHTML(cell, night) {
  const x = 9 + cell.col * 16.4 + cell.jitter, y = 16 + cell.row * 24;
  let cls = "chip", style = `left:${x}%;top:${y}%`, icon = cell.icon;
  if (night && cell.diff === "VANISHED") return "";
  if (night && cell.diff === "SHIFTED") style = `left:${x + 7}%;top:${y}%`;
  if (night && cell.diff === "GROWN") cls += " grown";
  if (night && cell.diff === "TURNED") cls += " turned";
  if (night && cell.diff === "LIT") cls += " unlit";
  if (night && cell.diff === "FLOODED") cls += " flooded";
  if (state.found.has(cells.indexOf(cell))) cls += " found";
  return `<button class="${cls}" style="${style}" data-i="${cells.indexOf(cell)}"
    aria-label="${cell.name}">${icon}<small>${cell.name}</small></button>`;
}

function render() {
  const ch = CHAPTERS[state.chapter], b = boss();
  const remain = VOLUME.diffPerScene - state.found.size;
  $("mInk").textContent = state.ink;
  $("mFerry").textContent = state.ferry;
  $("mEv").textContent = state.evidence;
  const fc = FORECASTS[state.forecast];
  $("mForecast").textContent = `FORECAST · ${fc[0]} ${fc[1].split(",")[0]}`;
  $("gates").innerHTML = Array.from({ length: 7 }, (_, i) =>
    `<div class="gate ${i < state.gatesOpen ? "open" : i === state.gatesOpen ? "next" : ""}">
     ${i < state.gatesOpen ? "⚓" : "⛩"}<small>GATE ${i + 1}</small></div>`).join("");
  $("chapterBox").innerHTML = `<div class="card"><b>${ch.act}</b><br>
    Chapter ${ch.n}/48 · <b>${ch.name}</b><br>Scene ${state.scene + 1}/60 ·
    ${district()}<br>Mode: ${state.mode}</div>`;
  $("bossBox").innerHTML = `<div class="card">⚔ <b>${b.name}</b><br>
    <i>${b.motive}</i><br>Rule: ${b.rule}</div>`;
  $("volumeBox").innerHTML =
    `<b>2,880</b> scenes · <b>20,160</b> diffs<br>` +
    `48 chapters · 42 modes · 144 districts<br>` +
    `168 kinds · 36 bosses · 648 medals<br>` +
    `432 quests · 56 citizens · 8 endings`;
  $("sceneHead").innerHTML =
    `<span><b>${district()}</b> — compare Morning vs Night</span>` +
    `<span>🧭 compass shards ${state.compass} · tools: ${TOOLS.slice(0, state.gatesOpen + 1).map(t => t[0]).join(", ")}</span>`;
  $("panelA").innerHTML = cells.map((c) => chipHTML(c, false)).join("");
  $("panelB").innerHTML = cells.map((c) => chipHTML(c, true)).join("");
  document.querySelectorAll(".chip").forEach((el) =>
    el.addEventListener("click", () => pick(+el.dataset.i)));
  $("targetStrip").innerHTML =
    `<b>${remain} differences remain</b> ` +
    Array.from({ length: 7 }, (_, i) =>
      `<span class="dot ${i < state.found.size ? "on" : ""}"></span>`).join("") +
    `<span>patterns: ${PATTERNS.slice(0, 6).map(p => p[0]).join(" · ")}</span>`;
  $("remainBox").textContent = remain === 0
    ? "✓ Scene charted — gate stamp earned!"
    : `${remain} of 7 differences still unfound`;
  $("chartGrid").innerHTML = PATTERNS.map(([p]) =>
    `<div class="pattern">${p}<b>${state.chart[p] || 0}</b></div>`).join("");
  const ev = [...state.found].map((i) =>
    `${cells[i].name} — ${cells[i].diff}`).slice(-4);
  $("evidenceList").innerHTML = ev.length
    ? ev.map((e) => `<li>${e}</li>`).join("")
    : "<li>Click a difference to pin evidence</li>";
  $("medalList").innerHTML = state.medals.slice(-3)
    .map((m) => `<li>${m}</li>`).join("") || "<li>First Bell at Dawn</li>";
  const citizen = CITIZENS[(state.chapter + state.scene) % 56];
  $("questBox").innerHTML = `<div class="card">🎯 <b>Quest:</b> ${
    QUESTS[(state.chapter * 9 + state.scene) % 432]}<br>
    👤 ${citizen.name} (${citizen.home}) ${citizen.wish}.</div>`;
}

function say(msg) { $("message").textContent = msg; }

function pick(i) {
  const cell = cells[i];
  if (state.found.has(i)) return say("Already charted in the logbook.");
  if (cell.decoy) {
    state.falseShores++;
    return say("False Shore! A neat symmetric decoy — Sella Vane smiles. No true pattern.");
  }
  if (!cell.diff) return say(`${cell.name} is identical morning and night. Keep comparing.`);
  state.found.add(i);
  const mult = FORECASTS[state.forecast][2];
  state.evidence += mult; state.ink += 2 * mult;
  state.chart[cell.diff] = (state.chart[cell.diff] || 0) + 1;
  if (state.found.size === 3) state.compass++;
  say(`COMPARE ✓ ${cell.name}: ${cell.diff} — evidence pinned, CHART updated (+${mult} evidence, +${2 * mult} ink).`);
  if (state.found.size === VOLUME.diffPerScene) {
    state.medals.push(MEDALS[(state.chapter * 13 + state.scene) % 648]);
    if ((state.scene + 1) % 20 === 0 && state.gatesOpen < 7) {
      state.gatesOpen++;
      say(`⛩ Tidegate ${state.gatesOpen}/7 stamped open! ${7 - state.gatesOpen} gates before the Moonmarket.`);
    }
  }
  render();
}

function nextScene() {
  state.scene++;
  if (state.scene >= 60) { state.scene = 0; state.chapter = (state.chapter + 1) % 48; }
  if (state.chapter === 47 && state.scene === 59)
    say(`Final scene — choose: ${ENDINGS[0]} OR ${ENDINGS[1]}`);
  buildScene(); render();
  say(`Scene ${state.scene + 1}/60 in ${district()}. Forecast: ${FORECASTS[state.forecast][0]} (${FORECASTS[state.forecast][1]}).`);
}

$("btnNext").addEventListener("click", nextScene);
$("btnHint").addEventListener("click", () => {
  if (state.ink < 1) return say("Tide Glass needs 1 ink.");
  const i = cells.findIndex((c, k) => c.diff && !state.found.has(k));
  if (i < 0) return say("Nothing left to hint — scene complete.");
  state.ink--; render();
  document.querySelectorAll(`[data-i="${i}"]`).forEach((el) => el.classList.add("hinted"));
  say(`Tide Glass: look for a ${cells[i].diff} pattern near the ${cells[i].name}.`);
});
$("btnForecast").addEventListener("click", () => {
  state.forecast = (state.forecast + 1) % FORECASTS.length; render();
  say(`FORECAST ${FORECASTS[state.forecast][0]}: ${FORECASTS[state.forecast][1]}.`);
});
$("btnMend").addEventListener("click", () => {
  if (state.ink < 6) return say("MEND needs 6 Salt Ink — compare more differences first.");
  state.ink -= 6;
  const what = district(); state.mended.push(what); state.ferry += 2;
  render(); say(`MEND ✓ ${what} restored — citizens return, +2 Ferry Steps. Mended: ${state.mended.length} landmarks.`);
});
$("btnFerry").addEventListener("click", () => {
  if (state.ferry < 1) return say("No Ferry Steps left — mend a landmark to earn more.");
  state.ferry--; state.scene = (state.scene + 20) % 60;
  buildScene(); render();
  say(`FERRY ⛵ Old Tam rows you to ${district()} (−1 step; charted routes are cheaper).`);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "n" || e.key === "N") nextScene();
  if (e.key === "h" || e.key === "H") $("btnHint").click();
  if (e.key === "f" || e.key === "F") $("btnForecast").click();
});

// ---- Screenshot presets (?shot=1..4): real mid-progress states ----
const shot = new URLSearchParams(location.search).get("shot");
function preset(chapter, scene, gates, forecast, foundCount, extra) {
  state.chapter = chapter; state.scene = scene; state.gatesOpen = gates;
  state.forecast = forecast; state.ink = 26; state.ferry = 9; state.compass = 4;
  buildScene();
  const diffs = cells.map((c, i) => c.diff ? i : -1).filter((i) => i >= 0);
  diffs.slice(0, foundCount).forEach((i) => {
    state.found.add(i);
    state.chart[cells[i].diff] = (state.chart[cells[i].diff] || 0) + 3;
    state.evidence += 3;
  });
  state.medals = ["First Bell at Dawn", "No False Shore — Floating Market",
    MEDALS[chapter * 7 % 648]];
  render(); if (extra) say(extra);
}
if (shot === "2") preset(13, 41, 3, 1, 3,
  "⚔ Sella Vane, Archive Cartographer — symmetric DECOY False Shores hide here.");
else if (shot === "3") preset(22, 17, 4, 3, 5,
  "CHART logbook: patterns stamped, evidence pinned, medals earned.");
else if (shot === "4") preset(31, 8, 5, 2, 2,
  "FORECAST Windy (ink ×2) chosen — MEND the landmark, then FERRY onward.");
else preset(9, 23, 3, 0, 4,
  "COMPARE ✓ 4 differences charted — 3 remain before the next gate stamp.");
