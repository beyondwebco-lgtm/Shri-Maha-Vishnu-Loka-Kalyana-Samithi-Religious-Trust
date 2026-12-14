import React from "react";
import { ShieldCheck, Globe, Phone, MessageCircle } from "lucide-react";
import { DONATION_INFO } from "@/data/donations";
import { CONTACT_INFO } from "@/data/contact";
import { QRDonationCard } from "./QRDonationCard";
import { BankDetailsCard } from "./BankDetailsCard";

export function DonationSection() {
  if (!DONATION_INFO.hasVerifiedTaxDetails) return null;

  const fcraWhatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
    "నమస్కారం స్వామి 🙏 విదేశీ విరాళం (FCRA) అందించడానికి ట్రస్ట్ యొక్క అధికారిక FCRA బ్యాంకు వివరాలను తెలియజేయగలరు."
  )}`;

  return (
    <div className="space-y-8">
      {/* Row 1: Verified Bank Account Details + Official QR Donation Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7">
          <BankDetailsCard />
        </div>
        <div className="lg:col-span-5">
          <QRDonationCard />
        </div>
      </div>

      {/* Row 2: Verified Registration, 80G, PAN, FCRA & Official Notice */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 temple-card rounded-2xl p-6 sm:p-7 space-y-5">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-sandalwood p-3 border border-gold/40 text-maroon shrink-0">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-maroon">
                అధికారిక ట్రస్ట్ రిజిస్ట్రేషన్ &amp; 80G పన్ను మినహాయింపు వివరాలు
              </h3>
              <p className="mt-1 text-sm text-brown-muted leading-relaxed">
                {DONATION_INFO.taxExemptionNoteTe}
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
            <div className="rounded-xl bg-sandalwood-light p-3.5 border border-gold/30">
              <dt className="text-xs font-semibold text-brown-muted">
                సంస్థ పేరు
              </dt>
              <dd className="mt-1 font-bold text-maroon">
                {DONATION_INFO.trustNameTe}
              </dd>
            </div>

            <div className="rounded-xl bg-sandalwood-light p-3.5 border border-gold/30">
              <dt className="text-xs font-semibold text-brown-muted">
                సొసైటీ రిజిస్ట్రేషన్ నంబర్ &amp; తేదీ
              </dt>
              <dd className="mt-1 font-bold text-brown">
                {DONATION_INFO.registrationNumber} (
                {DONATION_INFO.registrationDateTe})
              </dd>
            </div>

            <div className="rounded-xl bg-sandalwood-light p-3.5 border border-gold/30">
              <dt className="text-xs font-semibold text-brown-muted">
                80G(5) రిజిస్ట్రేషన్ నంబర్
              </dt>
              <dd className="mt-1 font-bold text-maroon break-all">
                {DONATION_INFO.section80GRegNo}
              </dd>
            </div>

            <div className="rounded-xl bg-sandalwood-light p-3.5 border border-gold/30">
              <dt className="text-xs font-semibold text-brown-muted">
                పాన్ నంబర్ (PAN)
              </dt>
              <dd className="mt-1 font-bold text-brown">
                {DONATION_INFO.panNumber} (అమలు:{" "}
                {DONATION_INFO.section80GEffectiveDateTe})
              </dd>
            </div>

            {DONATION_INFO.hasFcraApproval && (
              <div className="sm:col-span-2 rounded-xl bg-gradient-to-r from-sandalwood to-sandalwood-light p-4 border border-gold/55 space-y-2">
                <div className="flex items-center gap-2 text-maroon font-bold text-sm">
                  <Globe className="h-4 w-4 text-saffron-deep shrink-0" />
                  <span>{DONATION_INFO.fcraTitleTe} — ఆమోదితం</span>
                </div>
                <p className="text-xs sm:text-sm text-brown leading-relaxed">
                  {DONATION_INFO.fcraDescriptionTe}
                </p>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <a
                    href={`tel:+${CONTACT_INFO.primaryPhoneDigits}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-maroon px-3.5 py-1.5 text-xs font-bold text-ivory hover:bg-maroon-deep transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-gold-soft" />
                    <span>FCRA వివరాలు: 8309116041</span>
                  </a>
                  <a
                    href={fcraWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#15803D] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>వాట్సాప్‌లో FCRA వివరాలు</span>
                  </a>
                </div>
              </div>
            )}
          </dl>
        </div>

        <div className="lg:col-span-5 temple-card rounded-2xl p-3 bg-white">
          <img
            src={DONATION_INFO.noticeImage}
            alt={DONATION_INFO.noticeAltTe}
            loading="lazy"
            className="w-full h-auto rounded-xl object-contain"
          />
          <p className="mt-2.5 text-center text-xs font-semibold text-brown-muted">
            సమితి అధికారిక రిజిస్ట్రేషన్ మరియు 80G పన్ను మినహాయింపు ప్రకటన పత్రం
          </p>
        </div>
      </div>
    </div>
  );
}
