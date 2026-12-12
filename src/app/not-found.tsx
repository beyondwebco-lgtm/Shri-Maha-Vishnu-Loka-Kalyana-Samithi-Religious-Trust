import React from "react";
import Link from "next/link";
import { Home } from "lucide-react";
import { ShankhaChakraDivider } from "@/components/SacredMotifs";

export default function NotFound() {
  return (
    <section className="py-24 bg-ivory text-center px-4">
      <div className="mx-auto max-w-xl temple-card rounded-3xl p-8 sm:p-12">
        <p className="font-serif text-5xl font-bold text-maroon">404</p>
        <ShankhaChakraDivider />
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-maroon mt-2">
          మీరు వెతుకుతున్న పేజీ కనుగొనబడలేదు
        </h1>
        <p className="mt-3 text-base text-brown-muted leading-relaxed">
          దయచేసి ముఖపుటకు తిరిగి వెళ్లి మా ఆధ్యాత్మిక మరియు సేవా కార్యక్రమాలను
          వీక్షించండి.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-3 text-base font-bold text-ivory hover:bg-maroon-deep transition-colors border border-gold/50"
        >
          <Home className="h-4 w-4 text-gold-soft" />
          <span>ముఖపుటకు వెళ్లండి</span>
        </Link>
      </div>
    </section>
  );
}
