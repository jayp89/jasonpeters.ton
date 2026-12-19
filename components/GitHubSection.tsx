import React, { useMemo } from 'react';
import AnimatedCard from './AnimatedCard';
import SectionHeader from './SectionHeader';
import data from '../src/data/github-contributions.json';

// GitHub activity chart, rendered by us as SVG from real contribution data
// baked into src/data/github-contributions.json (fetched from
// https://github.com/users/jayp89/contributions — refresh with
// `node scripts/fetch-github-contributions.mjs`). No third-party chart
// image is hotlinked. If the baked data were ever empty, the card still
// links straight to the profile.
const LEVEL_FILL = ['#1A1A1A', '#3d5200', '#6f9400', '#a8d400', '#CCFF00'];
const CELL = 11;
const GAP = 3;
const STEP = CELL + GAP;

interface Day { date: string; count: number; level: number }

const GitHubSection: React.FC = () => {
  const days = (data.days as Day[]) ?? [];
  const total = data.total ?? days.reduce((sum, d) => sum + d.count, 0);

  const { weeks, monthLabels, rangeLabel } = useMemo(() => {
    // GitHub's calendar markup lists days row-major (all Sundays, then all
    // Mondays, ...), so rebuild weeks from the dates themselves: sort,
    // then place each day in its Sunday-start week column.
    const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
    const first = new Date(`${sorted[0].date}T00:00:00Z`);
    const origin = first.getTime() - first.getUTCDay() * 86400000;
    const cols: Day[][] = [];
    sorted.forEach((day) => {
      const t = new Date(`${day.date}T00:00:00Z`).getTime();
      const col = Math.floor((t - origin) / (7 * 86400000));
      if (!cols[col]) cols[col] = [];
      cols[col][new Date(t).getUTCDay()] = day;
    });
    const labels: { col: number; label: string }[] = [];
    let lastMonth = '';
    cols.forEach((col, i) => {
      const first = col.find(Boolean);
      if (!first) return;
      const month = first.date.slice(0, 7);
      if (month !== lastMonth) {
        lastMonth = month;
        labels.push({
          col: i,
          label: new Date(`${first.date}T00:00:00Z`).toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' }),
        });
      }
    });
    const fmt = (iso: string) =>
      new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
    return {
      weeks: cols,
      monthLabels: labels,
      rangeLabel: sorted.length ? `${fmt(sorted[0].date)} – ${fmt(sorted[sorted.length - 1].date)}` : '',
    };
  }, [days]);

  const width = weeks.length * STEP;
  const height = 7 * STEP + 22;

  return (
    <AnimatedCard id="github" index="06">
      <SectionHeader>GitHub Activity</SectionHeader>

      <div className="flex flex-wrap items-end gap-x-8 gap-y-3 mb-6">
        <p className="font-orbitron leading-none">
          <span className="block text-6xl md:text-7xl font-extrabold text-[#CCFF00]">{total}</span>
          <span className="mt-2 block text-xs md:text-sm font-bold tracking-[0.24em] uppercase text-gray-300">
            contributions in the last year
          </span>
        </p>
        <div className="pb-1">
          <a
            href="https://github.com/jayp89"
            target="_blank"
            rel="me noopener noreferrer"
            className="inline-flex items-center gap-2.5 lime-slab clip-corner-sm px-4 py-2.5 font-orbitron text-sm font-bold tracking-wider hover:bg-white transition-colors"
          >
            <i className="fab fa-github text-lg" aria-hidden="true" />
            github.com/jayp89
            <i className="fas fa-arrow-up-right-from-square text-[10px]" aria-hidden="true" />
          </a>
          {rangeLabel && <p className="mt-2.5 text-sm text-gray-400 tracking-wide">{rangeLabel}</p>}
        </div>
      </div>

      {days.length > 0 ? (
        <figure className="border border-white/10 bg-black/50 p-3 sm:p-4">
          <div className="heat-scroll overflow-x-auto pb-1" tabIndex={0} aria-label="GitHub contribution heatmap, scrollable">
            <svg
              width={width}
              height={height}
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label={`${total} GitHub contributions by jayp89 in the last year`}
              className="block max-w-none"
            >
              {monthLabels.map(({ col, label }) => (
                <text key={`${col}-${label}`} x={col * STEP} y={10} fill="#9ca3af" fontSize="10" fontFamily="Rajdhani, sans-serif" fontWeight="600">
                  {label}
                </text>
              ))}
              {weeks.map((col, x) =>
                col.map((day, y) => day && (
                  <rect
                    key={day.date}
                    x={x * STEP}
                    y={18 + y * STEP}
                    width={CELL}
                    height={CELL}
                    rx={2}
                    fill={LEVEL_FILL[Math.min(day.level, 4)]}
                    stroke={day.level === 0 ? 'rgba(255,255,255,0.06)' : 'none'}
                  >
                    <title>{`${day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}`}</title>
                  </rect>
                )),
              )}
            </svg>
          </div>
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs text-gray-400 tracking-wide">
            <span>Source: github.com/users/jayp89/contributions</span>
            <span className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              Less
              {LEVEL_FILL.map((fill) => (
                <span key={fill} className="inline-block w-[11px] h-[11px] rounded-[2px] border border-white/10" style={{ background: fill }} />
              ))}
              More
            </span>
          </figcaption>
        </figure>
      ) : (
        <p className="text-gray-300 text-lg">
          See the live chart on{' '}
          <a className="text-[#CCFF00] underline" href="https://github.com/jayp89" target="_blank" rel="me noopener noreferrer">
            github.com/jayp89
          </a>
          .
        </p>
      )}
    </AnimatedCard>
  );
};

export default GitHubSection;
