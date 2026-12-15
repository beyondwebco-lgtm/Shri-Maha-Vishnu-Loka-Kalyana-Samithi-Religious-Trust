import React from "react";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Navigation,
} from "lucide-react";
import { FacebookIcon } from "./SacredMotifs";
import { CONTACT_INFO } from "@/data/contact";
import { ContactForm } from "./ContactForm";

export function ContactSectionBlock() {
  const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
    "నమస్కారం! శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ గురించి సంప్రదించాలని అనుకుంటున్నాను."
  )}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Verified Contact Cards */}
      <div className="lg:col-span-5 space-y-5">
        <div className="temple-card rounded-2xl p-6 sm:p-7 space-y-5">
          <div>
            <p className="text-xs font-semibold text-saffron-deep uppercase tracking-wide">
              అధికారిక కార్యాలయం
            </p>
            <h3 className="font-serif text-xl font-bold text-maroon mt-1">
              {CONTACT_INFO.trustNameTe}
            </h3>
          </div>

          <div className="flex items-start gap-3.5 text-sm text-brown">
            <div className="rounded-xl bg-sandalwood p-2.5 text-maroon shrink-0">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="font-bold text-maroon mb-1">కార్యాలయ చిరునామా</p>
              <p className="leading-relaxed text-brown-muted">
                {CONTACT_INFO.addressLinesTe.map((line, idx) => (
                  <React.Fragment key={idx}>
                    {line}
                    {idx < CONTACT_INFO.addressLinesTe.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </p>
              <a
                href={CONTACT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-maroon hover:text-saffron-deep transition-colors"
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>గూగుల్ మ్యాప్స్‌లో మార్గం చూడండి</span>
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5 text-sm text-brown">
            <div className="rounded-xl bg-sandalwood p-2.5 text-maroon shrink-0">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <p className="font-bold text-maroon mb-1">మొబైల్ నంబర్లు</p>
              <div className="flex flex-col gap-1 text-brown-muted font-medium">
                <a
                  href={`tel:+${CONTACT_INFO.primaryPhoneDigits}`}
                  className="hover:text-maroon transition-colors"
                >
                  {CONTACT_INFO.primaryPhoneDisplay}
                </a>
                <a
                  href={`tel:+${CONTACT_INFO.secondaryPhoneDigits}`}
                  className="hover:text-maroon transition-colors"
                >
                  {CONTACT_INFO.secondaryPhoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3.5 text-sm text-brown">
            <div className="rounded-xl bg-sandalwood p-2.5 text-maroon shrink-0">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <p className="font-bold text-maroon mb-1">ఇమెయిల్ చిరునామా</p>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-brown-muted hover:text-maroon transition-colors break-all"
              >
                {CONTACT_INFO.email}
              </a>
            </div>
          </div>

          <div className="pt-2 border-t border-gold/25 flex flex-wrap gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#15803D] px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#166534] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>వాట్సాప్ సందేశం</span>
            </a>
            <a
              href={CONTACT_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-sandalwood px-4 py-2.5 text-xs sm:text-sm font-bold text-maroon border border-gold/40 hover:bg-gold/25 transition-colors"
            >
              <FacebookIcon className="h-4 w-4" />
              <span>ఫేస్‌బుక్ ప్రొఫైల్</span>
            </a>
          </div>
        </div>
      </div>

      {/* Right: Telugu Contact Form */}
      <div className="lg:col-span-7">
        <ContactForm />
      </div>
    </div>
  );
}
