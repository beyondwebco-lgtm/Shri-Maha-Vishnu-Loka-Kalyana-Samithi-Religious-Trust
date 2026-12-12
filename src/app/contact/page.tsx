import type { Metadata } from "next";
import React from "react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { ContactSectionBlock } from "@/components/ContactSectionBlock";

export const metadata: Metadata = {
  title: "సంప్రదించండి",
  description:
    "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ కార్యాలయ చిరునామా, ఫోన్ నంబర్లు, వాట్సాప్ మరియు సంప్రదింపు ఫారం.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeroBanner
        titleTe="మమ్మల్ని సంప్రదించండి"
        subtitleTe="హనుమాన్ జంక్షన్, బాపులపాడు మండలం — ట్రస్ట్ కార్యాలయం మరియు వాట్సాప్ సంప్రదింపు వివరాలు"
        breadcrumbTe="సంప్రదించండి"
      />
      <section className="py-16 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ContactSectionBlock />
        </div>
      </section>
    </>
  );
}
