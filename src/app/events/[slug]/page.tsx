import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Calendar,
  MapPin,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { EVENTS } from "@/data/events";
import { TRUST_INFO } from "@/data/trust";

export function generateStaticParams() {
  return EVENTS.map((ev) => ({ slug: ev.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = EVENTS.find((ev) => ev.slug === slug);
  if (!event) {
    return { title: "కార్యక్రమం వివరాలు" };
  }
  return {
    title: event.titleTe,
    description: event.shortDescriptionTe,
    alternates: { canonical: `/events/${event.slug}` },
    openGraph: {
      title: event.titleTe,
      description: event.shortDescriptionTe,
      images: [{ url: event.image, alt: event.altTe }],
    },
  };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = EVENTS.find((ev) => ev.slug === slug);
  if (!event) notFound();

  const eventJsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.titleTe,
    startDate: event.isoDate,
    location: {
      "@type": "Place",
      name: event.locationTe,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Hanuman Junction",
        addressRegion: "Andhra Pradesh",
        addressCountry: "IN",
      },
    },
    organizer: {
      "@type": "Organization",
      name: TRUST_INFO.nameTe,
    },
    description: event.shortDescriptionTe,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />
      <PageHeroBanner
        titleTe={event.titleTe}
        subtitleTe={`${event.categoryTe} • ${event.dateTe}`}
        breadcrumbTe="కార్యక్రమం వివరాలు"
      />

      <section className="py-16 bg-ivory">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="temple-card rounded-2xl overflow-hidden">
            <img
              src={event.image}
              alt={event.altTe}
              className="w-full max-h-[520px] object-cover bg-sandalwood"
            />
            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center gap-4 text-sm text-brown-muted border-b border-gold/25 pb-4">
                <span className="rounded-full bg-maroon px-3.5 py-1 text-xs font-semibold text-gold-soft">
                  {event.categoryTe}
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-saffron-deep">
                  <Calendar className="h-4 w-4" />
                  {event.dateTe}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-maroon" />
                  {event.locationTe}
                </span>
              </div>

              <div className="space-y-4">
                {event.fullDescriptionTe.map((para, i) => (
                  <p
                    key={i}
                    className="text-base sm:text-[17px] text-brown leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
              </div>

              <div className="pt-2">
                <h2 className="font-serif text-lg font-bold text-maroon mb-3">
                  ముఖ్య విశేషాలు
                </h2>
                <ul className="space-y-2">
                  {event.highlightsTe.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm sm:text-base text-brown-muted"
                    >
                      <CheckCircle2 className="h-4 w-4 text-saffron-deep shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-gold/25 flex flex-wrap items-center justify-between gap-4">
                <Link
                  href="/events"
                  className="inline-flex items-center gap-2 text-sm font-bold text-maroon hover:text-saffron-deep transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>అన్ని కార్యక్రమాలకు తిరిగి వెళ్లండి</span>
                </Link>
                <a
                  href={event.verification.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brown-muted hover:text-maroon"
                >
                  <span>మూలం: {event.verification.source}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
