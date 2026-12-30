import React from "react";
import { Calendar, Info } from "lucide-react";
import { MAHALAKSHMI_YAGNAM_DATA } from "@/data/mahalakshmiYagnam";
import { SectionHeader } from "./SacredMotifs";

export function YagnamTimeline() {
  return (
    <section className="py-16 sm:py-20 bg-ivory">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          eyebrowTe="ఒక సంవత్సరం నామస్మరణ & పుష్కర సేవలు"
          titleTe="కార్యక్రమ కాలక్రమం"
          subtitleTe="20 అక్టోబర్ 2026 నుండి 2028 కృష్ణా పుష్కర సేవా కార్యక్రమాల వరకు ముఖ్యమైన తేదీలు"
        />

        <div className="relative pl-7 sm:pl-10 border-l-2 border-gold/60 space-y-6">
          {MAHALAKSHMI_YAGNAM_DATA.timeline.map((item) => (
            <div
              key={item.id}
              className="relative temple-card rounded-2xl p-5 sm:p-6 bg-sandalwood-light/40 border border-gold/40"
            >
              <span
                className="absolute -left-[37px] sm:-left-[49px] top-6 h-4 w-4 rounded-full bg-saffron border-4 border-ivory ring-2 ring-gold"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-maroon px-3 py-1 text-xs font-bold text-gold-soft">
                  <Calendar className="h-3.5 w-3.5" />
                  {item.dateTe}
                </span>
                {item.isTentative && (
                  <span className="rounded-full bg-sandalwood px-2.5 py-0.5 text-[11px] font-semibold text-maroon border border-gold/40">
                    నిర్ధారణకు లోబడి
                  </span>
                )}
              </div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-maroon">
                {item.titleTe}
              </h3>
              <p className="mt-1.5 text-sm sm:text-base text-brown leading-relaxed">
                {item.descriptionTe}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-gold/45 bg-sandalwood-light p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-brown">
          <Info className="h-5 w-5 text-maroon shrink-0 mt-0.5" />
          <p>{MAHALAKSHMI_YAGNAM_DATA.dateVerificationNoteTe}</p>
        </div>
      </div>
    </section>
  );
}
