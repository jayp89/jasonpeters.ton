import React, { useMemo, useState } from 'react';
import AnimatedCard from './AnimatedCard';
import SectionHeader from './SectionHeader';
import { useLanguage } from '../contexts/LanguageContext';
import data from '../src/data/github-contributions.json';
import stats from '../src/data/github-stats.json';

// GitHub activity, lifetime: our own SVG heatmap per year from real
// contribution data baked into src/data/github-contributions.json +
// github-stats.json (refresh: node scripts/fetch-github-contributions.mjs).
// No third-party chart image is hotlinked, nothing calls GitHub at runtime.
const LEVEL_FILL = ['#1A1A1A', '#3d5200', '#6f9400', '#a8d400', '#CCFF00'];
const CELL = 11;
const GAP = 3;
const STEP = CELL + GAP;
const fmt = (n: number) => n.toLocaleString('en-US');

interface Day { date: string; count: number; level: number }
interface YearData { year: number; total: number; days: Day[] }

const Heatmap: React.FC<{ year: YearData; label: string; word: string }> = ({ year, label, word }) => {
  const { weeks, monthLabels } = useMemo(() => {
    const sorted = [...year.days].sort((a, b) => a.date.localeCompare(b.date));
    const first = new Date(`${sorted[0].date}T00:00:00Z`);
    const origin = first.getTime() - first.getUTCDay() * 86400000;
    const cols: Day[][] = [];
    sorted.forEach((day) => {
      const t = new Date(`${day.date}T00:00:00Z`).getTime();
      const col = Math.floor((t - origin) / (7 * 86400000));
      if (!cols[col]) cols[col] = [];
      cols[col][new Date(t).getUTCDay()] = day;
    });
    const labels: { col: number; text: string }[] = [];
    let lastMonth = '';
    cols.forEach((col, i) => {
      const f = col.find(Boolean);
      if (!f) return;
      const month = f.date.slice(0, 7);
      if (month !== lastMonth) {
        lastMonth = month;
        labels.push({ col: i, text: new Date(`${f.date}T00:00:00Z`).toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' }) });
      }
    });
    return { weeks: cols, monthLabels: labels };
  }, [year]);
  const width = weeks.length * STEP;
  const height = 7 * STEP + 22;
  return (
    <div className="heat-scroll overflow-x-auto pb-1" tabIndex={0} aria-label={label}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img"
        aria-label={`${fmt(year.total)} ${word} ${year.year}`} className="block max-w-none">
        {monthLabels.map(({ col, text }) => (
          <text key={`${col}-${text}`} x={col * STEP} y={10} fill="#9ca3af" fontSize="10" fontFamily="Rajdhani, sans-serif" fontWeight="600">{text}</text>
        ))}
        {weeks.map((col, x) => col.map((day, y) => day && (
          <rect key={day.date} x={x * STEP} y={18 + y * STEP} width={CELL} height={CELL} rx={2}
            fill={LEVEL_FILL[Math.min(day.level, 4)]}
            stroke={day.level === 0 ? 'rgba(255,255,255,0.06)' : 'none'}>
            <title>{`${day.count} ${word} — ${day.date}`}</title>
          </rect>
        )))}
      </svg>
    </div>
  );
};

const GitHubSection: React.FC = () => {
  const { t } = useLanguage();
  const years = (data.years as YearData[]) ?? [];
  const lifetime = data.lifetimeTotal ?? years.reduce((s, y) => s + y.total, 0);
  const newestFirst = [...years].reverse();
  const [selected, setSelected] = useState<number>(newestFirst[0]?.year ?? 2026);
  const active = years.find((y) => y.year === selected) ?? newestFirst[0];
  const maxYearTotal = Math.max(...years.map((y) => y.total), 1);

  const tiles: { label: string; value: string; icon: string }[] = [
    { label: t('github_stat_repos'), value: fmt(stats.publicRepos), icon: 'fas fa-book' },
    { label: t('github_stat_followers'), value: fmt(stats.followers), icon: 'fas fa-user-group' },
    { label: t('github_stat_following'), value: fmt(stats.following), icon: 'fas fa-user-check' },
    { label: t('github_stat_stars'), value: fmt(stats.totalStars), icon: 'fas fa-star' },
    { label: t('github_stat_forks'), value: fmt(stats.totalForks), icon: 'fas fa-code-fork' },
    { label: t('github_stat_active_days'), value: fmt(stats.activeDays), icon: 'fas fa-calendar-check' },
    { label: t('github_stat_longest_streak'), value: `${fmt(stats.longestStreak)} ${t('github_days')}`, icon: 'fas fa-fire' },
    { label: t('github_stat_current_streak'), value: `${fmt(stats.currentStreak)} ${t('github_days')}`, icon: 'fas fa-bolt' },
  ];

  return (
    <AnimatedCard id="github" index="02">
      <SectionHeader>{t('github_title')}</SectionHeader>

      <div className="flex flex-wrap items-end gap-x-8 gap-y-3 mb-6">
        <p className="font-orbitron leading-none">
          <span className="block text-6xl md:text-7xl font-extrabold text-[#CCFF00]">{fmt(lifetime)}</span>
          <span className="mt-2 block text-xs md:text-sm font-bold tracking-[0.24em] uppercase text-gray-300">
            {t('github_lifetime_label')}
          </span>
          <span className="mt-1 block text-xs text-gray-500 tracking-wide">
            {t('github_since').replace('{year}', String(data.createdYear))}
          </span>
        </p>
        <div className="pb-1">
          <a href="https://github.com/jayp89" target="_blank" rel="me noopener noreferrer"
            className="inline-flex items-center gap-2.5 lime-slab clip-corner-sm px-4 py-2.5 font-orbitron text-sm font-bold tracking-wider hover:bg-white transition-colors">
            <i className="fab fa-github text-lg" aria-hidden="true" />
            github.com/jayp89
            <i className="fas fa-arrow-up-right-from-square text-[10px]" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 md:gap-3 mb-7">
        {tiles.map((tile) => (
          <a key={tile.label} href="https://github.com/jayp89" target="_blank" rel="me noopener noreferrer"
            className="group min-w-0 border border-white/10 bg-black/40 px-3.5 py-3.5 hover:border-[#CCFF00]/60 transition-colors">
            <span className="flex items-center gap-2 text-gray-400 group-hover:text-[#CCFF00] transition-colors">
              <i className={`${tile.icon} text-sm`} aria-hidden="true" />
              <span className="font-orbitron font-bold uppercase tracking-wide text-[10px] md:text-xs leading-tight">{tile.label}</span>
            </span>
            <span className="mt-2 block font-orbitron font-extrabold text-white text-xl md:text-2xl leading-none">{tile.value}</span>
          </a>
        ))}
      </div>

      <div className="flex flex-wrap gap-x-8 gap-y-2 mb-7 text-sm text-gray-300">
        <p>
          <span className="font-orbitron font-bold uppercase tracking-wider text-[10px] md:text-xs text-gray-400">{t('github_top_languages')}: </span>
          {stats.topLanguages.map((l) => `${l.name} (${l.repos})`).join(' · ')}
        </p>
        {stats.bestDay && (
          <p>
            <span className="font-orbitron font-bold uppercase tracking-wider text-[10px] md:text-xs text-gray-400">{t('github_best_day')}: </span>
            {fmt(stats.bestDay.count)} {t('github_contributions_word')} — {stats.bestDay.date}
          </p>
        )}
      </div>

      <p className="font-orbitron font-bold uppercase tracking-wider text-xs text-gray-300 mb-3">{t('github_by_year')}</p>
      <div className="flex flex-wrap gap-1.5 mb-4" role="tablist" aria-label={t('github_by_year')}>
        {newestFirst.map((y) => (
          <button key={y.year} type="button" role="tab" aria-selected={y.year === selected}
            onClick={() => setSelected(y.year)}
            className={`clip-corner-sm px-3 py-2 font-orbitron text-xs font-bold tracking-wider border transition-colors min-h-[40px] ${
              y.year === selected
                ? 'bg-[#CCFF00] text-black border-[#CCFF00]'
                : 'text-gray-300 border-white/20 hover:border-[#CCFF00]/60 hover:text-[#CCFF00]'
            }`}>
            {y.year} · {fmt(y.total)}
          </button>
        ))}
      </div>
      <div className="mb-5 space-y-1" aria-hidden="true">
        {newestFirst.map((y) => (
          <div key={y.year} className="flex items-center gap-2 text-[11px] text-gray-500">
            <span className="w-10 shrink-0 font-orbitron font-bold">{y.year}</span>
            <span className="flex-1 min-w-0"><span className="block h-2 bg-[#CCFF00]/70" style={{ width: `${Math.max(1, (y.total / maxYearTotal) * 100)}%` }} /></span>
            <span className="font-orbitron">{fmt(y.total)}</span>
          </div>
        ))}
      </div>

      {active && (
        <figure className="border border-white/10 bg-black/50 p-3 sm:p-4">
          <Heatmap year={active} label={t('github_heatmap_label')} word={t('github_contributions_word')} />
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs text-gray-400 tracking-wide">
            <span>{t('github_source').replace('{date}', t('reach_counted_on'))}</span>
            <span className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              {t('github_less')}
              {LEVEL_FILL.map((fill) => (
                <span key={fill} className="inline-block w-[11px] h-[11px] rounded-[2px] border border-white/10" style={{ background: fill }} />
              ))}
              {t('github_more')}
            </span>
          </figcaption>
        </figure>
      )}
    </AnimatedCard>
  );
};

export default GitHubSection;
