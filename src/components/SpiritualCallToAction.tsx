import React from "react";
import { MAHALAKSHMI_YAGNAM_DATA } from "@/data/mahalakshmiYagnam";
import { ShankhaChakraDivider } from "./SacredMotifs";

export function SpiritualCallToAction() {
  const { closingMessage } = MAHALAKSHMI_YAGNAM_DATA;

  return (
    <section className="py-16 sm:py-20 bg-maroon-deep text-ivory relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-20 mandala-backdrop"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 className="font-serif text-2xl sm:text-4xl font-bold text-gold-soft leading-snug">
          {closingMessage.greetingTe}
        </h2>

        <div className="space-y-3 text-base sm:text-lg text-sandalwood leading-relaxed max-w-3xl mx-auto">
          {closingMessage.paragraphsTe.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <ShankhaChakraDivider light className="my-4" />

        <div className="space-y-2.5 pt-1">
          {closingMessage.mantrasTe.map((m, i) => (
            <p
              key={i}
              className={`font-serif font-bold ${
                i === 0
                  ? "text-2xl sm:text-3xl text-gold-soft"
                  : "text-lg sm:text-xl text-ivory"
              }`}
            >
              {m}
            </p>
          ))}
        </div>

        <div className="pt-6 text-sm sm:text-base text-sandalwood/90">
          <p>{closingMessage.signOffTe}</p>
          <p className="font-serif text-lg sm:text-xl font-bold text-gold-soft mt-1">
            {closingMessage.trustNameTe}
          </p>
        </div>
      </div>
    </section>
  );
}
