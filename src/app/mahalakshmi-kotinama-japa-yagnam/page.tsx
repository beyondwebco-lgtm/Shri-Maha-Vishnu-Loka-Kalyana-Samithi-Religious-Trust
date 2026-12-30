import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Heart, Droplets, Stethoscope, Info } from "lucide-react";
import { MahalakshmiYagnamHero } from "@/components/MahalakshmiYagnamHero";
import { KalashDistribution } from "@/components/KalashDistribution";
import { JapaInstructions } from "@/components/JapaInstructions";
import { MonthlyOffering } from "@/components/MonthlyOffering";
import { YagnamTimeline } from "@/components/YagnamTimeline";
import { DevoteesGallery } from "@/components/DevoteesGallery";
import { VideoGallerySection } from "@/components/VideoGallerySection";
import { YagnamRegistration } from "@/components/YagnamRegistration";
import { SpiritualCallToAction } from "@/components/SpiritualCallToAction";
import { DonationSection } from "@/components/DonationSection";
import { SectionHeader } from "@/components/SacredMotifs";
import { MAHALAKSHMI_YAGNAM_DATA } from "@/data/mahalakshmiYagnam";
import { TRUST_INFO } from "@/data/trust";

export const metadata: Metadata = {
  title: "శ్రీ మహాలక్ష్మీ అమ్మవారి కోటినామ జప మహాయజ్ఞం",
  description:
    "2028 కృష్ణా పుష్కర ప్రయుక్త శ్రీ మహాలక్ష్మీ అమ్మవారి కోటినామ జప మహాయజ్ఞం. 1008 మంది భక్తుల లక్ష్యంతో ఒక సంవత్సరం పాటు మహత్తర ఆధ్యాత్మిక కైంకర్యం. మహామంత్రం: ఓం శ్రీం శ్రీయై నమః.",
  alternates: {
    canonical: "/mahalakshmi-kotinama-japa-yagnam",
  },
  openGraph: {
    title: "శ్రీ మహాలక్ష్మీ అమ్మవారి కోటినామ జప మహాయజ్ఞం",
    description:
      "1008 మంది భక్తులతో ఒక సంవత్సరం పాటు మహత్తర ఆధ్యాత్మిక కైంకర్యం (20 అక్టోబర్ 2026 నుండి 09 అక్టోబర్ 2027 వరకు).",
    locale: "te_IN",
    type: "website",
    images: [
      {
        url: MAHALAKSHMI_YAGNAM_DATA.heroImage,
        width: 1200,
        height: 675,
        alt: MAHALAKSHMI_YAGNAM_DATA.heroImageAltTe,
      },
    ],
  },
};

