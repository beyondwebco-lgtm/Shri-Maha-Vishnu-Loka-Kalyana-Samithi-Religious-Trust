import { LEADERS_PAGE_SOURCE, SourceMetadata } from "./trust";

export type VideoCategoryId =
  | "all"
  | "spiritual"
  | "kalyanam"
  | "yagnam-homam"
  | "annadanam"
  | "kotinama-yagnam"
  | "kalash-distribution"
  | "social";

export interface VideoCategoryFilter {
  id: VideoCategoryId;
  labelTe: string;
}

export const VIDEO_CATEGORIES: VideoCategoryFilter[] = [
  { id: "all", labelTe: "అన్ని వీడియోలు" },
  { id: "kotinama-yagnam", labelTe: "కోటినామ జప మహాయజ్ఞం" },
  { id: "kalash-distribution", labelTe: "జపమాల మరియు హుండీ కలశాల పంపిణీ" },
  { id: "kalyanam", labelTe: "శ్రీనివాస కళ్యాణములు" },
  { id: "yagnam-homam", labelTe: "యజ్ఞములు మరియు హోమములు" },
  { id: "annadanam", labelTe: "అన్నదాన కార్యక్రమాలు" },
  { id: "spiritual", labelTe: "ఆధ్యాత్మిక కార్యక్రమాలు" },
  { id: "social", labelTe: "సేవా కార్యక్రమాలు" },
];

export interface TrustVideo {
  id: string;
  titleTe: string;
  categoryId: Exclude<VideoCategoryId, "all">;
  categoryTe: string;
  descriptionTe: string;
  videoUrl: string;
  thumbnail: string;
  altTe: string;
  dateTe: string;
  durationTe?: string;
  verification: SourceMetadata;
}

const UPDATES_VIDEO_SOURCE: SourceMetadata = {
  source: "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ట్రస్ట్ అధికారిక వీడియో (updates ఫోల్డర్)",
  sourceUrl: LEADERS_PAGE_SOURCE.sourceUrl,
  date: "2026-12-30",
  verified: true,
};

