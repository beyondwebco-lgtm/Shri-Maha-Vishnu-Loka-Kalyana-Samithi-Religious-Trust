import type { Metadata } from "next";
import React from "react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { NewsSection } from "@/components/NewsSection";

export const metadata: Metadata = {
  title: "వార్తలు మరియు మీడియా",
  description:
    "ది లీడర్స్ పేజ్ మరియు తెలుగు దినపత్రికలలో శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ సేవలపై ప్రచురించబడిన వార్తా కథనాలు మరియు పత్రికా క్లిప్పింగులు.",
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  return (
    <>
      <PageHeroBanner
        titleTe="వార్తలు మరియు మీడియా కథనాలు"
        subtitleTe="పత్రికా క్లిప్పింగులు, ఆన్‌లైన్ కథనాలు మరియు సమితి కార్యక్రమాల మీడియా కవరేజీ"
        breadcrumbTe="వార్తలు"
      />
      <section className="py-16 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <NewsSection />
        </div>
      </section>
    </>
  );
}
