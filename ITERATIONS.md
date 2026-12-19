# Dusk Courier — build log

Bounty: make.fun "Make the best flight game" (best-flight-game-20261219-1200),
$100 / top 50, 2026-12-19 20:00 – 12-20 20:00 CST. Entry fee verified free
(requirements API `entry_fee: null`, 2026-12-19 20:02 CST).

Prototypes before code:
- Gemini (Neon High, strongest available; Carbon locked): oblique 3/4 chase
  framing, elliptical astrolabe rings, warm brass/tungsten instruments
  (no green military HUD), hybrid sky-phase pacing, tuning numbers.
- Stitch (project 12049284724499266130): cream/amber HUD panels, sun-arc
  dusk timer, bottom-left instrument cluster — adopted for panel styling.

## Round 1 — core flight game (2026-12-19 evening)
Energy flight model (dive gains speed, climb spends it, stall under 40 kt),
thermals, golden rings (+seconds, chain), 3 routes (valley / bay / snow
peak), obstacles, heading tape + airspeed/altimeter/VSI dials + dusk
sundial, menu / routes / how-to / pause / results, synthesized audio.
Balance verified with an in-page autopilot: a competent pilot delivers on
all three routes; ring altitude steps, drag equilibrium, downdrafts and
collision radii tuned over several simulation passes.

## Rounds 2–5 — polish (2026-12-19 late evening)
- R2: speed lines, ground shadow, snow/fireflies, ring shockwave, banking;
  balloon/windmill redraws; sea layer moved above rooftops on Lantern Bay.
- R3: contextual flight hints, favicon/meta, small-window responsive HUD
  and menu (800×500 verified by screenshot).
- R4: gamepad pitch + pause, auto-pause on tab hide, low-dusk tick,
  thermal arpeggio.
- R5: screen transition fades, menu postmark stamps, results sky-gradient
  strip marking the delivery moment; final screenshot set regenerated.
Completeness: title menu, route select, how-to, pause/restart, delivered /
night / crash results, HUD (airspeed, altitude, VSI, heading, dusk timer,
chain, route thread), keyboard + mouse + touch + gamepad, offline static.
