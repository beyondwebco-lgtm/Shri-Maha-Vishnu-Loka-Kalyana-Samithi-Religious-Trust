"use client";

import React, { useState } from "react";
import { Play, X, Calendar } from "lucide-react";
import { VIDEOS, TrustVideo } from "@/data/videos";

export function VideoGallerySection({ maxItems }: { maxItems?: number }) {
  const [activeVideo, setActiveVideo] = useState<TrustVideo | null>(null);
  const items = maxItems ? VIDEOS.slice(0, maxItems) : VIDEOS;

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((video) => (
          <article
            key={video.id}
            className="temple-card rounded-2xl overflow-hidden flex flex-col transition-all"
          >
            <button
              type="button"
              onClick={() => setActiveVideo(video)}
              aria-label={`వీడియో చూడండి: ${video.titleTe}`}
              className="group relative aspect-video w-full overflow-hidden bg-maroon-deep text-left"
            >
              <img
                src={video.thumbnail}
                alt={video.altTe}
                loading="lazy"
                className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/35 group-hover:bg-black/45 transition-colors flex items-center justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-saffron text-brown shadow-xl border-2 border-ivory group-hover:scale-110 transition-transform">
                  <Play className="h-6 w-6 fill-current ml-0.5" />
                </span>
              </div>
              <span className="absolute top-3 left-3 rounded-full bg-maroon/90 px-3 py-1 text-[11px] font-semibold text-gold-soft border border-gold/40">
                {video.categoryTe}
              </span>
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
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-maroon hover:text-saffron-deep transition-colors self-start"
              >
                <Play className="h-4 w-4" />
                <span>వీడియో ప్లే చేయండి</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Click-to-Play Video Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.titleTe}
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl bg-maroon-deep border border-gold/50 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-gold/25">
              <h3 className="font-serif text-base sm:text-lg font-bold text-gold-soft pr-4">
                {activeVideo.titleTe}
              </h3>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="వీడియో మూసివేయండి"
                className="rounded-full bg-white/10 p-2 text-ivory hover:bg-white/20 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="bg-black">
              <video
                src={activeVideo.videoUrl}
                poster={activeVideo.thumbnail}
                controls
                autoPlay
                playsInline
                className="w-full max-h-[70vh]"
              >
                మీ బ్రౌజర్ వీడియో ప్లేబ్యాక్‌కు మద్దతు ఇవ్వదు.
              </video>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
