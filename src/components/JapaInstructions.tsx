import React from "react";
import { Info } from "lucide-react";
import { MAHALAKSHMI_YAGNAM_DATA } from "@/data/mahalakshmiYagnam";
import { SectionHeader } from "./SacredMotifs";

export function JapaInstructions() {
  return (
    <section className="py-16 sm:py-20 bg-ivory">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          eyebrowTe="ప్రతిరోజూ భక్తులు పాటించాల్సిన క్రమం"
          titleTe={MAHALAKSHMI_YAGNAM_DATA.japaHeadingTe}
          subtitleTe="ప్రతిరోజూ భక్తిశ్రద్ధలతో 108 సార్లు శ్రీ మహాలక్ష్మీ అమ్మవారి మహామంత్రాన్ని జపించండి"
        />

        {/* Golden Mahamantram Banner */}
        <div className="rounded-3xl border-2 border-gold bg-gradient-to-r from-maroon-deep via-maroon to-maroon-deep p-6 sm:p-8 text-center shadow-xl">
          <p className="text-xs sm:text-sm font-semibold text-sandalwood">
            మహామంత్రం (ప్రతిరోజూ 108 సార్లు)
          </p>
          <p className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-gold-soft tracking-wide">
            {MAHALAKSHMI_YAGNAM_DATA.mahamantramTe}
          </p>
        </div>

        {/* 6-step Japa Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {MAHALAKSHMI_YAGNAM_DATA.japaSteps.map((step) => (
            <div
              key={step.stepNumber}
              className="temple-card rounded-2xl p-5 sm:p-6 bg-sandalwood-light/50 border border-gold/40 flex gap-4 items-start"
            >
              <span className="shrink-0 h-10 w-10 rounded-full bg-maroon text-gold-soft font-serif text-lg font-bold flex items-center justify-center border-2 border-gold/70 shadow-sm">
                {step.stepNumber}
              </span>
              <div>
                <h3 className="font-serif text-base sm:text-lg font-bold text-maroon">
                  {step.titleTe}
                </h3>
                <p className="mt-1.5 text-sm sm:text-base text-brown leading-relaxed">
                  {step.descriptionTe}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Traditional Guidelines */}
        <div className="rounded-2xl border border-gold/50 bg-sandalwood-light p-6 sm:p-8 space-y-4">
          <div className="flex items-start gap-3">
            <Info className="h-5 w-5 text-maroon shrink-0 mt-0.5" />
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-maroon">
                {MAHALAKSHMI_YAGNAM_DATA.traditionalGuidelinesHeadingTe}
              </h3>
              <p className="text-xs sm:text-sm text-brown-muted mt-1">
                {MAHALAKSHMI_YAGNAM_DATA.traditionalGuidelinesNoteTe}
              </p>
            </div>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm sm:text-base text-brown">
            {MAHALAKSHMI_YAGNAM_DATA.traditionalGuidelinesTe.map((rule, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 rounded-xl bg-ivory p-3.5 border border-gold/30"
              >
                <span className="mt-1.5 h-2 w-2 rounded-full bg-saffron shrink-0" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
