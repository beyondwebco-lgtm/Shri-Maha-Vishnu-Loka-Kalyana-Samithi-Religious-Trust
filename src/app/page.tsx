import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  MapPin,
  Award,
  Quote,
  Sparkles,
  Heart,
  Compass,
  Shield,
  ExternalLink,
} from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import {
  SectionHeader,
  LotusBadge,
} from "@/components/SacredMotifs";
import { FadeInSection, StaggerCard } from "@/components/MotionPrimitives";
import {
  ScrollQuoteBanner,
  ScrollTimelineContainer,
  ImageScrollReveal,
} from "@/components/ScrollTransitions";
import { GalleryGrid } from "@/components/GalleryGrid";
import { NewsSection } from "@/components/NewsSection";
import { VideoGallerySection } from "@/components/VideoGallerySection";
import { DonationSection } from "@/components/DonationSection";
import { ContactSectionBlock } from "@/components/ContactSectionBlock";
import { PushkaramCountdown } from "@/components/PushkaramCountdown";
import { AnnadanamCalculator } from "@/components/AnnadanamCalculator";
import {
  PushkaramServicesSection,
  PitruAnnadanamSection,
  YourSupportSection,
} from "@/components/PushkaramServicesSection";
import { DonorRegistrationForm } from "@/components/DonorRegistrationForm";
import { TrustAchievements } from "@/components/TrustAchievements";
import { PUSHKARAM_2028_DATA } from "@/data/pushkaram2028";
import { MAHALAKSHMI_YAGNAM_DATA } from "@/data/mahalakshmiYagnam";
import {
  TRUST_INFO,
  TRUST_JOURNEY,
} from "@/data/trust";
import { FOUNDER_DATA } from "@/data/founder";
import { SPIRITUAL_ACTIVITIES } from "@/data/spiritualActivities";
import { SOCIAL_SERVICES } from "@/data/socialServices";
import { EVENTS } from "@/data/events";
import { ACHIEVEMENTS } from "@/data/achievements";

