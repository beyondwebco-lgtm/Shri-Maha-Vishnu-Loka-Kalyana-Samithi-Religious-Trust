import { LEADERS_PAGE_SOURCE, SourceMetadata } from "./trust";

export interface TrustVideo {
  id: string;
  titleTe: string;
  categoryTe: string;
  descriptionTe: string;
  videoUrl: string;
  thumbnail: string;
  altTe: string;
  dateTe: string;
  verification: SourceMetadata;
}

export const VIDEOS: TrustVideo[] = [
  {
    id: "vid-2026-seva-highlights",
    titleTe: "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి సేవా కార్యక్రమాల విశేషాలు",
    categoryTe: "ఆధ్యాత్మిక & సేవా కార్యక్రమాలు",
    descriptionTe:
      "సమితి ఆధ్వర్యంలో నిర్వహించిన ఆధ్యాత్మిక, అన్నదాన మరియు ధార్మిక సేవా కార్యక్రమాల ప్రత్యేక వీడియో దృశ్యాలు.",
    videoUrl: "/videos/trust-seva-highlights.mp4",
    thumbnail: "/images/videos/trust-seva-highlights.jpg",
    altTe: "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి సేవా కార్యక్రమాల వీడియో థంబ్‌నెయిల్",
    dateTe: "2026 డిసెంబర్",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "vid-2023-1",
    titleTe: "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక సేవా కార్యక్రమం — 1",
    categoryTe: "ఆధ్యాత్మిక & సేవా కార్యక్రమాలు",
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
    categoryTe: "ఆలయ సేవలు",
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
    categoryTe: "అన్నదాన సేవ",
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
    categoryTe: "ధార్మిక ఉత్సవాలు",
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
    categoryTe: "సామాజిక సేవ",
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
