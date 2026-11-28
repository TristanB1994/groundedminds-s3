import React from 'react';
import Head from 'next/head';

// JSON-LD helper: pass an object (or array of objects); rendered as a parsed script block.
const JsonLd = ({ data }) => {
  const blocks = Array.isArray(data) ? data : [data];
  return (
    <Head>
      {blocks.map((b, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(b)}</script>
      ))}
    </Head>
  );
};

export default JsonLd;
