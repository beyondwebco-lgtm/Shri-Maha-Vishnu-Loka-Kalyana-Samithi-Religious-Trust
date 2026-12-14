import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";
import { TRUST_INFO } from "@/data/trust";
import { CONTACT_INFO } from "@/data/contact";
import { FOOTER_QUICK_LINKS, LEGAL_LINKS } from "@/data/navigation";
import { ShankhaChakraDivider, FacebookIcon } from "./SacredMotifs";

export function SiteFooter() {
  return (
    <footer className="relative bg-maroon-deep text-ivory overflow-hidden pb-16 md:pb-0">
      <div className="temple-border-top w-full" />
      <div
        className="pointer-events-none absolute inset-0 opacity-20 mandala-backdrop"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Trust Identity */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-gold bg-sandalwood shadow-md">
                <img
                  src={TRUST_INFO.emblemImage}
                  alt={TRUST_INFO.nameTe}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <h2 className="font-serif text-lg sm:text-xl font-bold text-gold-soft leading-snug">
                  {TRUST_INFO.nameTe}
                </h2>
                <p className="text-xs text-sandalwood/90 mt-0.5">
                  రిజిస్ట్రేషన్ నెం: {TRUST_INFO.registrationNumber} • స్థాపన:{" "}
                  {TRUST_INFO.establishedYear}
                </p>
              </div>
            </div>

            <p className="text-sm text-sandalwood/90 leading-relaxed">
              సనాతన ధర్మ పరిరక్షణ, శ్రీనివాస కల్యాణాలు, ఆలయ జీర్ణోద్ధరణలు మరియు
              నిరంతర అన్నదాన, విద్యా, సామాజిక సేవా కార్యక్రమాలతో సమాజ శ్రేయస్సు
              కోసం అంకితమైన ధార్మిక సంస్థ.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/10 px-3.5 py-2 text-xs font-semibold text-ivory hover:bg-gold hover:text-maroon-deep transition-colors"
              >
                <FacebookIcon className="h-4 w-4" />
                <span>ఫేస్‌బుక్</span>
              </a>
              <a
                href={CONTACT_INFO.leadersPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/10 px-3.5 py-2 text-xs font-semibold text-ivory hover:bg-gold hover:text-maroon-deep transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                <span>ది లీడర్స్ పేజ్</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-4">
            <h3 className="font-serif text-base font-bold text-gold-soft mb-4 border-b border-gold/30 pb-2">
              ముఖ్యమైన లింకులు
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sandalwood/90 hover:text-gold-soft transition-colors inline-block"
                  >
                    {link.labelTe}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-2 lg:col-span-4 space-y-3.5">
            <h3 className="font-serif text-base font-bold text-gold-soft mb-4 border-b border-gold/30 pb-2">
              సంప్రదింపు వివరాలు
            </h3>
            <div className="flex items-start gap-3 text-sm text-sandalwood/90">
              <MapPin className="h-4 w-4 text-gold shrink-0 mt-1" />
              <p className="leading-relaxed">{CONTACT_INFO.fullAddressTe}</p>
            </div>
            <div className="flex items-center gap-3 text-sm text-sandalwood/90">
              <Phone className="h-4 w-4 text-gold shrink-0" />
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                <a
                  href={`tel:+${CONTACT_INFO.primaryPhoneDigits}`}
                  className="hover:text-gold-soft transition-colors"
                >
                  {CONTACT_INFO.primaryPhoneDisplay}
                </a>
                <span>•</span>
                <a
                  href={`tel:+${CONTACT_INFO.secondaryPhoneDigits}`}
                  className="hover:text-gold-soft transition-colors"
                >
                  {CONTACT_INFO.secondaryPhoneDisplay}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm text-sandalwood/90">
              <Mail className="h-4 w-4 text-gold shrink-0" />
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="hover:text-gold-soft transition-colors break-all"
              >
                {CONTACT_INFO.email}
              </a>
            </div>
          </div>
        </div>

        {/* Closing Spiritual Quotation */}
        <div className="mt-12 pt-6 border-t border-gold/25 text-center">
          <ShankhaChakraDivider light className="my-2" />
          <p className="font-serif text-lg sm:text-xl font-bold text-gold-soft mt-2">
            సర్వే జనాః సుఖినో భవంతు
          </p>
        </div>

        {/* Legal & Copyright */}
        <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-sandalwood/80">
          <p className="text-center sm:text-left">
            © {TRUST_INFO.nameTe}. సర్వ హక్కులు ప్రత్యేకించబడినవి.
          </p>
          <div className="flex items-center gap-5">
            {LEGAL_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-gold-soft transition-colors"
              >
                {item.labelTe}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
