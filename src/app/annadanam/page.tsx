import type { Metadata } from "next";
import React from "react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SectionHeader } from "@/components/SacredMotifs";
import { FadeInSection } from "@/components/MotionPrimitives";
import { AnnadanamCalculator } from "@/components/AnnadanamCalculator";
import {
  PitruAnnadanamSection,
  YourSupportSection,
} from "@/components/PushkaramServicesSection";
import { QRDonationCard } from "@/components/QRDonationCard";
import { BankDetailsCard } from "@/components/BankDetailsCard";
import { DonorRegistrationForm } from "@/components/DonorRegistrationForm";

export const metadata: Metadata = {
  title: "మహా అన్నప్రసాద వితరణ",
  description:
    "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ నిర్వహిస్తున్న శ్రవణా నక్షత్ర అన్నదాన సేవ మరియు 2028 కృష్ణా పుష్కర మహా అన్నప్రసాద వితరణ (కేవలం ₹80తో ఒక భక్తుడికి అన్నదానం).",
  alternates: { canonical: "/annadanam" },
};

export default function AnnadanamPage() {
  return (
    <>
      <PageHeroBanner
        titleTe="మహా అన్నప్రసాద వితరణ"
        subtitleTe="అన్నదానం – మహాదానం • అన్నదాత – సుఖీభవ"
        breadcrumbTe="మహా అన్నప్రసాద వితరణ"
      />

      {/* Ongoing Verified Sravana Annadanam Overview */}
      <section className="py-16 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <FadeInSection className="lg:col-span-5">
              <div className="temple-card rounded-3xl p-3">
                <img
                  src="/images/social-services/sravana-annadanam-500.webp"
                  alt="ప్రతి నెల శ్రవణా నక్షత్రం నాడు హనుమాన్ జంక్షన్లో అన్నప్రసాద వితరణ"
                  className="w-full h-auto rounded-2xl object-cover"
                />
              </div>
            </FadeInSection>
            <FadeInSection delay={0.1} className="lg:col-span-7 space-y-4">
              <span className="inline-block rounded-full bg-sandalwood px-4 py-1 text-xs font-bold text-maroon border border-gold/40">
                నిరంతర సేవ & 2028 పుష్కర సంకల్పం
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-maroon">
                ఆకలితో ఉన్నవారికి అన్నం అందించడమే పరమ ధర్మం
              </h2>
              <p className="text-base sm:text-[17px] text-brown leading-relaxed">
                శ్రీ వేంకటేశ్వర స్వామి వారి జన్మ నక్షత్రమైన శ్రవణా నక్షత్రాన్ని
                పురస్కరించుకొని ప్రతి నెల హనుమాన్ జంక్షన్ ఆర్టీసీ బస్టాండ్ వద్ద
                వందలాది మంది భక్తులకు, ప్రయాణికులకు మరియు పేద ప్రజలకు మన ట్రస్టు
                ఆధ్వర్యంలో అన్నప్రసాద వితరణ నిర్వహిస్తున్నాము.
              </p>
              <p className="text-base sm:text-[17px] text-brown leading-relaxed">
                ఇప్పుడు రానున్న 2028 కృష్ణా పుష్కర మహోత్సవం (ఆగస్టు 12–23
                ప్రతిపాదిత తేదీలు) సందర్భంగా మరింత విస్తృతంగా మహా అన్నప్రసాద
                వితరణను నిర్వహించేందుకు సంకల్పించాము.
              </p>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Rs. 80 Calculator */}
      <section className="py-16 bg-sandalwood-light/65 border-y border-gold/25">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrowTe="₹80 సహకార ప్రణాళిక"
            titleTe="మహా అన్నదానం – ₹80 విరాళం"
          />
          <AnnadanamCalculator />
        </div>
      </section>

      {/* Pitru Smarana */}
      <section className="py-14 bg-ivory">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <PitruAnnadanamSection />
        </div>
      </section>

      {/* Bank Details, QR + Donor Form */}
      <section className="py-16 bg-sandalwood-light/60 border-y border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrowTe="విరాళం & నమోదు"
            titleTe="విరాళం అందించి వివరాలు పంపండి"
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

      {/* Your Support */}
      <section className="py-14 bg-ivory">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <YourSupportSection />
        </div>
      </section>
    </>
  );
}
