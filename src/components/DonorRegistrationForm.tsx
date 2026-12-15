"use client";

import React, { useState } from "react";
import { Send, AlertCircle, CheckCircle2, Info, MessageCircle } from "lucide-react";
import { CONTACT_INFO } from "@/data/contact";
import { useDonationModal } from "./DonationModalContext";

export function DonorRegistrationForm() {
  const { selectedAmount } = useDonationModal();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [village, setVillage] = useState("");
  const [gotram, setGotram] = useState("");
  const [annadanamName, setAnnadanamName] = useState("");
  const [customAmount, setCustomAmount] = useState<string | null>(null);
  const [transactionId, setTransactionId] = useState("");
  const [isForeignDonor, setIsForeignDonor] = useState(false);
  const [message, setMessage] = useState("");
  const [errorTe, setErrorTe] = useState<string | null>(null);
  const [prepared, setPrepared] = useState(false);

  const amount =
    customAmount !== null ? customAmount : String(selectedAmount || 80);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorTe(null);

    const cleanedPhone = phone.replace(/\D/g, "");
    if (fullName.trim().length < 2) {
      setErrorTe("దయచేసి మీ పూర్తి పేరును నమోదు చేయండి.");
      return;
    }
    if (cleanedPhone.length < 10) {
      setErrorTe("దయచేసి సరైన 10 అంకెల మొబైల్ నంబర్‌ను నమోదు చేయండి.");
      return;
    }
    if (village.trim().length < 2) {
      setErrorTe("దయచేసి మీ గ్రామం లేదా ప్రాంతం పేరును నమోదు చేయండి.");
      return;
    }
    if (annadanamName.trim().length < 2) {
      setErrorTe(
        "ఎవరి పేరు మీద అన్నదానం చేయాలనుకుంటున్నారో ఆ పేరును నమోదు చేయండి."
      );
      return;
    }
    if (!amount.trim() || Number(amount) <= 0) {
      setErrorTe("దయచేసి సరైన విరాళం మొత్తాన్ని నమోదు చేయండి.");
      return;
    }

    const whatsappLines = [
      "నమస్కారం స్వామి 🙏",
      "",
      "2028 కృష్ణా పుష్కర మహోత్సవం సందర్భంగా మన ట్రస్టు ఆధ్వర్యంలో నిర్వహించనున్న మహా అన్నప్రసాద వితరణ కార్యక్రమానికి నా వంతు సహకారం అందించాలనుకుంటున్నాను.",
      "",
      `పేరు: ${fullName.trim()}`,
      `మొబైల్ నంబర్: ${phone.trim()}`,
      `ప్రాంతం: ${village.trim()}`,
      `గోత్రం: ${gotram.trim() || "పేర్కొనలేదు"}`,
      `అన్నదానం చేయదలచిన వారి పేరు: ${annadanamName.trim()}`,
      `విరాళం మొత్తం: ₹${amount.trim()}`,
      `విరాళం విధానం: ${
        isForeignDonor
          ? "విదేశీ విరాళం (FCRA - ఫారెన్ కరెన్సీ రెగ్యులేషన్ యాక్ట్)"
          : "భారతీయ విరాళం"
      }`,
      `లావాదేవీ సంఖ్య: ${transactionId.trim() || "పేర్కొనలేదు"}`,
    ];

    if (message.trim()) {
      whatsappLines.push(`సందేశం: ${message.trim()}`);
    }

    whatsappLines.push("", "ధన్యవాదాలు స్వామి 🙏");

    const url = `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
      whatsappLines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setPrepared(true);
  };

  return (
    <form
      id="donor-form"
      onSubmit={handleSubmit}
      noValidate
      className="temple-card rounded-3xl p-6 sm:p-8 space-y-5"
    >
      <div>
        <h3 className="font-serif text-xl sm:text-2xl font-bold text-maroon">
          మీ విరాళం వివరాలను తెలియజేయండి
        </h3>
        <p className="mt-1 text-sm text-brown-muted leading-relaxed">
          మీరు పంపిన వివరాలు వాట్సాప్ ద్వారా నేరుగా ట్రస్ట్ కార్యాలయ నంబర్ (
          {CONTACT_INFO.primaryPhoneDisplay}) కు చేరుతాయి.
        </p>
      </div>

      {errorTe && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          <AlertCircle className="h-5 w-5 text-red-700 shrink-0 mt-0.5" />
          <span>{errorTe}</span>
        </div>
      )}

      {prepared && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-brown"
        >
          <CheckCircle2 className="h-5 w-5 text-saffron-deep shrink-0 mt-0.5" />
          <span>
            మీ వివరాలతో వాట్సాప్ సందేశం సిద్ధమైంది. దయచేసి వాట్సాప్‌లో పంపండి.
            విరాళం ట్రస్ట్ ఖాతాకు చేరినట్లు నిర్ధారించిన తర్వాత అధికారిక రసీదు
            అందజేయబడుతుంది.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="donor-full-name"
            className="block text-sm font-semibold text-brown mb-1.5"
          >
            దాత పేరు <span className="text-maroon">*</span>
          </label>
          <input
            id="donor-full-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="మీ పూర్తి పేరు"
            required
            className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm sm:text-base text-brown focus:border-maroon focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>

        <div>
          <label
            htmlFor="donor-phone"
            className="block text-sm font-semibold text-brown mb-1.5"
          >
            మొబైల్ నంబర్ <span className="text-maroon">*</span>
          </label>
          <input
            id="donor-phone"
            type="tel"
            inputMode="numeric"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value.replace(/(?!^\+)[^0-9]/g, ""))
            }
            placeholder="ఉదా: +919848000000"
            required
            className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm sm:text-base text-brown focus:border-maroon focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>

        <div>
          <label
            htmlFor="donor-village"
            className="block text-sm font-semibold text-brown mb-1.5"
          >
            గ్రామం లేదా ప్రాంతం <span className="text-maroon">*</span>
          </label>
          <input
            id="donor-village"
            type="text"
            value={village}
            onChange={(e) => setVillage(e.target.value)}
            placeholder="ఉదా: బాపులపాడు / హనుమాన్ జంక్షన్"
            required
            className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm sm:text-base text-brown focus:border-maroon focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>

        <div>
          <label
            htmlFor="donor-gotram"
            className="block text-sm font-semibold text-brown mb-1.5"
          >
            గోత్రం (ఐచ్ఛికం)
          </label>
          <input
            id="donor-gotram"
            type="text"
            value={gotram}
            onChange={(e) => setGotram(e.target.value)}
            placeholder="మీ గోత్రం (తెలిసినట్లయితే)"
            className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm sm:text-base text-brown focus:border-maroon focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="donor-annadanam-name"
            className="block text-sm font-semibold text-brown mb-1.5"
          >
            ఎవరి స్మరణార్థం అన్నదానం చేయాలనుకుంటున్నారు?{" "}
            <span className="text-maroon">*</span>
          </label>
          <input
            id="donor-annadanam-name"
            type="text"
            value={annadanamName}
            onChange={(e) => setAnnadanamName(e.target.value)}
            placeholder="మీ పేరు లేదా మీ పితృదేవతల పేరు"
            required
            className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm sm:text-base text-brown focus:border-maroon focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>

        <div>
          <label
            htmlFor="donor-amount"
            className="block text-sm font-semibold text-brown mb-1.5"
          >
            విరాళం మొత్తం (₹) <span className="text-maroon">*</span>
          </label>
          <input
            id="donor-amount"
            type="number"
            min="1"
            value={amount}
            onChange={(e) => setCustomAmount(e.target.value)}
            required
            className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm sm:text-base font-bold text-maroon focus:border-maroon focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>

        <div>
          <label
            htmlFor="donor-txn"
            className="block text-sm font-semibold text-brown mb-1.5"
          >
            చెల్లింపు లావాదేవీ సంఖ్య
          </label>
          <input
            id="donor-txn"
            type="text"
            value={transactionId}
            onChange={(e) => setTransactionId(e.target.value)}
            placeholder="యూపీఐ రిఫరెన్స్ / యూటీఆర్ నంబర్"
            className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm sm:text-base text-brown focus:border-maroon focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>
      </div>

      <label className="flex items-start gap-3 rounded-xl bg-sandalwood-light/90 p-3.5 border border-gold/40 cursor-pointer">
        <input
          type="checkbox"
          checked={isForeignDonor}
          onChange={(e) => setIsForeignDonor(e.target.checked)}
          className="mt-1 h-4 w-4 accent-maroon rounded"
        />
        <span className="text-xs sm:text-sm text-brown leading-relaxed">
          <strong className="text-maroon">
            విదేశీ విరాళం (FCRA — ఫారెన్ కరెన్సీ రెగ్యులేషన్ యాక్ట్):
          </strong>{" "}
          నేను విదేశాల నుండి (NRI / విదేశీ ఖాతా ద్వారా) విరాళం
          అందించాలనుకుంటున్నాను.
        </span>
      </label>

      <div>
        <label
          htmlFor="donor-message"
          className="block text-sm font-semibold text-brown mb-1.5"
        >
          మీ సందేశం
        </label>
        <textarea
          id="donor-message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="మీ ఆకాంక్షలు లేదా ఇతర వివరాలు..."
          className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm sm:text-base text-brown focus:border-maroon focus:outline-none focus:ring-2 focus:ring-gold/40"
        />
      </div>

      <div className="flex items-start gap-2 rounded-xl bg-sandalwood-light p-3 text-xs text-brown-muted border border-gold/30">
        <Info className="h-4 w-4 text-maroon shrink-0 mt-0.5" />
        <span>
          గమనిక: విరాళం ట్రస్ట్ బ్యాంకు ఖాతాకు చేరినట్లు కార్యాలయం ధృవీకరించిన
          తర్వాత మాత్రమే చెల్లింపు పూర్తయినట్లు పరిగణించబడుతుంది.
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-maroon px-8 py-3.5 text-base font-bold text-ivory shadow-md border border-gold/60 hover:bg-maroon-deep transition-colors"
        >
          <Send className="h-4 w-4 text-gold-soft" />
          <span>విరాళం వివరాలను పంపండి</span>
        </button>

        <a
          href={`https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
            [
              "నమస్కారం స్వామి 🙏",
              "నేను విరాళం చెల్లించాను. నా వివరాలు:",
              fullName.trim() ? `పేరు: ${fullName.trim()}` : null,
              phone.trim() ? `మొబైల్ నంబర్: ${phone.trim()}` : null,
              `విరాళం మొత్తం: ₹${amount.trim()}`,
              transactionId.trim()
                ? `లావాదేవీ సంఖ్య: ${transactionId.trim()}`
                : null,
              "చెల్లింపు స్క్రీన్‌షాట్‌ను జతచేస్తున్నాను.",
            ]
              .filter(Boolean)
              .join("\n")
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#15803D] px-7 py-3.5 text-base font-bold text-white shadow-md hover:bg-[#166534] transition-colors"
        >
          <MessageCircle className="h-4 w-4" />
          <span>చెల్లింపు తర్వాత వాట్సాప్‌లో పంపండి</span>
        </a>
      </div>
    </form>
  );
}
