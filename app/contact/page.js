// app/contact/page.jsx — CONTACT PAGE
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  MessageCircle,
  Star,
  Building2,
} from "lucide-react";
import { buildMetadata, getBreadcrumbSchema, siteSEO } from "@/utils/seoConfig";
import SeoWrapper from "@/components/SeoWrapper/SeoWrapper";
import ContactFormClient from "@/components/contact/ContactFormClient";

export const metadata = buildMetadata("contact");
export const dynamic = "force-static";

const contactMethods = [
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 90960 99960",
    sub: "Mon–Fri, 9am–6pm",
    href: "tel:+919096099960",
    color: "bg-[#f97316]",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "Chat on WhatsApp",
    sub: "Quick responses",
    href: "https://wa.me/+919822372070?text=Hi%20Milind%20sir%2C%20I%20need%20industrial%20consulting%20help",
    color: "bg-[#25D366]",
  },
  {
    icon: Mail,
    title: "Email",
    value: "info@bhumiindustrial.com",
    sub: "Reply within 24 hours",
    href: "mailto:info@bhumiindustrial.com",
    color: "bg-[#003366]",
  },
  {
    icon: Building2,
    title: "Head Office",
    value: "Nashik",
    sub: "College Road",
    href: "#nashik-office",
    color: "bg-[#dc2626]",
  },
];

// Office locations data
const officeLocations = [
  {
    id: "nashik",
    city: "Nashik",
    icon: Building2,
    address: [
      "Flat-B2, Parshuram Apartment",
      "Above Woodland, College Road",
      "Nashik — 422101, Maharashtra",
    ],
    mapLink:
      "https://maps.google.com/?q=Parshuram+Apartment+College+Road+Nashik",
    isHeadOffice: true,
  },
  {
    id: "mumbai",
    city: "Mumbai",
    icon: Building2,
    address: [
      "3rd Floor, 351 Icon",
      "Western Express Highway, Andheri (East)",
      "Mumbai — 400069, Maharashtra",
    ],
    mapLink: "https://maps.google.com/?q=351+Icon+Andheri+East+Mumbai",
    isHeadOffice: false,
  },
  {
    id: "nagpur",
    city: "Nagpur",
    icon: Building2,
    address: [
      "Plot No 75, Rajhans Complex",
      "Verma Layout, Ambazari",
      "Nagpur — 440010, Maharashtra",
    ],
    mapLink: "https://maps.google.com/?q=Rajhans+Complex+Ambazari+Nagpur",
    isHeadOffice: false,
  },
];

