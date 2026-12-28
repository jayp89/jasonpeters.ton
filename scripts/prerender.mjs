// Build-time prerender for search engines and no-JS visitors.
// The React app replaces this static content on mount; it mirrors the
// same public content the app renders, so crawlers get real HTML in the
// first response instead of an empty SPA shell.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';


// Full ISO 8601 datetime with timezone — Search Console rejects a bare
// date ("Invalid datetime value for 'dateModified'").
function nowEAT() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Addis_Ababa', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
  }).formatToParts(new Date()).reduce((acc, p) => ({ ...acc, [p.type]: p.value }), {});
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}+03:00`;
}

const dist = join(process.cwd(), 'dist');
const CANONICAL_URL = 'https://jayp89.github.io/jasonpeters.ton/';
const identityGraph = JSON.parse(readFileSync(join(process.cwd(), 'identity.json'), 'utf8'));

// Same graph the React JsonLd component builds, injected into the static
// HTML so crawlers and AI overviews see the identity in the first response.
// One <script id="identity-graph"> per page; the component updates it in
// place on route changes instead of adding a duplicate.
function withJsonLd(html, pageUrl, pageName, pageType = 'ProfilePage', mainEntityId = `${CANONICAL_URL}#jasonpeters`) {
  const pageId = pageUrl === CANONICAL_URL
    ? `${CANONICAL_URL}#profile-page`
    : `${pageUrl}#profile-page`;
  const profilePage = {
    '@type': pageType,
    '@id': pageId,
    url: pageUrl,
    name: pageName,
    isPartOf: { '@id': `${CANONICAL_URL}#website` },
    mainEntity: { '@id': mainEntityId },
    inLanguage: ['en', 'am'],
    dateModified: nowEAT(),
  };
  const [website, ...entities] = identityGraph['@graph'];
  const graph = {
    '@context': identityGraph['@context'],
    '@graph': [website, profilePage, ...entities],
  };
  const script = `<script id="identity-graph" type="application/ld+json">${JSON.stringify(graph)}</script>`;
  return html.replace('</head>', `${script}</head>`);
}
const shell = readFileSync(join(dist, 'index.html'), 'utf8');

const homeContent = `
<main>
  <h1>Jason Peters — The Digital Alchemist</h1>
  <p>Jason Aaron Peters, known as JayP, is a South African national born in Durban and raised in Addis Ababa, Ethiopia. Fluent in English and Amharic, he works at the intersection of media, artificial intelligence, eSports and Web3.</p>
  <p>He is the founder of <strong>ETHIO ቴክ with JayP</strong> — የኢትዮጵያ ቁጥር 1 የቴክኖሎጂ ቻናል (Ethiopia's No. 1 technology channel) — of Ethio Tech AI and its Ethiopian-language model Maqdala-AI, a founding member and CTO of Ge'ez eSport, and the founder of the ETN Ecosystem on the TON Blockchain, an ecosystem of well over 30 platforms rooted in Netsa (ነፃ, freedom). The ETN Ecosystem is distinct from Electroneum.</p>
  <h2>Journey</h2>
  <ul>
    <li>Peters Industrial Enterprises PLC — General Manager, 2008–2013</li>
    <li>105.3 Afro FM — Presenter, Producer and Program Manager, 2009–2015</li>
    <li>Addis Regency Hotel — Manager, 2009–Jul 2012</li>
    <li>Bunifu Advertising — General Partner and Marketing Director, 2013–2021</li>
    <li>Ethio Tech AI and Maqdala-AI — Founder and CEO, 2019–present</li>
    <li>ETHIO ቴክ with JayP — Founder and Host, 2019–present</li>
    <li>Ge'ez eSport — Founding Member and CTO, 2020–present</li>
    <li>ETHIO TECH NEWS — Editor in Chief, 2021–present</li>
    <li>ETN Ecosystem on TON — Founder</li>
  </ul>
<h2>Verified profiles</h2>
  <ul>
    <li><a rel="me" href="https://profile.google.com/@jason_peters1">Jason Peters on Google (@jason_peters1)</a></li>
    <li><a rel="me" href="https://www.linkedin.com/in/jasonpeters-et">Jason Peters on LinkedIn</a></li>
    <li><a rel="me" href="https://www.instagram.com/jason_peters1">Jason Peters on Instagram (@jason_peters1)</a></li>
    <li><a rel="me" href="https://x.com/jason_peters1">Jason Peters on X (@jason_peters1)</a></li>
    <li><a rel="me" href="https://www.threads.net/@jason_peters1">Jason Peters on Threads (@jason_peters1)</a></li>
    <li><a rel="me" href="https://github.com/jayp89">Jason Peters on GitHub (jayp89)</a></li>
    <li><a rel="me" href="https://www.facebook.com/ethiojay">ETHIO ቴክ with JayP on Facebook (@ethiojay)</a></li>
    <li><a rel="me" href="https://www.youtube.com/@ethiotechj">ETHIO ቴክ with JayP on YouTube (@ethiotechj)</a></li>
    <li><a rel="me" href="https://www.tiktok.com/@ethio_jason">ETHIO ቴክ with JayP on TikTok (@ethio_jason)</a></li>
    <li><a rel="me" href="https://t.me/ethiojay">ETHIO ቴክ with JayP on Telegram (@ethiojay)</a></li>
    <li><a rel="me" href="https://t.me/jasonpeters_et">Jason Peters (JayP) on Telegram (@jasonpeters_et)</a></li>
    <li><a rel="me" href="https://t.me/et_apps">ET Netsa Apps on Telegram (@et_apps)</a></li>
    <li><a rel="me" href="https://t.me/etnetsacoin">ETN Ecosystem on Telegram (@etnetsacoin)</a></li>
    <li><a rel="me" href="https://www.wikidata.org/wiki/Q142739735">Jason Peters on Wikidata (Q142739735)</a></li>
    <li><a rel="me" href="https://muckrack.com/jasonpeters-jayp">Jason Peters on Muck Rack</a></li>
    <li><a rel="me" href="https://www.crunchbase.com/person/jason-peters-efd3">Jason Peters on Crunchbase</a></li>
    <li><a rel="me" href="https://www.crunchbase.com/organization/ethio-tech-ai">Ethio Tech AI on Crunchbase</a></li>
  </ul>
  <h2>GitHub activity</h2>
  <p><a rel="me" href="https://github.com/jayp89">Jason Peters on GitHub (jayp89)</a></p>
  <p><a href="https://fulbek.com/call/AV-ejl8bSziSidK7hXku7Q">Book a consultation call on Fulbek</a></p><p><a href="/jasonpeters.ton/biography/">Read the full biography of Jason Peters</a></p>
  <p>ETHIO ቴክ with JayP and ETHIO TECH NEWS are a part of <a href="/jasonpeters.ton/etwjp-media/">ETWJP Media</a>, the Ethiopian media company founded by Jason Aaron Peters.</p>
  <p>Watch Jason Peters interviewed by the Ethiopian Broadcasting Corporation (EBC): <a href="https://youtu.be/SCK_w5aZtMU">የኔ ትውልድ ChatGPT ምዕራፍ ሁለት ክፍል 12</a> (39:49, Amharic).</p>
</main>`;

