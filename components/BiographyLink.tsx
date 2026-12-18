import React from 'react';
import { Link } from 'react-router-dom';
import AnimatedCard from './AnimatedCard';
import { useLanguage } from '../contexts/LanguageContext';

// Full-width lime slab CTA into the biography chapters.
const BiographyLink: React.FC = () => {
    const { t } = useLanguage();
    return (
        <AnimatedCard id="biography" index="08" className="!max-w-6xl">
            <Link
                to="/biography"
                className="group flex items-center justify-between gap-4 lime-slab clip-corner px-5 py-6 md:px-10 md:py-9 transition-colors hover:bg-white"
            >
                <span className="font-orbitron font-extrabold uppercase leading-tight text-2xl sm:text-4xl md:text-5xl">
                    {t('biography_title')}
                </span>
                <i className="fas fa-arrow-right text-3xl md:text-5xl shrink-0 transition-transform duration-300 group-hover:translate-x-2" aria-hidden="true" />
            </Link>
        </AnimatedCard>
    );
};

export default BiographyLink;
