import React from "react";
import { SPIRITUAL_MILESTONE_STATS, TRUST_SERVICE_HIGHLIGHTS } from "@/data/trust";
import { SectionHeader } from "./SacredMotifs";

export function TrustAchievements({ showServices = true }: { showServices?: boolean }) {
  return (
    <section className="py-16 sm:py-20 bg-sandalwood-light/70 border-y border-gold/25">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          eyebrowTe="2013 నుండి ధర్మ సేవలో"
          titleTe="ట్రస్ట్ సేవా ప్రస్థానం"
          subtitleTe="యజ్ఞములు, యాగములు, హోమములు, శ్రీనివాస కళ్యాణములు మరియు నిరంతర మానవ సేవా కార్యక్రమాలు"
        />

        {/* Milestone Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {SPIRITUAL_MILESTONE_STATS.map((stat) => (
            <div
              key={stat.id}
              className="temple-card rounded-2xl p-5 sm:p-7 text-center border border-gold/45 bg-ivory"
            >
              <p className="font-serif text-3xl sm:text-4xl font-bold text-maroon">
                {stat.valueTe}
              </p>
              <p className="mt-2 font-serif text-base sm:text-lg font-bold text-saffron-deep">
                {stat.labelTe}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-brown-muted leading-snug">
                {stat.detailTe}
              </p>
            </div>
          ))}
        </div>

        <p className="text-center text-xs sm:text-sm text-brown-muted">
          ఇప్పటివరకు 405 మంది భక్తులు ఈ విధంగా శ్రీ కృష్ణా పుష్కర కైంకర్యం హుండీ కలశాన్ని స్వీకరించారు (మొత్తం లక్ష్యం: 1008 మంది భక్తులు).
        </p>

        {/* 8 Core Services Showcase */}
        {showServices && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
            {TRUST_SERVICE_HIGHLIGHTS.map((service) => (
              <div
                key={service.id}
                className="group temple-card rounded-2xl overflow-hidden bg-ivory border border-gold/35"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-sandalwood">
                  <img
                    src={service.image}
                    alt={service.altTe}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3.5 sm:p-4 text-center">
                  <h3 className="font-serif text-sm sm:text-base font-bold text-maroon">
                    {service.titleTe}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
