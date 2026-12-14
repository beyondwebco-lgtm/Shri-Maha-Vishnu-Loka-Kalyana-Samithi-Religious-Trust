"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { X, Utensils, FileText, Globe } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useDonationModal } from "./DonationModalContext";
import { ANNADANAM_80_DATA } from "@/data/pushkaram2028";
import { DONATION_INFO } from "@/data/donations";
import { QRDonationCard } from "./QRDonationCard";
import { BankDetailsCard } from "./BankDetailsCard";

export function DonationModal() {
  const { isOpen, selectedAmount, setSelectedAmount, closeDonationModal } =
    useDonationModal();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDonationModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeDonationModal]);

  const devoteesCount = Math.floor(
    selectedAmount / ANNADANAM_80_DATA.perMealCost
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-5 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="అన్నదాన మహాయజ్ఞంలో భాగస్వాములు కండి"
          onClick={closeDonationModal}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-2xl max-h-[92dvh] overflow-y-auto rounded-3xl bg-ivory border-2 border-gold shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-maroon-deep text-ivory px-5 sm:px-6 py-4 border-b border-gold/40">
              <div>
                <p className="text-xs font-semibold text-gold-soft">
                  2028 కృష్ణా పుష్కర మహా అన్నప్రసాద వితరణ
                </p>
                <h2 className="font-serif text-lg sm:text-xl font-bold leading-snug">
                  అన్నదాన మహాయజ్ఞంలో భాగస్వాములు కండి
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDonationModal}
                aria-label="విరాళాల విండో మూసివేయండి"
                className="rounded-full bg-white/15 p-2 text-ivory hover:bg-white/25 transition-colors shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              {/* Quick Amount Selector */}
              <div className="space-y-3">
                <p className="text-sm font-bold text-maroon">
                  విరాళం మొత్తాన్ని ఎంచుకోండి:
                </p>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {ANNADANAM_80_DATA.tiers.map((tier) => {
                    const active = selectedAmount === tier.amount;
                    return (
                      <button
                        key={tier.amount}
                        type="button"
                        onClick={() => setSelectedAmount(tier.amount)}
                        className={`rounded-xl py-2 px-2 text-xs sm:text-sm font-bold border transition-all ${
                          active
                            ? "bg-maroon text-gold-soft border-gold shadow"
                            : "bg-sandalwood-light text-brown border-gold/35 hover:bg-sandalwood"
                        }`}
                      >
                        {tier.labelTe}
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-xl bg-sandalwood/80 border border-gold/45 p-3.5 flex items-center justify-center gap-2.5 text-center">
                  <Utensils className="h-5 w-5 text-maroon shrink-0" />
                  <p className="text-sm sm:text-base font-bold text-maroon">
                    ₹{selectedAmount.toLocaleString("en-IN")} విరాళంతో{" "}
                    <span className="text-saffron-deep">
                      {devoteesCount > 0
                        ? `${devoteesCount.toLocaleString("en-IN")} మంది భక్తులకు`
                        : "భక్తులకు"}
                    </span>{" "}
                    అన్నప్రసాదం అందించవచ్చు.
                  </p>
                </div>
              </div>

              {/* Bank Account Details */}
              <BankDetailsCard compact />

              {/* QR & UPI Card */}
              <QRDonationCard amount={selectedAmount} compact />

              {DONATION_INFO.hasFcraApproval && (
                <div className="rounded-2xl bg-sandalwood/70 border border-gold/50 p-4 flex items-start gap-3">
                  <Globe className="h-5 w-5 text-maroon shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm text-brown leading-relaxed">
                    <p className="font-bold text-maroon">
                      {DONATION_INFO.fcraTitleTe}
                    </p>
                    <p className="mt-0.5 text-brown-muted">
                      {DONATION_INFO.fcraDescriptionTe}
                    </p>
                  </div>
                </div>
              )}

              {/* Link to Donor Form */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl bg-sandalwood-light p-4 border border-gold/35">
                <p className="text-xs sm:text-sm text-brown-muted leading-relaxed text-center sm:text-left">
                  విరాళం అందించిన తర్వాత మీ పేరు, గోత్రం మరియు పితృదేవతల వివరాలు
                  తెలియజేయండి.
                </p>
                <Link
                  href="/donate#donor-form"
                  onClick={closeDonationModal}
                  className="inline-flex items-center gap-2 rounded-full bg-saffron px-5 py-2.5 text-sm font-bold text-brown hover:bg-gold-soft transition-colors shrink-0"
                >
                  <FileText className="h-4 w-4" />
                  <span>వివరాలు నమోదు చేయండి</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