const biographyContent = `
<main>
  <h1>Biography of Jason Peters (JayP)</h1>
  <p>Jason Aaron Peters was born in 1989 in Durban, KwaZulu-Natal, South Africa, and raised in Addis Ababa, Ethiopia, where he developed an early interest in computers and network infrastructure and became fluent in Amharic.</p>
  <p>His career runs from industrial management at Peters Industrial Enterprises PLC to broadcasting at 105.3 Afro FM, hospitality at the Addis Regency Hotel, and advertising as General Partner and Marketing Director of Bunifu Advertising.</p>
  <p>In December 2019 he founded Ethio Tech AI, builder of Maqdala-AI, an Ethiopian-language large language model, and ETHIO ቴክ with JayP, Ethiopia's No. 1 technology channel. He is a founding member and CTO of Ge'ez eSport, Editor in Chief of ETHIO TECH NEWS, host of CYBER Ethiopia, and founder of the ETN Ecosystem on the TON Blockchain — well over 30 platforms rooted in Netsa (ነፃ, freedom), and distinct from Electroneum.</p>
  <nav aria-label="Biography chapters">
    <h2>Chapters</h2>
    <ol>
      <li><a href="/jasonpeters.ton/biography/#executive-summary">Executive Summary</a></li>
      <li><a href="/jasonpeters.ton/biography/#chronology">Professional Chronology</a></li>
      <li><a href="/jasonpeters.ton/biography/#early-life">Early Life &amp; Career</a></li>
      <li><a href="/jasonpeters.ton/biography/#marketing">Mastering Marketing and Advertising (2013–2021)</a></li>
      <li><a href="/jasonpeters.ton/biography/#media-ecosystem">The Digital Vanguard: Building the &quot;ETHIO TECH&quot; Media Ecosystem</a></li>
      <li><a href="/jasonpeters.ton/biography/#ventures">Entrepreneurial Ventures: Pioneering Ethiopian Technology</a></li>
      <li><a href="/jasonpeters.ton/biography/#public-profile">Public Profile and Enduring Influence</a></li>
      <li><a href="/jasonpeters.ton/biography/#disambiguation">Disambiguation</a></li>
      <li><a href="/jasonpeters.ton/biography/#conclusion">Conclusion: An Architect of Ethiopia's Digital Future</a></li>
    </ol>
  </nav>
  <p>His strategy embeds technology in Ethiopian history, language and tradition — Maqdala, Ge'ez, the Jebena — building trust through media and community, then funnelling that community toward Ethiopian-built technology products.</p>
<h2>Verified profiles</h2>
  <ul>
    <li><a rel="me" href="https://profile.google.com/@jason_peters1">Jason Peters on Google (@jason_peters1)</a></li>
    <li><a rel="me" href="https://www.linkedin.com/in/jasonpeters-et">Jason Peters on LinkedIn</a></li>
    <li><a rel="me" href="https://www.instagram.com/jason_peters1">Jason Peters on Instagram (@jason_peters1)</a></li>
    <li><a rel="me" href="https://x.com/jason_peters1">Jason Peters on X (@jason_peters1)</a></li>
    <li><a rel="me" href="https://www.threads.net/@jason_peters1">Jason Peters on Threads (@jason_peters1)</a></li>
    <li><a rel="me" href="https://github.com/jayp89">Jason Peters on GitHub (jayp89)</a></li>
    <li><a rel="me" href="https://www.facebook.com/ethiojay">ETHIO ቴክ with JayP on Facebook (@ethiojay)</a></li>
    <li><a rel="me" href="https://www.youtube.com/@ethiotechj">ETHIO ቴክ with JayP on YouTube (@ethiotechj)</a></li>
    <li><a rel="me" href="https://www.tiktok.com/@ethio_jason">ETHIO ቴክ with JayP on TikTok (@ethio_jason)</a></li>
    <li><a rel="me" href="https://t.me/ethiojay">ETHIO ቴክ with JayP on Telegram (@ethiojay)</a></li>
    <li><a rel="me" href="https://t.me/jasonpeters_et">Jason Peters (JayP) on Telegram (@jasonpeters_et)</a></li>
    <li><a rel="me" href="https://t.me/et_apps">ET Netsa Apps on Telegram (@et_apps)</a></li>
    <li><a rel="me" href="https://t.me/etnetsacoin">ETN Ecosystem on Telegram (@etnetsacoin)</a></li>
    <li><a rel="me" href="https://www.wikidata.org/wiki/Q142739735">Jason Peters on Wikidata (Q142739735)</a></li>
    <li><a rel="me" href="https://muckrack.com/jasonpeters-jayp">Jason Peters on Muck Rack</a></li>
    <li><a rel="me" href="https://www.crunchbase.com/person/jason-peters-efd3">Jason Peters on Crunchbase</a></li>
    <li><a rel="me" href="https://www.crunchbase.com/organization/ethio-tech-ai">Ethio Tech AI on Crunchbase</a></li>
  </ul>
  <p>ETHIO ቴክ with JayP and ETHIO TECH NEWS are a part of <a href="/jasonpeters.ton/etwjp-media/">ETWJP Media</a>, founded by Jason Aaron Peters.</p>
  <p>Watch Jason Peters interviewed by the Ethiopian Broadcasting Corporation (EBC): <a href="https://youtu.be/SCK_w5aZtMU">የኔ ትውልድ ChatGPT ምዕራፍ ሁለት ክፍል 12</a> (39:49, Amharic).</p>
  <p><a href="/jasonpeters.ton/">Back to the Jason Peters portfolio home page</a></p>
</main>`;

