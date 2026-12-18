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
}

const CANONICAL_URL = 'https://jayp89.github.io/jasonpeters.ton/';
const PERSON_ID = `${CANONICAL_URL}#jasonpeters`;

export function buildIdentityGraph(pageUrl: string, pageName: string) {
  const pageId = pageUrl === CANONICAL_URL
    ? `${CANONICAL_URL}#profile-page`
    : `${pageUrl}#profile-page`;
  const profilePage = {
    '@type': 'ProfilePage',
    '@id': pageId,
    url: pageUrl,
    name: pageName,
    isPartOf: { '@id': `${CANONICAL_URL}#website` },
    mainEntity: { '@id': PERSON_ID },
    inLanguage: ['en', 'am'],
    dateModified: '2026-12-18',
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
}) => {
  useEffect(() => {
    const graph = JSON.stringify(buildIdentityGraph(pageUrl, pageName));
    let script = document.getElementById('identity-graph') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'identity-graph';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = graph;
  }, [pageUrl, pageName]);

  return null;
};

export default JsonLd;
