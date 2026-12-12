"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ExternalLink, Newspaper, ZoomIn, X } from "lucide-react";
import { NEWS_ARTICLES, NewsArticle } from "@/data/news";

export function NewsSection({ maxItems }: { maxItems?: number }) {
  const [previewArticle, setPreviewArticle] = useState<NewsArticle | null>(
    null
  );
  const items = maxItems ? NEWS_ARTICLES.slice(0, maxItems) : NEWS_ARTICLES;

  useEffect(() => {
    if (!previewArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewArticle(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewArticle]);

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((article) => (
          <article
            key={article.id}
            className="temple-card rounded-2xl overflow-hidden flex flex-col justify-between transition-all"
          >
            <div>
              <div className="relative h-56 w-full overflow-hidden bg-sandalwood-light">
                <img
                  src={article.image}
                  alt={article.altTe}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
                {article.isClipping && (
                  <button
                    type="button"
                    onClick={() => setPreviewArticle(article)}
                    aria-label={`వార్తా క్లిప్పింగ్ పెద్దదిగా చూడండి: ${article.headlineTe}`}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-maroon/90 px-3 py-1.5 text-xs font-semibold text-ivory border border-gold/60 shadow hover:bg-maroon-deep transition-colors"
                  >
                    <ZoomIn className="h-3.5 w-3.5 text-gold-soft" />
                    <span>క్లిప్పింగ్ చూడండి</span>
                  </button>
                )}
              </div>

              <div className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-brown-muted mb-2.5">
                  <span className="inline-flex items-center gap-1 font-semibold text-maroon">
                    <Newspaper className="h-3.5 w-3.5 text-gold-deep" />
                    {article.publicationTe}
                  </span>
                  <span>{article.dateTe}</span>
                </div>
                <h3 className="font-serif text-lg font-bold text-maroon leading-snug">
                  {article.headlineTe}
                </h3>
                <p className="mt-2.5 text-sm text-brown-muted leading-relaxed">
                  {article.summaryTe}
                </p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-2 flex flex-wrap items-center gap-3">
              {article.isClipping ? (
                <button
                  type="button"
                  onClick={() => setPreviewArticle(article)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-sandalwood px-4 py-2 text-xs sm:text-sm font-bold text-maroon border border-gold/40 hover:bg-gold/25 transition-colors"
                >
                  <ZoomIn className="h-4 w-4" />
                  <span>పత్రికా క్లిప్పింగ్ చదవండి</span>
                </button>
              ) : (
                <a
                  href={article.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-maroon px-4 py-2 text-xs sm:text-sm font-bold text-ivory border border-gold/50 hover:bg-maroon-deep transition-colors"
                >
                  <span>పూర్తి కథనం చదవండి</span>
                  <ExternalLink className="h-3.5 w-3.5 text-gold-soft" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Readable Newspaper Clipping Lightbox */}
      <AnimatePresence>
        {previewArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-3 sm:p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={previewArticle.headlineTe}
            onClick={() => setPreviewArticle(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-w-3xl w-full rounded-2xl bg-ivory border-2 border-gold/60 overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-maroon text-ivory">
                <div>
                  <p className="text-xs text-gold-soft font-semibold">
                    {previewArticle.publicationTe} • {previewArticle.dateTe}
                  </p>
                  <h3 className="font-serif text-base sm:text-lg font-bold leading-snug">
                    {previewArticle.headlineTe}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewArticle(null)}
                  aria-label="క్లిప్పింగ్ మూసివేయండి"
                  className="rounded-full bg-white/15 p-2 text-ivory hover:bg-white/25 transition-colors shrink-0"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="overflow-auto p-4 bg-sandalwood-light flex justify-center">
                <img
                  src={previewArticle.image}
                  alt={previewArticle.altTe}
                  className="max-w-full h-auto rounded-lg shadow-md"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
