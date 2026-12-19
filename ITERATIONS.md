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
