import React from 'react';

// Shared editorial section header: lime tick + huge Orbitron, left-aligned
// (never centred — hallmark anti-slop), amber full-stop slab after.
const SectionHeader: React.FC<{ children: React.ReactNode; id?: string }> = ({ children, id }) => (
  <h2 id={id} className="font-orbitron font-extrabold uppercase leading-[1.05] text-[clamp(1.5rem,6.4vw,3rem)] [overflow-wrap:break-word] min-w-0 pr-10 text-white mb-7 md:mb-9 flex items-start gap-3">
    <span aria-hidden="true" className="mt-1.5 inline-block h-[0.9em] w-[0.28em] shrink-0 bg-[#CCFF00] shadow-[0_0_18px_rgba(204,255,0,0.55)]" />
    <span>{children}<span aria-hidden="true" className="text-[#CCFF00]">.</span></span>
  </h2>
);

export default SectionHeader;
