import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { Calendar, MapPin, ArrowRight, ExternalLink } from "lucide-react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { StaggerCard } from "@/components/MotionPrimitives";
import { EVENTS } from "@/data/events";

export const metadata: Metadata = {
  title: "కార్యక్రమాలు",
  description:
    "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ నిర్వహించిన తాజా ఆధ్యాత్మిక, ఆలయ ప్రతిష్ఠాపన మరియు సేవా కార్యక్రమాల వివరాలు.",
  alternates: { canonical: "/events" },
};

export default function EventsPage() {
  const sortedEvents = [...EVENTS].sort((a, b) =>
    b.isoDate.localeCompare(a.isoDate)
  );

  return (
    <>
      <PageHeroBanner
        titleTe="మా కార్యక్రమాలు"
        subtitleTe="ధార్మిక ఉత్సవాలు, మహా యాగాలు, ఆలయ ప్రతిష్ఠాపనలు మరియు అన్నదాన సేవా కార్యక్రమాలు"
        breadcrumbTe="కార్యక్రమాలు"
      />

      <section className="py-16 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedEvents.map((ev, idx) => (
              <StaggerCard
                key={ev.id}
                index={idx}
                className="temple-card rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-56 w-full overflow-hidden bg-sandalwood">
                    <img
                      src={ev.image}
                      alt={ev.altTe}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-maroon/90 px-3 py-1 text-xs font-semibold text-gold-soft border border-gold/40">
                      {ev.categoryTe}
                    </span>
                  </div>
                  <div className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-brown-muted mb-2">
                      <span className="inline-flex items-center gap-1 font-semibold text-saffron-deep">
                        <Calendar className="h-3.5 w-3.5" />
                        {ev.dateTe}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-maroon" />
                        {ev.locationTe}
                      </span>
                    </div>
                    <h2 className="font-serif text-lg sm:text-xl font-bold text-maroon leading-snug">
                      {ev.titleTe}
                    </h2>
                    <p className="mt-2.5 text-sm text-brown-muted leading-relaxed">
                      {ev.shortDescriptionTe}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-gold/20 flex items-center justify-between">
                  <Link
                    href={`/events/${ev.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-maroon hover:text-saffron-deep transition-colors"
                  >
                    <span>కార్యక్రమం వివరాలు</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={ev.verification.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-brown-muted hover:text-maroon"
                  >
                    <span>మూలం</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </StaggerCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
