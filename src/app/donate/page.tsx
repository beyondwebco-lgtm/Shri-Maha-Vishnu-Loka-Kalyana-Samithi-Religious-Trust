import type { Metadata } from "next";
import React from "react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { DonationSection } from "@/components/DonationSection";

export const metadata: Metadata = {
  title: "విరాళాలు",
  description:
    "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ రిజిస్ట్రేషన్, పాన్ మరియు ఆదాయపు పన్ను సెక్షన్ 80G పన్ను మినహాయింపు వివరాలు.",
  alternates: { canonical: "/donate" },
};

export default function DonatePage() {
  return (
    <>
      <PageHeroBanner
        titleTe="ధర్మ సేవలో భాగస్వాములు కండి"
        subtitleTe="ధార్మిక మరియు సేవా కార్యక్రమాలలో మీ వంతు సహకారం అందించి, లోక కళ్యాణానికి తోడ్పడండి"
        breadcrumbTe="విరాళాలు"
      />
      <section className="py-16 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <DonationSection />
        </div>
      </section>
    </>
  );
}
