import React from "react";

export function ShankhaChakraDivider({
  className = "",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const strokeColor = light ? "#F5E6CC" : "#D4AF37";
  const accentColor = light ? "#F59E0B" : "#800020";

  return (
    <div
      className={`flex items-center justify-center gap-3 my-4 ${className}`}
      aria-hidden="true"
    >
      <span
        className="h-px w-12 sm:w-20"
        style={{
          background: `linear-gradient(90deg, transparent, ${strokeColor})`,
        }}
      />
      {/* Shankha (Conch) */}
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        className="shrink-0"
      >
        <path
          d="M12 3C8.5 3 6 6 6 10c0 3.5 2.5 6.8 6 11 3.5-4.2 6-7.5 6-11 0-4-2.5-7-6-7Z"
          stroke={strokeColor}
          strokeWidth="1.5"
        />
        <path
          d="M9 9.5c1.2-1 4.8-1 6 0M9.5 13c1 .8 4 .8 5 0"
          stroke={strokeColor}
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>

      {/* Urdhva Pundra (Tirunamam) + Lotus */}
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        className="shrink-0"
      >
        <path
          d="M7 5v11c0 3.8 3.1 6.8 7 6.8s7-3 7-6.8V5"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M14 6v12"
          stroke={accentColor}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="14" cy="24.5" r="1.5" fill={strokeColor} />
      </svg>

      {/* Sudarshana Chakra */}
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        className="shrink-0"
      >
        <circle cx="12" cy="12" r="7" stroke={strokeColor} strokeWidth="1.5" />
        <circle cx="12" cy="12" r="2.2" fill={accentColor} />
        <path
          d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"
          stroke={strokeColor}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      <span
        className="h-px w-12 sm:w-20"
        style={{
          background: `linear-gradient(90deg, ${strokeColor}, transparent)`,
        }}
      />
    </div>
  );
}

export function LotusBadge({ className = "" }: { className?: string }) {
  return (
    <svg
      width="28"
      height="20"
      viewBox="0 0 36 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 3c-2.8 4-3.5 9-1.5 13 2-4 1.3-9 1.5-13Zm0 0c2.8 4 3.5 9 1.5 13"
        stroke="#D4AF37"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M16.5 16C12 14.5 8 10.5 6 6c3.8 1.5 7.5 4.2 10.5 10Zm3 0C24 14.5 28 10.5 30 6c-3.8 1.5-7.5 4.2-10.5 10Z"
        stroke="#D4AF37"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
        <path
          d="M13 18.5c-4.5 0-8-1.5-10-4 3.2.2 6.8 1.3 10 4Zm10 0c4.5 0 8-1.5 10-4-3.2.2-6.8 1.3-10 4Z"
          stroke="#800020"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    );
}

export function FacebookIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function SectionHeader({
  eyebrowTe,
  titleTe,
  subtitleTe,
  centered = true,
  light = false,
}: {
  eyebrowTe?: string;
  titleTe: string;
  subtitleTe?: string;
  centered?: boolean;
  light?: boolean;
}) {
  return (
    <div
      className={`mb-10 md:mb-12 ${
        centered ? "text-center max-w-3xl mx-auto" : "max-w-3xl"
      }`}
    >
      {eyebrowTe && (
        <p
          className={`inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wide px-3.5 py-1 rounded-full mb-3 ${
            light
              ? "bg-white/15 text-gold-soft border border-gold/40"
              : "bg-sandalwood text-maroon border border-gold/40"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-saffron" />
          {eyebrowTe}
        </p>
      )}
      <h2
        className={`font-serif text-2xl sm:text-3xl md:text-4xl font-bold leading-snug ${
          light ? "text-ivory" : "text-maroon"
        }`}
      >
        {titleTe}
      </h2>
      {centered && <ShankhaChakraDivider light={light} />}
      {subtitleTe && (
        <p
          className={`mt-3 text-base sm:text-lg leading-relaxed ${
            light ? "text-sandalwood" : "text-brown-muted"
          }`}
        >
          {subtitleTe}
        </p>
      )}
    </div>
  );
}
