// components/Footer/Footer.js
"use client";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
  ArrowRight,
  Download,
  FlaskConical,
  Droplets,
  Flame,
  Shield,
  Beaker,
  Layers,
} from "lucide-react";
import { siteSEO } from "@/utils/seoConfig";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "About Us", href: "/about" },
    { name: "Capabilities", href: "/capabilities" },
    { name: "Products", href: "/products" },
    { name: "Our Clients", href: "/clients" },
    { name: "Contact", href: "/contact" },
    { name: "Blog", href: "/blog" },
  ];

  const productCategories = [
    { name: "Polymers", href: "/products/polymers" },
    { name: "Biocides", href: "/products/biocides" },
    {
      name: "Cooling Water Treatment",
      href: "/products/cooling-water-treatment",
    },
    {
      name: "Boiler Water Treatment",
      href: "/products/boiler-water-treatment",
    },
    { name: "RO Treatment", href: "/products/reverse-osmosis-treatment" },
    {
      name: "Effluent Water Treatment",
      href: "/products/effluent-water-treatment",
    },
  ];

  const moreProducts = [
    { name: "Descalent", href: "/products/descalent" },
    {
      name: "Antifoamers & Defoamers",
      href: "/products/antifoamers-and-defoamers",
    },
    {
      name: "Sugar Process Chemicals",
      href: "/products/sugar-process-chemicals",
    },
    {
      name: "Boiler Fireside Treatment",
      href: "/products/boiler-fireside-treatment",
    },
  ];

  const handleDownloadBrochure = () => {
    const brochureUrl = "/brochure.pdf";
    const link = document.createElement("a");
    link.href = brochureUrl;
    link.download = "Envichem-Brochure.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <footer className="bg-gradient-to-r from-[#001a33] via-[#003366] to-[#0077B6] text-white pt-16 pb-8">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Main Footer Grid ────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* ── Company Info ───────────────────────────────────────────── */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative h-14 w-36">
                {/* TODO: Replace with actual Envichem logo */}
                <Image
                  src="/logo.png"
                  alt="Envichem Logo"
                  fill
                  className="object-contain brightness-0 invert"
                  sizes="144px"
                  loading="lazy"
                  style={{ objectFit: "contain" }}
                />
              </div>
            </div>

            <p className="text-sm italic text-[#00A8E8] font-medium mb-2">
              {siteSEO.tagline}
            </p>

            <p className="text-[#d9e6f2] text-sm leading-relaxed">
              Leading manufacturer of specialty chemicals & polymers for water
              treatment, industrial processes, and sustainable chemistry
              solutions. Contract manufacturing facility available at Nashik
              Ambad MIDC.
            </p>

            {/* Contact Details */}
            <div className="space-y-3 pt-2">
              <a
                href={`tel:${siteSEO.phone}`}
                className="flex items-center gap-3 text-[#d9e6f2] hover:text-[#00A8E8] transition-colors group"
              >
                <span className="p-2 bg-white/10 rounded-lg group-hover:bg-[#0077B6]/40 shrink-0">
                  <Phone size={16} />
                </span>
                <span>{siteSEO.phone}</span>
              </a>
              <a
                href={`mailto:${siteSEO.email}`}
                className="flex items-center gap-3 text-[#d9e6f2] hover:text-[#00A8E8] transition-colors group"
              >
                <span className="p-2 bg-white/10 rounded-lg group-hover:bg-[#0077B6]/40 shrink-0">
                  <Mail size={16} />
                </span>
                <span>{siteSEO.email}</span>
              </a>
              <div className="flex items-start gap-3 text-[#d9e6f2]">
                <span className="p-2 bg-white/10 rounded-lg shrink-0">
                  <MapPin size={16} />
                </span>
                <span className="text-sm">{siteSEO.address}</span>
              </div>
            </div>
          </div>

          {/* ── Quick Links ────────────────────────────────────────────── */}
          <div>
            <h4 className="text-lg font-bold mb-4 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#00A8E8] rounded-full"></span>
            </h4>
            <ul className="space-y-3 mt-6">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 text-[#d9e6f2] hover:text-[#00A8E8] transition-colors group"
                  >
                    <ArrowRight
                      size={14}
                      className="group-hover:translate-x-1 transition-transform shrink-0"
                    />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* About Sub-pages */}
            <div className="mt-6 pt-4 border-t border-white/10">
              <h5 className="text-sm font-semibold text-[#8cb3d9] mb-3">
                About Us
              </h5>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/about/who-we-are"
                    className="text-sm text-[#d9e6f2] hover:text-[#00A8E8] transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight
                      size={12}
                      className="group-hover:translate-x-1 transition-transform shrink-0"
                    />
                    Who We Are
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about/facility"
                    className="text-sm text-[#d9e6f2] hover:text-[#00A8E8] transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight
                      size={12}
                      className="group-hover:translate-x-1 transition-transform shrink-0"
                    />
                    Facility
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about/research-and-development"
                    className="text-sm text-[#d9e6f2] hover:text-[#00A8E8] transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight
                      size={12}
                      className="group-hover:translate-x-1 transition-transform shrink-0"
                    />
                    Research & Development
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* ── Products ───────────────────────────────────────────────── */}
          <div>
            <h4 className="text-lg font-bold mb-4 relative inline-block">
              Our Products
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#00A8E8] rounded-full"></span>
            </h4>
            <ul className="space-y-3 mt-6">
              {productCategories.map((product, index) => (
                <li key={index}>
                  <Link
                    href={product.href}
                    className="flex items-center gap-2 text-[#d9e6f2] hover:text-[#00A8E8] transition-colors group"
                  >
                    <ArrowRight
                      size={14}
                      className="group-hover:translate-x-1 transition-transform shrink-0"
                    />
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* More Products */}
            <div className="mt-4 pt-3 border-t border-white/10">
              <ul className="space-y-2">
                {moreProducts.map((product, index) => (
                  <li key={index}>
                    <Link
                      href={product.href}
                      className="text-sm text-[#d9e6f2] hover:text-[#00A8E8] transition-colors flex items-center gap-2 group"
                    >
                      <ArrowRight
                        size={12}
                        className="group-hover:translate-x-1 transition-transform shrink-0"
                      />
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/products"
                className="text-[#00A8E8] hover:text-[#e0f7ff] transition-colors text-sm font-semibold flex items-center gap-1 mt-3"
              >
                View All Products (10) <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* ── CTA + Social ───────────────────────────────────────────── */}
          <div>
            <h4 className="text-lg font-bold mb-4 relative inline-block">
              Get In Touch
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#00A8E8] rounded-full"></span>
            </h4>

            <div className="space-y-4 mt-6">
              {/* Key Industries */}
              <div className="p-4 bg-white/5 rounded-xl">
                <h5 className="text-sm font-semibold text-[#00A8E8] mb-2">
                  Industries We Serve
                </h5>
                <p className="text-[#d9e6f2] text-xs leading-relaxed">
                  Water Treatment, Mining, Textile, Pharma, Paper, Sugar,
                  Construction, Agriculture, ETP/STP, Cooling &amp; Boiler
                  Systems
                </p>
              </div>

              {/* Contract Manufacturing */}
              <div className="p-4 bg-[#00A8E8]/10 rounded-xl border border-[#00A8E8]/20">
                <h5 className="text-sm font-semibold text-white mb-1">
                  Contract Manufacturing
                </h5>
                <p className="text-[#d9e6f2] text-xs">
                  Private label & custom formulation facility available at
                  Nashik Ambad MIDC
                </p>
              </div>

              {/* Brochure Download */}
              <button
                onClick={handleDownloadBrochure}
                className="w-full flex items-center justify-center gap-2 p-3 bg-[#0077B6] hover:bg-[#005f8f] text-white rounded-xl font-bold transition-all group"
              >
                <Download
                  size={18}
                  className="group-hover:animate-bounce shrink-0"
                />
                Download Brochure
              </button>

              {/* Social Links */}
              <div className="flex items-center gap-3 pt-2">
                {/* TODO: Replace # with actual social URLs */}
                <a
                  href="#"
                  className="p-2 bg-white/10 hover:bg-[#0077B6] rounded-lg transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href="#"
                  className="p-2 bg-white/10 hover:bg-[#0077B6] rounded-lg transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                >
                  <Twitter size={18} />
                </a>
                <a
                  href="#"
                  className="p-2 bg-white/10 hover:bg-[#0077B6] rounded-lg transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="#"
                  className="p-2 bg-white/10 hover:bg-[#0077B6] rounded-lg transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                >
                  <Youtube size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ── Newsletter ──────────────────────────────────────────────── */}
        <div className="mb-12 p-4 md:p-8 bg-white/5 rounded-2xl backdrop-blur-sm">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-xl font-bold mb-2">
                Stay Updated with Envichem
              </h4>
              <p className="text-[#d9e6f2] text-sm">
                Get latest product updates, technical articles &amp; industry
                insights
              </p>
            </div>
            <div className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-64 px-4 py-3 bg-white/10 border border-white/20 rounded-l-xl text-white placeholder-white/50 focus:outline-none focus:border-[#00A8E8]"
              />
              <button className="px-6 py-3 bg-[#0077B6] hover:bg-[#005f8f] rounded-r-xl font-semibold transition-colors shrink-0">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* ── Bottom Bar ──────────────────────────────────────────────── */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#b3cce6] text-sm">
              &copy; {currentYear} {siteSEO.siteName}. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <Link
                href="/privacy-policy"
                className="text-[#b3cce6] hover:text-[#00A8E8] transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-conditions"
                className="text-[#b3cce6] hover:text-[#00A8E8] transition-colors"
              >
                Terms &amp; Conditions
              </Link>
              <Link
                href="/sitemap.xml"
                className="text-[#b3cce6] hover:text-[#00A8E8] transition-colors"
              >
                Sitemap
              </Link>
            </div>
          </div>
          <p className="text-center text-[#8cb3d9] text-xs mt-4">
            Manufacturing Facility: Nashik Ambad MIDC, Maharashtra | Serving
            India &amp; Asian Region | Proven Science, Trusted Chemistry
          </p>
        </div>
      </div>
    </footer>
  );
}
