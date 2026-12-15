"use client";

import React from "react";
import { Globe } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, switchLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`inline-flex items-center gap-1 rounded-full border border-gold/40 bg-sandalwood-light/80 ${
        compact ? "px-2.5 py-1.5 text-xs" : "px-2.5 py-1 text-xs"
      }`}
    >
      <Globe className="h-3.5 w-3.5 text-maroon shrink-0" aria-hidden="true" />
      <button
        type="button"
        onClick={() => switchLanguage("en")}
        aria-pressed={locale === "en"}
        className={`rounded-full px-2 py-0.5 font-semibold transition-colors cursor-pointer ${
          locale === "en"
            ? "bg-maroon text-ivory shadow-xs"
            : "text-brown hover:text-maroon"
        }`}
      >
        English
      </button>
      <span className="text-gold/70 select-none" aria-hidden="true">
        |
      </span>
      <button
        type="button"
        onClick={() => switchLanguage("te")}
        aria-pressed={locale === "te"}
        className={`rounded-full px-2 py-0.5 font-semibold transition-colors cursor-pointer ${
          locale === "te"
            ? "bg-maroon text-ivory shadow-xs"
            : "text-brown hover:text-maroon"
        }`}
      >
        తెలుగు
      </button>
    </div>
  );
}
