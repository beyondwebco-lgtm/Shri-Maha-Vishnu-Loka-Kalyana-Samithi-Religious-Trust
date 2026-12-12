"use client";

import React, { useEffect, useState } from "react";
import { Phone, MessageCircle, ArrowUp } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { CONTACT_INFO } from "@/data/contact";

export function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
    "నమస్కారం, శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ గురించి వివరాలు తెలుసుకోవాలని అనుకుంటున్నాను."
  )}`;

  return (
    <div
      className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-30 flex flex-col gap-2.5 sm:gap-3"
      aria-label="త్వరిత సంప్రదింపు బటన్లు"
    >
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="పేజీ పైభాగానికి వెళ్లండి"
            title="పైకి వెళ్లండి"
            className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-ivory text-maroon shadow-lg border-2 border-gold hover:bg-sandalwood active:scale-95 transition-colors"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
      <a
        href={`tel:+${CONTACT_INFO.primaryPhoneDigits}`}
        aria-label="ట్రస్ట్‌కు ఫోన్ చేయండి"
        title={`ఫోన్ చేయండి: ${CONTACT_INFO.primaryPhoneDisplay}`}
        className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-maroon text-ivory shadow-lg border-2 border-gold/80 hover:bg-maroon-deep hover:scale-105 active:scale-95 transition-all"
      >
        <Phone className="h-5 w-5" />
      </a>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="వాట్సాప్ ద్వారా సంప్రదించండి"
        title="వాట్సాప్ ద్వారా సందేశం పంపండి"
        className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-lg border-2 border-white hover:bg-[#15803D] hover:scale-105 active:scale-95 transition-all"
      >
        <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
      </a>
    </div>
  );
}
