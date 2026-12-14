import { LEADERS_PAGE_SOURCE, SourceMetadata } from "./trust";

export type GalleryCategory =
  | "all"
  | "spiritual"
  | "annadanam"
  | "social"
  | "festivals"
  | "special";

export interface GalleryItem {
  id: string;
  titleTe: string;
  category: Exclude<GalleryCategory, "all">;
  categoryLabelTe: string;
  image: string;
  altTe: string;
  aspect: "landscape" | "portrait" | "square";
  verification: SourceMetadata;
}

export const GALLERY_FILTERS: { id: GalleryCategory; labelTe: string }[] = [
  { id: "all", labelTe: "అన్ని చిత్రాలు" },
  { id: "spiritual", labelTe: "ఆధ్యాత్మిక కార్యక్రమాలు" },
  { id: "annadanam", labelTe: "అన్నదాన కార్యక్రమాలు" },
  { id: "social", labelTe: "సేవా కార్యక్రమాలు" },
  { id: "festivals", labelTe: "ధార్మిక ఉత్సవాలు" },
  { id: "special", labelTe: "ప్రత్యేక కార్యక్రమాలు" },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-srivari-kalyanam",
    titleTe: "శ్రీనివాస కల్యాణ మూర్తుల తిరువీధి ఊరేగింపు",
    category: "festivals",
    categoryLabelTe: "ధార్మిక ఉత్సవాలు",
    image: "/images/hero/srivari-kalyanam-hero.webp",
    altTe: "శ్రీనివాస కల్యాణ మూర్తులను ఊరేగిస్తున్న భక్తులు మరియు ఆచార్యులు",
    aspect: "landscape",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "gal-mahalakshmi-yagam",
    titleTe: "విజయవాడ మహాసుదర్శన సహిత శ్రీ మహాలక్ష్మి యాగం",
    category: "spiritual",
    categoryLabelTe: "ఆధ్యాత్మిక కార్యక్రమాలు",
    image: "/images/spiritual/mahalakshmi-yagam.webp",
    altTe: "మహాసుదర్శన సహిత శ్రీ మహాలక్ష్మి యాగ దృశ్యం",
    aspect: "landscape",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "gal-sravana-annadanam",
    titleTe: "శ్రవణా నక్షత్రం సందర్భంగా 500 మందికి అన్నదానం",
    category: "annadanam",
    categoryLabelTe: "అన్నదాన కార్యక్రమాలు",
    image: "/images/social-services/sravana-annadanam-500.webp",
    altTe: "హనుమాన్ జంక్షన్లో అన్నప్రసాద వితరణ",
    aspect: "landscape",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "gal-srivari-seva-2",
    titleTe: "శ్రీవారి సేవా కార్యక్రమములలో మారేపల్లి శ్రీనివాసాచార్యులు గారు",
    category: "spiritual",
    categoryLabelTe: "ఆధ్యాత్మిక కార్యక్రమాలు",
    image: "/images/gallery/srivari-seva-2.webp",
    altTe: "శ్రీవారి సేవా కార్యక్రమంలో శ్రీ మారేపల్లి శ్రీనివాసాచార్యులు గారు",
    aspect: "portrait",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "gal-aditya-school",
    titleTe: "ఆదిత్య బధిర విద్యా శిక్షణా సంస్థకు వస్త్ర & బియ్యం సహాయం",
    category: "social",
    categoryLabelTe: "సేవా కార్యక్రమాలు",
    image: "/images/social-services/aditya-deaf-school-aid.webp",
    altTe: "ఆదిత్య బధిర పాఠశాలలో సన్మాన మరియు సహాయ కార్యక్రమం",
    aspect: "landscape",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "gal-dhwaja-pratishta",
    titleTe: "శ్రీ దాసాంజనేయ స్వామి ఆలయంలో నూతన జీవధ్వజ ప్రతిష్ఠ",
    category: "festivals",
    categoryLabelTe: "ధార్మిక ఉత్సవాలు",
    image: "/images/spiritual/dhwaja-sikhara-pratishta.webp",
    altTe: "శ్రీ దాసాంజనేయ స్వామి ఆలయ ధ్వజ శిఖర ప్రతిష్ఠ మహోత్సవం",
    aspect: "square",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "gal-ibp-award",
    titleTe: "ఇండియన్ బ్రాహ్మిన్ పార్లమెంట్ (IBP) సభ్యులచే సత్కారం",
    category: "special",
    categoryLabelTe: "ప్రత్యేక కార్యక్రమాలు",
    image: "/images/awards/ibp-felicitation.webp",
    altTe: "IBP సభ్యులు మారేపల్లి శ్రీనివాసాచార్యులు గారిని సత్కరిస్తున్న దృశ్యం",
    aspect: "landscape",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "gal-ttd-chaturagama",
    titleTe: "టి.టి.డి. చతురాగమ సదస్సులో భాగస్వామ్యం",
    category: "special",
    categoryLabelTe: "ప్రత్యేక కార్యక్రమాలు",
    image: "/images/spiritual/ttd-chaturagama-sadassu.webp",
    altTe: "తిరుమల తిరుపతి దేవస్థానం చతురాగమ సదస్సులో శ్రీనివాసాచార్యులు గారు",
    aspect: "landscape",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "gal-kalyanam-devotees-2",
    titleTe: "శ్రీనివాస కల్యాణంలో భాగస్వాములైన శ్రీవారి భక్తులు",
    category: "festivals",
    categoryLabelTe: "ధార్మిక ఉత్సవాలు",
    image: "/images/gallery/kalyanam-devotees-2.webp",
    altTe: "శ్రీనివాస కల్యాణ కార్యక్రమంలో భక్తుల సమూహం",
    aspect: "portrait",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "gal-clothes-pulihora",
    titleTe: "నిరుపేదలకు నూతన వస్త్రాలు మరియు పులిహోర పంపిణీ",
    category: "social",
    categoryLabelTe: "సేవా కార్యక్రమాలు",
    image: "/images/social-services/clothes-pulihora-distribution.webp",
    altTe: "హనుమాన్ జంక్షన్ నూజివీడు రోడ్డులో వస్త్ర మరియు పులిహోర పంపిణీ",
    aspect: "landscape",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "gal-ttd-scholars-1",
    titleTe: "టి.టి.డి. వేద పండితులతో ఆధ్యాత్మిక సదస్సు",
    category: "special",
    categoryLabelTe: "ప్రత్యేక కార్యక్రమాలు",
    image: "/images/gallery/ttd-scholars-1.webp",
    altTe: "తిరుమల తిరుపతి దేవస్థానం వేద పండితులతో మారేపల్లి శ్రీనివాసాచార్యులు",
    aspect: "landscape",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "gal-annadanam-4",
    titleTe: "అన్నప్రసాద వితరణ కార్యక్రమంలో భక్తులకు వడ్డింపు",
    category: "annadanam",
    categoryLabelTe: "అన్నదాన కార్యక్రమాలు",
    image: "/images/gallery/annadanam-4.webp",
    altTe: "అన్నదాన కార్యక్రమంలో భక్తులకు అన్నప్రసాదం వడ్డిస్తున్న దృశ్యం",
    aspect: "landscape",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "gal-swayamvara",
    titleTe: "స్వయంవరకళా ఆరాధన మండలార్చన కైంకర్యం",
    category: "spiritual",
    categoryLabelTe: "ఆధ్యాత్మిక కార్యక్రమాలు",
    image: "/images/spiritual/swayamvara-mandalarchana.webp",
    altTe: "స్వయంవరకళా ఆరాధన మండలార్చన పూజా దృశ్యం",
    aspect: "square",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "gal-srivari-seva-4",
    titleTe: "దేవాలయ ప్రాంగణంలో ధార్మిక సేవా కార్యక్రమం",
    category: "spiritual",
    categoryLabelTe: "ఆధ్యాత్మిక కార్యక్రమాలు",
    image: "/images/gallery/srivari-seva-4.webp",
    altTe: "శ్రీవారి సేవా కార్యక్రమంలో శ్రీ మారేపల్లి శ్రీనివాసాచార్యులు గారు",
    aspect: "landscape",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "gal-annadanam-gallery-3",
    titleTe: "హనుమాన్ జంక్షన్ వద్ద ప్రతి నెల అన్నదాన కార్యక్రమం",
    category: "annadanam",
    categoryLabelTe: "అన్నదాన కార్యక్రమాలు",
    image: "/images/social-services/annadanam-gallery-3.webp",
    altTe: "హనుమాన్ జంక్షన్లో ప్రతి నెల శ్రవణా నక్షత్ర అన్నదానం",
    aspect: "landscape",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "gal-annadanam-800",
    titleTe: "800 మంది భక్తులకు మహా అన్నప్రసాద వితరణ",
    category: "annadanam",
    categoryLabelTe: "అన్నదాన కార్యక్రమాలు",
    image: "/images/social-services/annadanam-800.webp",
    altTe: "800 మంది భక్తులు అన్నప్రసాదం స్వీకరిస్తున్న దృశ్యం",
    aspect: "landscape",
    verification: LEADERS_PAGE_SOURCE,
  },
];
