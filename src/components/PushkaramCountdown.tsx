"use client";

import React, { useEffect, useState } from "react";
import { Calendar, Clock } from "lucide-react";
import { PUSHKARAM_2028_DATA } from "@/data/pushkaram2028";
import { ShankhaChakraDivider } from "./SacredMotifs";

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateRemaining(targetIso: string): TimeRemaining {
  const targetMs = new Date(targetIso).getTime();
  const diff = Math.max(0, targetMs - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export function PushkaramCountdown() {
  const [remaining, setRemaining] = useState<TimeRemaining | null>(null);

  useEffect(() => {
    const update = () =>
      setRemaining(calculateRemaining(PUSHKARAM_2028_DATA.proposedStartIso));
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { labelTe: "రోజులు", value: remaining ? remaining.days : "--" },
    {
      labelTe: "గంటలు",
      value: remaining ? String(remaining.hours).padStart(2, "0") : "--",
    },
    {
      labelTe: "నిమిషాలు",
      value: remaining ? String(remaining.minutes).padStart(2, "0") : "--",
    },
    {
      labelTe: "సెకన్లు",
      value: remaining ? String(remaining.seconds).padStart(2, "0") : "--",
    },
  ];

  return (
    <div className="rounded-3xl bg-maroon-deep text-ivory p-6 sm:p-10 border-2 border-gold/60 shadow-xl relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-20 mandala-backdrop"
        aria-hidden="true"
      />
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white/10 px-4 py-1.5 text-xs sm:text-sm font-semibold text-gold-soft">
          <Clock className="h-4 w-4 text-saffron" />
          <span>భారతీయ ప్రామాణిక సమయం (IST) ఆధారంగా సమయ గణన</span>
        </span>

        <h2 className="mt-4 font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-ivory">
          కృష్ణా పుష్కర మహోత్సవానికి ఇంకా...
        </h2>
        <ShankhaChakraDivider light className="my-3" />

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5">
          {units.map((unit) => (
            <div
              key={unit.labelTe}
              className="rounded-2xl bg-black/25 border border-gold/45 px-3 py-5 sm:py-6 backdrop-blur-xs"
            >
              <div className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gold-soft tabular-nums">
                {unit.value}
              </div>
              <div className="mt-1.5 text-xs sm:text-sm font-semibold text-sandalwood">
                {unit.labelTe}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 inline-flex items-start sm:items-center justify-center gap-2 text-xs sm:text-sm text-sandalwood/90 bg-white/10 rounded-xl px-4 py-2.5 border border-gold/25">
          <Calendar className="h-4 w-4 text-saffron shrink-0 mt-0.5 sm:mt-0" />
          <span>{PUSHKARAM_2028_DATA.dateConfirmationNoteTe}</span>
        </p>
      </div>
    </div>
  );
}
