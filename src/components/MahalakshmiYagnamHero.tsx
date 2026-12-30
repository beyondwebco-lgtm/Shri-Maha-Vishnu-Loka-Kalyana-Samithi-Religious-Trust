import React from "react";
import Link from "next/link";
import { Phone, Calendar, Sparkles, ArrowDown } from "lucide-react";
import { MAHALAKSHMI_YAGNAM_DATA } from "@/data/mahalakshmiYagnam";
import { CONTACT_INFO } from "@/data/contact";

export function MahalakshmiYagnamHero() {
  return (
    <section className="relative min-h-[78vh] sm:min-h-[82vh] flex items-center overflow-hidden bg-maroon-deep text-ivory border-b-4 border-gold/70">
      {/* Divine Mahalakshmi background illustration */}
      <img
        src={MAHALAKSHMI_YAGNAM_DATA.heroImage}
        alt={MAHALAKSHMI_YAGNAM_DATA.heroImageAltTe}
        className="absolute inset-0 h-full w-full object-cover object-center lg:object-right"
      />
      {/* Warm maroon gradient overlay for crisp Telugu legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#3a000d]/95 via-[#5a0016]/82 to-[#3a000d]/35"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#3a000d]/90 via-transparent to-[#3a000d]/40"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/70 bg-maroon/80 px-4 py-1.5 text-xs sm:text-sm font-bold text-gold-soft shadow">
            <Sparkles className="h-4 w-4 text-saffron" />
            <span>{MAHALAKSHMI_YAGNAM_DATA.eyebrowTe}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-bold leading-tight text-ivory drop-shadow">
            {MAHALAKSHMI_YAGNAM_DATA.pageTitleTe}
          </h1>

          <p className="text-base sm:text-xl font-medium text-sandalwood leading-relaxed max-w-2xl">
            {MAHALAKSHMI_YAGNAM_DATA.subtitleTe}
          </p>

          {/* Sacred Mahamantram Highlight */}
          <div className="inline-block rounded-2xl border-2 border-gold bg-gradient-to-r from-maroon/90 via-[#6b001a]/90 to-maroon/90 px-6 py-4 shadow-xl">
            <p className="text-[11px] sm:text-xs font-semibold text-sandalwood mb-1">
              మహామంత్రం (ప్రతిరోజూ 108 సార్లు జపించవలసిన నామం)
            </p>
            <p className="font-serif text-2xl sm:text-4xl font-bold text-gold-soft tracking-wide">
              {MAHALAKSHMI_YAGNAM_DATA.mahamantramTe}
            </p>
          </div>

          {/* Dates Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 max-w-2xl">
            <div className="rounded-xl border border-gold/45 bg-black/30 backdrop-blur-sm px-4 py-3">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold text-gold-soft">
                <Calendar className="h-3.5 w-3.5 text-saffron" />
                కార్యక్రమ కాలం
              </p>
              <p className="mt-1 text-sm sm:text-base font-bold text-ivory">
                {MAHALAKSHMI_YAGNAM_DATA.programPeriodTe}
              </p>
            </div>
            <div className="rounded-xl border border-gold/45 bg-black/30 backdrop-blur-sm px-4 py-3">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold text-gold-soft">
                <Calendar className="h-3.5 w-3.5 text-saffron" />
                పుష్కరాల ప్రతిపాదిత సేవా కార్యక్రమాలు
              </p>
              <p className="mt-1 text-sm sm:text-base font-bold text-ivory">
                {MAHALAKSHMI_YAGNAM_DATA.pushkaramProposedDatesTe}
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-3 pt-3">
            <a
              href="#yagnam-registration"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-saffron via-gold to-saffron-deep px-6 py-3 text-sm sm:text-base font-bold text-brown shadow-lg border border-ivory/40 hover:brightness-105 transition-all"
            >
              <span>మహాయజ్ఞంలో భాగస్వాములు కండి</span>
            </a>
            <a
              href="#kalash-distribution"
              className="inline-flex items-center gap-2 rounded-full border-2 border-gold bg-maroon/80 px-5 py-3 text-sm sm:text-base font-bold text-ivory hover:bg-maroon transition-colors"
            >
              <span>హుండీ కలశం స్వీకరించండి</span>
            </a>
            <a
              href="#yagnam-details"
              className="inline-flex items-center gap-1.5 rounded-full border border-sandalwood/60 bg-black/25 px-5 py-3 text-sm sm:text-base font-semibold text-sandalwood hover:bg-white/10 transition-colors"
            >
              <span>కార్యక్రమ వివరాలు తెలుసుకోండి</span>
              <ArrowDown className="h-4 w-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-full border border-sandalwood/60 bg-black/25 px-5 py-3 text-sm sm:text-base font-semibold text-sandalwood hover:bg-white/10 transition-colors"
            >
              <Phone className="h-4 w-4 text-gold-soft" />
              <span>మమ్మల్ని సంప్రదించండి</span>
            </Link>
          </div>

          <p className="text-xs text-sandalwood/90 pt-1">
            సంప్రదించండి:{" "}
            <a
              href={`tel:+${CONTACT_INFO.primaryPhoneDigits}`}
              className="font-bold text-gold-soft hover:underline"
            >
              {CONTACT_INFO.primaryPhoneDisplay}
            </a>{" "}
            •{" "}
            <a
              href={`tel:+${CONTACT_INFO.secondaryPhoneDigits}`}
              className="font-bold text-gold-soft hover:underline"
            >
              {CONTACT_INFO.secondaryPhoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
