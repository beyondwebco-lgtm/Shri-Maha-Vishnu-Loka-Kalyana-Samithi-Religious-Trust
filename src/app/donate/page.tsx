import type { Metadata } from "next";
import React from "react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SectionHeader } from "@/components/SacredMotifs";
import { DonationSection } from "@/components/DonationSection";
import { AnnadanamCalculator } from "@/components/AnnadanamCalculator";
import { DonorRegistrationForm } from "@/components/DonorRegistrationForm";
import {
  PitruAnnadanamSection,
  YourSupportSection,
} from "@/components/PushkaramServicesSection";

export const metadata: Metadata = {
  title: "విరాళాలు",
  description:
    "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ రిజిస్ట్రేషన్, 80G పన్ను మినహాయింపు, ₹80 అన్నదానం మరియు యూపీఐ విరాళాల వివరాలు.",
  alternates: { canonical: "/donate" },
};

export default function DonatePage() {
  return (
    <>
      <PageHeroBanner
        titleTe="ధర్మ సేవలో భాగస్వాములు కండి"
        subtitleTe="ధార్మిక మరియు మహా అన్నప్రసాద వితరణ కార్యక్రమాలలో మీ వంతు సహకారం అందించండి"
        breadcrumbTe="విరాళాలు"
      />

      <section className="py-16 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <DonationSection />
        </div>
      </section>

      <section className="py-16 bg-sandalwood-light/65 border-y border-gold/25">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrowTe="2028 కృష్ణా పుష్కర మహా అన్నదానం"
            titleTe="కేవలం ₹80తో ఒక భక్తుడికి అన్నదానం"
          />
          <AnnadanamCalculator />
        </div>
      </section>

      <section className="py-14 bg-ivory">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <PitruAnnadanamSection />
        </div>
      </section>

      <section className="py-16 bg-sandalwood-light/60 border-t border-gold/25">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <DonorRegistrationForm />
        </div>
      </section>

      <section className="py-14 bg-ivory">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <YourSupportSection />
        </div>
      </section>
    </>
  );
}
