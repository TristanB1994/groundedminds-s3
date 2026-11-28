/**
 * Shared JSON-LD builders. Every string here mirrors page copy exactly (S5).
 * Canonical URLs reference the www (prod) domain — one build serves both
 * dev and prod buckets (capability doc trap #4).
 */

const SITE = "https://www.groundedminds.ca";
const PHONE = "+1-289-212-6486";
const EMAIL = "hello@groundedminds.ca";

/** Stable entity IDs so every page references one practice node. */
export const ORG_ID = SITE + "/#practice";
export const WEBSITE_ID = SITE + "/#website";

/** Organization-level graph: practice entity + sameAs social profiles. */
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

/** WebSite node (identity/potentialAction strings mirror page copy). */
export const websiteJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE + "/",
  name: "Grounded Minds Therapy",
  publisher: { "@id": ORG_ID },
  inLanguage: "en-CA",
});

/** Person node for a clinician profile page. Fields mirror that profile page's copy. */
export const personJsonLd = ({ name, jobTitle, url, description }) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name,
  jobTitle,
  url,
  description,
  worksFor: { "@id": ORG_ID },
});

/**
 * FAQPage node. questions is [{ q, a }] — q and a must be copied verbatim
 * from the FAQ page's .question / .answer elements (capability doc trap:
 * FAQ JSON-LD count must equal the page's FAQ count).
 */
export const faqJsonLd = (questions) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: questions.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});
