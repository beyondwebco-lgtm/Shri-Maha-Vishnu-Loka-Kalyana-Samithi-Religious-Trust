import type { Metadata } from "next";
import React from "react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SectionHeader } from "@/components/SacredMotifs";
import { FadeInSection, StaggerCard } from "@/components/MotionPrimitives";
import { ScrollTimelineContainer } from "@/components/ScrollTransitions";
import { TrustCertifications } from "@/components/TrustCertifications";
import {
  TRUST_INFO,
  TRUST_MEMBERS,
  TRUST_JOURNEY,
  SPIRITUAL_MILESTONE_STATS,
} from "@/data/trust";

export const metadata: Metadata = {
  title: "మా గురించి",
  description:
    "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ చరిత్ర, స్థాపన, లక్ష్యాలు, ట్రస్ట్ సభ్యులు మరియు సేవా ప్రస్థానం గురించి తెలుసుకోండి.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeroBanner
        titleTe="మా సమితి గురించి"
        subtitleTe={`${TRUST_INFO.nameTe} • ${TRUST_INFO.taglineTe}`}
        breadcrumbTe="మా గురించి"
      />

      {/* History & Purpose */}
      <section className="py-16 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <FadeInSection className="lg:col-span-5">
              <div className="temple-card rounded-2xl p-3">
                <img
                  src="/images/spiritual/ttd-ratham-kalyanam.webp"
                  alt="శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక సేవా కార్యక్రమం"
                  className="w-full h-auto rounded-xl object-cover"
                />
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-center text-xs font-semibold text-maroon">
                  <div className="rounded-lg bg-sandalwood p-2">
                    స్థాపన: {TRUST_INFO.establishedDateTe}
                  </div>
                  <div className="rounded-lg bg-sandalwood p-2">
                    రి.నెం: {TRUST_INFO.registrationNumber}
                  </div>
                  <div className="rounded-lg bg-sandalwood p-2">
                    80G &amp; FCRA అనుమతి
                  </div>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection delay={0.1} className="lg:col-span-7 space-y-4">
              <p className="font-serif text-lg sm:text-xl font-bold text-saffron-deep">
                {TRUST_INFO.greetingHeadingTe}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-maroon">
                {TRUST_INFO.greetingSubheadingTe}
              </h2>
              {TRUST_INFO.aboutParagraphsTe.map((para, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-[17px] text-brown leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </FadeInSection>
          </div>

          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {SPIRITUAL_MILESTONE_STATS.map((stat, idx) => (
              <StaggerCard
                key={stat.id}
                index={idx}
                className="temple-card rounded-2xl p-5 text-center"
              >
                <p className="font-serif text-2xl sm:text-3xl font-bold text-maroon">
                  {stat.valueTe}
                </p>
                <p className="mt-1 font-serif text-base font-bold text-saffron-deep">
                  {stat.labelTe}
                </p>
                <p className="mt-1 text-xs text-brown-muted">{stat.detailTe}</p>
              </StaggerCard>
            ))}
          </div>
        </div>
      </section>

      {/* Vision, Mission, Values */}
      <section className="py-14 bg-sandalwood-light/65 border-y border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrowTe="సమితి సిద్ధాంతం"
            titleTe="దార్శనికత • లక్ష్యం • విలువలు"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="temple-card rounded-2xl p-6">
              <h3 className="font-serif text-xl font-bold text-maroon">
                మా దార్శనికత
              </h3>
              <p className="mt-2.5 text-base text-brown-muted leading-relaxed">
                {TRUST_INFO.visionTe}
              </p>
            </div>
            <div className="temple-card rounded-2xl p-6">
              <h3 className="font-serif text-xl font-bold text-maroon">
                మా లక్ష్యం
              </h3>
              <p className="mt-2.5 text-base text-brown-muted leading-relaxed">
                {TRUST_INFO.missionTe}
              </p>
            </div>
            <div className="temple-card rounded-2xl p-6">
              <h3 className="font-serif text-xl font-bold text-maroon">
                మా విలువలు
              </h3>
              <p className="mt-2.5 text-base text-brown-muted leading-relaxed">
                {TRUST_INFO.valuesTe}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Certifications (12A, 80G, FCRA) */}
      <TrustCertifications />

      {/* Verified Trust Members */}
      <section className="py-16 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrowTe="ట్రస్ట్ కార్యవర్గం"
            titleTe="సమితి సభ్యులు మరియు ధర్మకర్తలు"
            subtitleTe="శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ బాధ్యతలు నిర్వహిస్తున్న గౌరవ సభ్యులు"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TRUST_MEMBERS.map((member, idx) => (
              <StaggerCard
                key={member.id}
                index={idx}
                className="temple-card rounded-2xl overflow-hidden flex flex-col items-center text-center p-5"
              >
                {member.image ? (
                  <div className="h-44 w-44 overflow-hidden rounded-full border-2 border-gold/60 bg-sandalwood mb-4">
                    <img
                      src={member.image}
                      alt={member.nameTe}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="h-44 w-44 rounded-full border-2 border-gold/40 bg-sandalwood flex items-center justify-center mb-4">
                    <span className="font-serif text-3xl font-bold text-maroon">
                      శ్రీ
                    </span>
                  </div>
                )}
                <h3 className="font-serif text-lg font-bold text-maroon leading-snug">
                  {member.nameTe}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-saffron-deep">
                  {member.roleTe}
                </p>
              </StaggerCard>
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="py-16 bg-sandalwood-light/60 border-t border-gold/25">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrowTe="2013 – నేటి వరకు"
            titleTe="మా సేవా ప్రస్థానం"
          />
          <ScrollTimelineContainer>
            {TRUST_JOURNEY.map((m, idx) => (
              <StaggerCard
                key={m.id}
                index={idx}
                className="relative temple-card rounded-2xl p-5"
              >
                <span
                  className="absolute -left-[35px] sm:-left-[47px] top-6 h-4 w-4 rounded-full bg-saffron border-4 border-ivory ring-2 ring-gold"
                  aria-hidden="true"
                />
                <span className="inline-block rounded-full bg-sandalwood px-3 py-0.5 text-xs font-bold text-maroon">
                  {m.periodTe}
                </span>
                <h3 className="mt-2 font-serif text-lg font-bold text-maroon">
                  {m.titleTe}
                </h3>
                <p className="mt-1.5 text-sm sm:text-base text-brown-muted leading-relaxed">
                  {m.descriptionTe}
                </p>
              </StaggerCard>
            ))}
          </ScrollTimelineContainer>
        </div>
      </section>
    </>
  );
}
