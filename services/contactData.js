// services/contactData.js
// ─────────────────────────────────────────────────────────────
// SINGLE SOURCE OF TRUTH for all contact + office data
// Used by: ContactPage, Navbar, Footer, FloatingButtons,
//          SeoWrapper (LocalBusiness JSON-LD), sitemap, etc.
// ─────────────────────────────────────────────────────────────

export const CONTACT = {
  phones: [
    { display: "+91 90960 99960", tel: "+919096099960", label: "Primary" },
    { display: "+91 98223 72070", tel: "+919822372070", label: "Secondary" },
  ],
  // First phone used for WhatsApp
  whatsapp: {
    number: "919096099960",
    message: encodeURIComponent(
      "Hi Milind sir, I need industrial consulting help.",
    ),
  },
  email: "info@bhumiindustrial.com",
  website: "https://www.bhumiindustrial.com",
  hours: {
    weekdays: "Mon–Fri: 9:00 AM – 6:00 PM",
    saturday: "Sat: 9:00 AM – 2:00 PM",
    sunday: "Sunday: Closed",
    // Machine-readable for JSON-LD
    schema: ["Mo-Fr 09:00-18:00", "Sa 09:00-14:00"],
  },
  social: {
    // Add when available
    linkedin: null,
    facebook: null,
  },
};

// ── OFFICES ──────────────────────────────────────────────────
// Pune is listed as service area — add full address when available
export const OFFICES = [
  {
    id: "nashik",
    city: "Nashik",
    badge: "Head Office",
    isHeadOffice: true,
    // Display lines (shown in cards, footer, contact page)
    addressLines: [
      "Flat-B2, Parshuram Apartment",
      "Above Woodland, College Road",
      "Nashik — 422101",
    ],
    // Single string for JSON-LD / aria / screen readers
    addressFull:
      "Flat-B2, Parshuram Apartment, Above Woodland, College Road, Nashik, Maharashtra 422101",
    postalCode: "422101",
    locality: "Nashik",
    region: "Maharashtra",
    country: "IN",
    // Replace pb= value with actual embed from Google Maps → Share → Embed
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749!2d73.7742!3d20.0018!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddeba0cbc986b9%3A0x1!2sCollege+Road+Nashik!5e0!3m2!1sen!2sin!4v1700000000000",
    mapLink:
      "https://maps.google.com/?q=Parshuram+Apartment+Above+Woodland+College+Road+Nashik+422101",
    geo: { lat: 20.0018, lng: 73.7742 },
  },
  {
    id: "mumbai",
    city: "Mumbai",
    badge: "Branch Office",
    isHeadOffice: false,
    addressLines: [
      "3rd Floor, 351 Icon",
      "Western Express Highway, Andheri (East)",
      "Mumbai — 400069",
    ],
    addressFull:
      "3rd Floor, 351 Icon, Western Express Highway, Andheri East, Mumbai, Maharashtra 400069",
    postalCode: "400069",
    locality: "Mumbai",
    region: "Maharashtra",
    country: "IN",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769!2d72.8674!3d19.1197!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9b888ae67fd%3A0x1!2sAndheri+East+Mumbai!5e0!3m2!1sen!2sin!4v1700000000001",
    mapLink:
      "https://maps.google.com/?q=351+Icon+Western+Express+Highway+Andheri+East+Mumbai+400069",
    geo: { lat: 19.1197, lng: 72.8674 },
  },
  {
    id: "nagpur",
    city: "Nagpur",
    badge: "Branch Office",
    isHeadOffice: false,
    addressLines: [
      "Plot No. 75, Rajhans Complex",
      "Verma Layout, Ambazari",
      "Nagpur — 440010",
    ],
    addressFull:
      "Plot No. 75, Rajhans Complex, Verma Layout, Ambazari, Nagpur, Maharashtra 440010",
    postalCode: "440010",
    locality: "Nagpur",
    region: "Maharashtra",
    country: "IN",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721!2d79.0491!3d21.1438!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0a5aaaaab1d%3A0x1!2sAmbazari+Nagpur!5e0!3m2!1sen!2sin!4v1700000000002",
    mapLink:
      "https://maps.google.com/?q=Rajhans+Complex+Verma+Layout+Ambazari+Nagpur+440010",
    geo: { lat: 21.1438, lng: 79.0491 },
  },
];

// Pune: service area only (no physical office yet)
export const SERVICE_AREAS = [
  {
    id: "pune",
    city: "Pune",
    note: "Chakan & PCMC region",
    badge: "Service Area",
  },
];

// ── HELPERS ───────────────────────────────────────────────────

/** Returns the head office object */
export const getHeadOffice = () => OFFICES.find((o) => o.isHeadOffice);

/** Returns primary phone for tel: links */
export const getPrimaryPhone = () => CONTACT.phones[0];

/** WhatsApp href string */
export const getWhatsappHref = () =>
  `https://wa.me/${CONTACT.whatsapp.number}?text=${CONTACT.whatsapp.message}`;

/**
 * Build JSON-LD @graph array with one LocalBusiness entry per office.
 * Import this in your SeoWrapper or layout for rich results.
 */
export function buildOfficeSchemas() {
  return OFFICES.map((office) => ({
    "@type": "LocalBusiness",
    "@id": `https://www.bhumiindustrial.com/#office-${office.id}`,
    name: `Bhumi Industrial Consultants — ${office.city}`,
    url: CONTACT.website,
    telephone: CONTACT.phones[0].tel,
    email: CONTACT.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: office.addressLines.slice(0, 2).join(", "),
      addressLocality: office.locality,
      addressRegion: office.region,
      postalCode: office.postalCode,
      addressCountry: office.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: office.geo.lat,
      longitude: office.geo.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "14:00",
      },
    ],
    founder: {
      "@type": "Person",
      name: "Milind Rajhans",
      jobTitle: "FI-ACC",
    },
    areaServed: [
      "Nashik",
      "Pune",
      "Mumbai",
      "Nagpur",
      "Chakan",
      "MIDC Maharashtra",
    ],
    priceRange: "₹₹",
  }));
}
