import type { Metadata } from "next";
import React from "react";
import { Award } from "lucide-react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { StaggerCard } from "@/components/MotionPrimitives";
import { ACHIEVEMENTS } from "@/data/achievements";

export const metadata: Metadata = {
  title: "పురస్కారాలు మరియు గుర్తింపులు",
  description:
    "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ మరియు వ్యవస్థాపకులు శ్రీ మారేపల్లి శ్రీనివాసాచార్యులు గారికి లభించిన పురస్కారాలు మరియు వైదిక బిరుదులు.",
  alternates: { canonical: "/achievements" },
};

export default function AchievementsPage() {
  return (
    <>
      <PageHeroBanner
        titleTe="పురస్కారాలు మరియు గుర్తింపులు"
        subtitleTe="ధార్మిక, వైదిక మరియు సామాజిక సేవలకు లభించిన గౌరవ సత్కారాలు మరియు బిరుదులు"
        breadcrumbTe="పురస్కారాలు"
      />

      <section className="py-16 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ACHIEVEMENTS.map((item, idx) => (
              <StaggerCard
                key={item.id}
                index={idx}
                className="temple-card rounded-2xl overflow-hidden flex flex-col"
              >
                {item.image && (
                  <div className="h-56 w-full overflow-hidden bg-sandalwood">
                    <img
                      src={item.image}
                      alt={item.altTe || item.titleTe}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="p-6 flex-1">
                  <div className="flex items-center justify-between text-xs font-semibold mb-2">
                    <span className="inline-flex items-center gap-1.5 text-saffron-deep">
                      <Award className="h-4 w-4" />
                      {item.categoryTe}
                    </span>
                    <span className="text-brown-muted">{item.yearTe}</span>
                  </div>
                  <h2 className="font-serif text-xl font-bold text-maroon leading-snug">
                    {item.titleTe}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-brown-muted leading-relaxed">
                    {item.descriptionTe}
                  </p>
                </div>
              </StaggerCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
