import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ShankhaChakraDivider } from "./SacredMotifs";

export function PageHeroBanner({
  titleTe,
  subtitleTe,
  breadcrumbTe,
}: {
  titleTe: string;
  subtitleTe?: string;
  breadcrumbTe: string;
}) {
  return (
    <section className="relative bg-maroon-deep text-ivory overflow-hidden py-14 sm:py-16">
      <div
        className="pointer-events-none absolute inset-0 opacity-25 mandala-backdrop"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <nav
          aria-label="బ్రెడ్‌క్రంబ్"
          className="flex items-center justify-center gap-1.5 text-xs sm:text-sm text-sandalwood/90 mb-4"
        >
          <Link href="/" className="hover:text-gold-soft transition-colors">
            ముఖపుట
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-gold" />
          <span className="text-gold-soft font-semibold">{breadcrumbTe}</span>
        </nav>

        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-ivory leading-snug">
          {titleTe}
        </h1>
        <ShankhaChakraDivider light className="my-4" />
        {subtitleTe && (
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-sandalwood leading-relaxed">
            {subtitleTe}
          </p>
        )}
      </div>
    </section>
  );
}
