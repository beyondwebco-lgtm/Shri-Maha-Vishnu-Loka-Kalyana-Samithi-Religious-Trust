"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, HeartHandshake } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { HEADER_NAV_ITEMS } from "@/data/navigation";
import { TRUST_INFO } from "@/data/trust";
import { DONATION_INFO } from "@/data/donations";

export function SiteHeader() {
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const mobileOpen = openForPath === pathname;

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
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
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
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="flex min-h-[72px] items-center justify-between gap-3 py-2">
          {/* Brand Logo + Telugu Trust Name */}
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 group"
            onClick={() => setOpenForPath(null)}
          >
            <div className="relative h-11 w-11 sm:h-12 sm:w-12 shrink-0 overflow-hidden rounded-full border-2 border-gold shadow-sm bg-sandalwood">
              <img
                src={TRUST_INFO.emblemImage}
                alt={TRUST_INFO.nameTe}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <span className="block font-serif text-sm sm:text-base font-bold text-maroon leading-snug group-hover:text-maroon-deep transition-colors">
                {TRUST_INFO.shortNameTe}
              </span>
              <span className="block text-[11px] sm:text-xs font-medium text-brown-muted leading-tight">
                ధార్మిక ట్రస్ట్ • హనుమాన్ జంక్షన్
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="ప్రధాన నావిగేషన్"
            className="hidden xl:flex items-center gap-0.5 2xl:gap-1"
          >
            {HEADER_NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-2 2xl:px-3 py-2 rounded-lg text-[13px] 2xl:text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                    active
                      ? "bg-sandalwood text-maroon shadow-xs"
                      : "text-brown hover:bg-sandalwood-light hover:text-maroon"
                  }`}
                >
                  {item.labelTe}
                </Link>
              );
            })}
          </nav>

          {/* Donation CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2 shrink-0">
            {DONATION_INFO.hasVerifiedTaxDetails && (
              <Link
                href="/donate"
                onClick={() => setOpenForPath(null)}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-maroon to-maroon-deep px-4 py-2 text-xs sm:text-sm font-semibold text-ivory shadow-sm border border-gold/60 hover:from-maroon-deep hover:to-maroon transition-all whitespace-nowrap"
              >
                <HeartHandshake className="h-4 w-4 text-gold-soft" />
                <span>విరాళం అందించండి</span>
              </Link>
            )}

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
              {HEADER_NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenForPath(null)}
                    className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                      active
                        ? "bg-sandalwood text-maroon border border-gold/40"
                        : "text-brown hover:bg-sandalwood-light hover:text-maroon"
                    }`}
                  >
                    {item.labelTe}
                  </Link>
                );
              })}

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gold/25 mt-2">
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

              {DONATION_INFO.hasVerifiedTaxDetails && (
                <Link
                  href="/donate"
                  onClick={() => setOpenForPath(null)}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-maroon px-4 py-3 text-base font-semibold text-ivory border border-gold/60"
                >
                  <HeartHandshake className="h-5 w-5 text-gold-soft" />
                  <span>విరాళం అందించండి</span>
                </Link>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