export default function MahalakshmiKotinamaJapaYagnamPage() {
  const { specialMahotsavam, pitruSankalpam } = MAHALAKSHMI_YAGNAM_DATA;

  return (
    <>
      {/* Hero Section */}
      <MahalakshmiYagnamHero />

      {/* Introduction Section */}
      <section id="yagnam-details" className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
          <SectionHeader
            eyebrowTe={TRUST_INFO.greetingHeadingTe}
            titleTe={MAHALAKSHMI_YAGNAM_DATA.introGreetingTe}
            subtitleTe="కృష్ణా పుష్కర ప్రయుక్త శ్రీ మహాలక్ష్మీ అమ్మవారి కోటినామ జప మహాయజ్ఞం పరిచయం"
          />

          <div className="temple-card rounded-3xl p-6 sm:p-10 bg-sandalwood-light/50 border border-gold/45 space-y-4 text-base sm:text-lg text-brown leading-relaxed">
            {MAHALAKSHMI_YAGNAM_DATA.introParagraphsTe.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
            <div className="pt-2 rounded-xl bg-ivory border border-gold/40 p-3.5 text-xs sm:text-sm text-brown-muted flex items-start gap-2.5">
              <Info className="h-4 w-4 text-maroon shrink-0 mt-0.5" />
              <p>{MAHALAKSHMI_YAGNAM_DATA.targetDevoteesNoteTe}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sacred Items: Japamala & Hundi Kalash */}
      <KalashDistribution />

      {/* Step-by-step Japa Instructions + Traditional Guidelines */}
      <JapaInstructions />

      {/* Year-long Mahayagnam Narrative */}
      <section className="py-14 sm:py-16 bg-ivory border-t border-gold/25">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="temple-card rounded-3xl p-6 sm:p-9 bg-gradient-to-br from-sandalwood-light to-ivory border-2 border-gold/50 space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-maroon text-center">
              {MAHALAKSHMI_YAGNAM_DATA.yearLongHeadingTe}
            </h2>
            <div className="flex flex-wrap justify-center gap-4 text-sm sm:text-base font-bold">
              <span className="inline-flex items-center gap-2 rounded-full bg-maroon px-4 py-2 text-gold-soft">
                <Calendar className="h-4 w-4" />
                ప్రారంభం: {MAHALAKSHMI_YAGNAM_DATA.startDateShortTe}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-maroon px-4 py-2 text-gold-soft">
                <Calendar className="h-4 w-4" />
                ముగింపు: {MAHALAKSHMI_YAGNAM_DATA.endDateShortTe}
              </span>
            </div>
            <p className="text-base sm:text-lg text-brown leading-relaxed text-center max-w-3xl mx-auto">
              {MAHALAKSHMI_YAGNAM_DATA.yearLongDescriptionTe}
            </p>
          </div>
        </div>
      </section>

      {/* Monthly Rs. 516 Pushkara Kainkaryam Offering */}
      <MonthlyOffering />

      {/* Timeline */}
      <YagnamTimeline />

      {/* Diwali Special Mahotsavam (NO lucky deep section published) */}
      <section className="py-16 sm:py-20 bg-sandalwood-light/70 border-y border-gold/25">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            eyebrowTe={specialMahotsavam.dateNoteTe}
            titleTe={specialMahotsavam.headingTe}
            subtitleTe={specialMahotsavam.dateTe}
          />

          <div className="temple-card rounded-3xl p-6 sm:p-9 bg-ivory border-2 border-gold/50 space-y-6">
            <p className="text-base sm:text-lg text-brown text-center leading-relaxed">
              {specialMahotsavam.introTe}
            </p>

            <div className="rounded-2xl bg-sandalwood-light/70 border border-gold/40 p-6 max-w-2xl mx-auto space-y-3">
              <h3 className="font-serif text-xl font-bold text-maroon text-center">
                {specialMahotsavam.morningTitleTe}
              </h3>
              <ul className="space-y-2 text-base font-semibold text-brown">
                {specialMahotsavam.morningItemsTe.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 justify-center">
                    <span className="h-2 w-2 rounded-full bg-saffron shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <blockquote className="text-center font-serif text-xl sm:text-2xl font-bold text-maroon px-4">
              “{specialMahotsavam.messageTe}”
            </blockquote>

            <p className="text-center text-xs sm:text-sm text-brown-muted">
              {specialMahotsavam.additionalNoteTe}
            </p>
          </div>
        </div>
      </section>

      {/* Pitru Smarana & Sacred Service Sankalpam */}
      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            eyebrowTe="పితృదేవతల స్మరణ • వంశ క్షేమం"
            titleTe={pitruSankalpam.headingTe}
          />

          <div className="temple-card rounded-3xl p-6 sm:p-10 bg-sandalwood-light/45 border border-gold/45 space-y-4 text-base sm:text-lg text-brown leading-relaxed">
            {pitruSankalpam.paragraphsTe.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
            <div className="pt-2 rounded-xl bg-ivory border border-gold/35 p-3.5 text-xs sm:text-sm text-brown-muted flex items-start gap-2.5">
              <Info className="h-4 w-4 text-maroon shrink-0 mt-0.5" />
              <p>{pitruSankalpam.beliefDisclaimerTe}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Krishna Pushkaralu 2028 Service Link */}
      <section className="py-16 sm:py-20 bg-sandalwood-light/65 border-y border-gold/25">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrowTe="12 ఆగస్టు 2028 నుండి 23 ఆగస్టు 2028 వరకు (ప్రతిపాదిత తేదీలు)"
            titleTe="కృష్ణా పుష్కరాల సేవా కార్యక్రమాలు"
            subtitleTe="పుష్కరాల సందర్భంగా నిర్వహించనున్న మూడు ప్రధాన సేవలు"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="temple-card rounded-2xl p-6 bg-ivory border border-gold/40 space-y-3 text-center">
              <div className="mx-auto h-12 w-12 rounded-full bg-sandalwood flex items-center justify-center text-maroon border border-gold/50">
                <Heart className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-maroon">
                మహా అన్నప్రసాద వితరణ
              </h3>
              <p className="text-sm text-brown leading-relaxed">
                ఆకలితో వచ్చిన భక్తులకు అన్నప్రసాదం అందించడం.
              </p>
            </div>

            <div className="temple-card rounded-2xl p-6 bg-ivory border border-gold/40 space-y-3 text-center">
              <div className="mx-auto h-12 w-12 rounded-full bg-sandalwood flex items-center justify-center text-maroon border border-gold/50">
                <Droplets className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-maroon">
                చలివేంద్రం – మంచినీటి వితరణ
              </h3>
              <p className="text-sm text-brown leading-relaxed">
                పుష్కరాలకు విచ్చేసే భక్తులకు స్వచ్ఛమైన తాగునీరు అందించడం.
              </p>
            </div>

            <div className="temple-card rounded-2xl p-6 bg-ivory border border-gold/40 space-y-3 text-center">
              <div className="mx-auto h-12 w-12 rounded-full bg-sandalwood flex items-center justify-center text-maroon border border-gold/50">
                <Stethoscope className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-maroon">
                ఉచిత వైద్య సహాయం
              </h3>
              <p className="text-sm text-brown leading-relaxed">
                అర్హత కలిగిన వైద్య నిపుణుల ఆధ్వర్యంలో భక్తులకు అవసరమైన వైద్య సహాయం అందించడం.
              </p>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/krishna-pushkaralu-2028"
              className="inline-flex items-center gap-2 rounded-full bg-maroon px-7 py-3.5 text-sm sm:text-base font-bold text-ivory shadow border border-gold/50 hover:bg-maroon-deep transition-colors"
            >
              <span>కృష్ణా పుష్కరాల 2028 పేజీని చూడండి</span>
              <ArrowRight className="h-4 w-4 text-gold-soft" />
            </Link>
          </div>
        </div>
      </section>

      {/* Authentic Devotees Kalash Gallery (from updates folder) */}
      <DevoteesGallery />

      {/* Relevant Mahalakshmi Yagnam & Kalash Videos */}
      <section className="py-16 sm:py-20 bg-ivory border-t border-gold/25">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrowTe="దృశ్య శ్రవణ విశేషాలు"
            titleTe="మా కార్యక్రమాల వీడియోలు"
            subtitleTe="కోటినామ జప మహాయజ్ఞం, జపమాల మరియు హుండీ కలశాల పంపిణీ గురించిన వీడియోలు"
          />
          <VideoGallerySection
            categories={["kotinama-yagnam", "kalash-distribution", "kalyanam"]}
            showFilters={false}
          />
        </div>
      </section>

      {/* Registration & WhatsApp Form */}
      <YagnamRegistration />

      {/* Preserve existing Donations, Bank Details & Official QR Code */}
      <section className="py-16 sm:py-20 bg-sandalwood-light/60 border-t border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrowTe="అధికారిక విరాళాల ఖాతా & క్యూఆర్ కోడ్"
            titleTe="₹80 అన్నదాన విరాళాలు & బ్యాంకు వివరాలు"
            subtitleTe="₹80 అన్నదాన విరాళం మరియు ₹516 నెలవారీ హుండీ కలశ సమర్పణ రెండు వేర్వేరు కార్యక్రమాలు"
          />
          <DonationSection />
        </div>
      </section>

      {/* Closing Spiritual Message */}
      <SpiritualCallToAction />
    </>
  );
}
