import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Footer from '../Footer';
import JsonLd from '../JsonLd';

const PAGE_URL = 'https://jayp89.github.io/jasonpeters.ton/etwjp-media/';
const PAGE_NAME = 'ETWJP Media — ETHIO ቴክ with JayP & ETHIO TECH NEWS';

const PROPERTIES = [
  {
    index: '01',
    name: 'ETHIO ቴክ with JayP',
    amharic: 'የኢትዮጵያ ቁጥር 1 የቴክኖሎጂ ቻናል',
    body: "Ethiopia's No. 1 technology channel. Founded and hosted by Jason Aaron Peters (JayP) in Addis Ababa, publishing technology reviews, tutorials and explainers in Amharic across TikTok, YouTube, Facebook, Instagram, X and Telegram.",
    descriptor: 'ETHIO ቴክ with JayP is a part of ETWJP Media.',
    links: [
      { label: 'YouTube @ethiotechj', href: 'https://www.youtube.com/@ethiotechj' },
      { label: 'TikTok @ethio_jason', href: 'https://www.tiktok.com/@ethio_jason' },
      { label: 'Facebook @ethiojay', href: 'https://www.facebook.com/ethiojay' },
    ],
  },
  {
    index: '02',
    name: 'ETHIO TECH NEWS',
    amharic: 'ethio-tech.com · since 2019',
    body: 'The Ethiopian technology news publication at ethio-tech.com, publishing news, reviews and step-by-step tutorials in English, Amharic and Afaan Oromo since 2019.',
    descriptor: 'ETHIO TECH NEWS is a part of ETWJP Media.',
    links: [{ label: 'ethio-tech.com', href: 'https://ethio-tech.com' }],
  },
  {
    index: '03',
    name: 'Cyber Ethiopia',
    amharic: 'The technology podcast',
    body: 'The Cyber Ethiopia podcast, hosted by Jason Peters (JayP): conversations on Ethiopian technology, broadcasting, artificial intelligence and the builders shaping the country\u2019s digital future.',
    descriptor: 'Cyber Ethiopia is a part of ETWJP Media.',
    links: [],
  },
];

