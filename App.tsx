
import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { LanguageProvider } from './contexts/LanguageContext';
import LanguageSwitcher from './components/LanguageSwitcher';
import SplashScreen from './components/SplashScreen';
import Background from './components/Background';
import HomePage from './components/pages/HomePage';
import BiographyPage from './components/pages/BiographyPage';
import EtwjpMediaPage from './components/pages/EtwjpMediaPage';
import { SOCIAL_LINKS } from './constants';
import ethioTechLogo from './src/assets/logos/ethio-tech-logo';

const NAV_ITEMS = [
  { href: '#mission', icon: 'fas fa-crosshairs', label: 'Mission' },
  { href: '#journey', icon: 'fas fa-route', label: 'Journey' },
  { href: '#ecosystem', icon: 'fas fa-layer-group', label: 'ETN' },
  { href: '#github', icon: 'fab fa-github', label: 'GitHub' },
  { href: '#connect', icon: 'fas fa-share-nodes', label: 'Connect' },
];

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  return (
    <div className="relative min-h-screen">
      <Background />

      {/* Compact mobile-first header: socials scroll, actions scroll,
          BOOK A CALL is the lime slab. No three-row stack. */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/85 backdrop-blur-md border-b border-[#CCFF00]/20">
        <div className="mx-auto max-w-7xl px-3 md:px-6">
          <div className="flex flex-wrap md:flex-nowrap items-center gap-x-2 gap-y-1 py-2">
            <a href={import.meta.env.BASE_URL} className="shrink-0 inline-flex items-center gap-2 font-orbitron font-extrabold tracking-wider text-white text-sm md:text-base" aria-label="Jason Peters (JayP) — home">
              <img src={ethioTechLogo} alt="ETHIO ቴክ with JayP" className="h-9 md:h-10 w-auto" width={380} height={610} />
              <span>JAYP<span className="text-[#CCFF00]">.</span></span>
            </a>
            <nav aria-label="Social profiles" className="order-3 md:order-none w-full md:w-auto flex items-center justify-between md:justify-start gap-0 md:gap-1 flex-1 px-0 md:px-1">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.key}
                  href={link.url}
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label={link.name}
                  title={link.name}
                  className="shrink-0 inline-flex items-center justify-center w-8 h-8 md:w-9 md:h-9 text-gray-300 hover:text-[#CCFF00] transition-colors"
                >
                  <i className={`${link.icon} text-base`} aria-hidden="true"></i>
                </a>
              ))}
            </nav>
            <div className="shrink-0 ml-auto md:ml-0">
              <LanguageSwitcher />
            </div>
          </div>
          <div className="flex items-center gap-2 pb-2.5">
            <a
              href="https://fulbek.com/call/AV-ejl8bSziSidK7hXku7Q"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-none justify-center inline-flex items-center gap-2 lime-slab clip-corner-sm px-4 py-2 font-orbitron font-extrabold tracking-wider text-xs md:text-sm hover:bg-white transition-colors min-h-[40px]"
            >
              <i className="fas fa-video" aria-hidden="true"></i>
              BOOK A CALL
            </a>
            <a
              href="https://app.ston.fi/swap?chartVisible=false&chartInterval=1w&ft=TON&tt=EQAz_XrD0hA4cqlprWkpS7TIAhCG4CknAfob1VQm-2mBf5Vl&fa=%222%22"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-none justify-center inline-flex items-center gap-2 bg-[#FFB300] text-black clip-corner-sm px-4 py-2 font-orbitron font-extrabold tracking-wider text-xs md:text-sm hover:bg-white transition-colors min-h-[40px]"
            >
              BUY $ETN
              <i className="fas fa-arrow-up-right-from-square text-[10px]" aria-hidden="true"></i>
            </a>
            <a
              href={`${import.meta.env.BASE_URL}etwjp-media/`}
              className="hidden md:inline-flex shrink-0 items-center px-3 py-2 font-orbitron font-bold tracking-wider text-xs text-gray-400 hover:text-[#CCFF00] transition-colors min-h-[40px]"
            >
              ETWJP MEDIA
            </a>
            {isHome && NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hidden md:inline-flex shrink-0 items-center px-3 py-2 font-orbitron font-bold tracking-wider text-xs text-gray-400 hover:text-[#CCFF00] transition-colors min-h-[40px]"
              >
                {item.label.toUpperCase()}
              </a>
            ))}
          </div>
        </div>
      </header>

      <main className="relative z-10 flex flex-col items-center px-4 md:px-6 pt-[10rem] md:pt-36 pb-28 md:pb-24 space-y-14 md:space-y-24 max-w-7xl mx-auto w-full">
        {children}
      </main>

      {/* Mobile bottom nav (home only): thumb-reach section jumps */}
      {isHome && (
        <nav aria-label="Page sections" className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#050505]/92 backdrop-blur-md border-t border-[#CCFF00]/30 pb-[env(safe-area-inset-bottom)]">
          <div className="grid grid-cols-5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex flex-col items-center justify-center gap-1 pt-2.5 pb-3 min-h-[62px] text-gray-300 active:text-[#CCFF00]"
              >
                <i className={`${item.icon} text-lg`} aria-hidden="true"></i>
                <span className="font-orbitron text-[10px] font-bold tracking-widest uppercase">{item.label}</span>
              </a>
            ))}
          </div>
        </nav>
      )}
    </div>
  );
};

const ScrollToTop = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        // Deep links to biography chapters (/#ventures style anchors)
        // land on the chapter, not the top of the page.
        const hash = window.location.hash;
        if (hash.length > 1 && !hash.startsWith('#/')) {
            const target = document.getElementById(hash.slice(1));
            if (target) {
                target.scrollIntoView();
                return;
            }
        }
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

    // Mobile-first: splash is a 2.4s brand beat, not a gate.
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2400); 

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
                    <Route path="/etwjp-media" element={<EtwjpMediaPage />} />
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
