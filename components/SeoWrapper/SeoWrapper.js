// components/SeoWrapper/SeoWrapper.jsx
// Injects JSON-LD structured data only.
// All <title>/<meta> come from generateMetadata() / export const metadata in each page.js

import { siteSEO } from "@/utils/seoConfig";

export default function SeoWrapper({ schemas = [], pageUrl = "/", children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `${siteSEO.baseUrl}/#localbusiness`,
        name: siteSEO.siteName,
        alternateName: ["Envichem", "Envichem Chemicals"],
        url: `${siteSEO.baseUrl}${pageUrl}`,
        telephone: siteSEO.phone,
        email: siteSEO.email,
        image: `${siteSEO.baseUrl}${siteSEO.defaultImage}`,
        logo: `${siteSEO.baseUrl}/logo.png`,
        description: siteSEO.defaultDescription,
        slogan: siteSEO.tagline,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Nashik Ambad MIDC, Industrial Belt",
          addressLocality: "Nashik",
          addressRegion: "Maharashtra",
          postalCode: "422010", // TODO: confirm postal code
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 20.0117, // TODO: confirm exact coordinates
          longitude: 73.7862,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "09:00",
            closes: "18:00",
          },
        ],
        priceRange: "$$",
        areaServed: [
          { "@type": "Country", name: "India" },
          { "@type": "Place", name: "Asian Region" },
        ],
        knowsAbout: [
          "Water Treatment Chemicals",
          "Industrial Polymers",
          "Biocides",
          "Cooling Water Treatment",
          "Boiler Water Treatment",
          "Reverse Osmosis Treatment",
          "Effluent Water Treatment",
          "Defoamers",
          "Sugar Process Chemicals",
          "Green Chemistry",
          "Contract Manufacturing",
        ],
      },
      {
        "@type": "Organization",
        "@id": `${siteSEO.baseUrl}/#organization`,
        name: siteSEO.siteName,
        legalName: "Envichem Speciality Chemicals & Polymers Pvt Ltd",
        foundingDate: siteSEO.foundingYear,
        url: siteSEO.baseUrl,
        logo: `${siteSEO.baseUrl}/logo.png`,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: siteSEO.phone,
          contactType: "sales",
          availableLanguage: ["English", "Hindi", "Marathi"],
        },
        sameAs: [
          // TODO: Add actual social media URLs
          // "https://www.linkedin.com/company/envichem",
          // "https://www.facebook.com/envichem",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteSEO.baseUrl}/#website`,
        url: siteSEO.baseUrl,
        name: siteSEO.siteName,
        description: siteSEO.defaultDescription,
        publisher: { "@id": `${siteSEO.baseUrl}/#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${siteSEO.baseUrl}/search?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      ...schemas,
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
