"use client";

import React, { useEffect, useState } from "react";
import { Phone, MessageCircle, ArrowUp, HeartHandshake } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { CONTACT_INFO } from "@/data/contact";
import { useDonationModal } from "./DonationModalContext";

export function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const { openDonationModal } = useDonationModal();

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
    <>
      {/* Desktop / Tablet Floating Corner Controls */}
      <div
        className="hidden md:flex fixed bottom-5 right-5 z-30 flex-col gap-3"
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
              className="flex h-12 w-12 items-center justify-center rounded-full bg-ivory text-maroon shadow-lg border-2 border-gold hover:bg-sandalwood active:scale-95 transition-colors"
            >
              <ArrowUp className="h-5 w-5" />
            </motion.button>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => openDonationModal(80)}
          aria-label="విరాళం అందించండి"
          title="విరాళం అందించండి"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-saffron to-gold text-maroon shadow-lg border-2 border-ivory hover:scale-105 active:scale-95 transition-transform"
        >
          <HeartHandshake className="h-5 w-5" />
        </button>

        <a
          href={`tel:+${CONTACT_INFO.primaryPhoneDigits}`}
          aria-label="ట్రస్ట్‌కు ఫోన్ చేయండి"
          title={`ఫోన్ చేయండి: ${CONTACT_INFO.primaryPhoneDisplay}`}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-maroon text-ivory shadow-lg border-2 border-gold/80 hover:bg-maroon-deep hover:scale-105 active:scale-95 transition-all"
        >
          <Phone className="h-5 w-5" />
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="వాట్సాప్ ద్వారా సంప్రదించండి"
          title="వాట్సాప్ ద్వారా సందేశం పంపండి"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-lg border-2 border-white hover:bg-[#15803D] hover:scale-105 active:scale-95 transition-all"
        >
          <MessageCircle className="h-6 w-6" />
        </a>
      </div>

      {/* Mobile Fixed Bottom Action Bar: ఫోన్ చేయండి | వాట్సాప్ | విరాళం */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-ivory/95 backdrop-blur-md border-t-2 border-gold/60 shadow-[0_-6px_20px_rgba(61,36,21,0.12)] px-2 py-2"
        aria-label="మొబైల్ త్వరిత సేవా బటన్లు"
      >
        <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
          <a
            href={`tel:+${CONTACT_INFO.primaryPhoneDigits}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-maroon py-2.5 px-2 text-xs font-bold text-ivory border border-gold/50 active:scale-95 transition-transform"
          >
            <Phone className="h-4 w-4 text-gold-soft shrink-0" />
            <span className="truncate">ఫోన్ చేయండి</span>
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] py-2.5 px-2 text-xs font-bold text-white active:scale-95 transition-transform"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span className="truncate">వాట్సాప్</span>
          </a>

          <button
            type="button"
            onClick={() => openDonationModal(80)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-saffron to-gold py-2.5 px-2 text-xs font-bold text-brown border border-maroon/25 active:scale-95 transition-transform"
          >
            <HeartHandshake className="h-4 w-4 text-maroon shrink-0" />
            <span className="truncate">విరాళం</span>
          </button>
        </div>
      </div>
    </>
  );
}
