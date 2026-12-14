import React from "react";
import { ShieldCheck } from "lucide-react";
import { DONATION_INFO } from "@/data/donations";
import { QRDonationCard } from "./QRDonationCard";

export function DonationSection() {
  if (!DONATION_INFO.hasVerifiedTaxDetails) return null;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: QR Donation Card */}
        <div className="lg:col-span-6">
          <QRDonationCard />
        </div>

        {/* Right: Verified Registration & 80G Tax Exemption Details + Notice */}
        <div className="lg:col-span-6 space-y-6">
          <div className="temple-card rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-sandalwood p-3 border border-gold/40 text-maroon shrink-0">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-maroon">
                  అధికారిక ట్రస్ట్ రిజిస్ట్రేషన్ & 80G పన్ను మినహాయింపు వివరాలు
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
                  సొసైటీ రిజిస్ట్రేషన్ నంబర్ & తేదీ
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
            </dl>
          </div>

          <div className="temple-card rounded-2xl p-3 bg-white">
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
    </div>
  );
}
