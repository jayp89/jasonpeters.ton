import React, { useEffect } from 'react';
import identityGraph from '../identity.json';

// identity.json is valid standalone JSON-LD: WebSite, Person, the brand,
// Ethio Tech AI, ETN and its token as separate entities, every profile URL
// assigned to exactly one of them. The per-page ProfilePage node is built
// here (and identically in scripts/prerender.mjs for the static HTML).
// Exactly one <script id="identity-graph"> exists in the document: the
// prerendered one is updated in place on route changes, never duplicated.
export interface JsonLdProps {
  pageUrl?: string;
  pageName?: string;
  pageType?: string;
  mainEntityId?: string;
}


// Full ISO 8601 datetime with timezone — Search Console rejects a bare
// date ("Invalid datetime value for 'dateModified'").
function nowEAT(): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Addis_Ababa', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
  }).formatToParts(new Date()).reduce<Record<string, string>>((acc, p) => ({ ...acc, [p.type]: p.value }), {});
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}+03:00`;
}

const CANONICAL_URL = 'https://jayp89.github.io/jasonpeters.ton/';
const PERSON_ID = `${CANONICAL_URL}#jasonpeters`;

export function buildIdentityGraph(pageUrl: string, pageName: string, pageType = 'ProfilePage', mainEntityId = PERSON_ID) {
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
  return {
    '@context': identityGraph['@context'],
    '@graph': [website, profilePage, ...entities],
  };
}

const JsonLd: React.FC<JsonLdProps> = ({
  pageUrl = CANONICAL_URL,
  pageName = 'Jason Peters (JayP) | ETHIO ቴክ with JayP',
  pageType,
  mainEntityId,
}) => {
  useEffect(() => {
    const graph = JSON.stringify(buildIdentityGraph(pageUrl, pageName, pageType, mainEntityId));
    let script = document.getElementById('identity-graph') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'identity-graph';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = graph;
  }, [pageUrl, pageName, pageType, mainEntityId]);

  return null;
};

export default JsonLd;
