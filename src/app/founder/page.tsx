import type { Metadata } from "next";
import React from "react";
import { Quote, Award, Sparkles, HeartHandshake } from "lucide-react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { FadeInSection } from "@/components/MotionPrimitives";
import { FOUNDER_DATA } from "@/data/founder";

export const metadata: Metadata = {
  title: "వ్యవస్థాపకులు",
  description:
    "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ వ్యవస్థాపకులు మరియు చైర్మన్ శ్రీ మారేపల్లి శ్రీనివాసాచార్యులు గారి జీవిత విశేషాలు, ఆధ్యాత్మిక మరియు సేవా ప్రస్థానం.",
  alternates: { canonical: "/founder" },
};

export default function FounderPage() {
  return (
    <>
      <PageHeroBanner
        titleTe="మా వ్యవస్థాపకులు"
        subtitleTe="ధర్మ సేవలో ఒక మహోన్నత ప్రయాణం — శ్రీమాన్ మారేపల్లి శ్రీనివాసాచార్యులు"
        breadcrumbTe="వ్యవస్థాపకులు"
      />

      <section className="py-16 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Portraits & Bio-Data Card */}
            <FadeInSection className="lg:col-span-4 space-y-6">
              <div className="temple-card rounded-2xl p-4 text-center">
                <img
                  src={FOUNDER_DATA.primaryImage}
                  alt={FOUNDER_DATA.portraitAltTe}
                  className="w-full h-auto rounded-xl object-cover border border-gold/40"
                />
                <h2 className="mt-4 font-serif text-xl font-bold text-maroon">
                  {FOUNDER_DATA.nameTe}
                </h2>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-saffron-deep">
                  {FOUNDER_DATA.designationTe}
                </p>
              </div>

              <div className="temple-card rounded-2xl p-5 space-y-3 text-sm">
                <h3 className="font-serif text-lg font-bold text-maroon border-b border-gold/30 pb-2">
                  వ్యక్తిగత వివరాలు
                </h3>
                <div>
                  <span className="font-bold text-maroon">జన్మదినం: </span>
                  <span className="text-brown-muted">
                    {FOUNDER_DATA.dateOfBirthTe}
                  </span>
                </div>
                <div>
                  <span className="font-bold text-maroon">జన్మస్థలం: </span>
                  <span className="text-brown-muted">
                    {FOUNDER_DATA.birthPlaceTe}
                  </span>
                </div>
                <div>
                  <span className="font-bold text-maroon">తండ్రి: </span>
                  <span className="text-brown-muted">
                    {FOUNDER_DATA.fatherNameTe}
                  </span>
                </div>
                <div>
                  <span className="font-bold text-maroon">తల్లి: </span>
                  <span className="text-brown-muted">
                    {FOUNDER_DATA.motherNameTe}
                  </span>
                </div>
                <div>
                  <span className="font-bold text-maroon">అనుభవం: </span>
                  <span className="text-brown-muted">
                    {FOUNDER_DATA.experienceTe}
                  </span>
                </div>
              </div>
            </FadeInSection>

            {/* Detailed Biography */}
            <FadeInSection delay={0.1} className="lg:col-span-8 space-y-6">
              <div className="temple-card rounded-2xl p-6 sm:p-8 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-maroon">
                  బాల్యం మరియు వైదిక నేపథ్యం
                </h2>
                {FOUNDER_DATA.backgroundTe.map((p, i) => (
                  <p key={i} className="text-base text-brown leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>

              <div className="temple-card rounded-2xl p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-5 w-5 text-saffron-deep" />
                  <h2 className="font-serif text-2xl font-bold text-maroon">
                    ఆధ్యాత్మిక ప్రయాణం
                  </h2>
                </div>
                {FOUNDER_DATA.spiritualJourneyTe.map((p, i) => (
                  <p key={i} className="text-base text-brown leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>

              <div className="temple-card rounded-2xl p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2.5">
                  <HeartHandshake className="h-5 w-5 text-saffron-deep" />
                  <h2 className="font-serif text-2xl font-bold text-maroon">
                    సామాజిక సేవా ప్రస్థానం
                  </h2>
                </div>
                {FOUNDER_DATA.socialJourneyTe.map((p, i) => (
                  <p key={i} className="text-base text-brown leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>

              <div className="temple-card rounded-2xl p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2.5">
                  <Award className="h-5 w-5 text-saffron-deep" />
                  <h2 className="font-serif text-2xl font-bold text-maroon">
                    బిరుదులు మరియు సత్కారాలు
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {FOUNDER_DATA.titlesTe.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-sandalwood px-4 py-1.5 text-sm font-semibold text-maroon border border-gold/40"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-base text-brown-muted leading-relaxed pt-2">
                  {FOUNDER_DATA.visionTe}
                </p>
              </div>
            </FadeInSection>
          </div>

          {/* Verified Quotes */}
          <div className="space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-maroon text-center">
              వ్యవస్థాపకుల సందేశం
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {FOUNDER_DATA.quotesTe.map((q, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-maroon-deep text-ivory p-6 border border-gold/50 flex flex-col justify-between"
                >
                  <div>
                    <Quote className="h-7 w-7 text-gold-soft mb-3" />
                    <p className="font-serif text-base sm:text-lg leading-relaxed text-ivory">
                      “{q.textTe}”
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-gold/25 text-xs text-gold-soft">
                    {q.contextTe}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
