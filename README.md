# BRINEWICK — Seven Gates Before the Moonmarket

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/PaijoGondhez/brinewick-spot-the-difference/rank.svg)](https://make.fun)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/PaijoGondhez/brinewick-spot-the-difference/reward.svg)](https://make.fun)

A spot-the-difference campaign in the floating city of Brinewick.
You are a tide-surveyor: compare the **Morning Tide** panel with the
**Night Tide** panel, click the 7 differences, and open all Seven
Tidegates before the Moonmarket opens.

## Volume
2,880 scenes · 20,160 differences (7 per scene) · 48 chapters in
5 acts · 42 modes · 144 districts · 168 landmark kinds ·
36 bosses/rivals · 648 medals · 432 quests · 56 citizens · 8 endings.

## Systems
- **COMPARE** — click differences (SHIFTED, VANISHED, GROWN, TURNED,
  LIT, FLOODED; beware symmetric DECOY False Shores from Act III).
- **CHART** — every find pins Evidence and fills the pattern logbook.
- **MEND** — spend Salt Ink to restore landmarks and earn Ferry Steps.
- **FORECAST** — Calm, Fogbound, Windy, Full Moon, Salt Rain, Still
  Air: risk/reward modifiers chosen before a scene.
- **FERRY** — spend Ferry Steps to cross districts; Old Tam rows.

Bosses with motives: Old Tam the Ferryman, Sella Vane the Archive
Cartographer, the Salt Auditor, Mother Undertow, and the Moonmarket
Keeper — plus 31 charted rivals. Tools unlock per gate: Tide Glass,
Measuring Rope, Fog Bell, Auditor's Stamp, Keeper's Key.

## Play
Open `game/index.html` in a desktop browser (offline, no network).
Mouse to compare; keys: H hint, F forecast, N next scene.
Screenshots: `game/index.html?shot=1` … `?shot=4`.

## Build / dossier
Node 22: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
copies `game/` + `screenshots/` and writes `out/dossier.json`.
MIT license. Fonts: Comfortaa + Varela Round (SIL OFL, vendored).
