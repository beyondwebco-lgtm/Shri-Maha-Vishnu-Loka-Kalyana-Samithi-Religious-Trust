import type { Metadata } from "next";
import React from "react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "చిత్రమాలిక",
  description:
    "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ నిర్వహించిన శ్రీనివాస కల్యాణాలు, యాగాలు, అన్నదానం మరియు సేవా కార్యక్రమాల ఛాయాచిత్రాలు.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHeroBanner
        titleTe="మా కార్యక్రమాల చిత్రమాలిక"
        subtitleTe="ఆధ్యాత్మిక ఉత్సవాలు, అన్నదానం, ఆలయ ప్రతిష్ఠాపనలు మరియు సేవా కార్యక్రమాల అధీకృత ఛాయాచిత్రాలు"
        breadcrumbTe="చిత్రమాలిక"
      />
      <section className="py-16 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
