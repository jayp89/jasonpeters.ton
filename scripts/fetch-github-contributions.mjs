// Refresh the baked GitHub data used by GitHubSection.
// Run manually before a deploy:  node scripts/fetch-github-contributions.mjs
// Fetches JayP's LIFETIME public contribution calendar (one request per
// year from account creation to the current year) plus profile/repo stats
// from the public GitHub API, and rewrites:
//   src/data/github-contributions.json  (per-year days + totals)
//   src/data/github-stats.json          (repos, followers, stars, ...)
// The site itself never hotlinks a third-party chart image and never
// calls GitHub at runtime.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const USER = 'jayp89';
const headers = { 'user-agent': 'jasonpeters.ton build', accept: 'application/vnd.github+json' };

const api = async (path) => {
  const res = await fetch(`https://api.github.com${path}`, { headers });
  if (!res.ok) throw new Error(`GitHub API ${path} failed: ${res.status}`);
  return res.json();
};

const profile = await api(`/users/${USER}`);
const createdYear = Number(profile.created_at.slice(0, 4));
const currentYear = new Date().getUTCFullYear();

const fetchYear = async (year) => {
  const url = `https://github.com/users/${USER}/contributions?from=${year}-01-01&to=${year}-12-31`;
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`Contributions ${year} fetch failed: ${res.status}`);
  const html = await res.text();
  const tips = [...html.matchAll(/<tool-tip[^>]*>([^<]+)<\/tool-tip>/g)].map((m) => m[1]);
  const cells = [...html.matchAll(/data-date="([\d-]+)"[^>]*data-level="(\d)"/g)];
  if (!cells.length || cells.length !== tips.length) {
    throw new Error(`Unexpected contributions markup ${year}: ${cells.length} cells, ${tips.length} tooltips`);
  }
  const days = cells
    .map(([, date, level], i) => {
      const m = tips[i].match(/^(\d+) contribution/);
      return { date, count: m ? Number(m[1]) : 0, level: Number(level) };
    })
    .filter((d) => d.date.startsWith(`${year}-`))
    .sort((a, b) => a.date.localeCompare(b.date));
  return { year, total: days.reduce((s, d) => s + d.count, 0), days };
};

const years = [];
for (let y = createdYear; y <= currentYear; y += 1) years.push(await fetchYear(y));
const lifetimeTotal = years.reduce((s, y) => s + y.total, 0);

const today = new Date().toISOString().slice(0, 10);
const allDays = years.flatMap((y) => y.days).filter((d) => d.date <= today);
let longest = 0; let run = 0;
for (const d of allDays) { run = d.count > 0 ? run + 1 : 0; longest = Math.max(longest, run); }
let current = 0;
for (let i = allDays.length - 1; i >= 0; i -= 1) {
  if (allDays[i].count > 0) current += 1;
  else if (i === allDays.length - 1) continue;
  else break;
}
const activeDays = allDays.filter((d) => d.count > 0).length;
const bestDay = allDays.reduce((best, d) => (d.count > (best?.count ?? 0) ? d : best), null);

const repos = [];
for (let page = 1; ; page += 1) {
  const batch = await api(`/users/${USER}/repos?per_page=100&page=${page}&type=owner`);
  repos.push(...batch);
  if (batch.length < 100) break;
}
const langCounts = {};
for (const r of repos) if (r.language) langCounts[r.language] = (langCounts[r.language] ?? 0) + 1;
const topLanguages = Object.entries(langCounts)
  .map(([name, n]) => ({ name, repos: n }))
  .sort((a, b) => b.repos - a.repos);

const fetched = new Date().toISOString().slice(0, 10);
const contributions = { user: USER, source: `https://github.com/users/${USER}/contributions (per-year from/to)`, fetched, createdYear, lifetimeTotal, years };
const stats = {
  user: USER,
  source: `https://api.github.com/users/${USER} + /repos`,
  fetched,
  accountSince: profile.created_at.slice(0, 10),
  publicRepos: profile.public_repos,
  followers: profile.followers,
  following: profile.following,
  totalStars: repos.reduce((s, r) => s + r.stargazers_count, 0),
  totalForks: repos.reduce((s, r) => s + r.forks_count, 0),
  lifetimeContributions: lifetimeTotal,
  activeDays,
  longestStreak: longest,
  currentStreak: current,
  bestDay,
  topLanguages,
};
const dir = join(process.cwd(), 'src/data');
writeFileSync(join(dir, 'github-contributions.json'), `${JSON.stringify(contributions)}\n`);
writeFileSync(join(dir, 'github-stats.json'), `${JSON.stringify(stats, null, 1)}\n`);
console.log(years.map((y) => `${y.year}:${y.total}`).join(' '), `| lifetime ${lifetimeTotal} | repos ${stats.publicRepos} stars ${stats.totalStars} forks ${stats.totalForks} followers ${stats.followers} streaks cur ${current} longest ${longest} activeDays ${activeDays} best ${bestDay?.date}:${bestDay?.count}`);
