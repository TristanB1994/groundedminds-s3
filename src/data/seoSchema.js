/**
 * Shared JSON-LD builders. Every string here mirrors page copy exactly (S5).
 * Canonical URLs reference the www (prod) domain — one build serves both
 * dev and prod buckets (capability doc trap #4).
 */

const SITE = "https://www.groundedminds.ca";
const PHONE = "+1-289-212-6486";
const EMAIL = "hello@groundedminds.ca";

/** Organization-level graph: practice entity + sameAs social profiles. */
export const ORG_ID = "https://www.groundedminds.ca/#organization";

export const orgJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "@id": ORG_ID,
  name: "Grounded Minds Therapy",
  url: SITE + "/",
  description:
    "Virtual therapy for adults across Ontario. Treatment for anxiety, OCD and PTSD.",
  telephone: PHONE,
  email: EMAIL,
  address: {
    "@type": "PostalAddress",
    addressCountry: "CA",
    addressRegion: "ON",
    addressLocality: "Orillia",
  },
  areaServed: {
    "@type": "State",
    name: "Ontario",
  },
  sameAs: [
    "https://www.instagram.com/groundedmindstherapy/",
    "https://www.facebook.com/groundedmindstherapy",
  ],
});

/** Person node for a clinician profile page. Fields mirror that profile page's copy. */
export const personJsonLd = ({ name, jobTitle, url, description }) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${url}#person`,
  name,
  jobTitle,
  url,
  description,
});

/**
 * Service node for a condition/service subpage. name and description must be
 * copied verbatim from that page's existing title/description copy (S5).
 */
export const serviceJsonLd = ({ name, url, description }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${url}#service`,
  name,
  url,
  description,
  provider: { "@id": ORG_ID },
});

/**
 * WebPage node for a route. name/description mirror the page's existing
 * title/description copy exactly (S5); url is that route's canonical URL.
 */
export const webPageJsonLd = ({ name, url, description }) => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${url}#webpage`,
  name,
  url,
  description,
  about: { "@id": ORG_ID },
});

/**
 * FAQPage node. questions is [{ q, a }] — q and a must be copied verbatim
 * from the FAQ page's .question / .answer elements (capability doc trap:
 * FAQ JSON-LD count must equal the page's FAQ count).
 */
export const faqJsonLd = (questions) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.groundedminds.ca/faq/#faqpage",
  mainEntity: questions.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});
