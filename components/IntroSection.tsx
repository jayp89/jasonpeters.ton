import jaypAvatar from '../src/assets/logos/jayp';
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const BADGES = ['TON DEV', 'AI VISIONARY', 'ENTREPRENEUR'];
const MARQUEE = ['ETHIO ቴክ with JayP', 'ETN ECOSYSTEM', 'TON', 'MAQDALA-AI', "GE'EZ ESPORT", 'ነፃ'];

// Mobile-first hero: outlined JAYP display type behind a clipped-corner
// portrait slab, lime subtitle block, marquee of existing brand labels.
// All words are the site's existing copy/labels — nothing rewritten.
const IntroSection: React.FC = () => {
  const { t } = useLanguage();
  const marqueeRow = [...MARQUEE, ...MARQUEE];

  return (
    <section className="relative w-full pt-2 md:pt-10" aria-label={t('intro_title')}>
      {/* Outlined display word */}
      <div aria-hidden="true" className="pointer-events-none select-none absolute -top-4 left-0 right-0 overflow-hidden">
        <span className="block font-orbitron font-extrabold uppercase leading-none tracking-tight text-[24vw] md:text-[10.5rem] text-outline whitespace-nowrap">
          JAYP
        </span>
      </div>

      <div className="relative grid grid-cols-[1fr_auto] items-start gap-4 md:gap-10 pt-[21vw] md:pt-36">
        <div className="min-w-0">
          <p className="animate-rise inline-flex items-center gap-2 lime-slab clip-corner-sm px-3 py-1.5 font-orbitron text-[10px] md:text-xs font-bold tracking-[0.16em] uppercase max-w-full">
            <span className="w-2 h-2 rounded-full bg-black animate-pulse" aria-hidden="true" />
            {t('intro_subtitle')}
          </p>
          <h1 className="animate-rise animate-rise-1 mt-4 font-orbitron font-extrabold uppercase leading-[0.95] text-[12vw] sm:text-6xl md:text-7xl lg:text-8xl text-white">
            {t('intro_title')}
            <span aria-hidden="true" className="text-[#CCFF00]">.</span>
          </h1>
          <a
            href="mailto:jason@etnecosystem.org"
            className="animate-rise animate-rise-2 mt-4 inline-flex items-center gap-2 text-base md:text-xl text-gray-300 hover:text-[#CCFF00] transition-colors tracking-wide break-all"
          >
            <i className="fas fa-envelope text-sm text-[#CCFF00]" aria-hidden="true" />
            <span>jason@etnecosystem.org</span>
          </a>
          <div className="animate-rise animate-rise-3 mt-5 flex flex-wrap gap-2">
            {BADGES.map((badge, i) => (
              <span
                key={badge}
                className={`clip-corner-sm px-3 py-1.5 text-[11px] md:text-xs font-orbitron font-bold tracking-[0.18em] border ${
                  i === 1
                    ? 'bg-[#FFB300] text-black border-[#FFB300]'
                    : 'text-[#CCFF00] border-[#CCFF00]/50 bg-[#CCFF00]/5'
                }`}
              >
                {badge}
              </span>
            ))}
          </div>
        </div>

        {/* Portrait slab with offset lime frame */}
        <div className="animate-rise animate-rise-2 relative shrink-0 mt-14 sm:mt-10 md:mt-2">
          <div aria-hidden="true" className="absolute inset-0 translate-x-2.5 translate-y-2.5 md:translate-x-4 md:translate-y-4 bg-[#CCFF00] clip-corner" />
          <div className="clip-corner relative w-[34vw] max-w-[150px] sm:max-w-[190px] md:w-72 md:max-w-none aspect-[4/5] overflow-hidden bg-black border border-white/20">
            <img
              src={jaypAvatar}
              alt="JayP Avatar"
              className="w-full h-full object-cover"
            />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/85 to-transparent" />
            <p className="absolute bottom-2 left-3 font-orbitron text-[10px] md:text-xs font-bold tracking-[0.3em] text-[#CCFF00] uppercase">
              JayP
            </p>
          </div>
        </div>
      </div>

      {/* Marquee of existing brand labels */}
      <div className="relative mt-8 md:mt-10 -mx-4 md:-mx-6 border-y border-[#CCFF00]/30 bg-black/60 py-2.5 overflow-hidden" aria-hidden="true">
        <div className="animate-marquee flex w-max items-center gap-8 pr-8">
          {[0, 1].map((half) => (
            <div key={half} className="flex items-center gap-8">
              {marqueeRow.map((label, i) => (
                <span key={`${half}-${i}`} className="flex items-center gap-8 font-orbitron text-xs md:text-sm font-bold tracking-[0.28em] uppercase text-gray-300 whitespace-nowrap">
                  {label}
                  <span className="text-[#CCFF00]">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IntroSection;
