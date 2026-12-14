"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { PUSHKARAM_2028_DATA } from "@/data/pushkaram2028";

export function AnnouncementTicker() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="bg-maroon-deep text-gold-soft border-b border-gold/40 overflow-hidden">
      <Link
        href="/krishna-pushkaralu-2028"
        aria-label="2028 కృష్ణా పుష్కర మహోత్సవం ప్రత్యేక పేజీని చూడండి"
        className="block py-2 px-3 hover:bg-maroon transition-colors group"
      >
        {shouldReduceMotion ? (
          <p className="text-center text-xs sm:text-sm font-semibold leading-snug">
            {PUSHKARAM_2028_DATA.tickerMessageTe}
          </p>
        ) : (
          <div className="relative flex overflow-hidden whitespace-nowrap">
            <motion.div
              className="flex shrink-0 items-center gap-14 pr-14 text-xs sm:text-sm font-semibold group-hover:[animation-play-state:paused]"
              animate={{ x: ["0%", "-100%"] }}
              transition={{
                duration: 34,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <span>{PUSHKARAM_2028_DATA.tickerMessageTe}</span>
              <span aria-hidden="true">{PUSHKARAM_2028_DATA.tickerMessageTe}</span>
            </motion.div>
            <motion.div
              aria-hidden="true"
              className="flex shrink-0 items-center gap-14 pr-14 text-xs sm:text-sm font-semibold"
              animate={{ x: ["0%", "-100%"] }}
              transition={{
                duration: 34,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <span>{PUSHKARAM_2028_DATA.tickerMessageTe}</span>
              <span>{PUSHKARAM_2028_DATA.tickerMessageTe}</span>
            </motion.div>
          </div>
        )}
      </Link>
    </div>
  );
}