export const VIDEOS: TrustVideo[] = [
  {
    id: "vid-2026-kotinama-guide",
    titleTe:
      "శ్రీ మహాలక్ష్మీ అమ్మవారి కోటినామ జప మహాయజ్ఞం — జపమాల & హుండీ కలశ వివరాలు",
    categoryId: "kotinama-yagnam",
    categoryTe: "కోటినామ జప మహాయజ్ఞం",
    descriptionTe:
      "శ్రీ మహాలక్ష్మీ అమ్మవారి ఆశీస్సులతో 1008 మంది భక్తుల లక్ష్యంతో నిర్వహిస్తున్న కోటినామ జప మహాయజ్ఞంలో జపమాల మరియు కృష్ణా పుష్కర కైంకర్య హుండీ కలశం పంపిణీ గురించిన వివరణాత్మక వీడియో.",
    videoUrl: "/videos/mahalakshmi-kotinama-japa-yagnam-guide.mp4",
    thumbnail:
      "/images/video-thumbnails/mahalakshmi-kotinama-japa-yagnam-guide.webp",
    altTe:
      "శ్రీ మహాలక్ష్మీ అమ్మవారి కోటినామ జప మహాయజ్ఞం మరియు హుండీ కలశ వివరాల వీడియో థంబ్‌నెయిల్",
    dateTe: "2026 డిసెంబర్",
    durationTe: "06:15",
    verification: UPDATES_VIDEO_SOURCE,
  },
  {
    id: "vid-2026-srinivasa-kalyanam",
    titleTe: "శ్రీనివాస కల్యాణం మరియు దీపారాధన — దివ్య ఆధ్యాత్మిక వేడుక",
    categoryId: "kalyanam",
    categoryTe: "శ్రీనివాస కళ్యాణములు",
    descriptionTe:
      "గృహ దీపారాధన మరియు వేద పండితుల ఆధ్వర్యంలో నిర్వహించబడిన దివ్య శ్రీనివాస కల్యాణోత్సవ భక్తి దృశ్యాలు.",
    videoUrl: "/videos/srinivasa-kalyanam-deeparadhana.mp4",
    thumbnail: "/images/video-thumbnails/srinivasa-kalyanam-deeparadhana.webp",
    altTe: "శ్రీనివాస కల్యాణం మరియు దీపారాధన వీడియో థంబ్‌నెయిల్",
    dateTe: "2026 డిసెంబర్",
    durationTe: "02:34",
    verification: UPDATES_VIDEO_SOURCE,
  },
  {
    id: "vid-2026-1008-kalashas",
    titleTe: "1008 భక్తులు — 1008 పుష్కర కైంకర్య కలశాల సందేశం",
    categoryId: "kalash-distribution",
    categoryTe: "జపమాల మరియు హుండీ కలశాల పంపిణీ",
    descriptionTe:
      "2028 కృష్ణా పుష్కర ప్రయుక్త కోటినామ జప మహాయజ్ఞంలో 1008 మంది భక్తులకు 1008 పుష్కర కైంకర్య కలశాల అందజేతను పరిచయం చేసే ఆధ్యాత్మిక సంభాషణ వీడియో.",
    videoUrl: "/videos/pushkara-kainkaryam-1008-kalashas.mp4",
    thumbnail: "/images/video-thumbnails/pushkara-kainkaryam-1008-kalashas.webp",
    altTe: "1008 భక్తులకు 1008 పుష్కర కైంకర్య కలశాల వీడియో థంబ్‌నెయిల్",
    dateTe: "2026 డిసెంబర్",
    durationTe: "02:51",
    verification: UPDATES_VIDEO_SOURCE,
  },
  {
    id: "vid-2026-seva-highlights",
    titleTe: "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి సేవా కార్యక్రమాల విశేషాలు",
    categoryId: "social",
    categoryTe: "సేవా కార్యక్రమాలు",
    descriptionTe:
      "సమితి ఆధ్వర్యంలో నిర్వహించిన ఆధ్యాత్మిక, అన్నదాన మరియు ధార్మిక సేవా కార్యక్రమాల ప్రత్యేక వీడియో దృశ్యాలు.",
    videoUrl: "/videos/trust-seva-highlights.mp4",
    thumbnail: "/images/videos/trust-seva-highlights.jpg",
    altTe:
      "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి సేవా కార్యక్రమాల వీడియో థంబ్‌నెయిల్",
    dateTe: "2026 డిసెంబర్",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "vid-2023-1",
    titleTe: "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక సేవా కార్యక్రమం — 1",
    categoryId: "yagnam-homam",
    categoryTe: "యజ్ఞములు మరియు హోమములు",
    descriptionTe:
      "సమితి ఆధ్వర్యంలో నిర్వహించిన ధార్మిక మరియు అన్నదాన సేవా కార్యక్రమ దృశ్యాలు.",
    videoUrl:
      "https://theleaderspage.com/wp-content/uploads/2023/07/Marepalli-Srinivasacharyulu-2.mp4",
    thumbnail: "/images/spiritual/mahalakshmi-yagam.webp",
    altTe: "ధార్మిక సేవా కార్యక్రమ వీడియో థంబ్‌నెయిల్",
    dateTe: "2023 జూలై",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "vid-2023-2",
    titleTe: "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక సేవా కార్యక్రమం — 2",
    categoryId: "spiritual",
    categoryTe: "ఆధ్యాత్మిక కార్యక్రమాలు",
    descriptionTe:
      "వేద మంత్రోచ్చారణలు, పూజా విధానాలు మరియు భక్తుల భాగస్వామ్య దృశ్యాలు.",
    videoUrl:
      "https://theleaderspage.com/wp-content/uploads/2023/07/Marepalli-Srinivasacharyulu-1-1.mp4",
    thumbnail: "/images/gallery/srivari-seva-1.webp",
    altTe: "శ్రీవారి సేవా కార్యక్రమ వీడియో థంబ్‌నెయిల్",
    dateTe: "2023 జూలై",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "vid-2023-3",
    titleTe: "శ్రీవారి ఆధ్యాత్మిక సేవా దృశ్యాలు",
    categoryId: "spiritual",
    categoryTe: "ఆధ్యాత్మిక కార్యక్రమాలు",
    descriptionTe:
      "శ్రీ మారేపల్లి శ్రీనివాసాచార్యులు గారి ఆధ్వర్యంలో జరిగిన ఆధ్యాత్మిక కార్యక్రమం.",
    videoUrl:
      "https://theleaderspage.com/wp-content/uploads/2023/07/Marepalli-Srinivasacharyulu-3.mp4",
    thumbnail: "/images/gallery/srivari-seva-4.webp",
    altTe: "ఆలయ సేవల వీడియో థంబ్‌నెయిల్",
    dateTe: "2023 జూలై",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "vid-2022-annadanam",
    titleTe: "శ్రవణా నక్షత్ర అన్నదాన సేవా దృశ్యాలు",
    categoryId: "annadanam",
    categoryTe: "అన్నదాన కార్యక్రమాలు",
    descriptionTe:
      "హనుమాన్ జంక్షన్లో భక్తులకు అన్నప్రసాద వితరణ చేస్తున్న సేవా వీడియో.",
    videoUrl:
      "https://theleaderspage.com/wp-content/uploads/2022/11/Shri-Maha-Vishnu-Loka-Kalyana-Samithi-Religious-Trust-1.mp4",
    thumbnail: "/images/social-services/annadanam-gallery-1.webp",
    altTe: "అన్నదాన సేవా కార్యక్రమ వీడియో థంబ్‌నెయిల్",
    dateTe: "2022 నవంబర్",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "vid-2022-kalyanam",
    titleTe: "శ్రీనివాస కల్యాణోత్సవ భక్తి దృశ్యాలు",
    categoryId: "kalyanam",
    categoryTe: "శ్రీనివాస కళ్యాణములు",
    descriptionTe:
      "శ్రీనివాస కల్యాణం మరియు భక్తుల గోవింద నామస్మరణ విశేషాలు.",
    videoUrl:
      "https://theleaderspage.com/wp-content/uploads/2022/04/Shri-Maha-Vishnu-Loka-Kalyana-Samithi-Religious-Trust-1.mp4",
    thumbnail: "/images/hero/srivari-kalyanam-hero.webp",
    altTe: "శ్రీనివాస కల్యాణోత్సవ వీడియో థంబ్‌నెయిల్",
    dateTe: "2022 ఏప్రిల్",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "vid-2022-seva",
    titleTe: "సమితి సామాజిక సేవా కార్యక్రమాలు",
    categoryId: "social",
    categoryTe: "సేవా కార్యక్రమాలు",
    descriptionTe:
      "నిరుపేదలకు సహాయం మరియు సమాజ సేవా కార్యక్రమాల వీడియో దృశ్యాలు.",
    videoUrl:
      "https://theleaderspage.com/wp-content/uploads/2022/11/Shri-Maha-Vishnu-Loka-Kalyana-Samithi-Religious-Trust-2.mp4",
    thumbnail: "/images/social-services/clothes-pulihora-distribution.webp",
    altTe: "సామాజిక సేవా కార్యక్రమ వీడియో థంబ్‌నెయిల్",
    dateTe: "2022 నవంబర్",
    verification: LEADERS_PAGE_SOURCE,
  },
];
