"use client";

import React, { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { MAHALAKSHMI_YAGNAM_DATA } from "@/data/mahalakshmiYagnam";
import { SectionHeader } from "./SacredMotifs";

export function DevoteesGallery({ showPosters = true }: { showPosters?: boolean }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const allPhotos = showPosters
    ? [
        ...MAHALAKSHMI_YAGNAM_DATA.devoteesGallery,
        ...MAHALAKSHMI_YAGNAM_DATA.posters.map((p) => ({
          id: p.id,
          src: p.src,
          titleTe: p.titleTe,
          altTe: p.altTe,
          categoryTe: "అధికారిక పోస్టర్",
        })),
      ]
    : MAHALAKSHMI_YAGNAM_DATA.devoteesGallery;

  const close = useCallback(() => setSelectedIndex(null), []);
  const prev = useCallback(() => {
    setSelectedIndex((i) =>
      i === null ? null : (i - 1 + allPhotos.length) % allPhotos.length
    );
  }, [allPhotos.length]);
  const next = useCallback(() => {
    setSelectedIndex((i) => (i === null ? null : (i + 1) % allPhotos.length));
  }, [allPhotos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIndex, close, prev, next]);

  const active = selectedIndex !== null ? allPhotos[selectedIndex] : null;

  return (
    <section
      id="devotees-gallery"
      className="py-16 sm:py-20 bg-sandalwood-light/65 border-y border-gold/25"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          eyebrowTe="శ్రీ కృష్ణా పుష్కర కైంకర్యం"
          titleTe="కలశం స్వీకరించిన భక్తులు"
          subtitleTe={MAHALAKSHMI_YAGNAM_DATA.kalashasReceivedStatementTe}
        />

        {/* Remaining Opportunity Highlight Banner */}
        <div className="mx-auto max-w-3xl rounded-2xl border-2 border-gold bg-gradient-to-r from-maroon-deep via-maroon to-maroon-deep px-5 py-5 sm:px-8 sm:py-6 text-center text-ivory shadow-lg space-y-2.5">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm sm:text-base">
            <span className="font-semibold text-sandalwood">
              స్వీకరించిన భక్తులు:{" "}
              <strong className="font-serif text-lg sm:text-xl text-gold-soft">
                {MAHALAKSHMI_YAGNAM_DATA.kalashasReceivedCount}
              </strong>
            </span>
            <span className="text-gold/60 hidden sm:inline">•</span>
            <span className="font-semibold text-sandalwood">
              మొత్తం లక్ష్యం:{" "}
              <strong className="font-serif text-lg sm:text-xl text-gold-soft">
                {MAHALAKSHMI_YAGNAM_DATA.targetDevotees}
              </strong>
            </span>
          </div>
          <p className="font-serif text-lg sm:text-2xl font-bold text-gold-soft leading-snug">
            🙏 ఇంకా{" "}
            <span className="underline decoration-saffron underline-offset-4">
              {MAHALAKSHMI_YAGNAM_DATA.targetDevotees -
                MAHALAKSHMI_YAGNAM_DATA.kalashasReceivedCount}
            </span>{" "}
            మంది భక్తులకు మాత్రమే అవకాశం కలదు!
          </p>
          <div className="pt-1">
            <a
              href="#yagnam-registration"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-saffron via-gold to-saffron-deep px-5 py-2 text-xs sm:text-sm font-bold text-brown shadow hover:brightness-105 transition-all"
            >
              మీ కలశాన్ని ఇప్పుడే నమోదు చేసుకోండి
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {allPhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group text-left temple-card rounded-2xl overflow-hidden bg-ivory border border-gold/35 hover:border-maroon/50 transition-all cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-sandalwood">
                <img
                  src={photo.src}
                  alt={photo.altTe}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-maroon-deep/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory/95 px-3 py-1.5 text-xs font-bold text-maroon shadow">
                    <ZoomIn className="h-3.5 w-3.5" />
                    పూర్తి పరిమాణంలో చూడండి
                  </span>
                </div>
              </div>
              <div className="p-3.5">
                <p className="text-[11px] font-semibold text-saffron-deep">
                  {photo.categoryTe}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-brown leading-snug line-clamp-2">
                  {photo.titleTe}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Fullscreen Lightbox */}
        {active && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={active.titleTe}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 sm:p-6 backdrop-blur-sm"
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="చిత్రాన్ని మూసివేయండి"
              className="absolute top-4 right-4 z-10 rounded-full bg-white/15 p-2.5 text-white hover:bg-maroon transition-colors cursor-pointer"
            >
              <X className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="మునుపటి చిత్రం"
              className="absolute left-2 sm:left-5 z-10 rounded-full bg-white/15 p-2.5 text-white hover:bg-maroon transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <div
              className="max-w-4xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={active.src}
                alt={active.altTe}
                className="max-h-[78vh] w-auto max-w-full rounded-xl object-contain border border-gold/50 shadow-2xl"
              />
              <div className="mt-4 text-center text-ivory max-w-2xl px-4">
                <p className="text-xs font-semibold text-gold-soft">
                  {active.categoryTe} • {(selectedIndex ?? 0) + 1} /{" "}
                  {allPhotos.length}
                </p>
                <p className="mt-1 text-base sm:text-lg font-semibold leading-snug">
                  {active.titleTe}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="తర్వాతి చిత్రం"
              className="absolute right-2 sm:right-5 z-10 rounded-full bg-white/15 p-2.5 text-white hover:bg-maroon transition-colors cursor-pointer"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
