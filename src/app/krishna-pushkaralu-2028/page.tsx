import type { Metadata } from "next";
import React from "react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SectionHeader } from "@/components/SacredMotifs";
import { FadeInSection } from "@/components/MotionPrimitives";
import { PushkaramCountdown } from "@/components/PushkaramCountdown";
import {
  PushkaramServicesSection,
  PitruAnnadanamSection,
  YourSupportSection,
} from "@/components/PushkaramServicesSection";
import { AnnadanamCalculator } from "@/components/AnnadanamCalculator";
import { QRDonationCard } from "@/components/QRDonationCard";
import { BankDetailsCard } from "@/components/BankDetailsCard";
import { DonorRegistrationForm } from "@/components/DonorRegistrationForm";
import { PUSHKARAM_2028_DATA } from "@/data/pushkaram2028";

export const metadata: Metadata = {
  title: "2028 కృష్ణా పుష్కర మహోత్సవం",
  description:
    "2028 ఆగస్టు 12 నుండి 23 వరకు ప్రతిపాదిత కృష్ణా పుష్కర మహోత్సవంలో శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ నిర్వహించనున్న మహా అన్నప్రసాద వితరణ, ఉచిత వైద్య శిబిరం మరియు చలివేంద్ర సేవలు.",
  alternates: { canonical: "/krishna-pushkaralu-2028" },
  openGraph: {
    title: "2028 కృష్ణా పుష్కర మహోత్సవం | శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి",
    description:
      "కేవలం ₹80తో ఒక భక్తుడికి అన్నదానం — 2028 కృష్ణా పుష్కర మహా సేవా యజ్ఞం.",
    images: [{ url: "/images/hero/krishna-pushkaram-hero.webp" }],
  },
};

export default function KrishnaPushkaralu2028Page() {
  return (
    <>
      <PageHeroBanner
        titleTe={PUSHKARAM_2028_DATA.titleTe}
        subtitleTe={`${PUSHKARAM_2028_DATA.proposedDatesTe} (ప్రతిపాదిత తేదీలు) • మహా అన్నప్రసాద వితరణ`}
        breadcrumbTe="కృష్ణా పుష్కరాలు 2028"
      />

      {/* Intro Greeting & Krishna River Artwork */}
      <section className="py-16 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <FadeInSection className="lg:col-span-6">
              <div className="temple-card rounded-3xl p-3">
                <img
                  src="/images/hero/krishna-pushkaram-hero.webp"
                  alt="కృష్ణా నది తీరంలో దేవాలయ గోపురాలు, దీపాలు మరియు సూర్యోదయ ఆధ్యాత్మిక దృశ్యం"
                  className="w-full h-auto rounded-2xl object-cover"
                />
              </div>
            </FadeInSection>

            <FadeInSection delay={0.1} className="lg:col-span-6 space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-maroon">
                {PUSHKARAM_2028_DATA.greetingTe}
              </h2>
              {PUSHKARAM_2028_DATA.introParagraphsTe.map((p, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-[17px] text-brown leading-relaxed"
                >
                  {p}
                </p>
              ))}
              <div className="rounded-2xl bg-sandalwood-light border border-gold/50 p-4 text-xs sm:text-sm text-brown-muted">
                {PUSHKARAM_2028_DATA.dateConfirmationNoteTe}
              </div>
            </FadeInSection>
          </div>

          {/* Countdown */}
          <PushkaramCountdown />
        </div>
      </section>

      {/* Proposed 3 Services */}
      <section className="py-16 bg-sandalwood-light/65 border-y border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrowTe="2028 పుష్కర సేవా సంకల్పం"
            titleTe={PUSHKARAM_2028_DATA.servicesHeadingTe}
          />
          <PushkaramServicesSection />
        </div>
      </section>

      {/* Rs. 80 Maha Annadanam Calculator */}
      <section id="annadanam-80" className="py-16 bg-ivory">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrowTe="మహా అన్నదానం – ₹80 విరాళం"
            titleTe="ఒక్క భక్తుడికి అన్నప్రసాదం — కేవలం ₹80"
          />
          <AnnadanamCalculator />
        </div>
      </section>

      {/* Pitru Smarana Section */}
      <section className="py-12 bg-sandalwood-light/50 border-y border-gold/25">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <PitruAnnadanamSection />
        </div>
      </section>

      {/* Bank Details, QR Code & Donor Registration */}
      <section className="py-16 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrowTe="విరాళాల సేకరణ & నమోదు"
            titleTe="విరాళం అందించి మీ వివరాలను తెలియజేయండి"
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <BankDetailsCard />
            </div>
            <div className="lg:col-span-5">
              <QRDonationCard />
            </div>
          </div>
          <div className="max-w-4xl mx-auto">
            <DonorRegistrationForm />
          </div>
        </div>
      </section>

      {/* Your Support Our Responsibility */}
      <section className="py-14 bg-sandalwood-light/60 border-t border-gold/25">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <YourSupportSection />
        </div>
      </section>
    </>
  );
}
