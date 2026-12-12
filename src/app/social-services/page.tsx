import type { Metadata } from "next";
import React from "react";
import { Heart, MapPin, CheckCircle2 } from "lucide-react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { StaggerCard } from "@/components/MotionPrimitives";
import { SOCIAL_SERVICES } from "@/data/socialServices";

export const metadata: Metadata = {
  title: "సేవా కార్యక్రమాలు",
  description:
    "ప్రతి నెల శ్రవణా నక్షత్ర అన్నదానం, ఆదిత్య బధిర పాఠశాలకు విద్యా సహాయం, నిరుపేదలకు నిత్యావసరాలు, వేసవి చలివేంద్రాలు మరియు కోవిడ్-19 సహాయక చర్యలు.",
  alternates: { canonical: "/social-services" },
};

export default function SocialServicesPage() {
  return (
    <>
      <PageHeroBanner
        titleTe="మానవ సేవే మాధవ సేవ"
        subtitleTe="సేవా భావంతో సమాజ శ్రేయస్సు కోసం సమితి నిర్వహిస్తున్న సామాజిక సేవా కార్యక్రమాలు"
        breadcrumbTe="సేవా కార్యక్రమాలు"
      />

      <section className="py-16 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {SOCIAL_SERVICES.map((service, idx) => (
            <StaggerCard
              key={service.id}
              index={idx}
              className="temple-card rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0"
            >
              <div className="lg:col-span-5 bg-sandalwood">
                <img
                  src={service.image}
                  alt={service.altTe}
                  loading="lazy"
                  className="h-full w-full min-h-[260px] max-h-[380px] object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-sandalwood px-3.5 py-1 text-xs font-bold text-maroon border border-gold/40">
                    {service.categoryTe}
                  </span>
                  {service.frequencyOrDateTe && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-saffron-deep">
                      <Heart className="h-3.5 w-3.5" />
                      {service.frequencyOrDateTe}
                    </span>
                  )}
                  {service.locationTe && (
                    <span className="inline-flex items-center gap-1 text-xs text-brown-muted">
                      <MapPin className="h-3.5 w-3.5 text-maroon" />
                      {service.locationTe}
                    </span>
                  )}
                </div>

                <h2 className="font-serif text-xl sm:text-2xl font-bold text-maroon leading-snug">
                  {service.titleTe}
                </h2>

                <p className="text-base text-brown leading-relaxed">
                  {service.fullDescriptionTe}
                </p>

                <ul className="space-y-2 pt-1">
                  {service.highlightsTe.map((h) => (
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
    </>
  );
}
