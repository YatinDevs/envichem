// app/layout.jsx
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import { GoogleAnalytics } from "@next/third-parties/google";
import { siteSEO } from "@/utils/seoConfig";
// import { dmSerif, urbanist, poppins } from "./fonts"; // TODO: Import your optimized fonts

import "./globals.css";
// import FloatingButtons from "@/components/common/FloatingButtons";

export const metadata = {
  metadataBase: new URL(siteSEO.baseUrl),
  title: {
    template: `%s | ${siteSEO.shortName}`,
    default: siteSEO.defaultTitle,
  },
  description: siteSEO.defaultDescription,
  keywords: [
    "water treatment chemicals",
    "specialty chemicals manufacturer India",
    "industrial polymers Nashik",
    "biocides manufacturer",
    "cooling water treatment chemicals",
    "boiler water treatment chemicals",
    "RO antiscalent",
    "descalent chemicals",
    "effluent water treatment",
    "defoamers manufacturer",
    "sugar process chemicals",
    "green chemistry India",
    "contract manufacturing chemicals",
    "Envichem",
    "Nashik Ambad MIDC",
  ],
  authors: [{ name: siteSEO.siteName, url: siteSEO.baseUrl }],
  creator: siteSEO.siteName,
  publisher: siteSEO.siteName,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: siteSEO.defaultTitle,
    description: siteSEO.defaultDescription,
    url: siteSEO.baseUrl,
    siteName: siteSEO.siteName,
    images: [
      {
        url: `${siteSEO.baseUrl}${siteSEO.defaultImage}`,
        width: 1200,
        height: 630,
        alt: siteSEO.siteName,
      },
    ],
    locale: siteSEO.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteSEO.defaultTitle,
    description: siteSEO.defaultDescription,
    images: [`${siteSEO.baseUrl}${siteSEO.defaultImage}`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "mask-icon",
        url: "/safari-pinned-tab.svg",
        color: "#0077B6", // Envichem blue
      },
    ],
  },
  manifest: "/site.webmanifest",
  other: {
    "msapplication-TileColor": "#0077B6",
    "theme-color": "#0077B6",
    "apple-mobile-web-app-title": siteSEO.shortName,
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "application-name": siteSEO.shortName,
    "mobile-web-app-capable": "yes",
  },
  verification: {
    google: "your-google-verification-code", // TODO: Replace
  },
  category: "chemicals",
  classification: "Specialty Chemicals & Water Treatment",
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteSEO.siteName,
    image: `${siteSEO.baseUrl}${siteSEO.defaultImage}`,
    "@id": siteSEO.baseUrl,
    url: siteSEO.baseUrl,
    telephone: siteSEO.phone,
    email: siteSEO.email,
    description: siteSEO.defaultDescription,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Nashik Ambad MIDC, Industrial Belt",
      addressLocality: "Nashik",
      addressRegion: "Maharashtra",
      postalCode: "422010",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 20.0117,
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
    foundingDate: siteSEO.foundingYear,
    priceRange: "$$",
    areaServed: ["India", "Asia"],
    sameAs: [
      // TODO: Add actual social media URLs
    ],
  };

  return (
    <html
      lang="en"
      // className={`${dmSerif.variable} ${urbanist.variable} ${poppins.variable} scroll-smooth`}
      className="scroll-smooth"
    >
      <head>
        {/* Preconnect for critical origins */}
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* Geo meta tags */}
        <meta name="geo.region" content="IN-MH" />
        <meta name="geo.placename" content="Nashik" />
        <meta name="geo.position" content="20.0117;73.7862" />
        <meta name="ICBM" content="20.0117, 73.7862" />

        {/* JSON-LD structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-gray-50 font-sans antialiased min-h-screen">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        {/* <FloatingButtons /> */}
        {siteSEO.gaMeasurementId && (
          <GoogleAnalytics gaId={siteSEO.gaMeasurementId} />
        )}
      </body>
    </html>
  );
}
