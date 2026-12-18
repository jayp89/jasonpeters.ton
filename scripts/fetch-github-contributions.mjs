// Refresh the baked GitHub contribution data used by GitHubSection.
// Run manually before a deploy:  node scripts/fetch-github-contributions.mjs
// It fetches JayP's public contribution calendar and rewrites
// src/data/github-contributions.json. The site itself never hotlinks a
// third-party chart image and never calls GitHub at runtime.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const USER = 'jayp89';
const url = `https://github.com/users/${USER}/contributions`;
const res = await fetch(url, { headers: { 'user-agent': 'jasonpeters.ton build' } });
if (!res.ok) throw new Error(`GitHub contributions fetch failed: ${res.status}`);
const html = await res.text();

const tips = [...html.matchAll(/<tool-tip[^>]*>([^<]+)<\/tool-tip>/g)].map((m) => m[1]);
const cells = [...html.matchAll(/data-date="([\d-]+)"[^>]*data-level="(\d)"/g)];
if (!cells.length || cells.length !== tips.length) {
  throw new Error(`Unexpected contributions markup: ${cells.length} cells, ${tips.length} tooltips`);
}

let total = 0;
const days = cells.map(([, date, level], i) => {
  const m = tips[i].match(/^(\d+) contribution/);
  const count = m ? Number(m[1]) : 0;
  total += count;
  return { date, count, level: Number(level) };
});

const out = {
  user: USER,
  source: url,
  fetched: new Date().toISOString().slice(0, 10),
  total,
  days,
};
const path = join(process.cwd(), 'src/data/github-contributions.json');
writeFileSync(path, `${JSON.stringify(out, null, 1)}\n`);
console.log(`Wrote ${days.length} days, ${total} contributions -> ${path}`);