const EtwjpMediaPage: React.FC = () => (
  <>
    <Helmet>
      <title>{PAGE_NAME}</title>
      <meta
        name="description"
        content="ETWJP Media is the Ethiopian media company founded by Jason Aaron Peters (JayP). It owns ETHIO ቴክ with JayP, ETHIO TECH NEWS (ethio-tech.com, since 2019) and Cyber Ethiopia. Press: pr@ethio-tech.com."
      />
      <link rel="canonical" href={PAGE_URL} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={PAGE_NAME} />
      <meta
        property="og:description"
        content="ETWJP Media owns ETHIO ቴክ with JayP, ETHIO TECH NEWS (ethio-tech.com, since 2019) and Cyber Ethiopia. Founder: Jason Aaron Peters (JayP), Addis Ababa."
      />
      <meta property="og:url" content={PAGE_URL} />
    </Helmet>

    <JsonLd
      pageUrl={PAGE_URL}
      pageName={PAGE_NAME}
      pageType="AboutPage"
      mainEntityId="https://jayp89.github.io/jasonpeters.ton/#etwjp-media"
    />

    <section className="w-full max-w-6xl text-left">
      <p className="font-orbitron font-bold tracking-[0.3em] text-xs md:text-sm text-[#CCFF00] uppercase">
        Addis Ababa · Ethiopia
      </p>
      <h1 className="mt-3 font-orbitron font-extrabold uppercase leading-[0.95] text-white text-5xl sm:text-7xl md:text-8xl break-words">
        ETWJP
        <br />
        <span className="text-outline">Media</span>
        <span aria-hidden="true" className="text-[#CCFF00]">.</span>
      </h1>
      <p className="mt-6 max-w-3xl text-lg md:text-2xl text-gray-300 leading-relaxed">
        ETWJP Media is the Ethiopian media company founded by{' '}
        <Link to="/biography" className="text-[#CCFF00] font-semibold hover:text-white transition-colors">
          Jason Aaron Peters (JayP)
        </Link>
        . It owns ETHIO ቴክ with JayP, ETHIO TECH NEWS and Cyber Ethiopia — the
        channel, the newsroom and the podcast telling Ethiopia&rsquo;s technology
        story in Amharic and English.
      </p>
      <p className="mt-4 font-orbitron font-bold uppercase tracking-wider text-sm md:text-base text-gray-400">
        ETHIO ቴክ with JayP and ETHIO TECH NEWS are{' '}
        <span className="text-[#CCFF00]">a part of ETWJP Media</span>
      </p>
    </section>

    <section aria-label="ETWJP Media properties" className="w-full max-w-6xl grid gap-4 md:gap-6 md:grid-cols-3 text-left">
      {PROPERTIES.map((property) => (
        <article
          key={property.index}
          className="clip-corner bg-[#1A1A1A] border border-[#CCFF00]/20 p-5 md:p-7 flex flex-col"
        >
          <p className="font-orbitron font-extrabold text-[#CCFF00] text-sm tracking-widest">
            {property.index}
          </p>
          <h2 className="mt-2 font-orbitron font-extrabold uppercase text-white text-2xl leading-tight break-words">
            {property.name}
          </h2>
          <p className="mt-1 text-[#FFB300] font-semibold">{property.amharic}</p>
          <p className="mt-3 text-gray-300 text-base md:text-lg leading-relaxed flex-1">
            {property.body}
          </p>
          <p className="mt-4 text-sm font-orbitron font-bold uppercase tracking-wider text-gray-400">
            {property.descriptor}
          </p>
          {property.links.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {property.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[40px] px-3 py-2 border border-[#CCFF00]/40 text-[#CCFF00] font-orbitron font-bold text-xs tracking-wider uppercase hover:bg-[#CCFF00] hover:text-black transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </section>

    <section className="w-full max-w-6xl text-left grid gap-4 md:gap-6 md:grid-cols-2">
      <article className="clip-corner bg-[#050505] border border-white/15 p-5 md:p-7">
        <h2 className="font-orbitron font-extrabold uppercase text-white text-2xl">
          Founder
        </h2>
        <p className="mt-3 text-gray-300 text-base md:text-lg leading-relaxed">
          Jason Aaron Peters, known as JayP, is a South African technologist and
          broadcaster born in Durban and raised in Addis Ababa. He founded ETWJP
          Media and hosts ETHIO ቴክ with JayP and Cyber Ethiopia, and is Editor in
          Chief of ETHIO TECH NEWS.
        </p>
        <Link
          to="/biography"
          className="mt-4 inline-flex items-center gap-2 min-h-[44px] font-orbitron font-bold uppercase tracking-wider text-sm text-[#CCFF00] hover:text-white transition-colors"
        >
          Read the biography
          <i className="fas fa-arrow-right" aria-hidden="true"></i>
        </Link>
      </article>
      <article className="clip-corner bg-[#050505] border border-white/15 p-5 md:p-7">
        <h2 className="font-orbitron font-extrabold uppercase text-white text-2xl">
          Press &amp; partnerships
        </h2>
        <p className="mt-3 text-gray-300 text-base md:text-lg leading-relaxed">
          Media enquiries, interviews and brand partnerships for ETHIO ቴክ with
          JayP, ETHIO TECH NEWS and Cyber Ethiopia go through ETWJP Media.
        </p>
        <a
          href="mailto:pr@ethio-tech.com"
          className="mt-4 inline-flex items-center gap-2 min-h-[44px] lime-slab clip-corner-sm px-4 py-2 font-orbitron font-extrabold uppercase tracking-wider text-sm hover:bg-white transition-colors break-all"
        >
          <i className="fas fa-envelope shrink-0" aria-hidden="true"></i>
          pr@ethio-tech.com
        </a>
      </article>
    </section>

    <Footer />
  </>
);

export default EtwjpMediaPage;
