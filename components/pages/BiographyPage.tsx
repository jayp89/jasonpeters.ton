import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Footer from '../Footer';
import ExecutiveSummaryCard from '../biography/ExecutiveSummaryCard';
import ChronologyCard from '../biography/ChronologyCard';
import EarlyLifeCard from '../biography/EarlyLifeCard';
import MarketingCard from '../biography/MarketingCard';
import MediaEcosystemCard from '../biography/MediaEcosystemCard';
import { VenturesCard } from '../biography/VenturesCard';
import PublicProfileCard from '../biography/PublicProfileCard';
import DisambiguationCard from '../biography/DisambiguationCard';
import ConclusionCard from '../biography/ConclusionCard';
import { useLanguage } from '../../contexts/LanguageContext';
import JsonLd from '../JsonLd';

const BIO_URL = 'https://jayp89.github.io/jasonpeters.ton/biography/';
const HOME_URL = 'https://jayp89.github.io/jasonpeters.ton/';

// Biography broken into anchored chapters for indexing and deep-linking.
// Chapter labels are the existing section titles from translations.ts —
// no biography copy was rewritten, only structured.
const CHAPTERS = [
  { id: 'executive-summary', num: '01', titleKey: 'bio_exec_summary_title' },
  { id: 'chronology', num: '02', titleKey: 'bio_chrono_title' },
  { id: 'early-life', num: '03', titleKey: 'bio_early_life_title' },
  { id: 'marketing', num: '04', titleKey: 'bio_marketing_title' },
  { id: 'media-ecosystem', num: '05', titleKey: 'bio_media_title' },
  { id: 'ventures', num: '06', titleKey: 'bio_ventures_title' },
  { id: 'public-profile', num: '07', titleKey: 'bio_public_title' },
  { id: 'disambiguation', num: '08', titleKey: 'bio_disambiguation_title' },
  { id: 'conclusion', num: '09', titleKey: 'bio_conclusion_title' },
];

