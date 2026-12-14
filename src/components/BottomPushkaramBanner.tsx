"use client";

import React from "react";
import Link from "next/link";
import { HeartHandshake, ArrowRight } from "lucide-react";
import { ImageScrollReveal } from "./ScrollTransitions";
import { useDonationModal } from "./DonationModalContext";
import { ShankhaChakraDivider } from "./SacredMotifs";

export function BottomPushkaramBanner() {
  const { openDonationModal } = useDonationModal();

  return (
    <section
      aria-label="2028 కృష్ణా పుష్కర మహా అన్నదానం దృశ్యం"
      className="py-12 sm:py-16 bg-gradient-to-b from-ivory to-sandalwood-light border-t border-gold/35"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-3xl mx-auto">
          <p className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-maroon leading-snug">
            కృష్ణమ్మ తల్లి సాక్షిగా మహా అన్నప్రసాద వితరణ
          </p>
          <ShankhaChakraDivider className="my-3" />
          <p className="text-sm sm:text-base text-brown-muted leading-relaxed">
            2028 కృష్ణా పుష్కర మహోత్సవం సందర్భంగా పితృదేవతల స్మరణార్థం మరియు
            భక్తుల ఆకలి తీర్చేందుకు కేవలం ₹80తో అన్నదాన సేవలో భాగస్వాములు కండి.
          </p>
        </div>

        <ImageScrollReveal>
          <div className="temple-card rounded-3xl p-2.5 sm:p-3.5 bg-white shadow-xl">
            <div className="overflow-hidden rounded-2xl border border-gold/50">
              <img
                src="/images/hero/krishnamma-pushkaram-annadanam.webp"
                alt="కృష్ణమ్మ తల్లి, 2028 కృష్ణా పుష్కరాలు మరియు మహా అన్నప్రసాద వితరణ దృశ్యం"
                loading="lazy"
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="px-3 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="font-serif text-sm sm:text-base font-bold text-maroon text-center sm:text-left">
                అన్నదానం – మహాదానం • అన్నదాత – సుఖీభవ
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => openDonationModal(80)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-saffron to-gold px-5 py-2.5 text-xs sm:text-sm font-bold text-brown shadow hover:brightness-105 transition-all"
                >
                  <HeartHandshake className="h-4 w-4 text-maroon" />
                  <span>విరాళం అందించండి (₹80)</span>
                </button>
                <Link
                  href="/krishna-pushkaralu-2028"
                  className="inline-flex items-center gap-1.5 rounded-full bg-maroon px-5 py-2.5 text-xs sm:text-sm font-bold text-ivory hover:bg-maroon-deep transition-colors"
                >
                  <span>పుష్కర వివరాలు</span>
                  <ArrowRight className="h-4 w-4 text-gold-soft" />
                </Link>
              </div>
            </div>
          </div>
        </ImageScrollReveal>
      </div>
    </section>
  );
}
