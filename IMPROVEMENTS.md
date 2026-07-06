# FISH — iteration backlog & log

Autonomous improvement pass. Working through real gaps so a total beginner can use the
app fully, today, and progress long-term. Each item: build → verify in browser → tick.

## Done
- (see git/components) Today field manual, GO NOW (local supply run, real shops), close-season
  awareness, live conditions + EA river level, LIVE SESSION, PROGRESSION, dossiers w/ live data
  (Wikipedia/iNat/GBIF), anatomical 3D, RIG & REEL clinic (bail tangles), LSAS rules, First-30 + bait plan.

## In progress (this pass)
- [x] FISH ID helper — bankside "what did I catch?" trait identifier (verified: red-eye+silver → Roach 100%)
- [x] KNOTS guide — loop-to-loop + grinner + overhand loop, with diagrams
- [x] First-30 coached timeline inside LIVE SESSION
- [x] PWA: manifest + service worker (prod-only) — dist ships manifest/sw/icon
- [x] Per-spot GAME PLAN in venue detail (verified on Bishop's Meadow)
- [x] GEAR: checkable, persisted shopping list
- [x] Safety/first-aid module: hook-in-finger, water, power lines, Weil's, handling
- [x] CONDITIONS: best bite windows today (dawn/dusk)
- [ ] 3D: per-species shape refinement (pike snout, bream slab, barbel)
- [ ] CATCH LOG: photo (base64), PB highlighting
- [ ] Settings: reset data, units
- [ ] Final QA pass across all modules + verify

## Mode (user update)
Cycle every ~5 min (270s). Focus: UPGRADE & EXPAND existing modules (new features only if warranted).
User is doing a lot of fishing/catching today — make the live/day tools richer.

## Done (expand pass)
- [x] CATCH LOG → FIELD JOURNAL: today tally, one-tap quick-log, photo (downscaled), grouped history, biggest-of-day (verified)

## Next (expand existing)
- [x] LIVE SESSION: running stats — rate/hr, species count, time since last fish, per-species breakdown, dynamic nudges (verified: 3.1/hr, Roach×2 Perch×1)
- [x] PROGRESSION: per-species count+PB in collection, Today/Streak/Biggest stats, today's XP, 10 ranks, +4 milestones (verified: 3 catches, 2/10, streak 1D, Perch×1/Roach×2)
- [x] DOSSIERS: 3D per-species body profiles via profileParams() from shape flags — pike long/slim/pointed (verified), bream slab, barbel/gudgeon streamlined, carp/tench full
- [x] CONDITIONS: hourly outlook strip (next ~8h, per-hour score+temp+wind+rain) + "now vs later" verdict (verified)
- [x] ACADEMY: +8 chapters (20 total) — shotting, plumbing, fish care, watercraft, canal vs river, seasons, pole/whip, pressure; overall progress bar + per-level counts (verified 0/20)
- [x] SETTINGS (in About): on-device data counts + two-tap reset (verified: counts show, confirm guard works, cancel OK)
- [x] Full QA click-through — ALL 16 sidebar modules render with correct headings; fish dossier + 4 system
  toggles + canvas OK; spot detail + Leaflet map + game plan OK. No React runtime errors (only STALE vite HMR
  Academy reload messages from mid-edit — benign, clear after reload). QA PASS.

## Next (polish)
- [x] Dossier ORGANS clarity — body opacity 0.07 + faint wireframe overlay + brighter organ emissives; heart/liver/swim-bladder/gut/kidney now distinct (verified on carp)
- [x] Mobile spot-checks @375px: topbar collapses (☰ FISH · tab · clock), sidebar drawer full+clean, Conditions
  hourly strip scrolls horizontally, Progression 6-tile grid clean 2×3, GO NOW reads well. FIX: panel-h flex-wrap
  + shortened daylight meta ("3h 0m light left") so headers never collide. Mobile QA PASS.
- [x] Field Journal: "Share today's catches" (navigator.share + clipboard fallback) + WhatsApp link — builds a
  tally summary ("🎣 3 fish today on the River Soar — Roach ×2, Perch ×1. (via FISH · KAMPING)"). Verified.
- [x] Conditions: weather_code → word + emoji (weatherWord/weatherIcon) on NOW "Sky" row and each hourly cell (verified 🌤☁☀)
- [x] Today GO NOW: one-tap 🧭 Directions link → Google Maps to Swingbridge Road, Loughborough (canal parking). Verified.
- [ ] Small UX nits as found (diminishing returns — app feature-complete)

## STATE OF THE APP (feature-complete)
FISH — the angling-intelligence layer of KAM (KAMPING module). 16 modules, KAM cyan-terminal skin, mobile + offline PWA.
- TODAY/FIELD ORDERS: "go now" plan (close-season aware, real shops/parking, dawn First-30, bait plan, full 12-step manual, troubleshooting, glossary) + live conditions + EA river level.
- LIVE SESSION: timer, one-tap log, running stats (rate/hr, species, last fish), nudges, First-30.
- CONDITIONS: live weather + hourly outlook (scores + icons) + now-vs-later + EA river level + bite windows.
- VENUE RECON: 11 real LSAS venues on map, close-season badges, per-spot game plan.
- TARGET DOSSIERS: 10 species, shape-distinct anatomical 3D (External/Skeleton/Organs/Sensory + hotspots), LIVE Wikipedia/iNat/GBIF data.
- WHAT DID I CATCH (trait ID), TACKLE INTEL (checklist), RIG & REEL (bail-tangle clinic), KNOTS, REGULATIONS (real LSAS rules), SAFETY.
- PROGRESSION (10 ranks, XP, streak, today, species collection w/ counts+PB, milestones), FIELD JOURNAL (photo, quick-log, share/WhatsApp), ACADEMY (5 levels/20 chapters + quizzes), HERITAGE, ABOUT (+ settings/reset).
All data live open-source/no-key (Open-Meteo, EA flood-monitoring, Wikipedia, iNaturalist, GBIF, OSM/CARTO). localStorage only.
Build clean; full QA pass; mobile @375 pass. Remaining = nice-to-haves only.

## Polish phase status
Core polish done: ORGANS clarity ✓, mobile ✓, full QA ✓. App is in strong shape — 16 modules, live data
(weather/river/wiki/inat/gbif), 3D dossiers, full journey loop, PWA-offline. Remaining ideas are nice-to-haves.

NOTE: preview serverId is now d8bf244e-a9a5-4d2b-870a-eecb4c3e4113 (restarted again).

## HB57 DELTA BRIEF executed (2 June field data — real session: 3 perch + 1 roach @ Canal Basin Bridge)
- [x] S1 Seed real catch — src/lib/seed.js seedOnce() in main.jsx (4 entries: 3 perch+1 roach, 2026-06-02, canal-basin). Verified "4 today".
- [x] S2 Perch species fieldNotes + tips (slack-water ambush, go deeper) → species.json; rendered in dossier "Field notes & tips" panel.
- [x] S3 spots.json new VERIFIED spot loughborough-canal-basin [52.7725,-1.2062] + catchHistory; season.js SPOT_TYPE=canal; SpotDetail shows verified badge + catch history; map pin auto.
- [x] S4 Academy +3 lessons: Float depth adjustment, Which side of a canal, Ambush predators vs flow feeders (with real-proof text).
- [x] S5 WATERSIDE MODE (headline) — full-takeover one-handed bankside UI via "🎣 AT THE WATER" topbar button. 5 high-contrast cards: Depth guide, Species quick-ref, Live conditions, My spot (defaults to verified Canal Basin), one-tap Log catch. Verified all 5 + one-tap log increments (5 today). Offline, no 3D/animations.
Build clean. App now 17 tabs + Waterside takeover.
NOTE: stale vite HMR Academy errors in console are benign (mid-edit history); prod build clean.