const BiographyPage: React.FC = () => {
  const { t } = useLanguage();

  // Article + Breadcrumb structured data for the biography page only.
  // This sits alongside (never replaces) the verified identity graph
  // injected by JsonLd / scripts/prerender.mjs.
  const articleLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${BIO_URL}#article`,
        headline: 'Biography of Jason Peters (JayP)',
        url: BIO_URL,
        mainEntityOfPage: { '@id': `${BIO_URL}#profile-page` },
        about: { '@id': `${HOME_URL}#jasonpeters` },
        author: { '@id': `${HOME_URL}#jasonpeters` },
        inLanguage: ['en', 'am'],
        hasPart: CHAPTERS.map((c) => ({
          '@type': 'WebPageElement',
          '@id': `${BIO_URL}#${c.id}`,
          url: `${BIO_URL}#${c.id}`,
          name: t(c.titleKey),
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${BIO_URL}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Jason Peters (JayP)', item: HOME_URL },
          { '@type': 'ListItem', position: 2, name: 'Biography of Jason Peters (JayP)', item: BIO_URL },
        ],
      },
    ],
  };

  return (
    <div className="w-full max-w-6xl">
        <Helmet>
            <title>Biography of Jason Peters (JayP) | ETHIO ቴክ with JayP</title>
            <meta name="description" content="Read the comprehensive biography of Jason Peters (JayP). From his early life in Addis Ababa and career at Afro FM to founding Ethio Tech AI and the ETN Ecosystem on TON Blockchain." />
            <link rel="canonical" href={BIO_URL} />
            <meta property="og:title" content="Biography of Jason Peters (JayP) | ETHIO ቴክ with JayP" />
            <meta property="og:description" content="Read the comprehensive biography of Jason Peters (JayP). From his early life in Addis Ababa to founding the ETN Ecosystem." />
            <meta property="og:url" content={BIO_URL} />
            <script type="application/ld+json">{JSON.stringify(articleLd)}</script>
        </Helmet>

        <JsonLd pageUrl={BIO_URL} pageName="Biography of Jason Peters (JayP) | ETHIO ቴክ with JayP" />

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 font-orbitron text-xs md:text-sm font-bold tracking-widest uppercase">
                <li>
                    <Link to="/" className="inline-flex items-center gap-2 text-gray-300 hover:text-[#CCFF00] transition-colors min-h-[40px]">
                        <i className="fas fa-arrow-left" aria-hidden="true" />
                        {t('back_to_home')}
                    </Link>
                </li>
                <li aria-hidden="true" className="text-[#CCFF00]">/</li>
                <li aria-current="page" className="text-[#CCFF00]">{t('biography_title')}</li>
            </ol>
        </nav>

        {/* Page title block */}
        <div className="relative mb-8 md:mb-12 overflow-hidden">
            <div aria-hidden="true" className="pointer-events-none select-none absolute -top-3 right-0 font-orbitron font-extrabold uppercase leading-none text-[20vw] lg:text-[9rem] text-outline-faint">
                BIO
            </div>
            <p className="relative inline-block lime-slab clip-corner-sm px-3 py-1.5 font-orbitron text-[11px] md:text-xs font-bold tracking-[0.22em] uppercase">
                ETHIO ቴክ with JayP
            </p>
            <h1 className="relative mt-4 font-orbitron font-extrabold uppercase leading-[0.98] text-[10.5vw] sm:text-6xl md:text-7xl text-white max-w-3xl">
                Biography of Jason Peters (JayP)<span aria-hidden="true" className="text-[#CCFF00]">.</span>
            </h1>
        </div>

        {/* Mobile chapter rail */}
        <nav aria-label="Biography chapters" className="lg:hidden sticky top-[6.9rem] z-40 -mx-4 px-4 py-2.5 bg-[#050505]/92 backdrop-blur-md border-y border-[#CCFF00]/25 mb-8">
            <ol className="flex gap-2 overflow-x-auto no-scrollbar">
                {CHAPTERS.map((c) => (
                    <li key={c.id} className="shrink-0">
                        <a href={`#${c.id}`} className="inline-flex items-center gap-2 clip-corner-sm border border-white/20 px-3 py-2 min-h-[40px] font-orbitron text-[11px] font-bold tracking-wider uppercase text-gray-200 active:border-[#CCFF00] active:text-[#CCFF00]">
                            <span className="text-[#CCFF00]">{c.num}</span>
                            {t(c.titleKey)}
                        </a>
                    </li>
                ))}
            </ol>
        </nav>

        <div className="lg:grid lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-10 lg:items-start">
            {/* Desktop contents rail */}
            <nav aria-label="Biography chapters" className="hidden lg:block sticky top-36">
                <p className="font-orbitron text-xs font-bold tracking-[0.28em] uppercase text-gray-400 mb-4">Chapters</p>
                <ol className="space-y-1 border-l border-white/10">
                    {CHAPTERS.map((c) => (
                        <li key={c.id}>
                            <a href={`#${c.id}`} className="group flex items-baseline gap-3 py-2 pl-4 -ml-px border-l-2 border-transparent hover:border-[#CCFF00] transition-colors">
                                <span className="font-orbitron text-xs font-extrabold text-[#CCFF00]">{c.num}</span>
                                <span className="text-gray-300 group-hover:text-white leading-snug">{t(c.titleKey)}</span>
                            </a>
                        </li>
                    ))}
                </ol>
            </nav>

            <article className="flex flex-col items-center gap-10 md:gap-16 min-w-0">
                <ExecutiveSummaryCard />
                <ChronologyCard />
                <EarlyLifeCard />
                <MarketingCard />
                <MediaEcosystemCard />
                <VenturesCard />
                <PublicProfileCard />
                <DisambiguationCard />
                <ConclusionCard />
            </article>
        </div>

        <div className="mt-14 md:mt-20">
            <Footer />
        </div>
    </div>
  );
};

export default BiographyPage;
