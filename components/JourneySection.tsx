
import React from 'react';
import AnimatedCard from './AnimatedCard';
import SectionHeader from './SectionHeader';
import { JOURNEY_DATA } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import StyledText from './TextWithTonIcon';


const JourneySection: React.FC = () => {
  const { t } = useLanguage();
  return (
    <AnimatedCard id="journey" index="04">
      <SectionHeader>{t('journey_title')}</SectionHeader>
      <div className="relative pl-4 md:pl-8">
        {/* Continuous vertical line */}
        <div className="absolute top-2 bottom-0 left-[27px] md:left-[43px] w-0.5 bg-gradient-to-b from-[#CCFF00] via-[#CCFF00]/30 to-transparent"></div>
        
        {JOURNEY_DATA.map((item, index) => (
          <div key={index} className="relative mb-12 last:mb-0 group">
            <div className="flex items-start">
                {/* Timeline Dot */}
                <div className="relative z-10 flex-shrink-0 mr-6 md:mr-8 mt-1">
                    <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-[#0a0a0f] border-2 border-[#CCFF00] shadow-[0_0_15px_rgba(204,255,0,0.5)] group-hover:scale-110 transition-transform duration-300 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-[#CCFF00]"></div>
                    </div>
                </div>

                {/* Content Card */}
                <div className="flex-1 min-w-0 bg-[#1A1A1A] hover:bg-[#202020] border border-white/10 clip-corner-sm hover:border-[#CCFF00]/50 p-4 sm:p-5 transition-[opacity,transform,background-color,border-color,color] duration-300 group-hover:shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
                    <div className="flex flex-col md:flex-row md:items-center gap-4 mb-3">
                        <div className="bg-black/40 p-2 rounded-lg border border-white/10 w-16 h-16 flex items-center justify-center flex-shrink-0">
                            <img src={item.logoUrl} alt={`${t(item.companyKey)} logo`} className="max-w-full max-h-full object-contain rounded-sm" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold [overflow-wrap:break-word] text-white group-hover:text-[#CCFF00] transition-colors">{t(item.roleKey)}</h3>
                            <p className="text-lg text-gray-300 font-medium"><StyledText text={t(item.companyKey)} /></p>
                            <span className="inline-block mt-1 px-2 py-0.5 rounded text-xs font-mono bg-[#CCFF00]/10 text-[#CCFF00] border border-[#CCFF00]/30 font-bold">{item.period}</span>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        ))}
      </div>
    </AnimatedCard>
  );
};

export default JourneySection;
