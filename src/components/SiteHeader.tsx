"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, HeartHandshake } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { HEADER_NAV_ITEMS } from "@/data/navigation";
import { TRUST_INFO } from "@/data/trust";
import { useDonationModal } from "./DonationModalContext";
import { useLanguage } from "@/i18n/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function SiteHeader() {
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const mobileOpen = openForPath === pathname;
  const { openDonationModal } = useDonationModal();
  const { locale, t, localizePath } = useLanguage();

  const NAV_LABELS: Record<string, string> = {
    "/": t.nav.home,
    "/about": t.nav.about,
    "/mahalakshmi-kotinama-japa-yagnam": "కోటినామ జప మహాయజ్ఞం",
    "/founder": t.nav.founder,
    "/spiritual-activities": t.nav.spiritualActivities,
    "/social-services": t.nav.socialServices,
    "/krishna-pushkaralu-2028": t.nav.krishnaPushkaralu,
    "/gallery": t.nav.gallery,
    "/news": t.nav.news,
    "/contact": t.nav.contact,
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) => {
    const localized = localizePath(href);
    if (href === "/") return pathname === "/" || pathname === "/en" || pathname === "/en/";
    return pathname?.startsWith(localized);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-ivory/95 backdrop-blur-md shadow-md border-b border-gold/40"
          : "bg-ivory border-b border-gold/30"
      }`}
    >
      <div className="temple-border-top w-full" />
      <div className="mx-auto max-w-[1536px] px-3 sm:px-5 lg:px-6">
        <div className="flex h-[72px] items-center justify-between gap-2 xl:gap-3">
          {/* Brand Logo + Telugu Trust Name */}
          <Link
            href="/"
            className="flex items-center gap-3 min-w-0 group shrink-0"
            onClick={() => setOpenForPath(null)}
          >
            <div className="relative h-10 w-10 sm:h-11 sm:w-11 shrink-0 overflow-hidden rounded-full border-2 border-gold/80 shadow-sm bg-sandalwood">
              <img
                src={TRUST_INFO.emblemImage}
                alt={TRUST_INFO.nameTe}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0 max-w-[175px] sm:max-w-[200px]">
              <span className="block font-serif text-xs sm:text-[13px] font-bold text-maroon leading-tight group-hover:text-maroon-deep transition-colors">
                {locale === "en" ? "Shri Maha Vishnu Loka Kalyana Samithi" : TRUST_INFO.shortNameTe}
              </span>
              <span className="hidden sm:block xl:hidden 2xl:block text-[10.5px] font-medium text-brown-muted/90 leading-tight mt-0.5 truncate">
                {t.header.subtitle}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation (9 items) */}
          <nav
            aria-label="ప్రధాన నావిగేషన్"
            className="hidden xl:flex items-center gap-0.5 rounded-full bg-sandalwood-light/60 border border-gold/25 px-1.5 py-1 min-w-0"
          >
            {HEADER_NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={localizePath(item.href)}
                  className={`px-2 2xl:px-2.5 py-1.5 rounded-full text-[11.5px] 2xl:text-[12.5px] font-semibold whitespace-nowrap transition-all duration-200 ${
                    active
                      ? "bg-maroon text-ivory shadow-sm"
                      : "text-brown hover:bg-sandalwood/70 hover:text-maroon"
                  }`}
                >
                  {NAV_LABELS[item.href] ?? item.labelTe}
                </Link>
              );
            })}
          </nav>

          {/* Language Switcher + Donation CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden 2xl:block">
              <LanguageSwitcher />
            </div>
            <button
              type="button"
              onClick={() => {
                setOpenForPath(null);
                openDonationModal(80);
              }}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-saffron via-gold to-saffron-deep px-3.5 py-1.5 text-xs font-bold text-brown shadow-sm border border-maroon/20 hover:shadow-md hover:brightness-105 active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
            >
              <HeartHandshake className="h-4 w-4 text-maroon" />
              <span>{t.header.donateCta}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setOpenForPath((prev) => (prev === pathname ? null : pathname))
              }
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "మెనూ మూసివేయండి" : "మెనూ తెరవండి"}
              className="xl:hidden inline-flex items-center justify-center rounded-xl border border-gold/50 bg-sandalwood-light p-2.5 text-maroon hover:bg-sandalwood transition-colors"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="xl:hidden overflow-y-auto max-h-[calc(100dvh-76px)] border-t border-gold/30 bg-ivory shadow-lg"
          >
            <nav
              aria-label="మొబైల్ నావిగేషన్"
              className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-1.5"
            >
              <div className="pb-2">
                <LanguageSwitcher compact />
              </div>
              {HEADER_NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={localizePath(item.href)}
                    onClick={() => setOpenForPath(null)}
                    className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                      active
                        ? "bg-sandalwood text-maroon border border-gold/40"
                        : "text-brown hover:bg-sandalwood-light hover:text-maroon"
                    }`}
                  >
                    {NAV_LABELS[item.href] ?? item.labelTe}
                  </Link>
                );
              })}

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gold/25 mt-2">
                <Link
                  href="/annadanam"
                  onClick={() => setOpenForPath(null)}
                  className="rounded-xl border border-gold/40 bg-sandalwood-light px-3 py-2.5 text-center text-sm font-semibold text-maroon"
                >
                  మహా అన్నదానం (₹80)
                </Link>
                <Link
                  href="/donate"
                  onClick={() => setOpenForPath(null)}
                  className="rounded-xl border border-gold/40 bg-sandalwood-light px-3 py-2.5 text-center text-sm font-semibold text-maroon"
                >
                  విరాళాల పేజీ
                </Link>
                <Link
                  href="/events"
                  onClick={() => setOpenForPath(null)}
                  className="rounded-xl border border-gold/40 bg-sandalwood-light px-3 py-2.5 text-center text-sm font-semibold text-maroon"
                >
                  కార్యక్రమాలు
                </Link>
                <Link
                  href="/videos"
                  onClick={() => setOpenForPath(null)}
                  className="rounded-xl border border-gold/40 bg-sandalwood-light px-3 py-2.5 text-center text-sm font-semibold text-maroon"
                >
                  వీడియోలు
                </Link>
                <Link
                  href="/achievements"
                  onClick={() => setOpenForPath(null)}
                  className="rounded-xl border border-gold/40 bg-sandalwood-light px-3 py-2.5 text-center text-sm font-semibold text-maroon col-span-2"
                >
                  పురస్కారాలు మరియు గుర్తింపులు
                </Link>
              </div>

              <button
                type="button"
                onClick={() => {
                  setOpenForPath(null);
                  openDonationModal(80);
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-saffron to-gold px-4 py-3 text-base font-bold text-brown border border-maroon/25 shadow"
              >
                <HeartHandshake className="h-5 w-5 text-maroon" />
                <span>విరాళం అందించండి</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
