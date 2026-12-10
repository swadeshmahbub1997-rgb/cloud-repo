# Swagent daily ads (cloud)

Makes the daily batch of 50 Swagent ads for the Claude cloud scheduled task.

- `engine/`: the Swagent ad engine (same files as the `swagent-ad-pipeline` skill's `assets/engine`). Change ads in the skill, then copy the engine here.
- `batch-picks-style.json`: what the daily batch makes (formats, themes, visuals, niches, offer).
- `render.mjs`: renders a batch with Playwright Chromium into `out/<date>/` (PNGs, `00-overview-<date>.png`, `ad-copy.csv`).

```
npm install
npx playwright install --with-deps chromium
node render.mjs              # today's batch
node render.mjs --count 3    # quick test
```

Ad numbers continue day to day: 2026-12-10 is #51-#100, 2026-12-11 is #101-#150, and so on.
