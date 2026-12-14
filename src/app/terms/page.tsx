import type { Metadata } from "next";
import React from "react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { TRUST_INFO } from "@/data/trust";
import { CONTACT_INFO } from "@/data/contact";

export const metadata: Metadata = {
  title: "నిబంధనలు మరియు షరతులు",
  description:
    "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ వెబ్‌సైట్ వినియోగ నిబంధనలు మరియు షరతులు.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHeroBanner
        titleTe="నిబంధనలు మరియు షరతులు"
        subtitleTe={TRUST_INFO.nameTe}
        breadcrumbTe="నిబంధనలు మరియు షరతులు"
      />
      <section className="py-16 bg-ivory">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="temple-card rounded-2xl p-6 sm:p-10 space-y-6 text-brown leading-relaxed">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-maroon mb-2">
                1. వెబ్‌సైట్ సమాచారం
              </h2>
              <p className="text-base text-brown-muted">
                ఈ వెబ్‌సైట్‌లోని సమాచారం {TRUST_INFO.nameTe} (రి.నెం:{" "}
                {TRUST_INFO.registrationNumber}) నిర్వహించే ఆధ్యాత్మిక మరియు
                సామాజిక సేవా కార్యక్రమాల గురించి భక్తులు మరియు ప్రజలకు
                తెలియజేయడానికి ఉద్దేశించబడింది.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-maroon mb-2">
                2. విరాళాలు మరియు 80G పన్ను మినహాయింపు
              </h2>
              <p className="text-base text-brown-muted">
                సమితికి అందించే విరాళాలు ఆదాయపు పన్ను చట్టం 1961 సెక్షన్ 80G(5)
                (రిజిస్ట్రేషన్ నెం: {TRUST_INFO.section80GRegNo}) ప్రకారం పన్ను
                మినహాయింపుకు అర్హమైనవి. అలాగే ట్రస్ట్‌కు FCRA (ఫారెన్ కరెన్సీ
                రెగ్యులేషన్ యాక్ట్) ప్రకారం విదేశీ విరాళాలు స్వీకరించడానికి
                అనుమతి కలదు. విరాళాలు అందించే ముందు అధికారిక కార్యాలయం (
                {CONTACT_INFO.primaryPhoneDisplay}) ద్వారా నిర్ధారించుకొని
                అధికారిక రసీదు పొందగలరు.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-maroon mb-2">
                3. కంటెంట్ మరియు కాపీరైట్
              </h2>
              <p className="text-base text-brown-muted">
                వెబ్‌సైట్‌లోని ట్రస్ట్ చిహ్నాలు, ఛాయాచిత్రాలు మరియు పాఠ్య
                వివరాలను అనుమతి లేకుండా వాణిజ్యపరమైన ప్రయోజనాల కోసం వినియోగించరాదు.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
