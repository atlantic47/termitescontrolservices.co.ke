/**
 * Business details for this site.
 *
 * This site is Pestraid Kenya's specialist termite website. Every contact
 * detail below must match Pestraid Kenya's Google Business Profile exactly,
 * so Google sees one business, not two. Do not give this site its own
 * phone, address, hours or rating.
 */
export const site = {
  name: "Termites Control Services Kenya",
  shortName: "Termites Control Services",
  url: "https://www.termitescontrolservices.co.ke",
  tagline: "A Pestraid Kenya service",
};

export const business = {
  id: "https://pestraid.co.ke/#business",
  name: "Pestraid Kenya",
  url: "https://pestraid.co.ke/",
  phone: "0710 907 628",
  phoneE164: "+254710907628",
  tel: "tel:+254710907628",
  whatsapp: "254710907628",
  email: "sales@pestraid.co.ke",
  streetAddress: "Argwings Kodhek Road, Rose Avenue",
  locality: "Nairobi",
  region: "Nairobi County",
  address: "Argwings Kodhek Road, Rose Avenue, Nairobi",
  hours: "Open 24 hours, 7 days",
  openingHours: "Mo-Su 00:00-23:59",
  googleProfile: "https://share.google/1MTOyrmW2zB3KfZWp",
};

/** Pestraid Kenya, referenced by the same @id that pestraid.co.ke uses. */
export function businessSchema() {
  return {
    "@type": "LocalBusiness",
    "@id": business.id,
    name: business.name,
    url: business.url,
    telephone: business.phoneE164,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.streetAddress,
      addressLocality: business.locality,
      addressRegion: business.region,
      addressCountry: "KE",
    },
    openingHours: business.openingHours,
    hasMap: business.googleProfile,
  };
}

export function siteSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      businessSchema(),
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: "en-KE",
        publisher: { "@id": business.id },
      },
    ],
  };
}