export default function HomePage() {
  const sortedEvents = [...EVENTS].sort((a, b) =>
    b.isoDate.localeCompare(a.isoDate)
  );

  return (
    <>
      {/* Section 01: Spiritual Hero Section */}
      <HeroSection />

      {/* Featured Announcement: Sri Mahalakshmi Kotinama Japa Mahayagnam */}
      <section className="py-12 sm:py-16 bg-gradient-to-br from-[#4A0012] via-maroon to-[#3A000D] text-ivory border-b-4 border-gold/70 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-black/25 px-4 py-1 text-xs sm:text-sm font-bold text-gold-soft">
                <Sparkles className="h-4 w-4 text-saffron" />
                <span>{MAHALAKSHMI_YAGNAM_DATA.eyebrowTe}</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-ivory leading-snug">
                {MAHALAKSHMI_YAGNAM_DATA.pageTitleTe}
              </h2>
              <p className="text-sm sm:text-lg text-sandalwood leading-relaxed">
                {MAHALAKSHMI_YAGNAM_DATA.subtitleTe} • ప్రతిరోజూ 108 సార్లు{" "}
                <strong className="text-gold-soft">
                  {MAHALAKSHMI_YAGNAM_DATA.mahamantramTe}
                </strong>
              </p>
              <p className="text-xs sm:text-sm text-sandalwood/90">
                {MAHALAKSHMI_YAGNAM_DATA.programPeriodTe}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/mahalakshmi-kotinama-japa-yagnam"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-saffron via-gold to-saffron-deep px-6 py-3 text-sm sm:text-base font-bold text-brown shadow-lg hover:brightness-105 transition-all"
                >
                  <span>మహాయజ్ఞం వివరాలు చూడండి</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/mahalakshmi-kotinama-japa-yagnam#yagnam-registration"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-gold px-5 py-3 text-sm sm:text-base font-bold text-ivory hover:bg-white/10 transition-colors"
                >
                  <span>భాగస్వాములు కండి</span>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border-2 border-gold/70 shadow-2xl bg-black/20">
                <img
                  src={MAHALAKSHMI_YAGNAM_DATA.heroImage}
                  alt={MAHALAKSHMI_YAGNAM_DATA.heroImageAltTe}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Achievements & 8 Core Services */}
      <TrustAchievements />

      {/* 2028 Krishna Pushkaram Mahotsavam & Countdown Section */}
      <section
        id="krishna-pushkaralu-2028"
        className="py-16 sm:py-20 bg-sandalwood-light/70 border-b border-gold/25"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            eyebrowTe={`${PUSHKARAM_2028_DATA.proposedDatesTe} (ప్రతిపాదిత తేదీలు)`}
            titleTe={PUSHKARAM_2028_DATA.titleTe}
            subtitleTe={PUSHKARAM_2028_DATA.servicesHeadingTe}
          />

          <PushkaramCountdown />

          <PushkaramServicesSection />

          <div className="text-center">
            <Link
              href="/krishna-pushkaralu-2028"
              className="inline-flex items-center gap-2 rounded-full bg-maroon px-7 py-3.5 text-sm sm:text-base font-bold text-ivory shadow border border-gold/50 hover:bg-maroon-deep transition-colors"
            >
              <span>కృష్ణా పుష్కరాల ప్రత్యేక పేజీని చూడండి</span>
              <ArrowRight className="h-4 w-4 text-gold-soft" />
            </Link>
          </div>
        </div>
      </section>

      {/* Maha Annadanam - Rs. 80 Interactive Section & Pitru Smarana */}
      <section id="annadanam-80" className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            eyebrowTe="2028 పుష్కర మహా అన్నప్రసాద వితరణ"
            titleTe="మహా అన్నదానం – ₹80 విరాళం"
            subtitleTe="మీరు ఇచ్చే చిన్న ₹80 సహకారంతో ఒక భక్తుడికి కడుపునిండా అన్నప్రసాదం"
          />

          <AnnadanamCalculator />

          <PitruAnnadanamSection />
        </div>
      </section>

      {/* Section 02: About the Trust */}
      <section id="about" className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrowTe={TRUST_INFO.taglineTe}
            titleTe="మా సమితి గురించి"
            subtitleTe="హనుమాన్ జంక్షన్, బాపులపాడు కేంద్రంగా సనాతన ధర్మ సేవ మరియు మానవ సేవలో నిరంతర ప్రస్థానం"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <ImageScrollReveal className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border-2 border-gold/50 shadow-xl bg-sandalwood-light p-2">
                <img
                  src="/images/spiritual/ttd-ratham-kalyanam.webp"
                  alt="శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ ధార్మిక సేవా కార్యక్రమం"
                  className="w-full h-auto rounded-xl object-cover"
                />
                <div className="mt-3 px-3 pb-2 flex items-center justify-between text-xs font-semibold text-maroon">
                  <span>స్థాపన: {TRUST_INFO.establishedDateTe}</span>
                  <span>రి.నెం: {TRUST_INFO.registrationNumber}</span>
                </div>
              </div>
            </ImageScrollReveal>

            <FadeInSection delay={0.1} className="lg:col-span-7 space-y-4">
              <p className="font-serif text-lg sm:text-xl font-bold text-saffron-deep">
                {TRUST_INFO.greetingHeadingTe}
              </p>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-maroon">
                {TRUST_INFO.greetingSubheadingTe}
              </h3>
              {TRUST_INFO.aboutParagraphsTe.slice(0, 3).map((para, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-[17px] text-brown leading-relaxed"
                >
                  {para}
                </p>
              ))}

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-3 text-sm sm:text-base font-bold text-ivory shadow hover:bg-maroon-deep transition-colors border border-gold/50"
                >
                  <span>మరింత తెలుసుకోండి</span>
                  <ArrowRight className="h-4 w-4 text-gold-soft" />
                </Link>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Section 03: Founder Profile */}
      <section
        id="founder"
        className="py-16 sm:py-20 bg-sandalwood-light/70 border-y border-gold/25"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrowTe="ధర్మ సేవలో ఒక మహోన్నత ప్రయాణం"
            titleTe="మా వ్యవస్థాపకులు"
            subtitleTe={FOUNDER_DATA.designationTe}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Founder Portrait */}
            <FadeInSection className="lg:col-span-4">
              <div className="temple-card rounded-2xl p-3 sm:p-4 text-center">
                <div className="overflow-hidden rounded-xl border border-gold/40 bg-sandalwood">
                  <img
                    src={FOUNDER_DATA.primaryImage}
                    alt={FOUNDER_DATA.portraitAltTe}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="mt-4 font-serif text-xl font-bold text-maroon">
                  {FOUNDER_DATA.nameTe}
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-saffron-deep">
                  {FOUNDER_DATA.professionTe}
                </p>
                <p className="mt-2 text-xs text-brown-muted">
                  జన్మదినం: {FOUNDER_DATA.dateOfBirthTe} • హనుమాన్ జంక్షన్
                </p>
              </div>
            </FadeInSection>

            {/* Founder Bio + Verified Message */}
            <FadeInSection delay={0.1} className="lg:col-span-8 space-y-6">
              <div className="temple-card rounded-2xl p-6 sm:p-8 space-y-4">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-maroon">
                  వ్యక్తిగత పరిచయం మరియు ఆధ్యాత్మిక ప్రయాణం
                </h3>
                {FOUNDER_DATA.backgroundTe.map((p, i) => (
                  <p key={i} className="text-base text-brown leading-relaxed">
                    {p}
                  </p>
                ))}
                <p className="text-base text-brown leading-relaxed">
                  {FOUNDER_DATA.spiritualJourneyTe[0]}
                </p>
                <p className="text-base text-brown leading-relaxed">
                  {FOUNDER_DATA.socialJourneyTe[0]}
                </p>

                <div className="pt-2">
                  <p className="text-xs font-bold text-maroon mb-2.5">
                    పొందిన వైదిక బిరుదులు మరియు సత్కారాలు:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {FOUNDER_DATA.titlesTe.map((title) => (
                      <span
                        key={title}
                        className="rounded-full bg-sandalwood px-3 py-1 text-xs font-semibold text-maroon border border-gold/35"
                      >
                        {title}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dedicated Founder Message */}
              <div className="rounded-2xl bg-maroon-deep text-ivory p-6 sm:p-8 border border-gold/50 shadow-lg relative overflow-hidden">
                <Quote
                  className="absolute top-4 right-5 h-12 w-12 text-gold/20"
                  aria-hidden="true"
                />
                <p className="text-xs font-bold text-gold-soft uppercase tracking-wider mb-2">
                  వ్యవస్థాపకుల సందేశం
                </p>
                <blockquote className="font-serif text-lg sm:text-xl font-semibold text-ivory leading-relaxed">
                  “{FOUNDER_DATA.quotesTe[0].textTe}”
                </blockquote>
                <p className="mt-3 text-sm text-sandalwood/90 leading-relaxed">
                  “{FOUNDER_DATA.quotesTe[1].textTe}”
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-gold/25 pt-4">
                  <span className="text-xs sm:text-sm font-semibold text-gold-soft">
                    — {FOUNDER_DATA.nameTe}
                  </span>
                  <Link
                    href="/founder"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-saffron hover:text-gold-soft transition-colors"
                  >
                    <span>పూర్తి జీవిత చరిత్ర చూడండి</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Section 04: Vision, Mission and Values */}
      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrowTe="సమితి ఆదర్శాలు"
            titleTe="మా దార్శనికత • లక్ష్యం • విలువలు"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StaggerCard index={0} className="temple-card rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between mb-4">
                <div className="h-12 w-12 rounded-xl bg-sandalwood flex items-center justify-center text-maroon border border-gold/40">
                  <Compass className="h-6 w-6" />
                </div>
                <LotusBadge />
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-maroon">
                మా దార్శనికత
              </h3>
              <p className="mt-3 text-base text-brown-muted leading-relaxed">
                {TRUST_INFO.visionTe}
              </p>
            </StaggerCard>

            <StaggerCard index={1} className="temple-card rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between mb-4">
                <div className="h-12 w-12 rounded-xl bg-sandalwood flex items-center justify-center text-maroon border border-gold/40">
                  <Sparkles className="h-6 w-6" />
                </div>
                <LotusBadge />
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-maroon">
                మా లక్ష్యం
              </h3>
              <p className="mt-3 text-base text-brown-muted leading-relaxed">
                {TRUST_INFO.missionTe}
              </p>
            </StaggerCard>

            <StaggerCard index={2} className="temple-card rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between mb-4">
                <div className="h-12 w-12 rounded-xl bg-sandalwood flex items-center justify-center text-maroon border border-gold/40">
                  <Shield className="h-6 w-6" />
                </div>
                <LotusBadge />
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-maroon">
                మా విలువలు
              </h3>
              <p className="mt-3 text-base text-brown-muted leading-relaxed">
                {TRUST_INFO.valuesTe}
              </p>
            </StaggerCard>
          </div>
        </div>
      </section>

      {/* Section 05: Religious Activities */}
      <section
        id="spiritual-activities"
        className="py-16 sm:py-20 bg-sandalwood-light/60 border-y border-gold/25"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrowTe="సనాతన ధర్మ పరిరక్షణ"
            titleTe="మా ఆధ్యాత్మిక కార్యక్రమాలు"
            subtitleTe="శ్రీనివాస కల్యాణాలు, యజ్ఞయాగాదులు, ఆలయ జీర్ణోద్ధరణ మరియు వేద సంస్కృతి పరిరక్షణ"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SPIRITUAL_ACTIVITIES.map((item, idx) => (
              <StaggerCard
                key={item.id}
                index={idx}
                className="temple-card rounded-2xl overflow-hidden flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="relative h-56 w-full overflow-hidden bg-sandalwood">
                    <img
                      src={item.image}
                      alt={item.altTe}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-maroon/90 px-3 py-1 text-xs font-semibold text-gold-soft border border-gold/40">
                      {item.categoryTe}
                    </span>
                  </div>
                  <div className="p-5 sm:p-6">
                    {item.dateTe && (
                      <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-saffron-deep mb-2">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{item.dateTe}</span>
                      </p>
                    )}
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-maroon leading-snug">
                      {item.titleTe}
                    </h3>
                    <p className="mt-2.5 text-sm text-brown-muted leading-relaxed">
                      {item.shortDescriptionTe}
                    </p>
                  </div>
                </div>
                <div className="px-5 sm:px-6 pb-5 pt-1">
                  <Link
                    href="/spiritual-activities"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-maroon hover:text-saffron-deep transition-colors"
                  >
                    <span>కార్యక్రమం వివరాలు</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </StaggerCard>
            ))}
          </div>
        </div>
      </section>

      {/* Section 06: Social Service Activities */}
      <section id="social-services" className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrowTe="సేవా భావంతో సమాజ శ్రేయస్సు కోసం"
            titleTe="మానవ సేవే మాధవ సేవ"
            subtitleTe="అన్నదానం, దివ్యాంగ విద్యార్థుల విద్యకు సహాయం, నిత్యావసరాల పంపిణీ మరియు విపత్తు సహాయక చర్యలు"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOCIAL_SERVICES.map((service, idx) => (
              <StaggerCard
                key={service.id}
                index={idx}
                className="temple-card rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 w-full overflow-hidden bg-sandalwood">
                    <img
                      src={service.image}
                      alt={service.altTe}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-ivory/95 px-3 py-1 text-xs font-bold text-maroon border border-gold/50">
                      {service.categoryTe}
                    </span>
                  </div>
                  <div className="p-5 sm:p-6">
                    {service.frequencyOrDateTe && (
                      <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-saffron-deep mb-2">
                        <Heart className="h-3.5 w-3.5" />
                        <span>{service.frequencyOrDateTe}</span>
                      </p>
                    )}
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-maroon leading-snug">
                      {service.titleTe}
                    </h3>
                    <p className="mt-2.5 text-sm text-brown-muted leading-relaxed">
                      {service.shortDescriptionTe}
                    </p>
                  </div>
                </div>
                <div className="px-5 sm:px-6 pb-5 pt-1">
                  <Link
                    href="/social-services"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-maroon hover:text-saffron-deep transition-colors"
                  >
                    <span>పూర్తి వివరాలు చూడండి</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </StaggerCard>
            ))}
          </div>
        </div>
      </section>

      {/* Section 07: Spiritual Quote Banner (Scroll Parallax) */}
      <ScrollQuoteBanner />

      {/* Section 08: Trust Journey */}
      <section id="journey" className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrowTe="2013 నుండి నేటి వరకు"
            titleTe="మా సేవా ప్రస్థానం"
            subtitleTe="ధార్మిక ట్రస్ట్ స్థాపన నుండి నేటి వరకు సాధించిన ప్రధాన మైలురాళ్లు"
          />

          <ScrollTimelineContainer>
            {TRUST_JOURNEY.map((milestone, idx) => (
              <StaggerCard
                key={milestone.id}
                index={idx}
                className="relative temple-card rounded-2xl p-5 sm:p-6"
              >
                <span
                  className="absolute -left-[35px] sm:-left-[47px] top-6 h-4 w-4 rounded-full bg-saffron border-4 border-ivory ring-2 ring-gold"
                  aria-hidden="true"
                />
                <span className="inline-block rounded-full bg-sandalwood px-3 py-1 text-xs font-bold text-maroon border border-gold/35">
                  {milestone.periodTe}
                </span>
                <h3 className="mt-2.5 font-serif text-lg sm:text-xl font-bold text-maroon">
                  {milestone.titleTe}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-brown-muted leading-relaxed">
                  {milestone.descriptionTe}
                </p>
              </StaggerCard>
            ))}
          </ScrollTimelineContainer>
        </div>
      </section>

      {/* Section 09: Latest Events */}
      <section
        id="events"
        className="py-16 sm:py-20 bg-sandalwood-light/65 border-y border-gold/25"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrowTe="ధార్మిక & సేవా విశేషాలు"
            titleTe="తాజా కార్యక్రమాలు"
            subtitleTe="ట్రస్ట్ ఆధ్వర్యంలో నిర్వహించిన ముఖ్యమైన ఉత్సవాలు మరియు సేవా కార్యక్రమాలు"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedEvents.slice(0, 3).map((ev, idx) => (
              <StaggerCard
                key={ev.id}
                index={idx}
                className="temple-card rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 w-full overflow-hidden bg-sandalwood">
                    <img
                      src={ev.image}
                      alt={ev.altTe}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-maroon/90 px-3 py-1 text-xs font-semibold text-gold-soft border border-gold/40">
                      {ev.categoryTe}
                    </span>
                  </div>
                  <div className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-brown-muted mb-2">
                      <span className="inline-flex items-center gap-1 font-semibold text-saffron-deep">
                        <Calendar className="h-3.5 w-3.5" />
                        {ev.dateTe}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-maroon" />
                        {ev.locationTe}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-maroon leading-snug">
                      {ev.titleTe}
                    </h3>
                    <p className="mt-2.5 text-sm text-brown-muted leading-relaxed">
                      {ev.shortDescriptionTe}
                    </p>
                  </div>
                </div>
                <div className="px-5 sm:px-6 pb-5 pt-2 flex items-center justify-between border-t border-gold/20 mt-2">
                  <Link
                    href={`/events/${ev.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-maroon hover:text-saffron-deep transition-colors"
                  >
                    <span>కార్యక్రమం వివరాలు</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={ev.verification.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-brown-muted hover:text-maroon"
                  >
                    <span>మూలం</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </StaggerCard>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/events"
              className="inline-flex items-center gap-2 rounded-full bg-maroon px-7 py-3.5 text-sm sm:text-base font-bold text-ivory shadow border border-gold/50 hover:bg-maroon-deep transition-colors"
            >
              <span>అన్ని కార్యక్రమాలు చూడండి</span>
              <ArrowRight className="h-4 w-4 text-gold-soft" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 10: Photo Gallery */}
      <section id="gallery" className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrowTe="అధీకృత దృశ్యమాలిక"
            titleTe="మా కార్యక్రమాల చిత్రమాలిక"
            subtitleTe="శ్రీనివాస కల్యాణాలు, యాగాలు, అన్నదానం మరియు సేవా కార్యక్రమాల అరుదైన చిత్రాలు"
          />

          <GalleryGrid maxItems={35} />

          <div className="mt-10 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full border-2 border-maroon px-7 py-3 text-sm sm:text-base font-bold text-maroon hover:bg-maroon hover:text-ivory transition-colors"
            >
              <span>పూర్తి చిత్రమాలిక చూడండి</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 11: Awards and Recognitions */}
      <section
        id="achievements"
        className="py-16 sm:py-20 bg-sandalwood-light/70 border-y border-gold/25"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrowTe="సేవకు గుర్తింపు"
            titleTe="పురస్కారాలు మరియు గుర్తింపులు"
            subtitleTe="వైదిక, ధార్మిక మరియు సామాజిక సేవలకు లభించిన సత్కారాలు మరియు బిరుదులు"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ACHIEVEMENTS.slice(0, 3).map((award, idx) => (
              <StaggerCard
                key={award.id}
                index={idx}
                className="temple-card rounded-2xl overflow-hidden flex flex-col"
              >
                {award.image && (
                  <div className="h-52 w-full overflow-hidden bg-sandalwood">
                    <img
                      src={award.image}
                      alt={award.altTe || award.titleTe}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="p-5 sm:p-6 flex-1">
                  <div className="flex items-center justify-between text-xs font-semibold mb-2">
                    <span className="inline-flex items-center gap-1 text-saffron-deep">
                      <Award className="h-4 w-4" />
                      {award.categoryTe}
                    </span>
                    <span className="text-brown-muted">{award.yearTe}</span>
                  </div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-maroon leading-snug">
                    {award.titleTe}
                  </h3>
                  <p className="mt-2.5 text-sm text-brown-muted leading-relaxed">
                    {award.descriptionTe}
                  </p>
                </div>
              </StaggerCard>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/achievements"
              className="inline-flex items-center gap-2 rounded-full bg-sandalwood px-6 py-3 text-sm sm:text-base font-bold text-maroon border border-gold/50 hover:bg-gold/25 transition-colors"
            >
              <span>అన్ని పురస్కారాలు చూడండి</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 12: News and Media */}
      <section id="news" className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrowTe="పత్రికా కథనాలు"
            titleTe="వార్తలు మరియు మీడియా కథనాలు"
            subtitleTe="ది లీడర్స్ పేజ్ మరియు తెలుగు దినపత్రికలలో ప్రచురించబడిన వార్తా కథనాలు"
          />

          <NewsSection maxItems={3} />

          <div className="mt-10 text-center">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 rounded-full border-2 border-maroon px-7 py-3 text-sm sm:text-base font-bold text-maroon hover:bg-maroon hover:text-ivory transition-colors"
            >
              <span>అన్ని వార్తలు చూడండి</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 13: Video Gallery */}
      <section
        id="videos"
        className="py-16 sm:py-20 bg-sandalwood-light/60 border-y border-gold/25"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrowTe="దృశ్య శ్రవణ విశేషాలు"
            titleTe="మా కార్యక్రమాల వీడియోలు"
            subtitleTe="ట్రస్ట్ నిర్వహించిన ఆధ్యాత్మిక, అన్నదాన మరియు సేవా కార్యక్రమాల వీడియోలు"
          />

          <VideoGallerySection maxItems={3} />

          <div className="mt-10 text-center">
            <Link
              href="/videos"
              className="inline-flex items-center gap-2 rounded-full bg-maroon px-7 py-3 text-sm sm:text-base font-bold text-ivory shadow border border-gold/50 hover:bg-maroon-deep transition-colors"
            >
              <span>అన్ని వీడియోలు చూడండి</span>
              <ArrowRight className="h-4 w-4 text-gold-soft" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 14: Donations & QR + Donor Registration */}
      <section id="donations" className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <SectionHeader
              eyebrowTe="సహకారం • పన్ను మినహాయింపు (80G)"
              titleTe="ధర్మ సేవలో భాగస్వాములు కండి"
              subtitleTe="ధార్మిక మరియు సేవా కార్యక్రమాలలో మీ వంతు సహకారం అందించి, లోక కళ్యాణానికి తోడ్పడండి."
            />

            <DonationSection />
          </div>

          <div className="max-w-4xl mx-auto">
            <DonorRegistrationForm />
          </div>

          <YourSupportSection />
        </div>
      </section>

      {/* Section 15: Contact Section */}
      <section
        id="contact"
        className="py-16 sm:py-20 bg-sandalwood-light/70 border-t border-gold/25"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrowTe="మాతో సంప్రదింపులు"
            titleTe="మమ్మల్ని సంప్రదించండి"
            subtitleTe="ఆధ్యాత్మిక కార్యక్రమాలు, అన్నదాన సేవ లేదా విరాళాల వివరాల కోసం మా కార్యాలయాన్ని సంప్రదించండి."
          />

          <ContactSectionBlock />
        </div>
      </section>
    </>
  );
}
