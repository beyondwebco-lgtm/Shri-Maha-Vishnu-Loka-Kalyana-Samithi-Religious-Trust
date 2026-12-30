"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { MAHALAKSHMI_YAGNAM_DATA } from "@/data/mahalakshmiYagnam";

export function AnnouncementTicker() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="bg-maroon-deep text-gold-soft border-b border-gold/40 overflow-hidden">
      <Link
        href="/mahalakshmi-kotinama-japa-yagnam"
        className="block py-2 px-3 hover:bg-maroon transition-colors group"
      >
        {shouldReduceMotion ? (
          <p className="text-center text-xs sm:text-sm font-semibold leading-snug">
            {MAHALAKSHMI_YAGNAM_DATA.tickerMessageTe}
          </p>
        ) : (
          <div className="relative flex overflow-hidden whitespace-nowrap">
            <motion.div
              className="flex shrink-0 items-center gap-14 pr-14 text-xs sm:text-sm font-semibold group-hover:[animation-play-state:paused]"
              animate={{ x: ["0%", "-100%"] }}
              transition={{
                duration: 36,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <span>{MAHALAKSHMI_YAGNAM_DATA.tickerMessageTe}</span>
              <span aria-hidden="true">{MAHALAKSHMI_YAGNAM_DATA.tickerMessageTe}</span>
            </motion.div>
            <motion.div
              aria-hidden="true"
              className="flex shrink-0 items-center gap-14 pr-14 text-xs sm:text-sm font-semibold"
              animate={{ x: ["0%", "-100%"] }}
              transition={{
                duration: 36,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <span>{MAHALAKSHMI_YAGNAM_DATA.tickerMessageTe}</span>
              <span>{MAHALAKSHMI_YAGNAM_DATA.tickerMessageTe}</span>
            </motion.div>
          </div>
        )}
      </Link>
    </div>
  );
}
