import React from "react";
import Link from "next/link";
import { Calendar, Sparkles, ArrowRight } from "lucide-react";
import { MAHALAKSHMI_YAGNAM_DATA } from "@/data/mahalakshmiYagnam";

export function MonthlyOffering() {
  const { offering } = MAHALAKSHMI_YAGNAM_DATA;

  const stats = [
    { labelTe: "నెలవారీ సమర్పణ", valueTe: offering.monthlyLabelTe },
    { labelTe: "సమర్పణ తేదీ", valueTe: offering.dueDayTe },
    { labelTe: "కార్యక్రమ వ్యవధి", valueTe: offering.durationLabelTe },
    { labelTe: "మొత్తం సమర్పణ", valueTe: offering.totalLabelTe },
    { labelTe: "ప్రతిరోజూ మంత్ర జపం", valueTe: offering.dailyJapaTe },
  ];

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-[#FFF6E5] via-sandalwood-light to-[#FDECC8] border-y border-gold/50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-maroon px-4 py-1.5 text-xs sm:text-sm font-bold text-gold-soft shadow-sm">
            <Sparkles className="h-4 w-4 text-saffron" />
            <span>పుష్కర కైంకర్య సమర్పణ</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-maroon">
            {offering.headingTe}
          </h2>
          <p className="text-base sm:text-lg text-brown leading-relaxed">
            {offering.kalashNoteTe}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {stats.map((item) => (
            <div
              key={item.labelTe}
              className="rounded-2xl border-2 border-gold/60 bg-ivory p-5 text-center shadow-sm"
            >
              <p className="text-xs font-semibold text-brown-muted">
                {item.labelTe}
              </p>
              <p className="mt-2 font-serif text-xl sm:text-2xl font-bold text-maroon">
                {item.valueTe}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border-2 border-maroon/30 bg-ivory/95 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Calendar className="h-5 w-5 text-saffron-deep shrink-0 mt-0.5" />
            <p className="text-sm sm:text-base font-medium text-brown leading-relaxed">
              {offering.separateProgramNoteTe}
            </p>
          </div>
          <Link
            href="/annadanam"
            className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-maroon px-5 py-2.5 text-xs sm:text-sm font-bold text-ivory hover:bg-maroon-deep transition-colors"
          >
            <span>₹80 అన్నదానం పేజీ చూడండి</span>
            <ArrowRight className="h-4 w-4 text-gold-soft" />
          </Link>
        </div>
      </div>
    </section>
  );
}
