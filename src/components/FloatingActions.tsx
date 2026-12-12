"use client";

import React from "react";
import { Phone, MessageCircle } from "lucide-react";
import { CONTACT_INFO } from "@/data/contact";

export function FloatingActions() {
  const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
    "నమస్కారం, శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ గురించి వివరాలు తెలుసుకోవాలని అనుకుంటున్నాను."
  )}`;

  return (
    <div
      className="fixed bottom-4 right-4 z-30 flex flex-col gap-3"
      aria-label="త్వరిత సంప్రదింపు బటన్లు"
    >
      <a
        href={`tel:+${CONTACT_INFO.primaryPhoneDigits}`}
        aria-label="ట్రస్ట్‌కు ఫోన్ చేయండి"
        title={`ఫోన్ చేయండి: ${CONTACT_INFO.primaryPhoneDisplay}`}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-maroon text-ivory shadow-lg border-2 border-gold/80 hover:bg-maroon-deep hover:scale-105 transition-transform"
      >
        <Phone className="h-5 w-5" />
      </a>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="వాట్సాప్ ద్వారా సంప్రదించండి"
        title="వాట్సాప్ ద్వారా సందేశం పంపండి"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-lg border-2 border-white hover:bg-[#15803D] hover:scale-105 transition-transform"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}
