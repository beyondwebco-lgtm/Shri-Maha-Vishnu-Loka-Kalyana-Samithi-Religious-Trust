import React from "react";
import { MAHALAKSHMI_YAGNAM_DATA } from "@/data/mahalakshmiYagnam";
import { SectionHeader } from "./SacredMotifs";

export function KalashDistribution() {
  return (
    <section
      id="kalash-distribution"
      className="py-16 sm:py-20 bg-sandalwood-light/65 border-y border-gold/25"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          eyebrowTe="ట్రస్ట్ తరఫున అందించేవి"
          titleTe="భక్తులకు అందజేసే పవిత్ర వస్తువులు"
          subtitleTe="మహాయజ్ఞంలో పాల్గొనే ప్రతి భక్తుడికి మరియు భక్తురాలికి జపమాల మరియు హుండీ కలశం అందజేయబడుతుంది"
        />

        {/* Verified Progress Card: 405 / 1008 */}
        <div className="rounded-3xl border-2 border-gold bg-gradient-to-r from-maroon-deep via-maroon to-maroon-deep p-6 sm:p-8 text-ivory shadow-xl max-w-4xl mx-auto text-center space-y-4">
          <div className="flex items-baseline justify-center gap-2 font-serif">
            <span className="text-4xl sm:text-5xl font-bold text-gold-soft">
              {MAHALAKSHMI_YAGNAM_DATA.kalashasReceivedCount}
            </span>
            <span className="text-xl sm:text-2xl text-sandalwood">
              / {MAHALAKSHMI_YAGNAM_DATA.targetDevotees} లక్ష్యం
            </span>
          </div>
          <p className="text-base sm:text-lg font-semibold text-ivory leading-relaxed">
            {MAHALAKSHMI_YAGNAM_DATA.kalashasReceivedStatementTe}
          </p>
          <p className="inline-block rounded-full bg-black/30 border border-gold/50 px-4 py-1.5 font-serif text-sm sm:text-base font-bold text-gold-soft">
            🙏 {MAHALAKSHMI_YAGNAM_DATA.kalashasRemainingStatementTe}
          </p>
          <div
            className="mx-auto max-w-md h-3 rounded-full bg-black/35 overflow-hidden border border-gold/40"
            role="progressbar"
            aria-valuenow={MAHALAKSHMI_YAGNAM_DATA.kalashasReceivedCount}
            aria-valuemin={0}
            aria-valuemax={MAHALAKSHMI_YAGNAM_DATA.targetDevotees}
            aria-label="ఇప్పటివరకు హుండీ కలశం స్వీకరించిన భక్తుల సంఖ్య"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-saffron via-gold to-gold-soft"
              style={{
                width: `${Math.min(
                  100,
                  Math.round(
                    (MAHALAKSHMI_YAGNAM_DATA.kalashasReceivedCount /
                      MAHALAKSHMI_YAGNAM_DATA.targetDevotees) *
                      100
                  )
                )}%`,
              }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {MAHALAKSHMI_YAGNAM_DATA.sacredItems.map((item) => (
            <div
              key={item.id}
              className="temple-card rounded-3xl overflow-hidden bg-ivory border-2 border-gold/45 shadow-md flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-sandalwood">
                <img
                  src={item.image}
                  alt={item.altTe}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-7 space-y-2.5 flex-1">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-maroon">
                  {item.titleTe}
                </h3>
                <p className="text-base text-brown leading-relaxed">
                  {item.descriptionTe}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
