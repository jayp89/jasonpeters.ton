
import jaypAvatar from '../src/assets/logos/jayp';
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import StyledText from './TextWithTonIcon';

interface SplashScreenProps {
    show: boolean;
}

const BOOT_SEQUENCE_KEYS = [
    "boot_1",
    "boot_2",
    "boot_3",
    "boot_4",
    "boot_5",
    "boot_6"
];

const SplashScreen: React.FC<SplashScreenProps> = ({ show }) => {
    const { t } = useLanguage();
    const [bootIndex, setBootIndex] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    // Handle internal visibility state for exit animation
    useEffect(() => {
        if (!show) {
            // Wait for fade out animation (700ms) before removing from DOM context if needed, 
            // but usually we just let CSS handle opacity.
            const timer = setTimeout(() => {
                setIsVisible(false);
            }, 800);
            return () => clearTimeout(timer);
        } else {
            setIsVisible(true);
            setBootIndex(0);
        }
    }, [show]);

    useEffect(() => {
        if (show) {
            const interval = setInterval(() => {
                setBootIndex(prevIndex => {
                    if (prevIndex >= BOOT_SEQUENCE_KEYS.length) {
                        clearInterval(interval);
                        return prevIndex;
                    }
                    return prevIndex + 1;
                });
            }, 340);

            // Start the first line a bit faster
            const initialTimeout = setTimeout(() => {
                setBootIndex(1);
            }, 250);

            return () => {
                clearInterval(interval);
                clearTimeout(initialTimeout);
            }
        }
    }, [show]);

    // If completely done hiding, we can return null to remove from DOM, 
    // OR keep it hidden to avoid layout thrashing. 
    // Since we want SEO bots to see content BEHIND this, returning null eventually is good.
    if (!isVisible) return null;

    const renderedLines = BOOT_SEQUENCE_KEYS.slice(0, bootIndex).map(key => t(key));

    return (
        <div
            className={`
                fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] grid-lines
                transition-opacity duration-700 ease-in-out
                ${show ? 'opacity-100' : 'opacity-0 pointer-events-none'}
            `}
            aria-hidden={!show}
        >
            <div className="text-center ">
                <img
                    src={jaypAvatar}
                    alt="JayP Avatar"
                    className="w-36 h-36 md:w-44 md:h-44 object-cover clip-corner border-2 border-[#CCFF00] shadow-[8px_8px_0_#CCFF00] mb-7"
                />
                <h1 className="font-orbitron text-4xl md:text-6xl font-extrabold uppercase text-white mb-2">
                    {t('splash_name')}
                </h1>
                <h2 className="font-orbitron text-lg md:text-2xl text-[#CCFF00] tracking-[0.2em] uppercase" >
                    {t('splash_title')}
                </h2>
            </div>
            
            <div className="font-mono text-[#CCFF00] text-sm md:text-base w-full max-w-lg mt-8 text-left px-4 h-48">
                {renderedLines.map((line, index) => (
                    <p key={index}>
                        <span className="text-[#FFB300] mr-2">{'>'}</span>
                        <StyledText text={line} />
                    </p>
                ))}
                {show && bootIndex <= BOOT_SEQUENCE_KEYS.length && (
                    <p>
                        <span className="text-[#FFB300] mr-2">{'>'}</span>
                        <span className="inline-block align-bottom w-0 h-5 border-r-4 border-[#CCFF00] animate-[blink-caret_1s_step-end_infinite]"></span>
                    </p>
                )}
            </div>
        </div>
    );
};

export default SplashScreen;