import type { Metadata } from "next";
import HomePage from "../page";
import { en } from "@/i18n/en";

export const metadata: Metadata = {
  title: en.pages.homeTitle,
  description: en.pages.homeDesc,
  alternates: {
    canonical: "/en/",
    languages: {
      te: "/",
      en: "/en/",
      "x-default": "/",
    },
  },
  openGraph: {
    title: en.pages.homeTitle,
    description: en.pages.homeDesc,
    locale: "en_IN",
  },
};

export default HomePage;
