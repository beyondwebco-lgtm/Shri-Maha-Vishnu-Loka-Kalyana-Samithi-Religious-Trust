"use client";

import React, { useState } from "react";
import { Phone, MessageCircle, Info } from "lucide-react";
import { CONTACT_INFO } from "@/data/contact";
import { MAHALAKSHMI_YAGNAM_DATA } from "@/data/mahalakshmiYagnam";
import { SectionHeader } from "./SacredMotifs";

export function YagnamRegistration() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [village, setVillage] = useState("");
  const [district, setDistrict] = useState("");
  const [gotram, setGotram] = useState("");
  const [ancestors, setAncestors] = useState("");
  const [count, setCount] = useState("1");
  const [needsKalash, setNeedsKalash] = useState("అవును, కావాలి");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !mobile.trim() || !village.trim()) {
      setError("దయచేసి మీ పూర్తి పేరు, మొబైల్ నంబర్ మరియు గ్రామం/ప్రాంతం నమోదు చేయండి.");
      return;
    }
    setError("");

    const area = [village.trim(), district.trim()].filter(Boolean).join(", ");
    const lines = [
      "నమస్కారం స్వామి 🙏",
      "",
      "జై శ్రీమన్నారాయణ!",
      "",
      "శ్రీ మహాలక్ష్మీ అమ్మవారి కోటినామ జప మహాయజ్ఞంలో భాగస్వామ్యం కావాలని అనుకుంటున్నాను.",
      "",
      `పేరు: ${name.trim()}`,
      `మొబైల్ నంబర్: ${mobile.trim()}`,
      `ప్రాంతం: ${area}`,
      `గోత్రం: ${gotram.trim() || "—"}`,
      ...(ancestors.trim() ? [`పితృదేవతల పేరు: ${ancestors.trim()}`] : []),
      `పాల్గొనే భక్తుల సంఖ్య: ${count.trim() || "1"}`,
      `జపమాల మరియు హుండీ కలశం: ${needsKalash}`,
      ...(message.trim() ? [`సందేశం: ${message.trim()}`] : []),
      "",
      "దయచేసి కార్యక్రమ వివరాలను తెలియజేయగలరు.",
      "",
      "ధన్యవాదాలు స్వామి 🙏",
    ];

    const url = `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="yagnam-registration" className="py-16 sm:py-20 bg-ivory">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          eyebrowTe="నమోదు & సంప్రదింపులు"
          titleTe="మీరు కూడా ఈ మహాయజ్ఞంలో భాగస్వాములు అవ్వాలనుకుంటున్నారా?"
          subtitleTe="కలశం స్వీకరించడానికి, నామ జప కార్యక్రమంలో పాల్గొనడానికి లేదా పుష్కర కైంకర్యం సమర్పించడానికి సంప్రదించండి"
        />

        {/* Quick Questions & Direct Phone Buttons */}
        <div className="rounded-3xl border-2 border-gold/50 bg-sandalwood-light p-6 sm:p-8 text-center space-y-5">
          <ul className="space-y-1.5 text-base sm:text-lg font-semibold text-maroon">
            <li>• కలశం స్వీకరించాలని అనుకుంటున్నారా?</li>
            <li>• నామ జప కార్యక్రమంలో పాల్గొనాలని అనుకుంటున్నారా?</li>
            <li>• పుష్కర కైంకర్యం సమర్పించాలని అనుకుంటున్నారా?</li>
          </ul>
          <p className="text-sm sm:text-base text-brown">
            అయితే వెంటనే కింది నంబర్లను సంప్రదించండి:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`tel:+${CONTACT_INFO.primaryPhoneDigits}`}
              className="inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-3 text-base font-bold text-gold-soft shadow border border-gold/60 hover:bg-maroon-deep transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>{CONTACT_INFO.primaryPhoneDisplay}</span>
            </a>
            <a
              href={`tel:+${CONTACT_INFO.secondaryPhoneDigits}`}
              className="inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-3 text-base font-bold text-gold-soft shadow border border-gold/60 hover:bg-maroon-deep transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>{CONTACT_INFO.secondaryPhoneDisplay}</span>
            </a>
          </div>
          <div className="flex items-start justify-center gap-2 text-xs sm:text-sm text-brown-muted max-w-2xl mx-auto pt-1">
            <Info className="h-4 w-4 text-maroon shrink-0 mt-0.5" />
            <p className="text-left sm:text-center">
              {MAHALAKSHMI_YAGNAM_DATA.registrationStatusNoteTe}
            </p>
          </div>
        </div>

        {/* Static WhatsApp Registration Form (No Database) */}
        <form
          onSubmit={handleSubmit}
          className="temple-card rounded-3xl p-6 sm:p-8 bg-ivory border-2 border-gold/45 shadow-md space-y-5"
        >
          <div className="text-center space-y-1">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-maroon">
              నమోదు వివరాల పత్రం (వాట్సాప్ ద్వారా పంపబడును)
            </h3>
            <p className="text-xs sm:text-sm text-brown-muted">
              ఇది స్టాటిక్ వెబ్‌సైట్ కావున డేటాబేస్ ఉండదు. మీరు నమోదు చేసిన వివరాలు నేరుగా ట్రస్ట్ వాట్సాప్ నంబర్‌కు పంపబడతాయి.
            </p>
          </div>

          {error && (
            <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-medium text-red-800">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-brown">
                మీ పూర్తి పేరు <span className="text-maroon">*</span>
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="మీ పూర్తి పేరు నమోదు చేయండి"
                className="w-full rounded-xl border border-gold/50 bg-sandalwood-light/40 px-4 py-2.5 text-sm text-brown focus:border-maroon focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-brown">
                మొబైల్ నంబర్ <span className="text-maroon">*</span>
              </span>
              <input
                type="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                required
                placeholder="ఉదా: 9876543210"
                className="w-full rounded-xl border border-gold/50 bg-sandalwood-light/40 px-4 py-2.5 text-sm text-brown focus:border-maroon focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-brown">
                గ్రామం లేదా ప్రాంతం <span className="text-maroon">*</span>
              </span>
              <input
                type="text"
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                required
                placeholder="మీ గ్రామం లేదా ప్రాంతం"
                className="w-full rounded-xl border border-gold/50 bg-sandalwood-light/40 px-4 py-2.5 text-sm text-brown focus:border-maroon focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-brown">జిల్లా</span>
              <input
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="మీ జిల్లా పేరు"
                className="w-full rounded-xl border border-gold/50 bg-sandalwood-light/40 px-4 py-2.5 text-sm text-brown focus:border-maroon focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-brown">
                గోత్రం (ఐచ్ఛికం)
              </span>
              <input
                type="text"
                value={gotram}
                onChange={(e) => setGotram(e.target.value)}
                placeholder="గోత్రం పేరు"
                className="w-full rounded-xl border border-gold/50 bg-sandalwood-light/40 px-4 py-2.5 text-sm text-brown focus:border-maroon focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-brown">
                పితృదేవతల పేరు (ఐచ్ఛికం)
              </span>
              <input
                type="text"
                value={ancestors}
                onChange={(e) => setAncestors(e.target.value)}
                placeholder="స్మరణార్థం పేర్లు"
                className="w-full rounded-xl border border-gold/50 bg-sandalwood-light/40 px-4 py-2.5 text-sm text-brown focus:border-maroon focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-brown">
                పాల్గొనదలచిన భక్తుల సంఖ్య
              </span>
              <input
                type="number"
                min="1"
                value={count}
                onChange={(e) => setCount(e.target.value)}
                className="w-full rounded-xl border border-gold/50 bg-sandalwood-light/40 px-4 py-2.5 text-sm text-brown focus:border-maroon focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-brown">
                జపమాల మరియు హుండీ కలశం అవసరమా?
              </span>
              <select
                value={needsKalash}
                onChange={(e) => setNeedsKalash(e.target.value)}
                className="w-full rounded-xl border border-gold/50 bg-sandalwood-light/40 px-4 py-2.5 text-sm text-brown focus:border-maroon focus:outline-none"
              >
                <option value="అవును, కావాలి">అవును, కావాలి</option>
                <option value="ఇప్పటికే స్వీకరించాము">ఇప్పటికే స్వీకరించాము</option>
                <option value="వివరాలు తెలుసుకోవాలి">వివరాలు తెలుసుకోవాలి</option>
              </select>
            </label>
          </div>

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-brown">మీ సందేశం</span>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="ఏవైనా ఇతర వివరాలు ఉంటే ఇక్కడ వ్రాయండి..."
              className="w-full rounded-xl border border-gold/50 bg-sandalwood-light/40 px-4 py-2.5 text-sm text-brown focus:border-maroon focus:outline-none"
            />
          </label>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[#1F8A4C] px-7 py-3.5 text-sm sm:text-base font-bold text-white shadow-md hover:bg-[#19733F] transition-colors cursor-pointer"
            >
              <MessageCircle className="h-5 w-5" />
              <span>వాట్సాప్ ద్వారా నమోదు పంపండి</span>
            </button>
            <a
              href={`tel:+${CONTACT_INFO.primaryPhoneDigits}`}
              className="inline-flex items-center gap-2 rounded-full border-2 border-maroon px-6 py-3 text-sm sm:text-base font-bold text-maroon hover:bg-maroon hover:text-ivory transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>ఫోన్ చేయండి</span>
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