function withContent(html, content) {
  return html.replace('<div id="root"></div>', `<div id="root">${content}</div>`);
}

writeFileSync(join(dist, 'index.html'), withJsonLd(withContent(shell, homeContent), CANONICAL_URL, 'Jason Peters (JayP) | ETHIO ቴክ with JayP'));

// Biography as a real directory index so /biography/ returns 200 on
// GitHub Pages with its own title, description and canonical.
let bio = shell
  .replace('<title>Jason Peters (JayP) | ETHIO ቴክ with JayP</title>',
           '<title>Biography of Jason Peters (JayP) | ETHIO ቴክ with JayP</title>')
  .replace(/<meta name="description" content="[^"]*" \/>/,
           '<meta name="description" content="Read the comprehensive biography of Jason Peters (JayP): early life in Addis Ababa, Afro FM, Ethio Tech AI, Maqdala-AI, ETHIO ቴክ with JayP and the ETN Ecosystem on TON." />')
  .replaceAll('https://jayp89.github.io/jasonpeters.ton/"',
              'https://jayp89.github.io/jasonpeters.ton/biography/"');
mkdirSync(join(dist, 'biography'), { recursive: true });
writeFileSync(join(dist, 'biography', 'index.html'), withJsonLd(withContent(bio, biographyContent), `${CANONICAL_URL}biography/`, 'Biography of Jason Peters (JayP) | ETHIO ቴክ with JayP'));


