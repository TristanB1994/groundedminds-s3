import React from 'react';
import Head from 'next/head';

/**
 * Shared JSON-LD component — renders a schema.org graph as a parsed
 * application/ld+json script block. Pass plain JS objects (never
 * pre-stringified JSON) so serialization happens exactly once.
 *
 * @param {Object|Array} props.graph - schema.org object(s)
 */
const JsonLd = ({ graph }) => {
  const doc = Array.isArray(graph)
    ? { '@context': 'https://schema.org', '@graph': graph }
    : { '@context': 'https://schema.org', ...graph };

  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(doc) }}
      />
    </Head>
  );
};

export default JsonLd;
