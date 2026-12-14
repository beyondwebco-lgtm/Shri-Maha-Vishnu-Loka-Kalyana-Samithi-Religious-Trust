"use client";

import React, { useState } from "react";
import {
  QrCode,
  Copy,
  Check,
  Maximize2,
  Download,
  Phone,
  MessageCircle,
  Smartphone,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { DONATION_INFO } from "@/data/donations";
import { CONTACT_INFO } from "@/data/contact";

export function QRDonationCard({
  amount = 80,
  compact = false,
}: {
  amount?: number;
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const [enlarged, setEnlarged] = useState(false);

  const hasOfficialQr = DONATION_INFO.hasOfficialQrCode;

  const handleCopyUpi = async () => {
    if (!DONATION_INFO.upiId) return;
    try {
      await navigator.clipboard.writeText(DONATION_INFO.upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const upiDeepLink =
    hasOfficialQr && DONATION_INFO.upiId
      ? `upi://pay?pa=${encodeURIComponent(
          DONATION_INFO.upiId
        )}&pn=${encodeURIComponent(
          DONATION_INFO.accountHolderName
        )}&am=${encodeURIComponent(String(amount > 0 ? amount : 80))}&cu=INR`
      : null;

  const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
    `నమస్కారం! ₹${amount} విరాళం (అన్నదానం సేవ) అందించడానికి అధికారిక యూపీఐ / క్యూఆర్ కోడ్ వివరాలను తెలియజేయగలరు.`
  )}`;

  return (
    <div
      className={`rounded-2xl border-2 border-gold/55 bg-gradient-to-b from-white to-sandalwood-light/70 ${
        compact ? "p-4 sm:p-5" : "p-6 sm:p-8"
      } space-y-5 shadow-md`}
    >
      <div className="text-center space-y-1.5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sandalwood px-3 py-1 text-xs font-bold text-maroon border border-gold/40">
          <QrCode className="h-3.5 w-3.5 text-saffron-deep" />
          <span>యూపీఐ క్యూఆర్ విరాళం</span>
        </span>
        <h3 className="font-serif text-xl sm:text-2xl font-bold text-maroon">
          విరాళం అందించడానికి స్కాన్ చేయండి
        </h3>
        <p className="text-xs sm:text-sm text-brown-muted leading-relaxed">
          మీ మొబైల్‌లోని యూపీఐ చెల్లింపు యాప్ ద్వారా కింది క్యూఆర్ కోడ్‌ను
          స్కాన్ చేసి మహా అన్నప్రసాద వితరణ కార్యక్రమానికి మీ వంతు సహకారం
          అందించండి.
        </p>
      </div>

      {/* QR Code Area: Verified Official QR or Pending Official Notice */}
      {hasOfficialQr ? (
        <div className="flex flex-col items-center space-y-4">
          <div className="rounded-2xl border-2 border-gold bg-white p-2.5 sm:p-3 shadow-md">
            <img
              src={DONATION_INFO.officialQrPath}
              alt={`${DONATION_INFO.qrMerchantNameTe} అధికారిక యాక్సిస్ బ్యాంక్ యూపీఐ మరియు భారత్ క్యూఆర్ కోడ్`}
              className="w-full max-w-[320px] sm:max-w-[360px] h-auto rounded-xl object-contain"
            />
          </div>

          <div className="w-full rounded-xl bg-sandalwood-light p-3.5 border border-gold/35 text-center space-y-1.5 text-sm">
            <p className="text-xs font-semibold text-brown-muted">
              ట్రస్ట్ / మర్చంట్ పేరు
            </p>
            <p className="font-bold text-maroon">
              {DONATION_INFO.qrMerchantNameTe}
            </p>
            {DONATION_INFO.upiId && (
              <>
                <p className="text-xs font-semibold text-brown-muted pt-1">
                  యూపీఐ ఐడీ
                </p>
                <p className="font-bold text-brown break-all">
                  {DONATION_INFO.upiId}
                </p>
              </>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full">
            {DONATION_INFO.upiId && (
              <button
                type="button"
                onClick={handleCopyUpi}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-sandalwood px-4 py-2.5 text-xs sm:text-sm font-bold text-maroon border border-gold/50 hover:bg-gold/25 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-green-700" />
                    <span>కాపీ చేయబడింది</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>యూపీఐ ఐడీని కాపీ చేయండి</span>
                  </>
                )}
              </button>
            )}

            {upiDeepLink && (
              <a
                href={upiDeepLink}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-maroon px-4 py-2.5 text-xs sm:text-sm font-bold text-ivory border border-gold/60 hover:bg-maroon-deep transition-colors"
              >
                <Smartphone className="h-4 w-4 text-gold-soft" />
                <span>విరాళం చెల్లించండి</span>
              </a>
            )}

            <button
              type="button"
              onClick={() => setEnlarged(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-maroon px-4 py-2.5 text-xs sm:text-sm font-bold text-ivory border border-gold/60 hover:bg-maroon-deep transition-colors"
            >
              <Maximize2 className="h-4 w-4 text-gold-soft" />
              <span>క్యూఆర్ కోడ్‌ను పెద్దదిగా చూడండి</span>
            </button>

            <a
              href={DONATION_INFO.officialQrPath}
              download="trust-upi-qr.png"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-brown border border-gold/50 hover:bg-sandalwood-light transition-colors"
            >
              <Download className="h-4 w-4 text-maroon" />
              <span>క్యూఆర్ కోడ్‌ను భద్రపరచుకోండి</span>
            </a>

            <a
              href={`tel:+${CONTACT_INFO.primaryPhoneDigits}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-sandalwood-light px-4 py-2.5 text-xs sm:text-sm font-bold text-maroon border border-gold/40 hover:bg-sandalwood transition-colors"
            >
              <Phone className="h-4 w-4 text-maroon" />
              <span>ఫోన్ ద్వారా సంప్రదించండి</span>
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#15803D] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>వాట్సాప్ సహాయం</span>
            </a>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border-2 border-dashed border-gold/70 bg-white/90 p-5 sm:p-6 text-center space-y-4">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-2xl bg-sandalwood border border-gold/50 text-maroon">
            <QrCode className="h-12 w-12" />
          </div>

          <div className="space-y-1">
            <p className="text-xs font-semibold text-brown-muted">
              ట్రస్ట్ ఖాతాదారుని పేరు
            </p>
            <p className="font-serif text-base sm:text-lg font-bold text-maroon">
              {DONATION_INFO.accountHolderName}
            </p>
          </div>

          <div className="rounded-xl bg-saffron/15 border border-saffron/50 px-4 py-3">
            <p className="font-serif text-base sm:text-lg font-bold text-maroon">
              {DONATION_INFO.qrPendingNoticeTe}
            </p>
            <p className="mt-1 text-xs text-brown-muted">
              అధికారిక క్యూఆర్ కోడ్ మరియు యూపీఐ ఐడీ వివరాలు ట్రస్ట్ కార్యాలయం
              ద్వారా ధృవీకరించబడిన తర్వాత ఇక్కడ ప్రదర్శించబడును.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:+${CONTACT_INFO.primaryPhoneDigits}`}
              className="inline-flex items-center gap-2 rounded-full bg-maroon px-5 py-2.5 text-sm font-bold text-ivory border border-gold/60 hover:bg-maroon-deep transition-colors"
            >
              <Phone className="h-4 w-4 text-gold-soft" />
              <span>ఫోన్ చేయండి: 8309116041</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#15803D] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>వాట్సాప్ ద్వారా పొందండి</span>
            </a>
          </div>
        </div>
      )}

      {/* Supported UPI Apps */}
      <div className="pt-2 border-t border-gold/25 text-center">
        <p className="text-[11px] font-semibold text-brown-muted mb-2">
          ఆమోదించబడే యూపీఐ చెల్లింపు యాప్‌లు:
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {DONATION_INFO.supportedUpiAppsTe.map((app) => (
            <span
              key={app}
              className="rounded-full bg-sandalwood px-3 py-1 text-xs font-bold text-maroon border border-gold/30"
            >
              {app}
            </span>
          ))}
        </div>
      </div>

      {/* Enlarged QR Modal */}
      <AnimatePresence>
        {enlarged && hasOfficialQr && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="అధికారిక యూపీఐ క్యూఆర్ కోడ్"
            onClick={() => setEnlarged(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full rounded-2xl bg-white p-6 text-center space-y-4 border-2 border-gold shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setEnlarged(false)}
                aria-label="మూసివేయండి"
                className="absolute top-3 right-3 rounded-full bg-sandalwood p-2 text-maroon"
              >
                <X className="h-5 w-5" />
              </button>
              <h4 className="font-serif text-lg font-bold text-maroon pr-6">
                {DONATION_INFO.qrMerchantNameTe}
              </h4>
              <img
                src={DONATION_INFO.officialQrPath}
                alt="అధికారిక యాక్సిస్ బ్యాంక్ యూపీఐ మరియు భారత్ క్యూఆర్ కోడ్"
                className="mx-auto w-full max-w-sm max-h-[70vh] rounded-xl object-contain"
              />
              {DONATION_INFO.upiId && (
                <p className="text-sm font-bold text-brown break-all">
                  {DONATION_INFO.upiId}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
