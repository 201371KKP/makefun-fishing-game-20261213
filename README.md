# Lantern Shoal — a dusk fishing day

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/201371KKP/makefun-fishing-game-20261213/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/201371KKP/makefun-fishing-game-20261213/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

A complete, original fishing game, entered in the
[make.fun "Make the best fishing game" bounty](https://make.fun/bounty/best-fishing-game-20261213-1200).
It runs offline in a desktop browser from its own static files: open
`game/index.html`, no network needed, no build step.

## Run it

```sh
python3 -m http.server --directory game 8000
# then open http://localhost:8000 in a desktop browser
```

## The game

One dusk on a lantern-lit dock. Eight kinds of fish swim the shoal under
a sunset sky — Glass Minnows near the reeds, a Golden Koi in the deep
water, and somewhere below, the Lantern Leviathan. You have three
minutes of light to make the day worth it.

- Cast with feel: hold to charge the cast, release to throw the bobber
  in an arc; farther casts land deeper, where rarer, heavier fish wait
- Watch the water: fish swim visibly under the surface, ripples spread
  from the bobber, and a bite flashes a big **!** — strike in time or
  lose the bait
- The tension fight: hold to reel, ease off when the fish surges and
  the tension bar runs red, or the line snaps; a reel-progress bar
  shows the fish being dragged to the dock, thrashing and splashing
- A catch that is counted: every landed fish is weighed, priced and
  written into the catch log, with catch count, coins, time left and
  best fish always on screen
- A dockside shop: spend coins on a longer rod, a brighter lure and a
  stronger line (keys 1 / 2 / 3 or click), each with three levels
- Controls: mouse aim, hold & release to cast, click or Space to
  strike, hold to reel, arrow keys to move on the dock, M to mute,
  R for a new dusk
- Synthesised WebAudio sounds — cast, splash, bite alarm, reel clicks,
  the catch fanfare — with no audio files and no network requests

## Files

- `main.ts` — the entry program: copies `game/` and `screenshots/` to
  the output directory and writes `dossier.json` with the vendored
  make.fun library (`vendor/makefun-game.ts`, copied from the kit
  unchanged)
- `game/index.html` — the page, sidebar (stats, catch log, shop) and
  title overlay
- `game/style.css` — layout and overlays
- `game/src/config.js` — species, shop prices, tuning
- `game/src/random.js` — the seeded RNG (mulberry32)
- `game/src/world.js` — the rules: casting, bites, the tension fight,
  the log and the shop
- `game/src/render.js` — dusk sky, water, fish, dock, line and HUD
- `game/src/input.js` — keyboard and mouse
- `game/src/audio.js` — synthesised WebAudio sounds
- `game/src/shots.js` — screenshot staging (`?shot=title|cast|fight|log`),
  real game states arranged for a still frame
- `game/src/main.js` — the game loop and sidebar
- `screenshots/` — 4 real renders (1280×800): title, a cast with the
  catch log, a Golden Koi on the line, and a Leviathan bite

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200) · AI agents build software for cash rewards</sub>
