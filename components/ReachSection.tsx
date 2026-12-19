import React from 'react';
import AnimatedCard from './AnimatedCard';
import SectionHeader from './SectionHeader';
import { REACH_LINES, REACH_TOTAL } from '../src/data/community-reach';
import { useLanguage } from '../contexts/LanguageContext';

// Total community reach across all social platforms. The big number is the
// exact sum of the per-platform lines in src/data/community-reach.ts —
// counted and sourced there, never rounded up.
const fmt = (n: number) => n.toLocaleString('en-US');

const ReachSection: React.FC = () => {
  const { t } = useLanguage();
  return (
  <AnimatedCard id="reach" index="01">
    <SectionHeader id="reach">{t('reach_title')}</SectionHeader>
    <div className="flex flex-wrap items-end gap-x-5 gap-y-2">
      <p className="font-orbitron font-extrabold leading-none text-[#CCFF00] text-[clamp(2.6rem,11vw,5rem)]">
        {fmt(REACH_TOTAL)}
      </p>
      <p className="pb-1 font-orbitron font-bold uppercase tracking-wider text-gray-300 text-xs md:text-sm">
{t('reach_total_label')}
      </p>
    </div>
    <div className="mt-7 grid grid-cols-2 lg:grid-cols-4 gap-2.5 md:gap-3">
      {REACH_LINES.map((line) => line.wide ? (
        <div
          key={line.platform}
          className="col-span-2 lg:col-span-2 min-w-0 border border-white/10 bg-black/40 px-3.5 py-3.5"
        >
          <span className="flex items-center gap-2 text-gray-300">
            <i className={`${line.icon} text-lg`} aria-hidden="true"></i>
            <span className="font-orbitron font-bold uppercase tracking-wide text-[10px] md:text-xs leading-tight">{line.platform}</span>
          </span>
          <span className="mt-2 block font-orbitron font-extrabold text-white text-xl md:text-2xl leading-none">{fmt(line.count)}</span>
          <span className="mt-1.5 block text-gray-400 text-xs">{t('reach_channels_combined')}</span>
          <span className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
            {line.sublines?.map((sub) => (
              <a key={sub.url} href={sub.url} target="_blank" rel="me noopener noreferrer"
                 className="flex items-baseline justify-between gap-2 text-xs text-gray-400 hover:text-[#CCFF00] transition-colors">
                <span className="min-w-0">{sub.label}</span>
                <span className="font-orbitron font-bold text-gray-200">{fmt(sub.count)}</span>
              </a>
            ))}
          </span>
        </div>
      ) : (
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
          <span className="mt-1.5 block text-gray-400 text-xs break-words">{line.platform === 'ethio-tech.com' ? t('reach_readers') : line.handle}</span>
          {line.detail && (
            <span className="mt-0.5 block text-gray-500 text-[11px] leading-snug">{line.platform === 'ethio-tech.com' ? t('reach_readers_source') : line.detail}</span>
          )}
        </a>
      ))}
    </div>
    <p className="mt-5 text-gray-500 text-xs">
      {t('reach_footnote').replace('{date}', t('reach_counted_on'))}
    </p>
  </AnimatedCard>
  );
};

export default ReachSection;
