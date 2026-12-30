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
