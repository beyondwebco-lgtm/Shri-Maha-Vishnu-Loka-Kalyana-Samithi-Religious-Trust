"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Play, X, Calendar, Clock } from "lucide-react";
import {
  VIDEOS,
  VIDEO_CATEGORIES,
  TrustVideo,
  VideoCategoryId,
} from "@/data/videos";

export function VideoGallerySection({
  maxItems,
  categories,
  showFilters = true,
}: {
  maxItems?: number;
  categories?: Exclude<VideoCategoryId, "all">[];
  showFilters?: boolean;
}) {
  const [selectedCategory, setSelectedCategory] =
    useState<VideoCategoryId>("all");
  const [activeVideo, setActiveVideo] = useState<TrustVideo | null>(null);

  const scopedVideos = categories
    ? VIDEOS.filter((v) => categories.includes(v.categoryId))
    : VIDEOS;

  const filteredVideos =
    selectedCategory === "all"
      ? scopedVideos
      : scopedVideos.filter((v) => v.categoryId === selectedCategory);

  const items = maxItems ? filteredVideos.slice(0, maxItems) : filteredVideos;

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeVideo]);

  return (
    <div className="space-y-8">
      {/* Category Filters */}
      {showFilters && !categories && (
        <div
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
          role="tablist"
          aria-label="వీడియో వర్గాలు"
        >
          {VIDEO_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-maroon text-ivory shadow-sm border border-gold/70"
                    : "bg-sandalwood-light text-brown border border-gold/30 hover:bg-sandalwood hover:text-maroon"
                }`}
              >
                {cat.labelTe}
              </button>
            );
          })}
        </div>
      )}

      {/* Video Cards Grid */}
      {items.length === 0 ? (
        <p className="text-center text-sm sm:text-base text-brown-muted py-10">
          ఈ వర్గంలో ప్రస్తుతం వీడియోలు అందుబాటులో లేవు.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((video) => (
            <article
              key={video.id}
              className="temple-card rounded-2xl overflow-hidden flex flex-col transition-all bg-ivory border border-gold/35"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(video)}
                aria-label={`${video.titleTe} వీడియో ప్లే చేయండి`}
                className="group relative aspect-video w-full overflow-hidden bg-maroon-deep text-left cursor-pointer"
              >
                <img
                  src={video.thumbnail}
                  alt={video.altTe}
                  loading="lazy"
                  className="h-full w-full object-cover object-top opacity-92 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/35 group-hover:bg-black/45 transition-colors flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-saffron text-brown shadow-xl border-2 border-ivory group-hover:scale-110 transition-transform">
                    <Play className="h-6 w-6 fill-current ml-0.5" />
                  </span>
                </div>
                <span className="absolute top-3 left-3 rounded-full bg-maroon/90 px-3 py-1 text-[11px] font-semibold text-gold-soft border border-gold/40">
                  {video.categoryTe}
                </span>
                {video.durationTe && (
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-0.5 text-[11px] font-semibold text-ivory">
                    <Clock className="h-3 w-3 text-gold-soft" />
                    {video.durationTe}
                  </span>
                )}
              </button>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-brown-muted mb-2">
                    <Calendar className="h-3.5 w-3.5 text-gold-deep" />
                    <span>{video.dateTe}</span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-maroon leading-snug">
                    {video.titleTe}
                  </h3>
                  <p className="mt-2 text-sm text-brown-muted leading-relaxed">
                    {video.descriptionTe}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-maroon hover:text-saffron-deep transition-colors self-start cursor-pointer"
                >
                  <Play className="h-4 w-4" />
                  <span>వీడియో ప్లే చేయండి</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Click-to-Play Responsive Video Modal (loads only when clicked) */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-3 sm:p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.titleTe}
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-3xl rounded-2xl bg-maroon-deep border border-gold/50 overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-gold/25">
                <div className="pr-4">
                  <p className="text-[11px] font-semibold text-saffron">
                    {activeVideo.categoryTe} • {activeVideo.dateTe}
                  </p>
                  <h3 className="font-serif text-base sm:text-lg font-bold text-gold-soft leading-snug">
                    {activeVideo.titleTe}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="వీడియో మూసివేయండి"
                  className="shrink-0 rounded-full bg-white/10 p-2 text-ivory hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="bg-black flex items-center justify-center">
                <video
                  src={activeVideo.videoUrl}
                  poster={activeVideo.thumbnail}
                  controls
                  preload="none"
                  playsInline
                  aria-label={activeVideo.titleTe}
                  className="w-full max-h-[75vh]"
                >
                  మీ బ్రౌజర్ వీడియో ప్లేబ్యాక్‌కు మద్దతు ఇవ్వదు.
                </video>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
