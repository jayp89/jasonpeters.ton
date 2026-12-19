
import React from 'react';
import AnimatedCard from './AnimatedCard';
import SectionHeader from './SectionHeader';
import { useLanguage } from '../contexts/LanguageContext';


const AboutSection: React.FC = () => {
  const { t } = useLanguage();
  return (
    <AnimatedCard id="about" index="04">
      <SectionHeader>{t('about_title')}</SectionHeader>
      <div className="space-y-4 text-gray-200 leading-relaxed text-lg md:text-xl md:leading-relaxed max-w-3xl">
        <p>{t('about_p1')}</p>
        <p>{t('about_p2')}</p>
        <p>{t('about_p3')}</p>
      </div>
    </AnimatedCard>
  );
};

export default AboutSection;
