"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { ShankhaChakraDivider } from "./SacredMotifs";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-saffron via-gold to-maroon pointer-events-none"
      style={{ scaleX }}
    />
  );
}

export function ImageScrollReveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollQuoteBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const textScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1, 0.98]);

  return (
    <section
      ref={sectionRef}
      className="relative py-16 sm:py-24 bg-maroon-deep text-ivory overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 -top-12 -bottom-12 opacity-22 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/spiritual/mahalakshmi-yagam.webp')",
          y: shouldReduceMotion ? 0 : bgY,
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 mandala-backdrop" aria-hidden="true" />
      <motion.div
        style={{ scale: shouldReduceMotion ? 1 : textScale }}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-4xl px-4 sm:px-6 text-center"
      >
        <ShankhaChakraDivider light />
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gold-soft mt-3">
          లోకాః సమస్తాః సుఖినో భవంతు
        </h2>
        <p className="mt-4 text-base sm:text-lg text-sandalwood leading-relaxed max-w-2xl mx-auto">
          ప్రపంచంలోని సమస్త జీవులు సుఖశాంతులతో జీవించాలని ఆకాంక్షిస్తూ, ధర్మం
          మరియు సేవా మార్గంలో ముందుకు సాగుదాం.
        </p>
        <ShankhaChakraDivider light className="mt-6" />
      </motion.div>
    </section>
  );
}

export function ScrollTimelineContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 65%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
  });

  return (
    <div ref={ref} className="relative pl-7 sm:pl-10 space-y-8">
      {/* Static base track */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-2 bottom-2 w-0.5 bg-gold/25"
      />
      {/* Scroll-drawn golden line */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          className="absolute left-0 top-2 bottom-2 w-0.5 origin-top bg-gradient-to-b from-saffron via-gold to-maroon"
          style={{ scaleY }}
        />
      )}
      {children}
    </div>
  );
}
