"use client";

import React from "react";
import { StaggerCard, FadeInSection } from "./MotionPrimitives";
import {
  PUSHKARAM_2028_DATA,
  PITRU_SMARANA_DATA,
  YOUR_SUPPORT_OUR_DUTY_DATA,
} from "@/data/pushkaram2028";
import { CONTACT_INFO } from "@/data/contact";
import { useDonationModal } from "./DonationModalContext";
import { HeartHandshake, Phone, MessageCircle } from "lucide-react";
import { ShankhaChakraDivider } from "./SacredMotifs";

export function PushkaramServicesSection() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PUSHKARAM_2028_DATA.services.map((srv, idx) => (
          <StaggerCard
            key={srv.id}
            index={idx}
            className="temple-card rounded-2xl overflow-hidden flex flex-col"
          >
            <div className="relative h-56 w-full overflow-hidden bg-sandalwood">
              <img
                src={srv.image}
                alt={srv.altTe}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-full bg-maroon/90 px-3 py-1 text-xs font-semibold text-gold-soft border border-gold/45">
                {srv.badgeTe}
              </span>
            </div>
            <div className="p-6 flex-1 space-y-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sandalwood font-serif font-bold text-maroon border border-gold/50 text-sm">
                {srv.numberTe}
              </span>
              <h3 className="font-serif text-xl font-bold text-maroon leading-snug">
                {srv.titleTe}
              </h3>
              <p className="text-sm sm:text-base text-brown-muted leading-relaxed">
                {srv.descriptionTe}
              </p>
            </div>
          </StaggerCard>
        ))}
      </div>

      <FadeInSection className="rounded-2xl bg-sandalwood-light border border-gold/45 p-6 text-center max-w-4xl mx-auto">
        <p className="font-serif text-base sm:text-lg font-semibold text-maroon leading-relaxed">
          {PUSHKARAM_2028_DATA.servicesClosingNoteTe}
        </p>
      </FadeInSection>
    </div>
  );
}

export function PitruAnnadanamSection() {
  return (
    <FadeInSection className="rounded-3xl bg-gradient-to-br from-sandalwood via-sandalwood-light to-ivory border-2 border-gold/50 p-6 sm:p-10 shadow-md">
      <div className="max-w-3xl mx-auto text-center space-y-4">
        <p className="inline-block rounded-full bg-maroon px-4 py-1 text-xs sm:text-sm font-bold text-gold-soft">
          {PITRU_SMARANA_DATA.subheadingTe}
        </p>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-maroon">
          {PITRU_SMARANA_DATA.headingTe}
        </h2>
        <ShankhaChakraDivider />
        <div className="space-y-3 text-base sm:text-[17px] text-brown leading-relaxed">
          {PITRU_SMARANA_DATA.paragraphsTe.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <span className="rounded-full bg-maroon px-5 py-2 font-serif text-base font-bold text-gold-soft border border-gold/50">
            {PITRU_SMARANA_DATA.mantra1Te}
          </span>
          <span className="rounded-full bg-saffron px-5 py-2 font-serif text-base font-bold text-brown border border-gold/60">
            {PITRU_SMARANA_DATA.mantra2Te}
          </span>
        </div>
      </div>
    </FadeInSection>
  );
}

export function YourSupportSection() {
  const { openDonationModal } = useDonationModal();

  const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
    "నమస్కారం స్వామి 🙏 2028 కృష్ణా పుష్కర మహా అన్నప్రసాద వితరణలో సహకారం అందించాలని అనుకుంటున్నాను."
  )}`;

  return (
    <FadeInSection className="rounded-3xl bg-maroon-deep text-ivory p-6 sm:p-10 lg:p-12 border-2 border-gold/60 shadow-xl relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-20 mandala-backdrop"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-4">
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-gold-soft">
          {YOUR_SUPPORT_OUR_DUTY_DATA.headingTe}
        </h2>
        <ShankhaChakraDivider light />

        <div className="space-y-3 text-base sm:text-lg text-sandalwood leading-relaxed">
          {YOUR_SUPPORT_OUR_DUTY_DATA.paragraphsTe.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="pt-3 flex flex-wrap items-center justify-center gap-3 text-sm sm:text-base font-serif font-bold text-saffron">
          {YOUR_SUPPORT_OUR_DUTY_DATA.slogansTe.map((s) => (
            <span
              key={s}
              className="rounded-full bg-white/10 px-4 py-1.5 border border-gold/35"
            >
              {s}
            </span>
          ))}
        </div>

        <div className="pt-4 border-t border-gold/25">
          <p className="text-sm text-sandalwood/90">
            విరాళాలు అందించడానికి సంప్రదించండి:
          </p>
          <p className="font-serif text-lg sm:text-xl font-bold text-gold-soft mt-1">
            శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ట్రస్ట్
          </p>
          <p className="text-base font-bold text-ivory mt-0.5">
            ఫోన్ నంబర్లు: 8309116041, 7799615413
          </p>

          <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => openDonationModal(800)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-saffron to-gold px-7 py-3.5 text-base font-bold text-brown shadow-lg hover:brightness-105 transition-all"
            >
              <HeartHandshake className="h-5 w-5 text-maroon" />
              <span>విరాళం అందించండి</span>
            </button>
            <a
              href={`tel:+${CONTACT_INFO.primaryPhoneDigits}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-gold/70 bg-white/10 px-6 py-3.5 text-base font-bold text-ivory hover:bg-white/20 transition-colors"
            >
              <Phone className="h-4 w-4 text-gold-soft" />
              <span>ఫోన్ చేయండి</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 py-3.5 text-base font-bold text-white hover:bg-[#166534] transition-colors"
            >
              <MessageCircle className="h-5 w-5" />
              <span>వాట్సాప్ ద్వారా సంప్రదించండి</span>
            </a>
          </div>
        </div>
      </div>
    </FadeInSection>
  );
}
