import React from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { webPageJsonLd } from '../data/seoSchema';

/**
 * SEO component for consistent metadata handling
 *
 * @param {Object} props
 * @param {string} props.title - Page title
 * @param {string} props.description - Page description
 * @param {string} props.image - OG image URL
 * @param {string} props.imageAlt - OG image alt text
 * @param {string} props.type - OG type, defaults to 'website'
 * @param {number} props.imageWidth - OG image width in pixels
 * @param {number} props.imageHeight - OG image height in pixels
 * @param {Object|Array} props.jsonLd - JSON-LD structured data object(s)
 * @param {string} props.route - canonical route path for the WebPage entity ID
 */
const SEO = ({
  title,
  description,
  image,
  imageAlt,
  type = 'website',
  imageWidth,
  imageHeight,
  jsonLd,
  route = '/'
}) => {
  const router = useRouter();
  const fullPath = router.asPath;
  const canonicalUrl = `https://www.groundedminds.ca${fullPath}`;
  const blocks = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
  // Stable entity ID for every route: the WebPage node anchors each page to
  // the practice entity (explicit canonical path — static export safe).
  blocks.push(webPageJsonLd({
    url: `https://www.groundedminds.ca${route}`,
    name: title,
    description,
  }));

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {image && <meta property="og:image" content={image} />}
      {imageAlt && <meta property="og:image:alt" content={imageAlt} />}
      {image && <meta property="og:image:width" content={String(imageWidth || 1200)} />}
      {image && <meta property="og:image:height" content={String(imageHeight || 630)} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {image && <meta name="twitter:image" content={image} />}
      {imageAlt && <meta name="twitter:image:alt" content={imageAlt} />}

      {/* Canonical URL */}
      <link rel="canonical" href={canonicalUrl} />

      {/* JSON-LD structured data */}
      {blocks.map((block, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}
    </Head>
  );
};

export default SEO;
