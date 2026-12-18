import React from 'react';
import { Helmet } from 'react-helmet-async';
import identityGraph from '../identity.json';

// Single source of truth for the identity graph is identity.json.
// scripts/prerender.mjs injects the same graph into the static HTML so
// crawlers see it in the first response, without waiting for JavaScript.
// Person, brand and ETN are separate entities; every profile URL is
// assigned to exactly one of them so search engines do not merge them.
export interface JsonLdProps {
  pageUrl?: string;
  pageName?: string;
}

const CANONICAL_URL = 'https://jayp89.github.io/jasonpeters.ton/';

const JsonLd: React.FC<JsonLdProps> = ({
  pageUrl = CANONICAL_URL,
  pageName = 'Jason Peters (JayP) | ETHIO ቴክ with JayP',
}) => {
  const pageId = pageUrl === CANONICAL_URL
    ? `${CANONICAL_URL}#profile-page`
    : `${pageUrl}#profile-page`;
  const schema = JSON.parse(
    JSON.stringify(identityGraph)
      .replaceAll('__PAGE_ID__', pageId)
      .replaceAll('__PAGE_URL__', pageUrl)
      .replaceAll('__PAGE_NAME__', pageName),
  );

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

export default JsonLd;