const etwjpContent = `
<main>
  <h1>ETWJP Media — ETHIO ቴክ with JayP &amp; ETHIO TECH NEWS</h1>
  <p>ETWJP Media is the Ethiopian media company founded by <a href="/jasonpeters.ton/biography/">Jason Aaron Peters (JayP)</a> in Addis Ababa. It owns ETHIO ቴክ with JayP, ETHIO TECH NEWS and Cyber Ethiopia — the channel, the newsroom and the podcast telling Ethiopia's technology story in Amharic and English.</p>
  <p>ETHIO ቴክ with JayP and ETHIO TECH NEWS are a part of ETWJP Media.</p>
  <h2>ETHIO ቴክ with JayP</h2>
  <p>የኢትዮጵያ ቁጥር 1 የቴክኖሎጂ ቻናል — Ethiopia's No. 1 technology channel, founded and hosted by Jason Aaron Peters (JayP), publishing technology reviews, tutorials and explainers in Amharic. ETHIO ቴክ with JayP is a part of ETWJP Media.</p>
  <ul>
    <li><a rel="me" href="https://www.youtube.com/@ethiotechj">ETHIO ቴክ with JayP on YouTube (@ethiotechj)</a></li>
    <li><a rel="me" href="https://www.tiktok.com/@ethio_jason">ETHIO ቴክ with JayP on TikTok (@ethio_jason)</a></li>
    <li><a rel="me" href="https://www.facebook.com/ethiojay">ETHIO ቴክ with JayP on Facebook (@ethiojay)</a></li>
  </ul>
  <h2>ETHIO TECH NEWS</h2>
  <p>The Ethiopian technology news publication at <a href="https://ethio-tech.com">ethio-tech.com</a>, publishing news, reviews and step-by-step tutorials in English, Amharic and Afaan Oromo since 2019. ETHIO TECH NEWS is a part of ETWJP Media.</p>
  <h2>Cyber Ethiopia</h2>
  <p>The Cyber Ethiopia podcast, hosted by Jason Peters (JayP): conversations on Ethiopian technology, broadcasting, artificial intelligence and the builders shaping the country's digital future. Cyber Ethiopia is a part of ETWJP Media.</p>
  <h2>Founder</h2>
  <p>Jason Aaron Peters, known as JayP, is a South African technologist and broadcaster born in Durban and raised in Addis Ababa. He founded ETWJP Media, hosts ETHIO ቴክ with JayP and Cyber Ethiopia, and is Editor in Chief of ETHIO TECH NEWS.</p>
  <h2>Press &amp; partnerships</h2>
  <p>Media enquiries, interviews and brand partnerships: <a href="mailto:pr@ethio-tech.com">pr@ethio-tech.com</a></p>
  <p><a href="/jasonpeters.ton/">Jason Peters (JayP) portfolio home</a> · <a href="/jasonpeters.ton/biography/">Biography of Jason Peters</a></p>
</main>`;

// ETWJP Media as a real directory index so /etwjp-media/ returns 200 on
// GitHub Pages with its own title, description, canonical and an
// AboutPage node whose mainEntity is the ETWJP Media Organization.
let etwjp = shell
  .replace('<title>Jason Peters (JayP) | ETHIO ቴክ with JayP</title>',
           '<title>ETWJP Media — ETHIO ቴክ with JayP &amp; ETHIO TECH NEWS</title>')
  .replace(/<meta name="description" content="[^"]*" \/>/,
           '<meta name="description" content="ETWJP Media is the Ethiopian media company founded by Jason Aaron Peters (JayP). It owns ETHIO ቴክ with JayP, ETHIO TECH NEWS (ethio-tech.com, since 2019) and Cyber Ethiopia. Press: pr@ethio-tech.com." />')
  .replace('<meta property="og:type" content="profile" />',
           '<meta property="og:type" content="website" />')
  .replaceAll('https://jayp89.github.io/jasonpeters.ton/"',
              'https://jayp89.github.io/jasonpeters.ton/etwjp-media/"');
mkdirSync(join(dist, 'etwjp-media'), { recursive: true });
writeFileSync(join(dist, 'etwjp-media', 'index.html'), withJsonLd(withContent(etwjp, etwjpContent), `${CANONICAL_URL}etwjp-media/`, 'ETWJP Media — ETHIO ቴክ with JayP & ETHIO TECH NEWS', 'AboutPage', `${CANONICAL_URL}#etwjp-media`));

// SPA fallback for any other clean path (GitHub Pages serves 404.html).
writeFileSync(join(dist, '404.html'), withJsonLd(shell, CANONICAL_URL, 'Jason Peters (JayP) | ETHIO ቴክ with JayP'));

console.log('Prerendered /, /biography/, /etwjp-media/ and 404 fallback.');
