// app/page.jsx — HOME PAGE
import {
  buildMetadata,
  getBreadcrumbSchema,
  getFAQSchema,
} from "@/utils/seoConfig";
import SeoWrapper from "@/components/SeoWrapper/SeoWrapper";
import {
  aboutData,
  productCategories,
  capabilitiesData,
  clientsData,
  faqs,
} from "@/lib/data";
import Link from "next/link";
import HeroSection from "@/components/home/HeroSection";

export const metadata = buildMetadata("home");
export const dynamic = "force-static";

export default function HomePage() {
  const breadcrumb = getBreadcrumbSchema([{ name: "Home", href: "/" }]);
  const faqSchema = getFAQSchema(faqs.general.slice(0, 4));

  return (
    <SeoWrapper pageUrl="/" schemas={[breadcrumb, faqSchema]}>
      <main className="min-h-screen">
        {/* Hero */}
        <HeroSection />
        <section className="relative bg-gradient-to-br from-[#001a33] via-[#003366] to-[#0077B6] text-white py-24 md:py-32 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-72 h-72 bg-[#00A8E8] rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-20 w-96 h-96 bg-[#0077B6] rounded-full blur-3xl" />
          </div>
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl">
              <p className="text-[#00A8E8] font-semibold text-lg mb-4">
                Proven Science, Trusted Chemistry
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Envichem Speciality Chemicals &amp; Polymers
              </h1>
              <p className="text-xl text-[#d9e6f2] mb-8 leading-relaxed">
                Leading manufacturer of water treatment chemicals, industrial
                polymers, biocides &amp; specialty formulations. Contract
                manufacturing facility at Nashik Ambad MIDC.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/products"
                  className="px-8 py-4 bg-[#00A8E8] hover:bg-[#0096d1] text-white rounded-2xl font-bold transition-all shadow-lg hover:shadow-xl"
                >
                  Explore Products
                </Link>
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-bold transition-all border border-white/20"
                >
                  Get a Quote
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 bg-white border-b">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {aboutData.whoWeAre.highlights.map((stat, i) => (
                <div key={i} className="text-center">
                  <p className="text-3xl md:text-4xl font-bold text-[#0077B6]">
                    {stat.value}
                  </p>
                  <p className="text-gray-600 mt-1">{stat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Preview */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#001a33] mb-4">
                About Envichem
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                {aboutData.whoWeAre.paragraphs[0]}
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mt-4">
                {aboutData.whoWeAre.paragraphs[4]}
              </p>
            </div>
            <div className="text-center">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-[#0077B6] font-semibold hover:underline"
              >
                Learn More About Us →
              </Link>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#001a33] mb-4">
                Our Products
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Comprehensive range of specialty chemicals for water treatment,
                industrial processes, and sustainable chemistry solutions.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {productCategories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/products/${cat.slug}`}
                  className="group p-6 bg-gray-50 hover:bg-[#e0f7ff] rounded-2xl transition-all hover:shadow-lg border border-transparent hover:border-[#0077B6]/20"
                >
                  <h3 className="text-lg font-bold text-[#001a33] group-hover:text-[#0077B6] mb-2">
                    {cat.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {cat.shortDescription}
                  </p>
                  <span className="inline-block mt-4 text-[#0077B6] text-sm font-semibold group-hover:translate-x-1 transition-transform">
                    View Products →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Strengths */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-[#001a33] to-[#003366] text-white">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Why Choose Envichem
              </h2>
              <p className="text-[#d9e6f2] text-lg max-w-2xl mx-auto">
                Our strengths set us apart in the specialty chemicals industry.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {capabilitiesData.strengths.slice(0, 6).map((s, i) => (
                <div
                  key={i}
                  className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all"
                >
                  <h3 className="text-xl font-bold text-[#00A8E8] mb-3">
                    {s.title}
                  </h3>
                  <p className="text-[#d9e6f2] text-sm leading-relaxed line-clamp-3">
                    {s.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link
                href="/capabilities"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#00A8E8] hover:bg-[#0096d1] rounded-2xl font-bold transition-all"
              >
                Explore Our Capabilities →
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-20 bg-[#0077B6] text-white text-center">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Optimize Your Water Treatment?
            </h2>
            <p className="text-xl text-[#d9e6f2] mb-8 max-w-2xl mx-auto">
              Get in touch with our technical team for customized chemical
              solutions.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 bg-white text-[#0077B6] rounded-2xl font-bold hover:bg-gray-100 transition-all"
              >
                Contact Us
              </Link>
              <Link
                href="/products"
                className="px-8 py-4 bg-white/10 border border-white/30 rounded-2xl font-bold hover:bg-white/20 transition-all"
              >
                Browse Products
              </Link>
            </div>
          </div>
        </section>
      </main>
    </SeoWrapper>
  );
}
