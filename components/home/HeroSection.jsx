"use client";
import React, { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  Phone,
  Droplets,
  Shield,
  Factory,
  FlaskConical,
  ArrowRight,
  Award,
  Users,
  CheckCircle,
  Wind,
  Flame,
  TestTube,
  Atom,
} from "lucide-react";

const HeroSection = () => {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [showFallback, setShowFallback] = useState(false);
  const heroControls = useAnimation();

  const [heroRef, heroInView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  useEffect(() => {
    if (heroInView) {
      heroControls.start("visible");
    }
  }, [heroControls, heroInView]);

  // Set timeout for fallback in case video fails to load
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!videoLoaded) {
        setShowFallback(true);
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [videoLoaded]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  const maskVariants = {
    hidden: { width: 0 },
    visible: {
      width: "100%",
      transition: {
        duration: 1.2,
        ease: [0.19, 1, 0.22, 1],
      },
    },
  };

  const floatingIconVariants = {
    animate: (custom) => ({
      y: [0, -20, 0],
      rotate: [0, custom, 0],
      transition: {
        duration: 6 + custom,
        repeat: Infinity,
        ease: "easeInOut",
        delay: custom * 0.5,
      },
    }),
  };

  const stats = [
    {
      value: "25+",
      label: "Years of Excellence",
      icon: <Award className="w-5 h-5" />,
    },
    {
      value: "500+",
      label: "Happy Clients",
      icon: <Users className="w-5 h-5" />,
    },
    {
      value: "100+",
      label: "Speciality Products",
      icon: <FlaskConical className="w-5 h-5" />,
    },
    {
      value: "50+",
      label: "Industries Served",
      icon: <Factory className="w-5 h-5" />,
    },
  ];

  const features = [
    { icon: <Shield className="w-5 h-5" />, text: "ISO Certified" },
    { icon: <CheckCircle className="w-5 h-5" />, text: "GMP Compliant" },
    { icon: <FlaskConical className="w-5 h-5" />, text: "R&D Innovation" },
  ];

  return (
    <section
      ref={heroRef}
      className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-[#0077B6] to-[#00A8E8]"
    >
      {/* Background Video/Image with Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={heroControls}
        variants={{
          visible: {
            opacity: 1,
            transition: { delay: 0.3, duration: 1.5 },
          },
        }}
        className="absolute inset-0 z-0"
      >
        {/* Video Background - Create this folder and add your video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-20"
          onLoadedData={() => setVideoLoaded(true)}
          onError={() => setShowFallback(true)}
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
          {/* Fallback for browsers that don't support video */}
          Your browser does not support the video tag.
        </video>

        {/* Abstract Pattern Overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M54.627 0l.83.828-1.415 1.415L51.8 0h2.827zM5.373 0l-.83.828L5.96 2.243 8.2 0H5.374zM48.97 0l3.657 3.657-1.414 1.414L46.143 0h2.828zM11.03 0L7.372 3.657 8.787 5.07 13.857 0H11.03zm32.284 0L49.8 6.485 48.384 7.9l-7.9-7.9h2.83zM16.686 0L10.2 6.485 11.616 7.9l7.9-7.9h-2.83zm20.97 0l9.315 9.314-1.414 1.414L34.828 0h2.83zM22.344 0L13.03 9.314l1.414 1.414L25.172 0h-2.83zM32 0l12.142 12.142-1.414 1.414L30 2.828 17.272 15.556 15.858 14.14 28 2l-2-2-4.242 4.242 1.414 1.414L26 3.414 26.586 4 21 9.586 22.414 11 29 4.414 29.586 5 22.586 12 24 13.414 31.414 6 32 6.586 24.586 14 26 15.414 33.414 8 34 8.586 26.586 16 28 17.414 36 9.414 36.586 10 28.586 18 30 19.414 38.414 11 39 11.586 30.586 20 32 21.414 41.414 12 42 12.586 32.586 22 34 23.414 44.828 12.586 46.242 14 34.828 25.414 36.242 26.828 48.07 15 49.485 16.414 37.657 28.243 39.07 29.657 50.9 17.828 52.314 19.242 40.485 31.071 41.9 32.485 53.728 20.657 55.142 22.07 43.314 33.9 44.728 35.314 56.556 23.485 57.97 24.9 46.142 36.728 47.556 38.142 59.384 26.314 60 26.93 60 30 30 60 0 30 0 5.373 0 54.627 0z' fill='%23ffffff' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0077B6]/90 via-[#0077B6]/70 to-transparent" />
      </motion.div>

      {/* Content Container */}
      <motion.div
        initial="hidden"
        animate={heroControls}
        variants={containerVariants}
        className="relative z-10 h-full flex items-center text-white"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            {/* Company Name with Mask Reveal */}
            <div className="overflow-hidden mb-4">
              <motion.div
                variants={maskVariants}
                className="h-1 bg-[#FFC857] mb-4 w-24"
              />
              <motion.h1
                variants={itemVariants}
                className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight"
              >
                <span className="block">Proven Science,</span>
                <span className="block text-[#FFC857]">Trusted Chemistry</span>
              </motion.h1>
            </div>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-white/90 max-w-2xl mb-6 leading-relaxed"
            >
              Envichem Speciality Chemicals delivers innovative water treatment
              solutions and specialty chemicals for industrial excellence across
              India. With 25+ years of expertise, we're your trusted partner in
              chemical innovation.
            </motion.p>

            {/* Features Pills */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-3 mb-8"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  whileHover={{
                    scale: 1.05,
                    backgroundColor: "rgba(255,255,255,0.2)",
                  }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20"
                >
                  <span className="text-[#FFC857]">{feature.icon}</span>
                  <span className="text-sm font-medium">{feature.text}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={containerVariants}
              className="flex flex-wrap gap-4 mb-12"
            >
              <Link href="/products">
                <motion.button
                  variants={itemVariants}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 8px 20px rgba(255, 200, 87, 0.3)",
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-[#FFC857] text-[#0077B6] px-8 py-4 rounded-xl font-bold flex items-center gap-2 shadow-lg group"
                >
                  <span>Explore Products</span>
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </motion.span>
                </motion.button>
              </Link>

              <Link href="/contact">
                <motion.button
                  variants={itemVariants}
                  whileHover={{
                    backgroundColor: "rgba(255,255,255,0.15)",
                    scale: 1.02,
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="border-2 border-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 backdrop-blur-sm group"
                >
                  <Phone className="h-5 w-5 group-hover:rotate-12 transition-transform" />
                  <span>Get a Quote</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              variants={containerVariants}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
                >
                  <div className="flex items-center gap-2 text-[#FFC857] mb-1">
                    {stat.icon}
                    <span className="text-2xl md:text-3xl font-bold">
                      {stat.value}
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-white/80">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scrolling Indicator */}
      <motion.div
        variants={itemVariants}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
        animate={{
          y: [0, 10, 0],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        onClick={() => {
          window.scrollTo({
            top: window.innerHeight,
            behavior: "smooth",
          });
        }}
      >
        <div className="w-6 h-10 border-2 border-[#FFC857] rounded-full flex justify-center">
          <motion.div
            className="w-1 h-2 bg-[#FFC857] rounded-full mt-2"
            animate={{ y: [0, 4, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </motion.div>

      {/* Floating Decorative Icons */}
      <motion.div
        custom={5}
        variants={floatingIconVariants}
        animate="animate"
        className="absolute top-1/4 right-10 text-white/10 hidden lg:block"
      >
        <Droplets size={120} />
      </motion.div>

      <motion.div
        custom={-3}
        variants={floatingIconVariants}
        animate="animate"
        className="absolute bottom-1/3 left-10 text-white/10 hidden lg:block"
      >
        <FlaskConical size={100} />
      </motion.div>

      <motion.div
        custom={4}
        variants={floatingIconVariants}
        animate="animate"
        className="absolute top-2/3 right-20 text-white/10 hidden lg:block"
      >
        <Atom size={80} />
      </motion.div>

      <motion.div
        custom={-2}
        variants={floatingIconVariants}
        animate="animate"
        className="absolute bottom-20 left-1/4 text-white/10 hidden lg:block"
      >
        <Shield size={90} />
      </motion.div>

      {/* Gradient Orbs */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={heroControls}
        variants={{
          visible: {
            scale: 1,
            opacity: 1,
            transition: { delay: 0.8, duration: 1 },
          },
        }}
        className="absolute top-1/4 right-10 w-64 h-64 bg-[#FFC857]/10 rounded-full blur-3xl"
      />
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={heroControls}
        variants={{
          visible: {
            scale: 1,
            opacity: 1,
            transition: { delay: 1, duration: 1 },
          },
        }}
        className="absolute bottom-1/3 left-8 w-96 h-96 bg-[#00A8E8]/10 rounded-full blur-3xl"
      />

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden">
        <svg
          className="relative block w-full h-12 md:h-24"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-white"
          ></path>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
