import type { Metadata } from "next";
import React from "react";
import { Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { StaggerCard } from "@/components/MotionPrimitives";
import { SectionHeader } from "@/components/SacredMotifs";
import { VideoGallerySection } from "@/components/VideoGallerySection";
import { SPIRITUAL_ACTIVITIES } from "@/data/spiritualActivities";

export const metadata: Metadata = {
  title: "ఆధ్యాత్మిక కార్యక్రమాలు",
  description:
    "శ్రీనివాస కల్యాణాలు, మహాసుదర్శన సహిత శ్రీ మహాలక్ష్మి యాగం, ఆలయ జీర్ణోద్ధరణ, జీవధ్వజ ప్రతిష్ఠాపన మరియు టి.టి.డి. ధర్మ ప్రచార కార్యక్రమాలు.",
  alternates: { canonical: "/spiritual-activities" },
};

export default function SpiritualActivitiesPage() {
  return (
    <>
      <PageHeroBanner
        titleTe="మా ఆధ్యాత్మిక కార్యక్రమాలు"
        subtitleTe="సనాతన ధర్మ ప్రచారం, శ్రీనివాస కల్యాణాలు, యజ్ఞయాగాదులు మరియు పురాతన ఆలయాల పునరుద్ధరణ"
        breadcrumbTe="ఆధ్యాత్మిక కార్యక్రమాలు"
      />

      <section className="py-16 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {SPIRITUAL_ACTIVITIES.map((activity, idx) => (
            <StaggerCard
              key={activity.id}
              index={idx}
              className="temple-card rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0"
            >
              <div className="lg:col-span-5 bg-sandalwood">
                <img
                  src={activity.image}
                  alt={activity.altTe}
                  loading="lazy"
                  className="h-full w-full min-h-[260px] max-h-[380px] object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-maroon px-3.5 py-1 text-xs font-semibold text-gold-soft">
                    {activity.categoryTe}
                  </span>
                  {activity.dateTe && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-saffron-deep">
                      <Calendar className="h-3.5 w-3.5" />
                      {activity.dateTe}
                    </span>
                  )}
                  {activity.locationTe && (
                    <span className="inline-flex items-center gap-1 text-xs text-brown-muted">
                      <MapPin className="h-3.5 w-3.5 text-maroon" />
                      {activity.locationTe}
                    </span>
                  )}
                </div>

                <h2 className="font-serif text-xl sm:text-2xl font-bold text-maroon leading-snug">
                  {activity.titleTe}
                </h2>

                <p className="text-base text-brown leading-relaxed">
                  {activity.fullDescriptionTe}
                </p>

                <ul className="space-y-2 pt-1">
                  {activity.highlightsTe.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 text-sm text-brown-muted"
                    >
                      <CheckCircle2 className="h-4 w-4 text-saffron-deep shrink-0 mt-1" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerCard>
          ))}
        </div>
      </section>

      <section className="py-16 bg-sandalwood-light/65 border-t border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrowTe="దృశ్య విశేషాలు"
            titleTe="మా కార్యక్రమాల వీడియోలు"
            subtitleTe="శ్రీనివాస కల్యాణములు, యజ్ఞయాగాదులు మరియు ఆధ్యాత్మిక కార్యక్రమాల వీడియోలు"
          />
          <VideoGallerySection
            categories={["kalyanam", "yagnam-homam", "spiritual"]}
            showFilters={false}
          />
        </div>
      </section>
    </>
  );
}
