import type { Metadata } from "next";
import React from "react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { VideoGallerySection } from "@/components/VideoGallerySection";

export const metadata: Metadata = {
  title: "వీడియోలు",
  description:
    "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ నిర్వహించిన ఆధ్యాత్మిక మరియు సేవా కార్యక్రమాల వీడియోలు.",
  alternates: { canonical: "/videos" },
};

export default function VideosPage() {
  return (
    <>
      <PageHeroBanner
        titleTe="మా కార్యక్రమాల వీడియోలు"
        subtitleTe="శ్రీనివాస కల్యాణాలు, అన్నదాన సేవలు మరియు ఆధ్యాత్మిక కార్యక్రమాల వీడియో దృశ్యాలు"
        breadcrumbTe="వీడియోలు"
      />
      <section className="py-16 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <VideoGallerySection />
        </div>
      </section>
    </>
  );
}
