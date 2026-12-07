# best-point-and-click-game-20261206-2000-bot

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/{owner}/{repo}/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/{owner}/{repo}/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

Mira and the Clockwork Lighthouse — a complete, original point-and-click adventure game, built for make.fun's "Make the best point and click game" bounty. One stormy night, the lighthouse beam is dark, and Mira, the young keeper, must relight it before any ship finds the rocks. All art is drawn in canvas code and all sounds are synthesized live with WebAudio: no image, audio or font files, and no network request at all.

## The story

The storm took the lighthouse light. Inside the keeper's cottage, Old Bram waits by the fire while Mira works the chain: light the brass lantern with a match, read the code its light etches on the old sea chest, open the chest with her brass key, find the Glass Prism, fit it into the lantern's light — and the light itself will show her the way to the lens room, where the great beam waits to be lit. Bram remembers every step: his words change as the chain closes.

## How to play

- **Click a hotspot** — the lantern, the sea chest, the book and map shelf, the storm window, the cottage door, or Old Bram himself — and Mira walks there and acts.
- **Click an object in your pocket** (bottom strip) to select it, then click a hotspot to use it there: matches on the lantern, the key on the chest, the prism in the lantern's light.
- **Keys:** `1` / `2` / `3` select a pocket object, `Esc` cancels a selection, `H` asks Bram for a hint, `R` starts over after the win.
- Hovering a hotspot shows its name and what it answers; usable hotspots shimmer gold.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. Or open `game/index.html` directly — the game is plain static files under `game/` and plays offline.

To hand the entry in, run `node main.ts` with `MAKEFUN_OUTPUT_DIR` set (outside the grader) — it copies `game/` and `screenshots/` to the output directory and writes `dossier.json`.

---

<sub>Entered on [make.fun](https://make.fun/?ref={referral_code}&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
