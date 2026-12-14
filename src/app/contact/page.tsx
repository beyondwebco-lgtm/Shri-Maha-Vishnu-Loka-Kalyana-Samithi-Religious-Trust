import type { Metadata } from "next";
import React from "react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SectionHeader } from "@/components/SacredMotifs";
import { ContactSectionBlock } from "@/components/ContactSectionBlock";
import { BankDetailsCard } from "@/components/BankDetailsCard";
import { QRDonationCard } from "@/components/QRDonationCard";

export const metadata: Metadata = {
  title: "సంప్రదించండి",
  description:
    "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ కార్యాలయ చిరునామా, ఫోన్ నంబర్లు, వాట్సాప్, బ్యాంకు ఖాతా వివరాలు మరియు సంప్రదింపు ఫారం.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeroBanner
        titleTe="మమ్మల్ని సంప్రదించండి"
        subtitleTe="బాపులపాడు మండలం, కృష్ణా జిల్లా — ట్రస్ట్ కార్యాలయం మరియు వాట్సాప్ సంప్రదింపు వివరాలు"
        breadcrumbTe="సంప్రదించండి"
      />
      <section className="py-16 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <ContactSectionBlock />

          <div className="space-y-8 pt-6 border-t border-gold/30">
            <SectionHeader
              eyebrowTe="విరాళాల సేకరణ"
              titleTe="మహా అన్నప్రసాద వితరణకు మీ సహకారం అందించండి"
              subtitleTe="ట్రస్ట్ బ్యాంకు ఖాతా మరియు విరాళాల సంప్రదింపు వివరాలు"
            />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">
                <BankDetailsCard />
              </div>
              <div className="lg:col-span-5">
                <QRDonationCard />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
