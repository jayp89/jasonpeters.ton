import React from 'react';

// Redesign background: void black + cyber-lime survey grid + giant outlined
// ነፃ (Netsa, "freedom" — the root word of the ETN Ecosystem, already in the
// site's own copy) as a watermark. No gradient blobs, no purple.
const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 w-full h-full z-0 bg-[#050505] overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 grid-lines [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_85%)]" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[130vw] h-[46vh] rounded-full bg-[#CCFF00] opacity-[0.07] blur-[120px]" />
      <div className="absolute -bottom-48 -right-32 w-[70vw] h-[50vh] rounded-full bg-[#FFB300] opacity-[0.05] blur-[130px]" />
      <div className="absolute top-[10%] -right-4 md:-right-10 font-orbitron font-extrabold text-[38vw] md:text-[20rem] leading-none text-outline-faint select-none">
        ነፃ
      </div>
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#CCFF00] via-[#CCFF00]/25 to-transparent" />
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
      }} />
    </div>
  );
};

export default Background;
