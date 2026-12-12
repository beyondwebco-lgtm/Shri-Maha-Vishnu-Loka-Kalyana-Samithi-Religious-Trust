import type { Metadata } from "next";
import React from "react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { TRUST_INFO } from "@/data/trust";
import { CONTACT_INFO } from "@/data/contact";

export const metadata: Metadata = {
  title: "గోప్యతా విధానం",
  description:
    "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ వెబ్‌సైట్ గోప్యతా విధానం.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeroBanner
        titleTe="గోప్యతా విధానం"
        subtitleTe={TRUST_INFO.nameTe}
        breadcrumbTe="గోప్యతా విధానం"
      />
      <section className="py-16 bg-ivory">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="temple-card rounded-2xl p-6 sm:p-10 space-y-6 text-brown leading-relaxed">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-maroon mb-2">
                1. సమాచార సేకరణ మరియు వినియోగం
              </h2>
              <p className="text-base text-brown-muted">
                ఈ వెబ్‌సైట్ పూర్తిగా స్టాటిక్ సమాచార వేదికగా రూపొందించబడింది.
                వెబ్‌సైట్‌లో ఎటువంటి వ్యక్తిగత డేటాబేస్ లేదా లాగిన్ వ్యవస్థ లేదు.
                మీరు సంప్రదింపు ఫారం ద్వారా మీ పేరు, మొబైల్ నంబర్ మరియు సందేశాన్ని
                నమోదు చేసినప్పుడు, ఆ వివరాలు మీ బ్రౌజర్ నుండి నేరుగా వాట్సాప్
                ద్వారా ట్రస్ట్ అధికారిక నంబర్‌కు మాత్రమే పంపబడతాయి.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-maroon mb-2">
                2. బాహ్య లింకులు
              </h2>
              <p className="text-base text-brown-muted">
                వెబ్‌సైట్‌లో ఉన్న ఫేస్‌బుక్, ది లీడర్స్ పేజ్, గూగుల్ మ్యాప్స్ మరియు
                వాట్సాప్ లింకులు ఆయా బాహ్య సేవల గోప్యతా నిబంధనలకు లోబడి
                పనిచేస్తాయి.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-maroon mb-2">
                3. ఫోటోలు మరియు వీడియోల గౌరవం
              </h2>
              <p className="text-base text-brown-muted">
                వెబ్‌సైట్‌లో ప్రచురించబడిన అన్ని ఛాయాచిత్రాలు మరియు వీడియోలు సమితి
                నిర్వహించిన అధీకృత ధార్మిక మరియు సామాజిక సేవా కార్యక్రమాల నుండి
                సేకరించబడినవి.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-maroon mb-2">
                4. సంప్రదింపులు
              </h2>
              <p className="text-base text-brown-muted">
                ఈ గోప్యతా విధానానికి సంబంధించి ఏవైనా సందేహాలు ఉంటే{" "}
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="font-semibold text-maroon underline"
                >
                  {CONTACT_INFO.email}
                </a>{" "}
                లేదా {CONTACT_INFO.primaryPhoneDisplay} ద్వారా మమ్మల్ని
                సంప్రదించవచ్చు.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
