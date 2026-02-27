// app/sitemap.js
import { siteSEO } from "../utils/seoConfig.js";

const staticPages = [
  "/",
  "/about",
  "/about/who-we-are",
  "/about/facility",
  "/about/research-and-development",
  "/capabilities",
  "/products",
  "/clients",
  "/contact",
  "/blog",
  "/privacy-policy",
  "/terms-conditions",
];

const productCategoryPages = [
  "/products/polymers",
  "/products/biocides",
  "/products/cooling-water-treatment",
  "/products/boiler-water-treatment",
  "/products/boiler-fireside-treatment",
  "/products/reverse-osmosis-treatment",
  "/products/descalent",
  "/products/effluent-water-treatment",
  "/products/antifoamers-and-defoamers",
  "/products/sugar-process-chemicals",
];

// TODO: Add individual product sub-pages as they are built
const productSubPages = [
  // "/products/polymers/poly-200",
  // "/products/polymers/poly-1000",
  // ... add more as needed
];

export default async function sitemap() {
  const baseUrl = siteSEO.baseUrl;
  const currentDate = new Date().toISOString();

  const allPages = [
    // Static / main pages
    ...staticPages.map((url) => ({
      url: `${baseUrl}${url}`,
      lastModified: currentDate,
      changeFrequency: url === "/" ? "daily" : "weekly",
      priority: url === "/" ? 1.0 : 0.8,
    })),

    // Product category pages
    ...productCategoryPages.map((url) => ({
      url: `${baseUrl}${url}`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.85,
    })),

    // Individual product sub-pages
    ...productSubPages.map((url) => ({
      url: `${baseUrl}${url}`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
  ];

  return allPages;
}
