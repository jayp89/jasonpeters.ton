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
    </footer>
  );
};

export default Footer;
