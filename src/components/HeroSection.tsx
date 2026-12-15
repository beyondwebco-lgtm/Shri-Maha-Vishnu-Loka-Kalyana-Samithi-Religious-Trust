"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowRight, HeartHandshake, Sparkles, Utensils } from "lucide-react";
import { TRUST_INFO } from "@/data/trust";
import { PUSHKARAM_2028_DATA } from "@/data/pushkaram2028";
import { useDonationModal } from "./DonationModalContext";

const GOLDEN_PARTICLES = [
  { id: 1, left: "10%", top: "22%", size: 4, delay: 0, duration: 7 },
  { id: 2, left: "24%", top: "68%", size: 5, delay: 1.2, duration: 8 },
  { id: 3, left: "42%", top: "18%", size: 3, delay: 0.6, duration: 6.5 },
  { id: 4, left: "63%", top: "74%", size: 4, delay: 1.8, duration: 9 },
  { id: 5, left: "78%", top: "26%", size: 5, delay: 0.4, duration: 7.5 },
  { id: 6, left: "89%", top: "58%", size: 4, delay: 2.1, duration: 8.5 },
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const { openDonationModal } = useDonationModal();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0px", "-20px"]
  );
  const slides = TRUST_INFO.heroSlides;

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length, shouldReduceMotion]);

  const currentSlide = slides[activeIndex];

  return (
    <section
      ref={heroRef}
      aria-label="ప్రధాన ఆధ్యాత్మిక పరిచయ విభాగం"
      className="relative min-h-[600px] sm:min-h-[650px] lg:min-h-[700px] flex items-center overflow-hidden bg-maroon-deep text-ivory"
    >
      {/* Background Slideshow — seamless crossfade with panoramic scroll & vertical scroll parallax */}
      <motion.div
        style={{ y: shouldReduceMotion ? 0 : bgParallaxY }}
        className="absolute inset-0 bg-maroon-deep overflow-hidden"
      >
        <AnimatePresence initial={false}>
          <motion.img
            key={currentSlide.src}
            src={currentSlide.src}
            alt={currentSlide.altTe}
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, scale: 1.09, x: "-2.5%" }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    scale: 1.09,
                    x: ["-2.5%", "2.5%", "-2.5%"],
                  }
            }
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{
              opacity: { duration: 1.15, ease: [0.22, 1, 0.36, 1] },
              x: {
                duration: 18,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
          />
        </AnimatePresence>
        {/* Warm Devotional Gradient Overlay for High Text Contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(61, 20, 24, 0.92) 0%, rgba(88, 0, 22, 0.78) 54%, rgba(61, 36, 21, 0.62) 100%)",
          }}
        />
      </motion.div>

      {/* Subtle Golden Particles */}
      {!shouldReduceMotion && (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          {GOLDEN_PARTICLES.map((p) => (
            <motion.span
              key={p.id}
              className="absolute rounded-full bg-gold-soft/75 blur-[0.5px]"
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
              }}
              animate={{
                y: [-8, 12, -8],
                opacity: [0.25, 0.85, 0.25],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      )}

      {/* Traditional Decorative Inner Border */}
      <div
        className="pointer-events-none absolute inset-3 sm:inset-5 border border-gold/30 rounded-2xl"
        aria-hidden="true"
      />

      <motion.div
        style={{ y: shouldReduceMotion ? 0 : contentParallaxY }}
        className="relative z-10 mx-auto max-w-7xl w-full px-6 sm:px-8 lg:px-10 py-14 sm:py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Main Trust Headline & Actions */}
          <div className="lg:col-span-7">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-maroon/75 backdrop-blur-sm px-4 py-1.5 text-xs sm:text-sm font-semibold text-gold-soft mb-4"
            >
              <Sparkles className="h-4 w-4 text-saffron shrink-0" />
              <span>{TRUST_INFO.nameTe}</span>
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-ivory leading-[1.32] sm:leading-[1.28]"
            >
              ధర్మ పరిరక్షణే మా సంకల్పం
              <span className="block text-gold-soft mt-1.5">
                లోక కళ్యాణమే మా లక్ష్యం
              </span>
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-3 font-serif text-lg sm:text-xl font-semibold text-saffron tracking-wide"
            >
              “లోకాః సమస్తాః సుఖినో భవంతు”
            </motion.p>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="mt-3 text-base sm:text-lg text-sandalwood leading-relaxed max-w-2xl"
            >
              సనాతన ధర్మ విలువలను పరిరక్షిస్తూ, ఆధ్యాత్మిక చైతన్యాన్ని
              పెంపొందిస్తూ, సమాజ శ్రేయస్సు కోసం సేవా భావంతో ముందుకు సాగుదాం.
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => openDonationModal(80)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-saffron to-gold px-7 py-3.5 text-sm sm:text-base font-bold text-brown shadow-lg hover:brightness-105 active:scale-[0.98] transition-all"
              >
                <HeartHandshake className="h-5 w-5 text-maroon" />
                <span>విరాళం అందించండి</span>
              </button>
              <Link
                href="/krishna-pushkaralu-2028"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-gold/80 bg-maroon/75 backdrop-blur-sm px-6 py-3.5 text-sm sm:text-base font-semibold text-ivory hover:bg-ivory hover:text-maroon active:scale-[0.98] transition-all"
              >
                <span>కార్యక్రమం గురించి తెలుసుకోండి</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>

          {/* Right Highlight Card: 2028 Krishna Pushkara Mahotsavam */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl bg-maroon-deep/85 backdrop-blur-md border-2 border-gold/65 p-5 sm:p-7 shadow-2xl space-y-3.5">
              <div className="inline-flex items-center gap-2 rounded-full bg-saffron/20 border border-saffron/60 px-3.5 py-1 text-xs font-bold text-gold-soft">
                <Utensils className="h-3.5 w-3.5 text-saffron" />
                <span>ప్రత్యేక కార్యక్రమం</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-gold-soft leading-snug">
                {PUSHKARAM_2028_DATA.titleTe}
              </h2>

              <p className="text-sm sm:text-base font-bold text-ivory">
                {PUSHKARAM_2028_DATA.proposedDatesTe}{" "}
                <span className="text-xs font-normal text-sandalwood/90">
                  (ప్రతిపాదిత తేదీలు)
                </span>
              </p>

              <p className="text-sm sm:text-base text-sandalwood leading-relaxed">
                మన ట్రస్టు ఆధ్వర్యంలో మహా అన్నప్రసాద వితరణ
              </p>

              <div className="rounded-2xl bg-gradient-to-r from-saffron/25 to-gold/20 border border-gold/55 p-4">
                <p className="font-serif text-lg sm:text-xl font-bold text-gold-soft">
                  కేవలం ₹80తో ఒక భక్తుడికి అన్నదానం
                </p>
                <p className="mt-1 text-xs text-sandalwood/90">
                  ఒక్క భోజనానికి ₹80 ప్రతిపాదిత వ్యయం ఆధారంగా
                </p>
              </div>

              <div className="pt-1 flex flex-wrap gap-3">
                <Link
                  href="/annadanam"
                  className="text-xs sm:text-sm font-bold text-saffron hover:text-gold-soft underline underline-offset-4 transition-colors"
                >
                  అన్నదానం వివరాలు & లెక్కింపు →
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Slide Caption & Indicators */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-gold/25 pt-4">
          <p className="text-xs sm:text-sm text-sandalwood/90">
            {currentSlide.captionTe}
          </p>
          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="స్లైడ్‌షో చిత్రాలు"
          >
            {slides.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`చిత్రం ${idx + 1}: ${slide.captionTe}`}
                onClick={() => setActiveIndex(idx)}
                className="min-h-6 min-w-6 flex items-center justify-center p-1 cursor-pointer"
              >
                <span
                  className={`block h-2.5 rounded-full transition-all ${
                    idx === activeIndex
                      ? "w-8 bg-saffron"
                      : "w-2.5 bg-sandalwood/50 hover:bg-gold-soft"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
