/**
 * Shared JSON-LD builders. Every string here mirrors page copy exactly (S5).
 * Canonical URLs reference the www (prod) domain — one build serves both
 * dev and prod buckets (capability doc trap #4).
 */

const SITE = "https://www.groundedminds.ca";
const PHONE = "+1-289-212-6486";
const EMAIL = "hello@groundedminds.ca";

/**
 * WebPage node for a route. name/description mirror the page's head copy
 * exactly (S5). `about` links the page to the practice entity.
 */
export const webPageJsonLd = ({ url, name, description }) => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": url + "#webpage",
  url,
  name,
  description,
  about: { "@id": SITE + "/#organization" },
});

/**
 * Service node for a condition/service subpage. name/description mirror that
 * page's head copy exactly (S5). `provider` links to the practice entity.
 */
export const serviceJsonLd = ({ url, name, description }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": url + "#service",
  url,
  name,
  description,
  provider: { "@id": SITE + "/#organization" },
  areaServed: { "@type": "State", name: "Ontario" },
});

/** Organization-level graph: practice entity + sameAs social profiles. */
export const orgJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "@id": SITE + "/#organization",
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
  "@id": url + "#person",
  name,
  jobTitle,
  url,
  description,
});

/**
 * FAQPage node. questions is [{ q, a }] — q and a must be copied verbatim
 * from the FAQ page's .question / .answer elements (capability doc trap:
 * FAQ JSON-LD count must equal the page's FAQ count).
 */
export const faqJsonLd = (questions) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": SITE + "/faq/#webpage",
  mainEntity: questions.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});