export default function ContactPage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: "Home", href: "/" },
    { name: "Contact", href: "/contact" },
  ]);

  return (
    <SeoWrapper pageUrl="/contact" schemas={[breadcrumb]}>
      <main>
        {/* ── HERO ─────────────────────────────────────────── */}
        <section className="bg-gradient-to-br from-[#001a33] via-[#002952] to-[#003d66] text-white py-16">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-sm text-white/50 mb-6"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-white">Contact</span>
            </nav>
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">
              Get Free Industrial Consultation
            </h1>
            <p className="text-xl text-[#d9e6f2] max-w-2xl">
              Talk directly to{" "}
              <strong className="text-white">Milind Rajhans (FI-ACC)</strong>{" "}
              for MIDC approvals, project finance, MSME registration, and all
              industrial consulting needs.
            </p>
          </div>
        </section>

        {/* ── CONTACT CARDS ────────────────────────────────── */}
        <section className="py-12 bg-[#fff7ed]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {contactMethods.map((m, i) => (
                <a
                  key={i}
                  href={m.href}
                  target={
                    m.href.startsWith("http") && !m.href.startsWith("#")
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    m.href.startsWith("http") && !m.href.startsWith("#")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  <div
                    className={`${m.color} text-white w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <m.icon className="w-7 h-7" />
                  </div>
                  <p className="font-bold text-gray-900 mb-1">{m.title}</p>
                  <p className="text-sm text-[#ea580c] font-medium mb-1">
                    {m.value}
                  </p>
                  <p className="text-xs text-gray-500">{m.sub}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── FORM + INFO ──────────────────────────────────── */}
        <section className="py-16 bg-white">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-5 gap-12">
              {/* Form (3/5) */}
              <div className="lg:col-span-3">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Send Us a Message
                </h2>
                <p className="text-gray-600 mb-8 text-sm">
                  Fill in your details and we'll call you back within 2 hours
                  during business hours.
                </p>
                <ContactFormClient />
              </div>

              {/* Info sidebar (2/5) */}
              <div className="lg:col-span-2 space-y-6">
                {/* Expert card */}
                <div className="bg-gradient-to-br from-[#001a33] to-[#003366] text-white p-7 rounded-2xl">
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-16 h-16 rounded-full bg-[#f97316] flex items-center justify-center text-2xl font-bold flex-shrink-0">
                      M
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">Milind Rajhans</h3>
                      <p className="text-[#f97316] font-semibold text-sm">
                        FI-ACC
                      </p>
                      <p className="text-white/60 text-xs">
                        Founder, 26+ Years Experience
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className="w-4 h-4 text-[#f97316] fill-[#f97316]"
                      />
                    ))}
                    <span className="text-white/60 text-sm ml-2">
                      500+ clients
                    </span>
                  </div>
                  <p className="text-white/70 text-sm mb-5">
                    Direct consultation with the founder. No juniors, no
                    callbacks — speak directly with the expert who has handled
                    1000+ MIDC projects across Maharashtra.
                  </p>
                  <a
                    href="tel:+919822242170"
                    className="flex items-center justify-center gap-2 w-full py-3 bg-[#f97316] hover:bg-[#ea580c] rounded-xl font-bold transition-colors text-sm"
                  >
                    <Phone className="w-4 h-4" /> Call Now: +91 9822242170
                  </a>
                </div>

                {/* Office hours */}
                <div className="bg-[#fff7ed] p-6 rounded-2xl">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="w-5 h-5 text-[#f97316]" />
                    <h3 className="font-bold text-gray-900">Office Hours</h3>
                  </div>
                  <div className="space-y-2 text-sm">
                    {[
                      ["Mon–Fri", "9:00 AM – 6:00 PM"],
                      ["Saturday", "9:00 AM – 2:00 PM"],
                      ["Sunday", "Closed"],
                    ].map(([d, h], i) => (
                      <div
                        key={i}
                        className="flex justify-between text-gray-700 border-b border-[#ffedd5] pb-2"
                      >
                        <span>{d}</span>
                        <span className="font-medium">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── OFFICE LOCATIONS ─────────────────────────────── */}
        <section id="office-locations" className="py-16 bg-[#fff7ed]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Our Offices
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Visit us at any of our offices across Maharashtra. Each location
                is fully equipped to handle all your industrial consulting
                needs.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {officeLocations.map((office) => (
                <div
                  key={office.id}
                  id={`${office.city.toLowerCase()}-office`}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-6 border-2 border-transparent hover:border-[#f97316]/20"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-[#f97316] text-white flex items-center justify-center flex-shrink-0`}
                    >
                      <office.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-bold text-gray-900">
                          {office.city}
                        </h3>
                        {office.isHeadOffice && (
                          <span className="px-2 py-0.5 bg-[#f97316] text-white text-xs font-semibold rounded-full">
                            Head Office
                          </span>
                        )}
                      </div>
                      <address className="not-italic text-sm text-gray-600 leading-relaxed mb-4">
                        {office.address.map((line, i) => (
                          <span key={i}>
                            {line}
                            {i < office.address.length - 1 && <br />}
                          </span>
                        ))}
                      </address>
                      <a
                        href={office.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[#f97316] text-sm font-medium hover:underline"
                      >
                        Get Directions <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Map Preview Section (Optional) */}
            <div className="mt-12 bg-white rounded-2xl p-6 border border-gray-200">
              <p className="text-sm text-gray-600 text-center">
                <MapPin className="w-4 h-4 inline-block mr-1 text-[#f97316]" />
                All our offices are easily accessible and have dedicated parking
                for clients. Please call ahead to schedule a meeting with our
                experts.
              </p>
            </div>
          </div>
        </section>

        {/* ── SERVICES QUICK LINKS ─────────────────────────── */}
        <section className="py-12 bg-white">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              What Can We Help You With?
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "MIDC NOC",
                "MSME Udyam",
                "Term Loans",
                "DPR/CMA Reports",
                "Project Finance",
                "SARFAESI Deals",
                "MIDC Transfer",
                "Subsidy Compliance",
              ].map((s, i) => (
                <Link
                  key={i}
                  href="/contact"
                  className="px-4 py-2 bg-[#fff7ed] border border-[#ffedd5] text-[#ea580c] rounded-full text-sm font-medium hover:bg-[#f97316] hover:text-white hover:border-[#f97316] transition-all"
                >
                  {s}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </SeoWrapper>
  );
}
