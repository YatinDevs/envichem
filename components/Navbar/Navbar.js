"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  ChevronDown,
  Download,
  MapPin,
  Mail,
  ArrowRight,
  FlaskConical,
  Droplets,
  Flame,
  Shield,
  Factory,
  Microscope,
  Building2,
  Layers,
  Award,
  Users,
  ChevronRight,
  Sparkles,
  Wind,
  Thermometer,
  TestTube,
  Atom,
  MessageCircle,
  Home,
  Info,
  Briefcase,
  Package,
  Users2,
  MailOpen,
} from "lucide-react";

// Company specific data
const companyInfo = {
  phone: "8975935200",
  whatsapp1: "8975935200",
  whatsapp2: "9922661222",
  email: "info@envichem.in",
  headOffice:
    "04, Sai Shree Industrial Estate, Plot No.8, Survey no.82/1, MIDC, Ambad, Nashik",
  factory: "PHASE II, MIDC, DOMBIVALI, DIST. THANE (MH)",
};

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [showNav, setShowNav] = useState(true);
  const closeTimeout = useRef(null);
  const navbarRef = useRef(null);

  // Scroll effects
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Mobile scroll behavior
      if (window.innerWidth < 1024) {
        const currentScrollY = window.scrollY;
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
          // Scrolling down
          setShowNav(false);
        } else {
          // Scrolling up
          setShowNav(true);
        }
        setLastScrollY(currentScrollY);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setActiveDropdown(null);
        setActiveMegaMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMouseEnter = (index, type) => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    if (type === "mega") {
      setActiveMegaMenu(index);
      setActiveDropdown(null);
    } else {
      setActiveDropdown(index);
      setActiveMegaMenu(null);
    }
  };

  const handleMouseLeave = () => {
    closeTimeout.current = setTimeout(() => {
      setActiveDropdown(null);
      setActiveMegaMenu(null);
    }, 200);
  };

  const handleMobileDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
    setActiveMegaMenu(null);
  };

  const quickLinks = [
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
    { label: "Testimonials", href: "/testimonials" },
  ];

  // ============== DATA DEFINITIONS - MUST COME BEFORE navItems ==============

  // About Us sub-items
  const aboutDropdown = [
    {
      name: "Who We Are",
      href: "/about/who-we-are",
      icon: <Building2 size={18} />,
      description: "Our story, mission & values",
    },
    {
      name: "Head Office",
      href: "/about/head-office",
      icon: <Home size={18} />,
      description: "Nashik Ambad MIDC",
    },
    {
      name: "Manufacturing Facility",
      href: "/about/facility",
      icon: <Factory size={18} />,
      description: "Dombivali MIDC, Thane",
    },
    {
      name: "Research & Development",
      href: "/about/research-and-development",
      icon: <Microscope size={18} />,
      description: "Innovation & product customization",
    },
    {
      name: "Quality Assurance",
      href: "/about/quality-assurance",
      icon: <Award size={18} />,
      description: "ISO standards & GMP compliance",
    },
    {
      name: "Our Team",
      href: "/about/team",
      icon: <Users size={18} />,
      description: "Experts in specialty chemicals",
    },
  ];

  // Capabilities/Industries we serve
  const capabilities = [
    {
      name: "Water Treatment",
      href: "/capabilities/water-treatment",
      icon: <Droplets size={20} />,
      description: "Cooling, Boiler, RO, ETP",
    },
    {
      name: "Industrial Processes",
      href: "/capabilities/industrial-processes",
      icon: <Factory size={20} />,
      description: "Manufacturing & Production",
    },
    {
      name: "Contract Manufacturing",
      href: "/capabilities/contract-manufacturing",
      icon: <Building2 size={20} />,
      description: "Custom formulations & private label",
    },
    {
      name: "Technical Support",
      href: "/capabilities/technical-support",
      icon: <Users size={20} />,
      description: "On-site consultation & training",
    },
  ];

  // Product categories
  const productCategories = [
    {
      name: "Polymers",
      href: "/products/polymers",
      icon: <Atom size={20} />,
      description: "PMA, Acrylic Acid, Copolymers",
      subtext: "Scale inhibition & dispersion",
    },
    {
      name: "Biocides",
      href: "/products/biocides",
      icon: <Shield size={20} />,
      description: "BKC, Isothiazoline, SDMDC",
      subtext: "Microbiological control",
    },
    {
      name: "Cooling Water Treatment",
      href: "/products/cooling-water-treatment",
      icon: <Wind size={20} />,
      description: "Antiscalent, Corrosion Inhibitor",
      subtext: "Cooling tower efficiency",
    },
    {
      name: "Boiler Water Treatment",
      href: "/products/boiler-water-treatment",
      icon: <Flame size={20} />,
      description: "Oxygen Scavenger, pH Booster",
      subtext: "Boiler protection & efficiency",
    },
    {
      name: "Boiler Fireside Treatment",
      href: "/products/boiler-fireside-treatment",
      icon: <Thermometer size={20} />,
      description: "High-temperature corrosion control",
      subtext: "Fireside deposit prevention",
    },
    {
      name: "Reverse Osmosis Treatment",
      href: "/products/reverse-osmosis-treatment",
      icon: <Layers size={20} />,
      description: "Antiscalent, Membrane Cleaner",
      subtext: "RO membrane protection",
    },
    {
      name: "Descalent",
      href: "/products/descalent",
      icon: <TestTube size={20} />,
      description: "HCL + Rhodine, Sulphamic based",
      subtext: "Scale removal solutions",
    },
    {
      name: "Effluent Water Treatment",
      href: "/products/effluent-water-treatment",
      icon: <Droplets size={20} />,
      description: "Flocculants, Coagulants",
      subtext: "Waste water management",
    },
    {
      name: "Antifoamers & Defoamers",
      href: "/products/antifoamers-and-defoamers",
      icon: <FlaskConical size={20} />,
      description: "Silicon & Non-Silicon",
      subtext: "Foam control solutions",
    },
    {
      name: "Sugar Process Chemicals",
      href: "/products/sugar-process-chemicals",
      icon: <Factory size={20} />,
      description: "Color removal, Viscosity booster",
      subtext: "Sugar industry optimization",
    },
  ];

  // Split products into two columns for mega menu
  const midPointProducts = Math.ceil(productCategories.length / 2);
  const productsColumn1 = productCategories.slice(0, midPointProducts);
  const productsColumn2 = productCategories.slice(midPointProducts);

  // ============== NAV ITEMS DEFINITION - USES THE ABOVE DATA ==============
  const navItems = [
    { name: "Home", href: "/", type: "link", icon: <Home size={16} /> },
    {
      name: "About Us",
      href: "/about",
      type: "dropdown",
      dropdown: aboutDropdown,
      count: "6",
      icon: <Info size={16} />,
    },
    {
      name: "Capabilities",
      href: "/capabilities",
      type: "mega",
      count: "4",
      columns: [capabilities],
      icon: <Briefcase size={16} />,
    },
    {
      name: "Products",
      href: "/products",
      type: "mega",
      count: "10",
      columns: [productsColumn1, productsColumn2],
      icon: <Package size={16} />,
    },
    {
      name: "Our Clients",
      href: "/clients",
      type: "link",
      icon: <Users2 size={16} />,
    },
    {
      name: "Contact",
      href: "/contact",
      type: "link",
      icon: <MailOpen size={16} />,
    },
  ];

  const handleDownloadBrochure = () => {
    const brochureUrl = "/brochure.pdf";
    const link = document.createElement("a");
    link.href = brochureUrl;
    link.download = "Envichem-Speciality-Chemicals-Brochure.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleWhatsApp = (number) => {
    window.open(`https://wa.me/${number}`, "_blank");
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { y: -10, opacity: 0 },
    show: { y: 0, opacity: 1 },
  };

  return (
    <div ref={navbarRef} className="relative">
      {/* Top Utility Bar */}
      <motion.div
        animate={{
          height: scrolled ? "40px" : "48px",
          opacity: showNav ? 1 : 0.8,
        }}
        transition={{ duration: 0.3 }}
        className={`bg-gradient-to-r from-[#0077B6] via-[#005f8f] to-[#00A8E8] text-white overflow-hidden`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex items-center justify-between h-full">
            {/* Left - Contact Info */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="hidden md:flex items-center gap-4 text-sm"
            >
              <motion.a
                variants={itemVariants}
                href={`tel:${companyInfo.phone}`}
                className="flex items-center gap-1.5 hover:text-[#e0f7ff] transition-colors group"
                whileHover={{ scale: 1.05 }}
              >
                <Phone
                  size={14}
                  className="group-hover:scale-110 transition-transform"
                />
                <span>+91 {companyInfo.phone}</span>
              </motion.a>
              <motion.button
                variants={itemVariants}
                onClick={() => handleWhatsApp(companyInfo.whatsapp1)}
                className="flex items-center gap-1.5 hover:text-[#e0f7ff] transition-colors group"
                whileHover={{ scale: 1.05 }}
              >
                <MessageCircle
                  size={14}
                  className="group-hover:scale-110 transition-transform"
                />
                <span>WhatsApp</span>
              </motion.button>
              <motion.a
                variants={itemVariants}
                href={`mailto:${companyInfo.email}`}
                className="flex items-center gap-1.5 hover:text-[#e0f7ff] transition-colors group"
                whileHover={{ scale: 1.05 }}
              >
                <Mail
                  size={14}
                  className="group-hover:scale-110 transition-transform"
                />
                <span className="hidden lg:inline">{companyInfo.email}</span>
                <span className="lg:hidden">Email</span>
              </motion.a>
            </motion.div>

            {/* Center - Location */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="hidden md:flex items-center gap-4 text-sm"
            >
              <motion.span
                variants={itemVariants}
                className="flex items-center gap-1.5"
              >
                <MapPin size={14} />
                <span className="hidden xl:inline">Nashik | Dombivali</span>
                <span className="xl:hidden">2 Locations</span>
              </motion.span>
            </motion.div>

            {/* Right - Quick Links */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="flex items-center gap-3"
            >
              {quickLinks.map((link, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-[#e0f7ff] transition-colors hidden md:block"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.button
                variants={itemVariants}
                onClick={handleDownloadBrochure}
                className="flex items-center gap-1.5 text-sm hover:text-[#e0f7ff] transition-colors group"
                whileHover={{ scale: 1.05 }}
              >
                <Download size={14} className="group-hover:animate-bounce" />
                <span className="hidden lg:inline">Brochure</span>
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Main Navbar */}
      <motion.nav
        className={`sticky top-0 z-50 bg-white transition-all duration-300 ${
          scrolled
            ? "shadow-[0_10px_30px_-10px_rgba(0,119,182,0.2)]"
            : "shadow-[0_4px_20px_-5px_rgba(0,0,0,0.1)]"
        } ${!showNav && "lg:translate-y-0 -translate-y-full"}`}
        initial={{ padding: "16px 0" }}
        animate={{
          padding: scrolled ? "8px 0" : "16px 0",
        }}
        transition={{ type: "tween", ease: "easeInOut", duration: 0.3 }}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <Link
              href="/"
              className="relative group flex items-center gap-2 flex-shrink-0"
            >
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`transition-all duration-300 flex items-center gap-2 ${
                  scrolled ? "h-12" : "h-16"
                }`}
              >
                <Image
                  src="/logo.png"
                  alt="Envichem Logo"
                  width={scrolled ? 140 : 180}
                  height={scrolled ? 48 : 64}
                  className="h-full w-auto object-contain"
                  priority
                />
              </motion.div>
              <div className="hidden lg:block h-8 w-px bg-gray-200 mx-2"></div>
              <motion.div
                className="hidden lg:block"
                animate={{ opacity: showNav ? 1 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <p className="text-xs font-medium text-[#0077B6]">
                  Proven Science,
                </p>
                <p className="text-xs font-medium text-[#0077B6]">
                  Trusted Chemistry
                </p>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center justify-center flex-1 gap-1 mx-4">
              {navItems.map((item, index) => (
                <div
                  key={index}
                  className="relative flex-shrink-0"
                  onMouseEnter={() => {
                    handleMouseEnter(index, item.type);
                    setHoveredItem(item.name);
                  }}
                  onMouseLeave={() => {
                    handleMouseLeave();
                    setHoveredItem(null);
                  }}
                >
                  {item.type === "mega" ? (
                    <>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`flex items-center gap-1.5 px-4 py-2.5 text-base font-semibold rounded-xl transition-all whitespace-nowrap relative ${
                          activeMegaMenu === index
                            ? "text-[#0077B6] bg-[#e0f7ff]"
                            : "text-gray-700 hover:text-[#0077B6] hover:bg-[#e0f7ff]"
                        }`}
                      >
                        <span className="text-[#0077B6]">{item.icon}</span>
                        <span>{item.name}</span>
                        {item.count && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="ml-1 text-xs bg-[#0077B6] text-white px-2 py-0.5 rounded-full"
                          >
                            {item.count}
                          </motion.span>
                        )}
                        <motion.div
                          animate={{
                            rotate: activeMegaMenu === index ? 180 : 0,
                          }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronDown size={16} />
                        </motion.div>

                        {/* Animated underline */}
                        {hoveredItem === item.name && (
                          <motion.div
                            className="absolute bottom-0 left-0 w-full h-0.5 bg-[#0077B6]"
                            layoutId="navUnderline"
                            initial={{ width: 0 }}
                            animate={{ width: "100%" }}
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 20,
                            }}
                          />
                        )}
                      </motion.button>

                      {/* Mega Menu */}
                      <AnimatePresence>
                        {activeMegaMenu === index && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 25,
                            }}
                            className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-[680px] bg-white rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,119,182,0.3)] border border-[#e0f7ff] py-6 px-5 z-50"
                          >
                            {/* Header */}
                            <motion.div
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.1 }}
                              className="px-3 pb-4 mb-3 border-b border-[#e0f7ff] bg-gradient-to-r from-[#0077B6]/5 to-[#00A8E8]/5 rounded-xl"
                            >
                              <h3 className="text-lg font-bold text-[#0077B6] flex items-center gap-2">
                                <Sparkles size={20} />
                                {item.name === "Products"
                                  ? "Our Product Range"
                                  : "Our Capabilities"}
                              </h3>
                              <p className="text-sm text-gray-600">
                                {item.name === "Products"
                                  ? "Specialty chemicals for every industrial need"
                                  : "Comprehensive solutions for your business"}
                              </p>
                            </motion.div>

                            {/* Grid */}
                            <div className="grid grid-cols-2 gap-3">
                              {item.columns.map((column, colIndex) => (
                                <motion.div
                                  key={colIndex}
                                  className="space-y-1"
                                  initial={{
                                    opacity: 0,
                                    x: colIndex === 0 ? -10 : 10,
                                  }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: 0.2 + colIndex * 0.1 }}
                                >
                                  {column.map((service, serviceIndex) => (
                                    <motion.div
                                      key={serviceIndex}
                                      initial={{ opacity: 0, y: 10 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      transition={{
                                        delay: 0.3 + serviceIndex * 0.05,
                                      }}
                                    >
                                      <Link
                                        href={service.href}
                                        className="flex items-start gap-3 px-3 py-2.5 text-gray-700 hover:text-[#0077B6] hover:bg-[#e0f7ff] rounded-xl transition-all group"
                                        onClick={() => {
                                          setActiveMegaMenu(null);
                                          setActiveDropdown(null);
                                        }}
                                      >
                                        <span className="text-[#0077B6] bg-[#e0f7ff] p-2 rounded-lg group-hover:bg-white group-hover:text-[#0077B6] transition-all">
                                          {service.icon}
                                        </span>
                                        <div className="flex-1">
                                          <div className="font-semibold text-gray-800 group-hover:text-[#0077B6]">
                                            {service.name}
                                          </div>
                                          {service.description && (
                                            <div className="text-xs text-gray-500 mt-0.5">
                                              {service.description}
                                            </div>
                                          )}
                                          {service.subtext && (
                                            <div className="text-xs text-[#0077B6]/70 mt-0.5 font-medium">
                                              {service.subtext}
                                            </div>
                                          )}
                                        </div>
                                        <ChevronRight
                                          size={16}
                                          className="opacity-0 group-hover:opacity-100 transition-all text-[#0077B6]"
                                        />
                                      </Link>
                                    </motion.div>
                                  ))}
                                </motion.div>
                              ))}
                            </div>

                            {/* View All Link */}
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.5 }}
                              className="mt-4 pt-4 border-t border-[#e0f7ff] text-center"
                            >
                              <Link
                                href={item.href}
                                className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-[#0077B6] to-[#00A8E8] text-white rounded-xl font-semibold text-sm hover:shadow-lg transition-all group"
                                onClick={() => {
                                  setActiveMegaMenu(null);
                                  setActiveDropdown(null);
                                }}
                              >
                                <span>Explore All {item.name}</span>
                                <motion.span
                                  animate={{ x: [0, 5, 0] }}
                                  transition={{
                                    repeat: Infinity,
                                    duration: 1.5,
                                  }}
                                >
                                  <ArrowRight size={16} />
                                </motion.span>
                              </Link>
                            </motion.div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : item.type === "dropdown" ? (
                    <>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`flex items-center gap-1.5 px-4 py-2.5 text-base font-semibold rounded-xl transition-all whitespace-nowrap relative ${
                          activeDropdown === index
                            ? "text-[#0077B6] bg-[#e0f7ff]"
                            : "text-gray-700 hover:text-[#0077B6] hover:bg-[#e0f7ff]"
                        }`}
                      >
                        <span className="text-[#0077B6]">{item.icon}</span>
                        <span>{item.name}</span>
                        {item.count && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="ml-1 text-xs bg-[#0077B6] text-white px-2 py-0.5 rounded-full"
                          >
                            {item.count}
                          </motion.span>
                        )}
                        <motion.div
                          animate={{
                            rotate: activeDropdown === index ? 180 : 0,
                          }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronDown size={16} />
                        </motion.div>

                        {/* Animated underline */}
                        {hoveredItem === item.name && (
                          <motion.div
                            className="absolute bottom-0 left-0 w-full h-0.5 bg-[#0077B6]"
                            layoutId="navUnderline"
                            initial={{ width: 0 }}
                            animate={{ width: "100%" }}
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 20,
                            }}
                          />
                        )}
                      </motion.button>

                      <AnimatePresence>
                        {activeDropdown === index && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 25,
                            }}
                            className="absolute top-full left-0 mt-2 w-72 bg-white rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,119,182,0.3)] border border-[#e0f7ff] py-3 z-50"
                          >
                            {/* Dropdown Header */}
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 0.1 }}
                              className="px-4 pb-2 mb-1 border-b border-[#e0f7ff]"
                            >
                              <h4 className="text-sm font-semibold text-[#0077B6]">
                                About Envichem
                              </h4>
                            </motion.div>

                            {item.dropdown.map((subItem, subIndex) => (
                              <motion.div
                                key={subIndex}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 + subIndex * 0.05 }}
                              >
                                <Link
                                  href={subItem.href}
                                  className="flex items-start gap-3 px-4 py-3 text-gray-700 hover:text-[#0077B6] hover:bg-[#e0f7ff] transition-all group"
                                  onClick={() => {
                                    setActiveDropdown(null);
                                    setMobileOpen(false);
                                  }}
                                >
                                  <span className="text-[#0077B6] bg-[#e0f7ff] p-2 rounded-lg group-hover:bg-white group-hover:text-[#0077B6] transition-all">
                                    {subItem.icon}
                                  </span>
                                  <div>
                                    <div className="font-medium text-gray-800 group-hover:text-[#0077B6]">
                                      {subItem.name}
                                    </div>
                                    {subItem.description && (
                                      <div className="text-xs text-gray-500 mt-0.5">
                                        {subItem.description}
                                      </div>
                                    )}
                                  </div>
                                </Link>
                              </motion.div>
                            ))}

                            {/* View All Link */}
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 0.5 }}
                              className="border-t border-[#e0f7ff] mt-2 pt-2"
                            >
                              <Link
                                href={item.href}
                                className="flex items-center justify-between px-4 py-3 text-[#0077B6] hover:text-[#005f8f] font-semibold text-sm hover:bg-[#e0f7ff] transition-all"
                                onClick={() => setActiveDropdown(null)}
                              >
                                <span>About Overview</span>
                                <ArrowRight size={16} />
                              </Link>
                            </motion.div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link href={item.href}>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex items-center gap-1.5 px-4 py-2.5 text-base font-semibold text-gray-700 hover:text-[#0077B6] hover:bg-[#e0f7ff] rounded-xl transition-all whitespace-nowrap relative cursor-pointer"
                      >
                        <span className="text-[#0077B6]">{item.icon}</span>
                        <span>{item.name}</span>

                        {/* Animated underline */}
                        {hoveredItem === item.name && (
                          <motion.div
                            className="absolute bottom-0 left-0 w-full h-0.5 bg-[#0077B6]"
                            layoutId="navUnderline"
                            initial={{ width: 0 }}
                            animate={{ width: "100%" }}
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 20,
                            }}
                          />
                        )}
                      </motion.div>
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleWhatsApp(companyInfo.whatsapp1)}
                className="flex items-center gap-2 px-4 py-2.5 bg-green-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all group whitespace-nowrap"
              >
                <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="hidden xl:inline">WhatsApp</span>
              </motion.button>

              <Link href="/contact">
                <motion.button
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 8px 20px rgba(0, 119, 182, 0.3)",
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#0077B6] via-[#005f8f] to-[#00A8E8] text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all group whitespace-nowrap"
                >
                  <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  <span>Get Quote</span>
                  <motion.span
                    animate={{ x: [0, 3, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.span>
                </motion.button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2.5 rounded-xl hover:bg-[#e0f7ff] hover:text-[#0077B6] transition-all flex-shrink-0"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="w-7 h-7" />
              ) : (
                <Menu className="w-7 h-7" />
              )}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
              onClick={() => setMobileOpen(false)}
            />

            {/* Slide Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", ease: "easeInOut", duration: 0.3 }}
              className="lg:hidden fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 overflow-y-auto"
            >
              <div className="p-6 h-full flex flex-col">
                {/* Mobile Header */}
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="flex items-center justify-between mb-6"
                >
                  <div className="flex items-center gap-2">
                    <Image
                      src="/logo.png"
                      alt="Envichem"
                      width={100}
                      height={40}
                      className="h-10 w-auto object-contain"
                    />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setMobileOpen(false)}
                    className="p-2 hover:bg-[#e0f7ff] rounded-lg transition-colors"
                  >
                    <X className="w-6 h-6 text-[#0077B6]" />
                  </motion.button>
                </motion.div>

                {/* Mobile Contact Bar */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-[#e0f7ff] rounded-xl p-3 mb-6"
                >
                  <div className="flex items-center justify-around">
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      href={`tel:${companyInfo.phone}`}
                      className="flex flex-col items-center"
                    >
                      <Phone size={18} className="text-[#0077B6]" />
                      <span className="text-xs mt-1">Call</span>
                    </motion.a>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      onClick={() => handleWhatsApp(companyInfo.whatsapp1)}
                      className="flex flex-col items-center"
                    >
                      <MessageCircle size={18} className="text-green-600" />
                      <span className="text-xs mt-1">WhatsApp</span>
                    </motion.button>
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      href={`mailto:${companyInfo.email}`}
                      className="flex flex-col items-center"
                    >
                      <Mail size={18} className="text-[#0077B6]" />
                      <span className="text-xs mt-1">Email</span>
                    </motion.a>
                  </div>
                </motion.div>

                {/* Mobile Navigation */}
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="show"
                  className="flex-1 overflow-y-auto hide-scrollbar pb-20"
                >
                  {/* Home */}
                  <motion.div variants={itemVariants}>
                    <Link
                      href="/"
                      className="flex items-center gap-3 p-3 text-gray-800 hover:bg-[#e0f7ff] rounded-xl font-semibold transition-colors mb-1"
                      onClick={() => setMobileOpen(false)}
                    >
                      <Home size={18} className="text-[#0077B6]" />
                      Home
                    </Link>
                  </motion.div>

                  {/* About Dropdown */}
                  <motion.div variants={itemVariants} className="mb-1">
                    <button
                      onClick={() => handleMobileDropdown("about")}
                      className="flex items-center justify-between w-full p-3 text-left text-gray-800 hover:bg-[#e0f7ff] rounded-xl transition-colors"
                    >
                      <span className="font-semibold flex items-center gap-2">
                        <Info size={18} className="text-[#0077B6]" />
                        About Us
                        <span className="text-xs bg-[#0077B6] text-white px-2 py-0.5 rounded-full">
                          6
                        </span>
                      </span>
                      <motion.div
                        animate={{
                          rotate: activeDropdown === "about" ? 180 : 0,
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown size={18} />
                      </motion.div>
                    </button>

                    <AnimatePresence>
                      {activeDropdown === "about" && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 25,
                          }}
                          className="ml-4 mt-1 space-y-1 overflow-hidden"
                        >
                          {aboutDropdown.map((item, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                            >
                              <Link
                                href={item.href}
                                className="flex items-center gap-3 p-3 text-gray-600 hover:text-[#0077B6] hover:bg-[#e0f7ff] rounded-lg transition-colors"
                                onClick={() => setMobileOpen(false)}
                              >
                                <span className="text-[#0077B6]">
                                  {item.icon}
                                </span>
                                <div>
                                  <div className="font-medium">{item.name}</div>
                                  <div className="text-xs text-gray-500">
                                    {item.description}
                                  </div>
                                </div>
                              </Link>
                            </motion.div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Capabilities */}
                  <motion.div variants={itemVariants} className="mb-1">
                    <button
                      onClick={() => handleMobileDropdown("capabilities")}
                      className="flex items-center justify-between w-full p-3 text-left text-gray-800 hover:bg-[#e0f7ff] rounded-xl transition-colors"
                    >
                      <span className="font-semibold flex items-center gap-2">
                        <Briefcase size={18} className="text-[#0077B6]" />
                        Capabilities
                        <span className="text-xs bg-[#0077B6] text-white px-2 py-0.5 rounded-full">
                          4
                        </span>
                      </span>
                      <motion.div
                        animate={{
                          rotate: activeDropdown === "capabilities" ? 180 : 0,
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown size={18} />
                      </motion.div>
                    </button>

                    <AnimatePresence>
                      {activeDropdown === "capabilities" && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 25,
                          }}
                          className="ml-4 mt-1 space-y-1 overflow-hidden"
                        >
                          {capabilities.map((item, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                            >
                              <Link
                                href={item.href}
                                className="flex items-center gap-3 p-3 text-gray-600 hover:text-[#0077B6] hover:bg-[#e0f7ff] rounded-lg transition-colors"
                                onClick={() => setMobileOpen(false)}
                              >
                                <span className="text-[#0077B6]">
                                  {item.icon}
                                </span>
                                <div>
                                  <div className="font-medium">{item.name}</div>
                                  <div className="text-xs text-gray-500">
                                    {item.description}
                                  </div>
                                </div>
                              </Link>
                            </motion.div>
                          ))}
                          <Link
                            href="/capabilities"
                            className="flex items-center gap-2 p-3 text-[#0077B6] font-semibold text-sm"
                            onClick={() => setMobileOpen(false)}
                          >
                            View All Capabilities <ArrowRight size={14} />
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Products Dropdown */}
                  <motion.div variants={itemVariants} className="mb-1">
                    <button
                      onClick={() => handleMobileDropdown("products")}
                      className="flex items-center justify-between w-full p-3 text-left text-gray-800 hover:bg-[#e0f7ff] rounded-xl transition-colors"
                    >
                      <span className="font-semibold flex items-center gap-2">
                        <Package size={18} className="text-[#0077B6]" />
                        Products
                        <span className="text-xs bg-[#0077B6] text-white px-2 py-0.5 rounded-full">
                          10
                        </span>
                      </span>
                      <motion.div
                        animate={{
                          rotate: activeDropdown === "products" ? 180 : 0,
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown size={18} />
                      </motion.div>
                    </button>

                    <AnimatePresence>
                      {activeDropdown === "products" && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 25,
                          }}
                          className="ml-4 mt-1 space-y-1 overflow-hidden max-h-96"
                        >
                          {productCategories.map((product, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.03 }}
                            >
                              <Link
                                href={product.href}
                                className="flex items-center gap-3 p-3 text-gray-600 hover:text-[#0077B6] hover:bg-[#e0f7ff] rounded-lg transition-colors"
                                onClick={() => setMobileOpen(false)}
                              >
                                <span className="text-[#0077B6]">
                                  {product.icon}
                                </span>
                                <div>
                                  <div className="font-medium">
                                    {product.name}
                                  </div>
                                  <div className="text-xs text-gray-500">
                                    {product.description}
                                  </div>
                                </div>
                              </Link>
                            </motion.div>
                          ))}
                          <Link
                            href="/products"
                            className="flex items-center gap-2 p-3 text-[#0077B6] font-semibold text-sm"
                            onClick={() => setMobileOpen(false)}
                          >
                            View All Products <ArrowRight size={14} />
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Our Clients */}
                  <motion.div variants={itemVariants}>
                    <Link
                      href="/clients"
                      className="flex items-center gap-3 p-3 text-gray-800 hover:bg-[#e0f7ff] rounded-xl font-semibold transition-colors mb-1"
                      onClick={() => setMobileOpen(false)}
                    >
                      <Users2 size={18} className="text-[#0077B6]" />
                      Our Clients
                    </Link>
                  </motion.div>

                  {/* Contact */}
                  <motion.div variants={itemVariants}>
                    <Link
                      href="/contact"
                      className="flex items-center gap-3 p-3 text-gray-800 hover:bg-[#e0f7ff] rounded-xl font-semibold transition-colors mb-1"
                      onClick={() => setMobileOpen(false)}
                    >
                      <MailOpen size={18} className="text-[#0077B6]" />
                      Contact
                    </Link>
                  </motion.div>

                  {/* Address Section */}
                  <motion.div
                    variants={itemVariants}
                    className="mt-6 pt-4 border-t border-[#e0f7ff]"
                  >
                    <h3 className="text-sm font-semibold text-[#0077B6] mb-2 px-3">
                      Our Locations
                    </h3>
                    <div className="space-y-3 px-3">
                      <motion.div
                        whileHover={{ x: 5 }}
                        className="flex items-start gap-2 text-xs text-gray-600"
                      >
                        <MapPin
                          size={14}
                          className="text-[#0077B6] mt-0.5 flex-shrink-0"
                        />
                        <span>Head Office: {companyInfo.headOffice}</span>
                      </motion.div>
                      <motion.div
                        whileHover={{ x: 5 }}
                        className="flex items-start gap-2 text-xs text-gray-600"
                      >
                        <Factory
                          size={14}
                          className="text-[#0077B6] mt-0.5 flex-shrink-0"
                        />
                        <span>Factory: {companyInfo.factory}</span>
                      </motion.div>
                    </div>
                  </motion.div>

                  {/* Quick Links */}
                  <motion.div
                    variants={itemVariants}
                    className="mt-4 pt-4 border-t border-[#e0f7ff]"
                  >
                    <h3 className="text-sm font-semibold text-gray-400 uppercase mb-2 px-3">
                      Quick Links
                    </h3>
                    {quickLinks.map((link, index) => (
                      <motion.div key={index} whileHover={{ x: 5 }}>
                        <Link
                          href={link.href}
                          className="block p-3 text-gray-600 hover:bg-[#e0f7ff] rounded-lg transition-colors"
                          onClick={() => setMobileOpen(false)}
                        >
                          {link.label}
                        </Link>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>

                {/* Mobile Action Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="pt-4 border-t border-[#e0f7ff] space-y-2 bg-white"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleWhatsApp(companyInfo.whatsapp1)}
                      className="flex items-center justify-center gap-2 p-3 bg-green-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span className="text-sm">WhatsApp</span>
                    </motion.button>
                    <motion.a
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      href={`tel:${companyInfo.phone}`}
                      className="flex items-center justify-center gap-2 p-3 bg-[#0077B6] text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                    >
                      <Phone className="w-4 h-4" />
                      <span className="text-sm">Call</span>
                    </motion.a>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      handleDownloadBrochure();
                      setMobileOpen(false);
                    }}
                    className="flex items-center justify-center gap-2 w-full p-3 bg-[#e0f7ff] text-[#0077B6] rounded-xl font-bold hover:bg-[#0077B6] hover:text-white transition-all"
                  >
                    <Download className="w-4 h-4" />
                    Download Brochure
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
