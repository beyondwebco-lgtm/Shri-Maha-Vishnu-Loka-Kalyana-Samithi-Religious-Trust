"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import {
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from "@/data/gallery";

export function GalleryGrid({ maxItems }: { maxItems?: number }) {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredItems =
    selectedCategory === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const displayItems: GalleryItem[] = maxItems
    ? filteredItems.slice(0, maxItems)
    : filteredItems;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + displayItems.length) % displayItems.length
    );
  }, [displayItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % displayItems.length
    );
  }, [displayItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeItem =
    lightboxIndex !== null ? displayItems[lightboxIndex] : null;

  return (
    <div>
      {/* Filter Pills */}
      <div
        className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8"
        role="tablist"
        aria-label="చిత్రమాలిక వర్గాలు"
      >
        {GALLERY_FILTERS.map((filter) => {
          const isSelected = selectedCategory === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                setSelectedCategory(filter.id);
                setLightboxIndex(null);
              }}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                isSelected
                  ? "bg-maroon text-ivory shadow-sm border border-gold/70"
                  : "bg-sandalwood-light text-brown border border-gold/30 hover:bg-sandalwood hover:text-maroon"
              }`}
            >
              {filter.labelTe}
            </button>
          );
        })}
      </div>

      {/* Responsive Masonry Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
        {displayItems.map((item, idx) => (
          <motion.figure
            key={item.id}
            layout
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.35 }}
            className="break-inside-avoid group relative overflow-hidden rounded-2xl temple-card cursor-pointer"
            onClick={() => setLightboxIndex(idx)}
          >
            <div className="relative overflow-hidden bg-sandalwood-light">
              <img
                src={item.image}
                alt={item.altTe}
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-soft mb-1">
                  <ZoomIn className="h-3.5 w-3.5" />
                  {item.categoryLabelTe}
                </span>
                <figcaption className="text-sm font-semibold text-ivory leading-snug">
                  {item.titleTe}
                </figcaption>
                {item.descriptionTe && (
                  <p className="text-xs text-sandalwood/90 mt-1 leading-snug">
                    {item.descriptionTe}
                  </p>
                )}
              </div>
            </div>
            <div className="p-3.5 lg:hidden">
              <span className="text-[11px] font-semibold text-saffron-deep">
                {item.categoryLabelTe}
              </span>
              <p className="text-sm font-semibold text-brown mt-0.5 leading-snug">
                {item.titleTe}
              </p>
              {item.descriptionTe && (
                <p className="text-xs text-brown-muted mt-1 leading-snug">
                  {item.descriptionTe}
                </p>
              )}
            </div>
          </motion.figure>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 sm:p-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.titleTe}
            onClick={closeLightbox}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const diff = touchStartX.current - endX;
              if (Math.abs(diff) > 45) {
                if (diff > 0) showNext();
                else showPrev();
              }
              touchStartX.current = null;
            }}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="చిత్రాన్ని మూసివేయండి"
              className="absolute top-4 right-4 z-10 rounded-full bg-white/15 p-2.5 text-white hover:bg-maroon transition-colors"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="మునుపటి చిత్రం"
              className="absolute left-2 sm:left-5 z-10 rounded-full bg-white/15 p-2.5 text-white hover:bg-maroon transition-colors"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <div
              className="relative max-w-4xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeItem.id}
                  src={activeItem.image}
                  alt={activeItem.altTe}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="max-h-[75vh] w-auto max-w-full rounded-xl object-contain border border-gold/40 shadow-2xl"
                />
              </AnimatePresence>
              <div className="mt-4 text-center text-ivory max-w-2xl px-4">
                <span className="text-xs font-semibold text-gold-soft">
                  {activeItem.categoryLabelTe} •{" "}
                  {(lightboxIndex ?? 0) + 1} / {displayItems.length}
                </span>
                <p className="mt-1 text-base sm:text-lg font-semibold leading-snug">
                  {activeItem.titleTe}
                </p>
                {activeItem.descriptionTe && (
                  <p className="mt-1.5 text-sm text-sandalwood leading-relaxed">
                    {activeItem.descriptionTe}
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="తర్వాతి చిత్రం"
              className="absolute right-2 sm:right-5 z-10 rounded-full bg-white/15 p-2.5 text-white hover:bg-maroon transition-colors"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
