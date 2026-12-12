import React from "react";
import { ShieldCheck, Phone, MessageCircle, FileCheck2 } from "lucide-react";
import { DONATION_INFO } from "@/data/donations";
import { CONTACT_INFO } from "@/data/contact";

export function DonationSection() {
  if (!DONATION_INFO.hasVerifiedTaxDetails) return null;

  const whatsappDonateUrl = `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
    "నమస్కారం! శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ యొక్క ధార్మిక మరియు అన్నదాన కార్యక్రమాలకు విరాళం అందించడానికి అధికారిక బ్యాంకు / యూపీఐ వివరాలను తెలియజేయగలరు."
  )}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Left: Verified Registration & 80G Tax Exemption Details */}
      <div className="lg:col-span-7 temple-card rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-sandalwood p-3 border border-gold/40 text-maroon shrink-0">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-maroon">
              అధికారిక ట్రస్ట్ రిజిస్ట్రేషన్ & 80G పన్ను మినహాయింపు వివరాలు
            </h3>
            <p className="mt-1 text-sm text-brown-muted leading-relaxed">
              {DONATION_INFO.taxExemptionNoteTe}
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="rounded-xl bg-sandalwood-light p-4 border border-gold/30">
            <dt className="text-xs font-semibold text-brown-muted">
              సంస్థ పేరు
            </dt>
            <dd className="mt-1 font-bold text-maroon">
              {DONATION_INFO.trustNameTe}
            </dd>
          </div>

          <div className="rounded-xl bg-sandalwood-light p-4 border border-gold/30">
            <dt className="text-xs font-semibold text-brown-muted">
              సొసైటీ రిజిస్ట్రేషన్ నంబర్ & తేదీ
            </dt>
            <dd className="mt-1 font-bold text-brown">
              {DONATION_INFO.registrationNumber} ({DONATION_INFO.registrationDateTe})
            </dd>
          </div>

          <div className="rounded-xl bg-sandalwood-light p-4 border border-gold/30">
            <dt className="text-xs font-semibold text-brown-muted">
              80G(5) రిజిస్ట్రేషన్ నంబర్
            </dt>
            <dd className="mt-1 font-bold text-maroon break-all">
              {DONATION_INFO.section80GRegNo}
            </dd>
          </div>

          <div className="rounded-xl bg-sandalwood-light p-4 border border-gold/30">
            <dt className="text-xs font-semibold text-brown-muted">
              పాన్ నంబర్ (PAN)
            </dt>
            <dd className="mt-1 font-bold text-brown">
              {DONATION_INFO.panNumber} (అమలు తేదీ: {DONATION_INFO.section80GEffectiveDateTe})
            </dd>
          </div>
        </dl>

        {/* Transparent notice regarding bank / UPI details */}
        <div className="rounded-xl border border-saffron/50 bg-saffron/10 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <FileCheck2 className="h-5 w-5 text-maroon shrink-0 mt-0.5" />
            <div className="text-sm text-brown leading-relaxed">
              <p className="font-bold text-maroon">
                విరాళం అందించడానికి అధికారిక బ్యాంకు / యూపీఐ వివరాలు
              </p>
              <p className="mt-1">
                భక్తులు మరియు దాతల భద్రత దృష్ట్యా, అధికారిక బ్యాంకు ఖాతా వివరాలు
                మరియు 80G రసీదు కోసం దయచేసి ట్రస్ట్ కార్యాలయాన్ని నేరుగా ఫోన్ లేదా
                వాట్సాప్ ద్వారా సంప్రదించండి.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={`tel:+${CONTACT_INFO.primaryPhoneDigits}`}
                  className="inline-flex items-center gap-2 rounded-full bg-maroon px-5 py-2.5 text-sm font-bold text-ivory hover:bg-maroon-deep transition-colors"
                >
                  <Phone className="h-4 w-4 text-gold-soft" />
                  <span>{CONTACT_INFO.primaryPhoneDisplay}</span>
                </a>
                <a
                  href={whatsappDonateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#15803D] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>వాట్సాప్‌లో వివరాలు పొందండి</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Official Notice Banner Image */}
      <div className="lg:col-span-5">
        <div className="temple-card rounded-2xl p-3 sm:p-4 bg-white">
          <img
            src={DONATION_INFO.noticeImage}
            alt={DONATION_INFO.noticeAltTe}
            loading="lazy"
            className="w-full h-auto rounded-xl object-contain"
          />
          <p className="mt-3 text-center text-xs sm:text-sm font-semibold text-brown-muted">
            సమితి అధికారిక రిజిస్ట్రేషన్ మరియు 80G పన్ను మినహాయింపు ప్రకటన పత్రం
          </p>
        </div>
      </div>
    </div>
  );
}
