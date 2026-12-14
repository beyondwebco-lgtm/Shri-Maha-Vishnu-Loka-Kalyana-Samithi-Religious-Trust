"use client";

import React, { useState } from "react";
import {
  Landmark,
  Copy,
  CheckCircle2,
  Phone,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { DONATION_INFO, BankAccountDetails } from "@/data/donations";
import { CONTACT_INFO } from "@/data/contact";
import { LotusBadge } from "./SacredMotifs";

export function BankDetailsCard({ compact = false }: { compact?: boolean }) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const verifiedAccounts = DONATION_INFO.bankAccounts.filter(
    (account) => account.isVerified
  );

  if (!DONATION_INFO.hasBankTransferDetails || verifiedAccounts.length === 0) {
    return null;
  }

  const triggerCopy = async (text: string, accountId: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(accountId);
      setTimeout(() => setCopiedId(null), 2800);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const buildSummary = (account: BankAccountDetails) =>
    [
      `${DONATION_INFO.trustNameTe}`,
      `ఖాతాదారుని పేరు: ${account.accountHolderName}`,
      `బ్యాంకు పేరు: ${account.bankName}`,
      `ఖాతా సంఖ్య: ${account.accountNumber}`,
      `ఐఎఫ్‌ఎస్‌సీ కోడ్: ${account.ifscCode}`,
      account.micrCode ? `ఎంఐసీఆర్ కోడ్: ${account.micrCode}` : null,
      `సంప్రదింపు నంబర్: ${account.contactNumber}`,
    ]
      .filter(Boolean)
      .join("\n");

  const whatsappContactHref = `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
    "నమస్కారం స్వామి 🙏 మహా అన్నప్రసాద వితరణకు బ్యాంకు ఖాతా ద్వారా విరాళం అందించడానికి సంప్రదిస్తున్నాను."
  )}`;

  return (
    <div className="rounded-3xl border-2 border-gold/75 bg-white shadow-lg overflow-hidden">
      {/* Deep Maroon Header */}
      <div className="bg-maroon-deep text-ivory px-5 sm:px-7 py-4 sm:py-5 border-b-2 border-gold/60 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-white/10 border border-gold/50 flex items-center justify-center text-gold-soft shrink-0">
            <Landmark className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-gold-soft">
              అధికారిక బ్యాంకు ఖాతా వివరాలు
            </p>
            <h3 className="font-serif text-lg sm:text-xl font-bold leading-snug">
              మహా అన్నప్రసాద వితరణకు మీ సహకారం అందించండి
            </h3>
          </div>
        </div>
        <LotusBadge className="hidden sm:block shrink-0" />
      </div>

      <div className={`${compact ? "p-4 sm:p-5" : "p-5 sm:p-7"} space-y-5`}>
        <p className="text-xs sm:text-sm text-brown-muted leading-relaxed">
          2028 కృష్ణా పుష్కరాల సందర్భంగా మన ట్రస్టు ఆధ్వర్యంలో నిర్వహించనున్న
          మహా అన్నప్రసాద వితరణ కార్యక్రమానికి భక్తులు బ్యాంకు ద్వారా తమ వంతు
          సహకారం అందించవచ్చు.
        </p>

        <div className="space-y-6">
          {verifiedAccounts.map((account) => {
            const showMultiLabel = verifiedAccounts.length > 1;
            return (
              <div
                key={account.id}
                className={`${
                  showMultiLabel
                    ? "rounded-2xl border border-gold/50 bg-ivory/60 p-4 sm:p-5"
                    : ""
                } space-y-4`}
              >
                {showMultiLabel && (
                  <p className="font-serif text-sm font-bold text-maroon border-b border-gold/30 pb-2">
                    {account.labelTe}
                  </p>
                )}

                {/* Copy Toast */}
                <AnimatePresence>
                  {copiedId === account.id && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      role="status"
                      className="flex items-center gap-2 rounded-xl bg-green-50 border border-green-300 px-4 py-2.5 text-xs sm:text-sm font-bold text-green-900"
                    >
                      <CheckCircle2 className="h-4 w-4 text-green-700 shrink-0" />
                      <span>బ్యాంకు వివరాలు విజయవంతంగా కాపీ చేయబడ్డాయి</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="rounded-2xl bg-sandalwood-light p-4 border border-gold/40">
                    <p className="text-xs font-semibold text-brown-muted">
                      ఖాతాదారుని పేరు
                    </p>
                    <p className="mt-1 font-serif text-base sm:text-lg font-bold text-maroon">
                      {account.accountHolderName}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-sandalwood-light p-4 border border-gold/40">
                    <p className="text-xs font-semibold text-brown-muted">
                      బ్యాంకు పేరు
                    </p>
                    <p className="mt-1 font-serif text-base sm:text-lg font-bold text-maroon">
                      {account.bankName}
                    </p>
                  </div>

                  {/* Account Number */}
                  <div className="sm:col-span-2 rounded-2xl bg-gradient-to-r from-sandalwood to-sandalwood-light p-4 sm:p-5 border-2 border-gold/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold text-maroon">
                        ఖాతా సంఖ్య
                      </p>
                      <p className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-brown tracking-wide break-all tabular-nums">
                        {account.accountNumber}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        triggerCopy(account.accountNumber, account.id)
                      }
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-maroon px-4 py-2.5 text-xs sm:text-sm font-bold text-ivory border border-gold/60 hover:bg-maroon-deep transition-colors shrink-0"
                    >
                      <Copy className="h-4 w-4 text-gold-soft" />
                      <span>ఖాతా సంఖ్యను కాపీ చేయండి</span>
                    </button>
                  </div>

                  {/* IFSC Code */}
                  <div className="sm:col-span-2 rounded-2xl bg-gradient-to-r from-sandalwood to-sandalwood-light p-4 sm:p-5 border-2 border-gold/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold text-maroon">
                        ఐఎఫ్‌ఎస్‌సీ కోడ్
                      </p>
                      <p className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-brown tracking-wider break-all">
                        {account.ifscCode}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => triggerCopy(account.ifscCode, account.id)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-maroon px-4 py-2.5 text-xs sm:text-sm font-bold text-ivory border border-gold/60 hover:bg-maroon-deep transition-colors shrink-0"
                    >
                      <Copy className="h-4 w-4 text-gold-soft" />
                      <span>ఐఎఫ్‌ఎస్‌సీ కోడ్‌ను కాపీ చేయండి</span>
                    </button>
                  </div>

                  {/* MICR Code (rendered when verified and present) */}
                  {account.micrCode && (
                    <div className="rounded-2xl bg-sandalwood-light p-4 border border-gold/40">
                      <p className="text-xs font-semibold text-brown-muted">
                        ఎంఐసీఆర్ కోడ్
                      </p>
                      <p className="mt-1 font-serif text-base sm:text-lg font-bold text-maroon tabular-nums">
                        {account.micrCode}
                      </p>
                    </div>
                  )}

                  <div
                    className={`rounded-2xl bg-sandalwood-light p-4 border border-gold/40 ${
                      account.micrCode ? "" : "sm:col-span-2"
                    }`}
                  >
                    <p className="text-xs font-semibold text-brown-muted">
                      సంప్రదింపు నంబర్
                    </p>
                    <p className="mt-1 font-serif text-base sm:text-lg font-bold text-maroon tabular-nums">
                      {account.contactNumber}
                    </p>
                  </div>
                </div>

                {/* Official Trust Authorization Note */}
                <div className="rounded-2xl bg-saffron/12 border border-saffron/55 p-4 flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-maroon shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-brown leading-relaxed">
                    {account.authorizationNoteTe}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      triggerCopy(buildSummary(account), account.id)
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-saffron px-5 py-3 text-xs sm:text-sm font-bold text-brown shadow hover:bg-gold-soft transition-colors"
                  >
                    <Copy className="h-4 w-4 text-maroon" />
                    <span>బ్యాంకు వివరాలను కాపీ చేయండి</span>
                  </button>

                  <a
                    href={`tel:+91${account.contactNumber}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-maroon px-5 py-3 text-xs sm:text-sm font-bold text-ivory border border-gold/60 hover:bg-maroon-deep transition-colors"
                  >
                    <Phone className="h-4 w-4 text-gold-soft" />
                    <span>ఫోన్ ద్వారా సంప్రదించండి</span>
                  </a>

                  <a
                    href={whatsappContactHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#16A34A] px-5 py-3 text-xs sm:text-sm font-bold text-white hover:bg-[#15803D] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>వాట్సాప్ ద్వారా సంప్రదించండి</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
