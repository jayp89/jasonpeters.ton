
import React from 'react';
import AnimatedCard from './AnimatedCard';
import SectionHeader from './SectionHeader';
import { SOCIAL_LINKS } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import StyledText from './TextWithTonIcon';


const ConnectSection: React.FC = () => {
    const { t } = useLanguage();
    return (
        <AnimatedCard id="connect" index="07">
            <SectionHeader>{t('connect_title')}</SectionHeader>
            <p className="text-lg text-gray-200 mb-8 md:mb-10 max-w-2xl leading-relaxed">
                <StyledText text={t('connect_p')} />
            </p>
            <div className="grid grid-cols-3 md:grid-cols-4 gap-2.5 md:gap-4">
                {SOCIAL_LINKS.map(link => (
                    <a
                        key={link.key}
                        href={link.url}
                        target="_blank"
                        rel="me noopener noreferrer"
                        className="group flex flex-col items-center justify-center p-4 md:p-6 bg-[#1A1A1A] clip-corner-sm border border-white/10 hover:bg-[#CCFF00] hover:border-[#CCFF00] group-hover:text-black min-h-[44px] transition-[opacity,transform,background-color,border-color,color] duration-300"
                    >
                        <i className={`${link.icon} text-2xl md:text-3xl mb-2 md:mb-3 text-[#CCFF00] group-hover:text-black transition-colors duration-300 group-hover:scale-110 transform`}></i>
                        <span className="text-[10px] md:text-xs font-orbitron font-bold text-gray-300 group-hover:text-black uppercase tracking-widest transition-colors duration-300">
                            {link.name.split(' ')[0]}
                        </span>
                    </a>
                ))}
            </div>
        </AnimatedCard>
    );
};

export default ConnectSection;
