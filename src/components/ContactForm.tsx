"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { CONTACT_INFO } from "@/data/contact";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [reason, setReason] = useState(CONTACT_INFO.contactReasonsTe[0]);
  const [message, setMessage] = useState("");
  const [errorTe, setErrorTe] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorTe(null);

    const trimmedName = name.trim();
    const cleanedPhone = phone.replace(/\D/g, "");
    const trimmedLocation = location.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorTe("దయచేసి మీ పూర్తి పేరును నమోదు చేయండి.");
      return;
    }
    if (cleanedPhone.length < 10) {
      setErrorTe("దయచేసి సరైన 10 అంకెల మొబైల్ నంబర్‌ను నమోదు చేయండి.");
      return;
    }
    if (trimmedLocation.length < 2) {
      setErrorTe("దయచేసి మీ గ్రామం లేదా ప్రాంతం పేరును నమోదు చేయండి.");
      return;
    }
    if (trimmedMessage.length < 5) {
      setErrorTe("దయచేసి మీ సందేశాన్ని వివరంగా నమోదు చేయండి.");
      return;
    }

    const whatsappText = [
      "నమస్కారం! *శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్* వెబ్‌సైట్ ద్వారా సందేశం:",
      "",
      `• పేరు: ${trimmedName}`,
      `• మొబైల్ నంబర్: ${phone.trim()}`,
      `• ప్రాంతం: ${trimmedLocation}`,
      `• కారణం: ${reason}`,
      `• సందేశం: ${trimmedMessage}`,
    ].join("\n");

    const url = `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
      whatsappText
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="temple-card rounded-2xl p-6 sm:p-8 space-y-5"
    >
      <div>
        <h3 className="font-serif text-xl sm:text-2xl font-bold text-maroon">
          సంప్రదింపు ఫారం
        </h3>
        <p className="mt-1 text-sm text-brown-muted">
          మీ వివరాలను నమోదు చేసి పంపండి — నేరుగా వాట్సాప్ ద్వారా మా కార్యాలయానికి
          సందేశం చేరుతుంది.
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

      {submitted && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-green-300 bg-green-50 px-4 py-3 text-sm text-green-900"
        >
          <CheckCircle2 className="h-5 w-5 text-green-700 shrink-0 mt-0.5" />
          <span>
            ధన్యవాదాలు! మీ సందేశంతో వాట్సాప్ విండో తెరవబడింది. దయచేసి అందులో
            సందేశాన్ని పంపండి.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-brown mb-1.5"
          >
            మీ పేరు <span className="text-maroon">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="ఉదా: శ్రీనివాస్"
            required
            className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm sm:text-base text-brown placeholder:text-brown-muted/60 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-semibold text-brown mb-1.5"
          >
            మొబైల్ నంబర్ <span className="text-maroon">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="ఉదా: 98480 00000"
            required
            className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm sm:text-base text-brown placeholder:text-brown-muted/60 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-location"
            className="block text-sm font-semibold text-brown mb-1.5"
          >
            మీ ప్రాంతం <span className="text-maroon">*</span>
          </label>
          <input
            id="contact-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="ఉదా: హనుమాన్ జంక్షన్"
            required
            className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm sm:text-base text-brown placeholder:text-brown-muted/60 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>

        <div>
          <label
            htmlFor="contact-reason"
            className="block text-sm font-semibold text-brown mb-1.5"
          >
            సంప్రదించడానికి కారణం
          </label>
          <select
            id="contact-reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm sm:text-base text-brown focus:border-maroon focus:outline-none focus:ring-2 focus:ring-gold/40"
          >
            {CONTACT_INFO.contactReasonsTe.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-brown mb-1.5"
        >
          మీ సందేశం <span className="text-maroon">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="మీరు తెలియజేయాలనుకుంటున్న వివరాలను ఇక్కడ రాయండి..."
          required
          className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm sm:text-base text-brown placeholder:text-brown-muted/60 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-gold/40"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-maroon px-8 py-3.5 text-base font-bold text-ivory shadow-md border border-gold/60 hover:bg-maroon-deep transition-colors"
      >
        <Send className="h-4 w-4 text-gold-soft" />
        <span>సందేశం పంపండి</span>
      </button>
    </form>
  );
}
