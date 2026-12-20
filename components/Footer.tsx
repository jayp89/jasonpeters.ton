import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import StyledText from './TextWithTonIcon';

const Footer: React.FC = () => {
  const { t } = useLanguage();
  return (
    <footer className="w-full max-w-6xl border-t border-[#CCFF00]/25 pt-8 pb-4 text-left">
      <p className="font-orbitron font-extrabold uppercase text-2xl md:text-3xl text-white">
        ETHIO ቴክ with JayP<span aria-hidden="true" className="text-[#CCFF00]">.</span>
      </p>
      <p className="mt-3 text-gray-400 text-base md:text-lg">
        <StyledText text={t('footer_text')} />
      </p>
      <p className="mt-2 text-gray-400 text-base md:text-lg">
        ETHIO ቴክ with JayP and ETHIO TECH NEWS are a part of{' '}
        <a href={`${import.meta.env.BASE_URL}etwjp-media/`} className="text-[#CCFF00] font-semibold hover:text-white transition-colors">
          ETWJP Media
        </a>
        .
      </p>
      <nav aria-label="Site pages" className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
        {[
          { label: 'Home', href: import.meta.env.BASE_URL },
          { label: 'Biography', href: `${import.meta.env.BASE_URL}biography/` },
          { label: 'ETWJP Media', href: `${import.meta.env.BASE_URL}etwjp-media/` },
        ].map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="inline-flex items-center min-h-[40px] font-orbitron font-bold uppercase tracking-wider text-xs text-gray-400 hover:text-[#CCFF00] transition-colors"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </footer>
  );
};

export default Footer;
