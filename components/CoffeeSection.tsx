
import coffeeImage from '../src/assets/logos/Coffee';
import React, { useState } from 'react';
import AnimatedCard from './AnimatedCard';
import SectionHeader from './SectionHeader';
import { TON_WALLET_ADDRESS, TON_AMOUNT_NANOTON } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import StyledText from './TextWithTonIcon';


const CoffeeSection: React.FC = () => {
    const { t } = useLanguage();
    const [message, setMessage] = useState('');

    const handleBuyCoffee = () => {
        const comment = encodeURIComponent(message || "Cheers from your supporter!");
        const tonUrl = `ton://transfer/${TON_WALLET_ADDRESS}?amount=${TON_AMOUNT_NANOTON}&text=${comment}`;
        window.location.href = tonUrl;
    };

    return (
        <AnimatedCard id="coffee" index="07">
            <div className="flex flex-col md:flex-row items-center gap-10">
                <div className="relative group">
                    <div className="absolute inset-0 bg-[#FFB300]/20 blur-xl rounded-full group-hover:bg-[#FFB300]/30 transition-[opacity,transform,background-color,border-color,color] duration-500"></div>
                    <img
                        src={coffeeImage}
                        alt="Cup of coffee"
                        className="relative w-36 h-36 md:w-48 md:h-48 object-contain filter drop-shadow-[0_0_15px_rgba(255,179,0,0.35)] transform transition-transform duration-500 group-hover:scale-105 group-hover:rotate-6"
                    />
                </div>
                <div className="flex-grow w-full">
                    <SectionHeader>{t('coffee_title')}</SectionHeader>
                    
                    
                    <p className="text-lg text-gray-300 mb-6 font-light">
                        <StyledText text={t('coffee_p')} />
                    </p>
                    
                    <div className="space-y-4">
                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder={t('coffee_placeholder')}
                            className="w-full p-4 clip-corner-sm bg-black/50 border border-white/10 focus:ring-2 focus:ring-[#CCFF00]/50 focus:border-[#CCFF00] outline-none transition-[opacity,transform,background-color,border-color,color] duration-300 text-white placeholder-gray-600 resize-none font-mono text-sm"
                            rows={3}
                        ></textarea>
                        
                        <button
                            onClick={handleBuyCoffee}
                            className="w-full relative overflow-hidden group lime-slab clip-corner-sm"
                        >
                            <div className="relative text-black font-bold py-4 px-6 transition-[opacity,transform,background-color,border-color,color] duration-300 flex items-center justify-center gap-3 min-h-[44px]">
                                <span className="font-orbitron tracking-wider text-sm md:text-base"><StyledText text={t('coffee_button')} /></span>
                                <i className="fas fa-arrow-right transform group-hover:translate-x-1 transition-transform"></i>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </AnimatedCard>
    );
};

export default CoffeeSection;
