// components/common/FloatingButtons.jsx
// ─────────────────────────────────────────────────────────────
// "use client" — animated floating CTAs
//  ✅ Bhumi Industrial branding (Phone + WhatsApp only)
//  ✅ Data pulled from contactData.js
//  ✅ Framer Motion — graceful slide-in
//  ✅ Expand label on hover (desktop), always visible icon (mobile)
//  ✅ rel="noopener noreferrer" on external links
//  ✅ aria-label for screen readers
//
// HOW TO ADD TO LAYOUT:
//   app/layout.jsx  (root layout)
//   import FloatingButtons from "@/components/common/FloatingButtons";
//   ...
//   <body>
//     <Navbar />
//     {children}
//     <Footer />
//     <FloatingButtons />   ← add here, outside everything else
//   </body>
// ─────────────────────────────────────────────────────────────
"use client";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { CONTACT, getWhatsappHref } from "@/";

export default function FloatingButtons() {
  const primaryPhone = CONTACT.phones[0];

  const buttons = [
    {
      id: "phone",
      icon: <Phone size={20} />,
      label: "Call Now",
      href: `tel:${primaryPhone.tel}`,
      bgColor: "bg-[#f97316]",
      hoverColor: "hover:bg-[#ea580c]",
      target: "_self",
      rel: "",
      aria: `Call Bhumi Industrial: ${primaryPhone.display}`,
    },
    {
      id: "whatsapp",
      icon: <FaWhatsapp size={24} />,
      label: "WhatsApp",
      href: getWhatsappHref(),
      bgColor: "bg-[#25D366]",
      hoverColor: "hover:bg-[#20ba5a]",
      target: "_blank",
      rel: "noopener noreferrer",
      aria: "Chat with Bhumi Industrial on WhatsApp",
    },
  ];

  return (
    // bottom-20 on mobile to clear mobile browser navigation bar
    // bottom-8 on desktop
    <div
      className="fixed bottom-20 sm:bottom-8 right-4 sm:right-6 z-50"
      aria-label="Quick contact options"
    >
      <div className="flex flex-col items-end gap-3">
        {buttons.map((btn, index) => (
          <motion.a
            key={btn.id}
            href={btn.href}
            target={btn.target}
            rel={btn.rel}
            aria-label={btn.aria}
            // Staggered slide-in from right
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: index * 0.12,
              type: "spring",
              stiffness: 220,
              damping: 18,
            }}
            whileHover={{ scale: 1.08, y: -4 }}
            whileTap={{ scale: 0.94 }}
            className="relative group"
          >
            <div
              className={`
                flex items-center gap-0 group-hover:gap-2
                px-3 py-3 group-hover:px-4
                text-white rounded-full shadow-xl hover:shadow-2xl
                transition-all duration-300 ease-out
                ${btn.bgColor} ${btn.hoverColor}
              `}
            >
              {btn.icon}
              {/* Label slides in on hover */}
              <span className="max-w-0 overflow-hidden group-hover:max-w-[80px] whitespace-nowrap text-sm font-semibold transition-all duration-300">
                {btn.label}
              </span>
            </div>

            {/* Pulse ring on WhatsApp button */}
            {btn.id === "whatsapp" && (
              <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping pointer-events-none" />
            )}
          </motion.a>
        ))}
      </div>
    </div>
  );
}
