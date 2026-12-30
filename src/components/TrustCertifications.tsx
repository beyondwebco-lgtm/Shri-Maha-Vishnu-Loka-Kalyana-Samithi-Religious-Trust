import React from "react";
import { ShieldCheck, AlertTriangle, Info } from "lucide-react";
import { TRUST_CERTIFICATIONS_DATA } from "@/data/certifications";
import { SectionHeader } from "./SacredMotifs";

export function TrustCertifications() {
  return (
    <section
      id="certifications"
      className="py-16 sm:py-20 bg-sandalwood-light/70 border-y border-gold/25"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          eyebrowTe="పారదర్శకత & విశ్వాసం"
          titleTe={TRUST_CERTIFICATIONS_DATA.headingTe}
          subtitleTe={TRUST_CERTIFICATIONS_DATA.subtitleTe}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TRUST_CERTIFICATIONS_DATA.items.map((item) => (
            <div
              key={item.id}
              className="temple-card rounded-2xl p-6 bg-ivory border-2 border-gold/40 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-maroon px-3.5 py-1 text-sm font-bold text-gold-soft">
                    <ShieldCheck className="h-4 w-4" />
                    {item.codeTe}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold border ${
                      item.isNumberVerified
                        ? "bg-green-50 text-green-800 border-green-200"
                        : "bg-amber-50 text-amber-800 border-amber-200"
                    }`}
                  >
                    {item.statusTe}
                  </span>
                </div>

                <h3 className="font-serif text-lg sm:text-xl font-bold text-maroon leading-snug">
                  {item.titleTe}
                </h3>

                <p className="text-sm text-brown leading-relaxed">
                  {item.descriptionTe}
                </p>

                {item.isNumberVerified && item.registrationNumber && (
                  <div className="rounded-xl bg-sandalwood-light p-3 border border-gold/40 text-xs sm:text-sm space-y-1">
                    <p className="font-semibold text-brown">
                      నమోదు సంఖ్య:{" "}
                      <span className="font-mono text-maroon">
                        {item.registrationNumber}
                      </span>
                    </p>
                    {item.effectiveDateTe && (
                      <p className="text-brown-muted">
                        అమలు తేదీ: {item.effectiveDateTe}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <p className="text-xs text-brown-muted leading-relaxed border-t border-gold/25 pt-3">
                {item.noteTe}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <div className="rounded-2xl border border-gold/50 bg-ivory p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-brown">
            <Info className="h-5 w-5 text-maroon shrink-0 mt-0.5" />
            <p>{TRUST_CERTIFICATIONS_DATA.verificationDisclaimerTe}</p>
          </div>
          <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
            <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
            <p className="font-medium">{TRUST_CERTIFICATIONS_DATA.fcraBankWarningTe}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
