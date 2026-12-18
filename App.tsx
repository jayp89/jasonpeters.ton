
import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { LanguageProvider } from './contexts/LanguageContext';
import LanguageSwitcher from './components/LanguageSwitcher';
import SplashScreen from './components/SplashScreen';
import Background from './components/Background';
import HomePage from './components/pages/HomePage';
import BiographyPage from './components/pages/BiographyPage';
import { SOCIAL_LINKS } from './constants';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="relative min-h-screen">
      <Background />
      
      {/* Navigation Header - Responsive Layout */}
      <div className="fixed top-0 left-0 right-0 z-50 p-3 md:p-4 flex flex-col md:flex-row items-center md:justify-between gap-3 pointer-events-none">
        
        {/* Row 1 on Mobile: Socials & Language */}
        <div className="w-full md:w-auto flex justify-between items-center md:contents">
            {/* Social Header */}
            <div className="pointer-events-auto flex items-center gap-3 bg-black/30 backdrop-blur-md border border-white/10 rounded-full px-4 py-2 shadow-[0_0_15px_rgba(0,0,0,0.5)] hover:border-amber-500/30 transition-all duration-300 overflow-x-auto max-w-[65%] md:max-w-none no-scrollbar">
                {SOCIAL_LINKS.map((link) => (
                    <a
                        key={link.key}
                        href={link.url}
                        target="_blank"
                        rel="me noopener noreferrer"
                        className={`text-gray-400 transition-all duration-300 transform hover:scale-125 hover:text-amber-400 flex-shrink-0 ${link.color}`}
                        title={link.name}
                    >
                        <i className={`${link.icon} text-lg`}></i>
                    </a>
                ))}
            </div>

            {/* Language Switcher */}
            <div className="md:order-3 pointer-events-auto">
                 <LanguageSwitcher />
            </div>
        </div>

        {/* Action Buttons - Stacked on mobile row 2, Absolute Centered on Desktop */}
        <div className="pointer-events-auto md:absolute md:left-1/2 md:top-4 md:-translate-x-1/2 order-2 md:order-none w-full md:w-auto flex flex-wrap justify-center gap-3 md:gap-4">
            {/* Ecosystem Docs Button */}
            <a 
              href="https://docs.etnecosystem.org/docs/intro"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-black/40 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:bg-white/5 hover:border-amber-500/30 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all duration-300 group scale-[0.9] md:scale-100 whitespace-nowrap"
            >
              <i className="fas fa-book text-gray-400 text-xs group-hover:text-amber-400 transition-colors"></i>
              <span className="text-gray-300 font-orbitron font-bold tracking-wider text-xs md:text-sm group-hover:text-amber-400 transition-colors">ECOSYSTEM DOCS</span>
            </a>

            {/* Buy $ETN Button */}
            <a 
              href="https://app.ston.fi/swap?chartVisible=false&chartInterval=1w&ft=TON&tt=EQAz_XrD0hA4cqlprWkpS7TIAhCG4CknAfob1VQm-2mBf5Vl&fa=%222%22"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-black/40 backdrop-blur-md border border-amber-500/50 rounded-full px-5 py-2 shadow-[0_0_15px_rgba(245,158,11,0.3)] hover:bg-amber-900/40 hover:border-amber-400 hover:shadow-[0_0_25px_rgba(245,158,11,0.5)] transition-all duration-300 group scale-[0.9] md:scale-100 whitespace-nowrap"
            >
              <span className="text-amber-400 font-orbitron font-bold tracking-wider text-xs md:text-sm group-hover:text-white transition-colors">BUY $ETN</span>
              <i className="fas fa-external-link-alt text-amber-500 text-xs group-hover:text-white transition-colors"></i>
            </a>

            {/* Book a Consultation Call Button */}
            <a
              href="https://fulbek.com/jason_peters"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-black/40 backdrop-blur-md border border-[#CCFF00]/60 rounded-full px-5 py-2 shadow-[0_0_15px_rgba(204,255,0,0.25)] hover:bg-[#CCFF00]/10 hover:border-[#CCFF00] hover:shadow-[0_0_25px_rgba(204,255,0,0.45)] transition-all duration-300 group scale-[0.9] md:scale-100 whitespace-nowrap"
            >
              <i className="fas fa-video text-[#CCFF00] text-xs group-hover:text-white transition-colors"></i>
              <span className="text-[#CCFF00] font-orbitron font-bold tracking-wider text-xs md:text-sm group-hover:text-white transition-colors">BOOK A CALL</span>
            </a>
        </div>
      </div>

      <main className="relative z-10 flex flex-col items-center px-4 md:px-6 pt-36 pb-20 md:py-32 space-y-24 md:space-y-40 max-w-7xl mx-auto">
        {children}
      </main>
    </div>
  );
};

const ScrollToTop = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
}

const App: React.FC = () => {
  const [isMounted, setIsMounted] = useState(false);
  
  // Splash only on the home page; deep links go straight to content.
  const shouldShowSplash = () => window.location.pathname === import.meta.env.BASE_URL;

  const [showSplash, setShowSplash] = useState(shouldShowSplash());
  
  useEffect(() => {
    setIsMounted(true);
    
    if (!showSplash) return;

    // Reduced duration to 3.5s for better UX
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3500); 

    return () => clearTimeout(timer);
  }, [showSplash]);

  if (!isMounted) return null;

  return (
    <HelmetProvider>
      <Helmet>
        <title>Jason Peters - The Digital Alchemist</title>
      </Helmet>
      <LanguageProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            <ScrollToTop />
            {/* Splash Screen is an overlay. It does not unmount the app content.
                This ensures bots can read content immediately behind it. */}
            <SplashScreen show={showSplash} />
            
            <Layout>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/biography" element={<BiographyPage />} />
                    {/* Catch-all route to handle 404s or subpaths by redirecting to Home */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </Layout>
        </BrowserRouter>
      </LanguageProvider>
    </HelmetProvider>
  );
};

export default App;
