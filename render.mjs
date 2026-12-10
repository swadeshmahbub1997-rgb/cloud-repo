// Swagent daily batch for a Linux cloud machine (Node + Playwright Chromium).
// Same output as the Windows daily-batch.ps1: 2x PNG per ad, 00-overview-<date>.png, ad-copy.csv.
//
//   node render.mjs                     today's batch (Asia/Dhaka date) into out/<date>/
//   node render.mjs --count 3           a small test batch
//   node render.mjs --date 2026-12-11   a given day's batch
// Set CHROME_PATH to use a system Chromium instead of Playwright's own.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka' }).format(new Date()); // yyyy-mm-dd
const stamp = arg('date', today);
const count = +arg('count', 50);
const out = path.resolve(arg('out', path.join(here, 'out', stamp)));

// batch number moves forward one per day, so every morning's mix (and ad numbers) is new
const batchNo = Math.max(1, Math.round((Date.parse(stamp) - Date.parse('2026-12-10')) / 864e5) + 1);
const cfg = JSON.parse(fs.readFileSync(path.join(here, 'batch-picks-style.json'), 'utf8'));
Object.assign(cfg, { name: 'daily-' + stamp, batch: batchNo, count });

const eng = path.join(out, '_engine');
fs.mkdirSync(eng, { recursive: true });
for (const f of fs.readdirSync(path.join(here, 'engine'))) fs.copyFileSync(path.join(here, 'engine', f), path.join(eng, f));
fs.writeFileSync(path.join(eng, 'config.js'), 'window.SWAGENT_OPTS=' + JSON.stringify(cfg) + ';');
const url = f => pathToFileURL(path.join(eng, f)).href;

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox'] });
const t0 = Date.now();

// 1) measure every ad and collect its text
const mp = await browser.newPage();
await mp.goto(url('sizes.html'));
const ads = JSON.parse(await mp.locator('#sizes').textContent());
await mp.close();
const ids = Object.keys(ads).map(Number).sort((a, b) => a - b);
const fileOf = id => `swagent-${String(id).padStart(3, '0')}-${ads[id].format}-${ads[id].theme}.png`;

// 2) screenshot each ad at its exact size, 2x, a few at a time
const queue = [...ids];
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let id; (id = queue.shift()) !== undefined;) {
    const a = ads[id];
    const ctx = await browser.newContext({ viewport: { width: a.w, height: a.h }, deviceScaleFactor: 2 });
    const p = await ctx.newPage();
    await p.goto(url('ad.html') + '?id=' + id);
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(out, fileOf(id)) });
    await ctx.close();
  }
}));

// 3) one numbered overview image of the whole batch
const oc = await browser.newContext({ viewport: { width: 1648, height: 1000 }, deviceScaleFactor: 1 });
const op = await oc.newPage();
await op.goto(url('overview.html'));
await op.waitForTimeout(500);
await op.screenshot({ path: path.join(out, `00-overview-${stamp}.png`), fullPage: true });
await browser.close();

// 4) copy sheet for Ads Manager
const q = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';
const cols = ['id', 'file', 'format', 'theme', 'visual', 'niche', 'primary_text', 'headline', 'image_text', 'button', 'link'];
const rows = ids.map(id => { const a = ads[id];
  return [id, fileOf(id), a.format, a.theme, a.visual, a.niche, a.primary, a.headline, a.imageText, a.button, a.link].map(q).join(','); });
fs.writeFileSync(path.join(out, 'ad-copy.csv'), '﻿' + [cols.map(q).join(','), ...rows].join('\r\n') + '\r\n');

const pngs = fs.readdirSync(out).filter(f => /^swagent-.*\.png$/.test(f));
console.log(JSON.stringify({ date: stamp, batch: batchNo, first: ids[0], last: ids.at(-1), pngs: pngs.length, expected: ids.length,
  seconds: Math.round((Date.now() - t0) / 1000), out }));
if (pngs.length !== ids.length) process.exit(1);
