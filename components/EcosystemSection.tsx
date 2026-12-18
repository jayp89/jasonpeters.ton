
import etnEcosystemLogo from '../src/assets/logos/etn-ecosystem';
import React from 'react';
import AnimatedCard from './AnimatedCard';
import SectionHeader from './SectionHeader';
import { ETN_ECOSYSTEM_PROJECTS } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import StyledText from './TextWithTonIcon';


const PillarCard: React.FC<{ title: React.ReactNode; description: string; index: number }> = ({ title, description, index }) => (
    <div className="relative overflow-hidden bg-[#1A1A1A] p-5 sm:p-6 clip-corner-sm border border-white/10 hover:border-[#CCFF00]/60 transition-[opacity,transform,background-color,border-color,color] duration-300 group h-full">
        <div className="text-4xl text-[#CCFF00]/15 font-orbitron font-bold absolute top-2 right-4 group-hover:text-[#CCFF00]/40 transition-colors">0{index}</div>
        <h3 className="font-bold text-xl text-white mb-3 relative z-10">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed relative z-10">{description}</p>
    </div>
);

const ProjectCard: React.FC<{ nameKey: string; descriptionKey: string }> = ({ nameKey, descriptionKey }) => {
    const { t } = useLanguage();
    return (
        <div className="p-4 bg-black/40 clip-corner-sm border border-white/10 hover:bg-[#1A1A1A] hover:border-[#CCFF00]/50 transition-[opacity,transform,background-color,border-color,color] duration-300 flex flex-col h-full">
            <div className="flex items-center mb-2">
                <span className="text-[#CCFF00] mr-2 text-lg">✦</span>
                <h4 className="font-bold text-white text-md font-orbitron">{t(nameKey)}</h4>
            </div>
            <p className="text-gray-400 text-xs leading-relaxed flex-grow">
                <StyledText text={t(descriptionKey)} />
            </p>
        </div>
    );
}

const EcosystemSection: React.FC = () => {
    const { t } = useLanguage();
    return (
        <AnimatedCard id="ecosystem" index="04">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
                <div>
                    <SectionHeader><StyledText text={t('ecosystem_title')} /></SectionHeader>
                    <p className="text-gray-300 leading-relaxed text-lg max-w-2xl mt-4 border-l-[3px] border-[#CCFF00] pl-4 bg-[#CCFF00]/5 py-2">
                        <StyledText text={t('ecosystem_intro_main')} />
                    </p>
                </div>
                <div className="flex-shrink-0 hidden md:block animate-float">
                    <img src={etnEcosystemLogo} alt="ETN Ecosystem Logo" className="w-32 h-32 md:w-40 md:h-40 filter drop-shadow-[0_0_25px_rgba(255,179,0,0.5)]" />
                </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 md:gap-6 mb-12 md:mb-16">
                <PillarCard index={1} title={<StyledText text={t('ecosystem_pillar1_title')} />} description={t('ecosystem_pillar1_desc')} />
                <PillarCard index={2} title={t('ecosystem_pillar2_title')} description={t('ecosystem_pillar2_desc')} />
                <PillarCard index={3} title={t('ecosystem_pillar3_title')} description={t('ecosystem_pillar3_desc')} />
            </div>

            <div className="flex gap-6 relative">
                <div className="hidden md:flex items-center justify-center w-12 shrink-0 border-r border-white/5">
                    <div style={{ writingMode: 'vertical-rl' }} className="whitespace-nowrap text-xs font-mono text-[#CCFF00]/50 tracking-[0.4em] uppercase rotate-180">
                        Ecosystem Map
                    </div>
                </div>
                <div className="flex-grow grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                    {ETN_ECOSYSTEM_PROJECTS.map((project) => (
                        <ProjectCard key={project.nameKey} nameKey={project.nameKey} descriptionKey={project.descriptionKey} />
                    ))}
                </div>
            </div>
        </AnimatedCard>
    );
};

export default EcosystemSection;
