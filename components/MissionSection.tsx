import React from 'react';
import AnimatedCard from './AnimatedCard';
import SectionHeader from './SectionHeader';
import { useLanguage } from '../contexts/LanguageContext';
import StyledText from './TextWithTonIcon';


const MissionSection: React.FC = () => {
  const { t } = useLanguage();
  return (
    <AnimatedCard id="mission" index="03">
      <SectionHeader>{t('mission_title')}</SectionHeader>
      <div className="space-y-4 text-gray-200 leading-relaxed text-lg md:text-[1.35rem] md:leading-relaxed border-l-[3px] border-[#CCFF00] pl-4 md:pl-6">
        <p><StyledText text={t('mission_p')} /></p>
      </div>
    </AnimatedCard>
  );
};

export default MissionSection;