import type { Metadata } from "next";
import { Noto_Sans_Telugu, Noto_Serif_Telugu } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingActions } from "@/components/FloatingActions";
import { MotionProvider } from "@/components/MotionPrimitives";
import { PageTransition } from "@/components/PageTransition";
import { ScrollProgressBar } from "@/components/ScrollTransitions";
import { DonationModalProvider } from "@/components/DonationModalContext";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { DonationModal } from "@/components/DonationModal";
import { AnnouncementTicker } from "@/components/AnnouncementTicker";
import { BottomPushkaramBanner } from "@/components/BottomPushkaramBanner";
import { TRUST_INFO } from "@/data/trust";
import { CONTACT_INFO } from "@/data/contact";

const notoSansTelugu = Noto_Sans_Telugu({
  subsets: ["telugu", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-telugu",
  display: "swap",
});

const notoSerifTelugu = Noto_Serif_Telugu({
  subsets: ["telugu", "latin"],
  weight: ["400", "600", "700"],
  variable: "--font-noto-serif-telugu",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://smvlks-trust.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ | ఆధ్యాత్మిక మరియు సేవా కార్యక్రమాలు",
    template: `%s | ${TRUST_INFO.shortNameTe}`,
  },
  description:
    "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ నిర్వహించే ఆధ్యాత్మిక కార్యక్రమాలు, ధార్మిక సేవలు మరియు సామాజిక సేవా కార్యక్రమాల గురించి తెలుసుకోండి.",
  keywords: [
    "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్",
    "మారేపల్లి శ్రీనివాసాచార్యులు",
    "హనుమాన్ జంక్షన్",
    "బాపులపాడు",
    "సనాతన ధర్మం",
    "శ్రీనివాస కల్యాణం",
    "అన్నదాన కార్యక్రమం",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "te_IN",
    url: SITE_URL,
    siteName: TRUST_INFO.nameTe,
    title:
      "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ | ఆధ్యాత్మిక మరియు సేవా కార్యక్రమాలు",
    description:
      "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ నిర్వహించే ఆధ్యాత్మిక కార్యక్రమాలు, ధార్మిక సేవలు మరియు సామాజిక సేవా కార్యక్రమాల గురించి తెలుసుకోండి.",
    images: [
      {
        url: "/images/spiritual/mahalakshmi-yagam.webp",
        width: 1000,
        height: 750,
        alt: TRUST_INFO.nameTe,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: TRUST_INFO.nameTe,
    alternateName: "Shri Maha Vishnu Loka Kalyana Samithi Religious Trust",
    foundingDate: "2013-07-14",
    founder: {
      "@type": "Person",
      name: "Marepalli Srinivasacharyulu",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Door No: 5-56/3, Beside Sai Gowtham School, KS Talkies Road, Bapulapadu Village, Bapulapadu Mandal",
      addressLocality: "Bapulapadu, Krishna District",
      addressRegion: "Andhra Pradesh",
      postalCode: "521105",
      addressCountry: "IN",
    },
    telephone: [
      CONTACT_INFO.primaryPhoneDisplay,
      CONTACT_INFO.secondaryPhoneDisplay,
    ],
    email: CONTACT_INFO.email,
    sameAs: [CONTACT_INFO.facebookUrl, CONTACT_INFO.leadersPageUrl],
  };

  return (
    <html
      lang="te"
      className={`${notoSansTelugu.variable} ${notoSerifTelugu.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-ivory text-brown font-sans antialiased selection:bg-saffron/30 selection:text-maroon">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <MotionProvider>
          <LanguageProvider>
            <DonationModalProvider>
            <ScrollProgressBar />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-maroon focus:px-4 focus:py-2 focus:text-white"
            >
              ప్రధాన విషయానికి వెళ్లండి
            </a>
            <AnnouncementTicker />
            <SiteHeader />
            <main id="main-content" className="flex-1 overflow-x-clip">
              <PageTransition>{children}</PageTransition>
            </main>
            <BottomPushkaramBanner />
            <SiteFooter />
            <FloatingActions />
            <DonationModal />
            </DonationModalProvider>
          </LanguageProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
