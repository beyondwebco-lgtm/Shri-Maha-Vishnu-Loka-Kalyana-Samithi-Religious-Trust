"use client";

import React, { useState } from "react";
import { HeartHandshake, Utensils, Sparkles } from "lucide-react";
import { ANNADANAM_80_DATA } from "@/data/pushkaram2028";
import { useDonationModal } from "./DonationModalContext";

export function AnnadanamCalculator({
  onSelectAmount,
}: {
  onSelectAmount?: (amount: number) => void;
}) {
  const { selectedAmount, setSelectedAmount, openDonationModal } =
    useDonationModal();
  const [customInput, setCustomInput] = useState<string>("");

  const activeAmount =
    customInput.trim() !== ""
      ? Math.max(0, Number(customInput) || 0)
      : selectedAmount;

  const devoteesCount = Math.floor(
    activeAmount / ANNADANAM_80_DATA.perMealCost
  );

  const handleTierClick = (amount: number) => {
    setCustomInput("");
    setSelectedAmount(amount);
    onSelectAmount?.(amount);
  };

  const handleCustomChange = (val: string) => {
    const cleaned = val.replace(/[^0-9]/g, "");
    setCustomInput(cleaned);
    const num = Number(cleaned) || 0;
    if (num > 0) {
      setSelectedAmount(num);
      onSelectAmount?.(num);
    }
  };

  return (
    <div className="temple-card rounded-3xl p-6 sm:p-8 lg:p-10 space-y-8">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-maroon">
          {ANNADANAM_80_DATA.headlineTe}
        </h3>
        <div className="space-y-2 text-base text-brown leading-relaxed">
          {ANNADANAM_80_DATA.introParagraphsTe.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </div>

      {/* Tier Selection Grid */}
      <div className="space-y-4">
        <p className="text-center text-sm font-bold text-maroon">
          మీరు అందించదలచిన విరాళం మొత్తాన్ని ఎంచుకోండి:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {ANNADANAM_80_DATA.tiers.map((tier) => {
            const isActive =
              customInput === "" && selectedAmount === tier.amount;
            return (
              <button
                key={tier.amount}
                type="button"
                onClick={() => handleTierClick(tier.amount)}
                className={`rounded-2xl p-4 text-left transition-all border-2 ${
                  isActive
                    ? "bg-maroon text-ivory border-gold shadow-lg scale-[1.01]"
                    : "bg-sandalwood-light/80 text-brown border-gold/35 hover:border-gold hover:bg-sandalwood"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-serif text-xl sm:text-2xl font-bold ${
                      isActive ? "text-gold-soft" : "text-maroon"
                    }`}
                  >
                    {tier.labelTe}
                  </span>
                  <Utensils
                    className={`h-5 w-5 ${
                      isActive ? "text-saffron" : "text-gold-deep"
                    }`}
                  />
                </div>
                <p
                  className={`mt-1.5 text-sm font-semibold ${
                    isActive ? "text-sandalwood" : "text-brown-muted"
                  }`}
                >
                  {tier.descriptionTe}
                </p>
              </button>
            );
          })}
        </div>

        {/* Custom Amount Input */}
        <div className="max-w-md mx-auto pt-2">
          <label
            htmlFor="custom-annadanam-amount"
            className="block text-sm font-bold text-maroon mb-1.5 text-center"
          >
            మీకు నచ్చిన మొత్తం (మీ శక్తి కొలది అన్నదానం)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-serif text-lg font-bold text-maroon">
              ₹
            </span>
            <input
              id="custom-annadanam-amount"
              type="text"
              inputMode="numeric"
              value={customInput}
              onChange={(e) => handleCustomChange(e.target.value)}
              placeholder="ఉదా: 1600"
              className="w-full rounded-2xl border-2 border-gold/50 bg-white pl-9 pr-4 py-3 text-base font-semibold text-brown placeholder:text-brown-muted/50 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-gold/40"
            />
          </div>
        </div>
      </div>

      {/* Live Devotee Calculation Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-sandalwood via-sandalwood-light to-white border-2 border-gold/60 p-5 sm:p-6 text-center space-y-3 shadow-inner">
        <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-maroon">
          <Sparkles className="h-4 w-4 text-saffron-deep" />
          <span>ఎంచుకున్న విరాళం: ₹{activeAmount.toLocaleString("en-IN")}</span>
        </div>

        {devoteesCount > 0 ? (
          <p className="font-serif text-xl sm:text-2xl font-bold text-maroon leading-snug">
            మీ సహకారంతో{" "}
            <span className="text-saffron-deep underline decoration-gold">
              {devoteesCount.toLocaleString("en-IN")} మంది భక్తులకు
            </span>{" "}
            అన్నప్రసాదం అందించవచ్చు.
          </p>
        ) : (
          <p className="font-serif text-lg sm:text-xl font-bold text-maroon leading-snug">
            మీరు అందించే ప్రతి రూపాయి అన్నదాన మహా యజ్ఞానికి ఉపయోగపడుతుంది.
          </p>
        )}

        <p className="text-xs sm:text-sm text-brown-muted">
          {ANNADANAM_80_DATA.costBasisNoteTe}
        </p>

        <p className="text-sm sm:text-base font-bold text-brown pt-1">
          {ANNADANAM_80_DATA.devoteeFreedomMessageTe}
        </p>

        <p className="font-serif text-base sm:text-lg font-bold text-maroon">
          “{ANNADANAM_80_DATA.specialMessageTe}”
        </p>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => openDonationModal(activeAmount > 0 ? activeAmount : 80)}
            className="inline-flex items-center gap-2 rounded-full bg-maroon px-8 py-3.5 text-base font-bold text-ivory shadow-lg border border-gold/70 hover:bg-maroon-deep active:scale-[0.98] transition-all"
          >
            <HeartHandshake className="h-5 w-5 text-gold-soft" />
            <span>విరాళం అందించండి</span>
          </button>
        </div>
      </div>

      {/* Responsive Table Summary */}
      <div className="overflow-x-auto rounded-2xl border border-gold/35">
        <table className="w-full text-left border-collapse text-sm sm:text-base">
          <thead>
            <tr className="bg-maroon text-gold-soft">
              <th className="py-3 px-4 font-serif font-bold">
                మీరు అందించే విరాళం
              </th>
              <th className="py-3 px-4 font-serif font-bold">
                అన్నప్రసాద వితరణ
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gold/25 bg-white">
            {ANNADANAM_80_DATA.tiers.map((tier) => (
              <tr key={tier.amount} className="hover:bg-sandalwood-light/60">
                <td className="py-3 px-4 font-bold text-maroon">
                  {tier.labelTe}
                </td>
                <td className="py-3 px-4 text-brown">{tier.descriptionTe}</td>
              </tr>
            ))}
            <tr className="hover:bg-sandalwood-light/60">
              <td className="py-3 px-4 font-bold text-maroon">
                మీకు నచ్చిన మొత్తం
              </td>
              <td className="py-3 px-4 text-brown">మీ శక్తి కొలది అన్నదానం</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
