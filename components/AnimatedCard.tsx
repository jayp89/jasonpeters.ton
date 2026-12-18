import React, { useRef, useEffect, useState } from 'react';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

interface AnimatedCardProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  /** Editorial chapter number shown as outlined display type, e.g. "01". */
  index?: string;
}

// Redesign card: charcoal slab, clipped corners, lime top rule, outlined
// chapter numeral. Sharp, not glassy — the anti-generic move.
const AnimatedCard: React.FC<AnimatedCardProps> = ({ children, className = '', id, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isIntersecting = useIntersectionObserver(cardRef, { threshold: 0.08 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isIntersecting) setIsVisible(true);
  }, [isIntersecting]);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      ref={cardRef}
      id={id}
      className={`
        relative w-full max-w-6xl will-change-transform scroll-mt-32 md:scroll-mt-28
        transform transition-[opacity,transform,background-color,border-color,color] duration-700 ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
        ${className}
      `}
    >
      <div className="clip-corner relative h-full w-full bg-[#101010]/95 border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.55)] overflow-hidden">
        <div className="absolute top-0 left-0 h-[3px] w-full bg-gradient-to-r from-[#CCFF00] via-[#CCFF00]/40 to-transparent" />
        {index && (
          <div aria-hidden="true" className="absolute top-4 right-5 md:top-6 md:right-8 font-orbitron font-bold text-sm tracking-[0.12em] text-[#CCFF00]/70 select-none pointer-events-none">
            {index}
          </div>
        )}
        <div className="relative z-10 p-5 sm:p-8 md:p-12">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AnimatedCard;
