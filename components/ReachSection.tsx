import React from 'react';
import AnimatedCard from './AnimatedCard';
import SectionHeader from './SectionHeader';
import { REACH_LINES, REACH_TOTAL, REACH_COUNTED_ON } from '../src/data/community-reach';

// Total community reach across all social platforms. The big number is the
// exact sum of the per-platform lines in src/data/community-reach.ts —
// counted and sourced there, never rounded up.
const fmt = (n: number) => n.toLocaleString('en-US');

const ReachSection: React.FC = () => (
  <AnimatedCard id="reach" index="01">
    <SectionHeader id="reach">Community Reach</SectionHeader>
    <div className="flex flex-wrap items-end gap-x-5 gap-y-2">
      <p className="font-orbitron font-extrabold leading-none text-[#CCFF00] text-[clamp(2.6rem,11vw,5rem)]">
        {fmt(REACH_TOTAL)}
      </p>
      <p className="pb-1 font-orbitron font-bold uppercase tracking-wider text-gray-300 text-xs md:text-sm">
        Total community
        <br />
        across all social media
      </p>
    </div>
    <div className="mt-7 grid grid-cols-2 lg:grid-cols-4 gap-2.5 md:gap-3">
      {REACH_LINES.map((line) => (
        <a
          key={line.platform}
          href={line.url}
          target="_blank"
          rel="me noopener noreferrer"
          title={`${line.platform} ${line.handle} — ${line.source}`}
          className="group min-w-0 border border-white/10 bg-black/40 px-3.5 py-3.5 hover:border-[#CCFF00]/60 transition-colors"
        >
          <span className="flex items-center gap-2 text-gray-300 group-hover:text-[#CCFF00] transition-colors">
            <i className={`${line.icon} text-lg`} aria-hidden="true"></i>
            <span className="font-orbitron font-bold uppercase tracking-wide text-[10px] md:text-xs leading-tight">
              {line.platform}
            </span>
          </span>
          <span className="mt-2 block font-orbitron font-extrabold text-white text-xl md:text-2xl leading-none">
            {fmt(line.count)}
          </span>
          <span className="mt-1.5 block text-gray-400 text-xs break-words">{line.handle}</span>
          {line.detail && (
            <span className="mt-0.5 block text-gray-500 text-[11px] leading-snug">{line.detail}</span>
          )}
        </a>
      ))}
    </div>
    <p className="mt-5 text-gray-500 text-xs">
      Counted {REACH_COUNTED_ON}. Total is the exact sum of the platforms above.
    </p>
  </AnimatedCard>
);

export default ReachSection;
