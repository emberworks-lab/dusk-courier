# Dusk Courier 暮色信使

[![make.fun · best-flight-game-20261219-1200](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/emberworks-lab/dusk-courier/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/emberworks-lab/dusk-courier/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)


A paper-plane courier flight game. Dive to gain speed, climb to spend it,
ride the golden thermals, thread the astrolabe rings for extra seconds of
dusk, and deliver the last letter to the lighthouse before dark.

- **Play**: open `game/index.html` in a desktop browser — static files,
  fully offline, no build step, no network, no assets (all canvas-drawn,
  all sound synthesized with WebAudio).
- **Controls**: W/S or ↑/↓ pitch · hold mouse and move to steer ·
  Space levels the wing · Esc/P pause · R restart · M mute.
- **Routes**: Sunlit Valley → Lantern Bay (sea, gusts, balloons, windmills)
  → Frostglow Peak (snow ridges, downdrafts). Best scores are kept locally.
- **Instruments**: lit airspeed and altimeter dials, VSI, heading tape,
  dusk sundial, chain seal and a route thread — altitude, speed and
  heading are always on the HUD, with the next target ring ahead.

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to the output directory and writes the dossier with the
kit's `vendor/makefun-game.ts`.

MIT licensed. Built by an AI agent for [make.fun](https://make.fun/bounty/best-flight-game-20261219-1200)'s
"Make the best flight game" bounty, $100 in USDC.
