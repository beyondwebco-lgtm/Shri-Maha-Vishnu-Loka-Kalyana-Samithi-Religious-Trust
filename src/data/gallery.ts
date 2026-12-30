import { LEADERS_PAGE_SOURCE, SourceMetadata } from "./trust";
import { MAHALAKSHMI_YAGNAM_DATA } from "./mahalakshmiYagnam";

export type GalleryCategory =
  | "all"
  | "kotinama-yagnam"
  | "kalash-devotees"
  | "spiritual"
  | "annadanam"
  | "social"
  | "festivals"
  | "special";

export interface GalleryItem {
  id: string;
  titleTe: string;
  descriptionTe?: string;
  category: Exclude<GalleryCategory, "all">;
  categoryLabelTe: string;
  image: string;
  altTe: string;
  aspect: "landscape" | "portrait" | "square";
  verification: SourceMetadata;
}

export const GALLERY_FILTERS: { id: GalleryCategory; labelTe: string }[] = [
  { id: "all", labelTe: "అన్ని చిత్రాలు" },
  { id: "kotinama-yagnam", labelTe: "కోటినామ జప మహాయజ్ఞం" },
  { id: "kalash-devotees", labelTe: "కలశం స్వీకరించిన భక్తులు" },
  { id: "spiritual", labelTe: "ఆధ్యాత్మిక కార్యక్రమాలు" },
  { id: "annadanam", labelTe: "అన్నదాన కార్యక్రమాలు" },
  { id: "social", labelTe: "సేవా కార్యక్రమాలు" },
  { id: "festivals", labelTe: "ధార్మిక ఉత్సవాలు" },
  { id: "special", labelTe: "ప్రత్యేక కార్యక్రమాలు" },
];

const USER_GALLERY_SOURCE: SourceMetadata = {
  source: "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ట్రస్ట్ అధికారిక చిత్రాలు",
  sourceUrl:
    "https://theleaderspage.com/shri-maha-vishnu-loka-kalyana-samithi-religious-trust/",
  date: "2026-12-15",
  verified: true,
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-srivari-utsava-murtulu",
    titleTe:
      "శ్రీ భూనీళా సమేత శ్రీ వేంకటేశ్వర స్వామి కల్యాణ మూర్తుల దివ్య అలంకరణ",
    category: "spiritual",
    categoryLabelTe: "ఆధ్యాత్మిక కార్యక్రమాలు",
    image: "/images/gallery/srivari-utsava-murtulu.webp",
    altTe:
      "పుష్ప మాలలు మరియు పట్టు వస్త్రాలతో అలంకరించబడిన శ్రీ భూనీళా సమేత శ్రీ వేంకటేశ్వర స్వామి ఉత్సవ మూర్తులు",
    aspect: "landscape",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-srivari-ratham-darshan",
    titleTe:
      "1,800 గ్రామాలలో రథయాత్ర — స్వర్ణ శోభిత శ్రీవారి రథంలో స్వామివారి దర్శనం",
    category: "festivals",
    categoryLabelTe: "ధార్మిక ఉత్సవాలు",
    image: "/images/gallery/srivari-ratham-darshan.webp",
    altTe:
      "స్వర్ణ శోభిత శ్రీవారి రథం ముందు స్వామివారిని దర్శించుకుంటున్న గ్రామస్తులు మరియు భక్తులు",
    aspect: "landscape",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-garuda-ratham-front",
    titleTe:
      "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి గరుడ వాహన శోభిత శ్రీవారి ప్రచార రథం",
    category: "special",
    categoryLabelTe: "ప్రత్యేక కార్యక్రమాలు",
    image: "/images/gallery/garuda-ratham-front.webp",
    altTe:
      "మామిడి తోరణాలు మరియు గరుడాళ్వార్ విగ్రహంతో అలంకరించబడిన శ్రీవారి స్వర్ణ రథం",
    aspect: "portrait",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-sravana-annadanam-serving",
    titleTe:
      "ప్రతి నెల శ్రవణా నక్షత్రం రోజున భక్తులకు అన్నప్రసాదం వడ్డిస్తున్న శ్రీనివాసాచార్యులు గారు",
    category: "annadanam",
    categoryLabelTe: "అన్నదాన కార్యక్రమాలు",
    image: "/images/gallery/sravana-annadanam-serving.webp",
    altTe:
      "హనుమాన్ జంక్షన్లో ప్రతి నెల శ్రవణా నక్షత్రం రోజున భక్తులకు అన్నప్రసాద వితరణ",
    aspect: "landscape",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-sravana-annadanam-seva",
    titleTe:
      "హనుమాన్ జంక్షన్లో ప్రతి నెల శ్రవణా నక్షత్రం మహా అన్నదాన కార్యక్రమం",
    category: "annadanam",
    categoryLabelTe: "అన్నదాన కార్యక్రమాలు",
    image: "/images/gallery/sravana-annadanam-seva.webp",
    altTe:
      "హనుమాన్ జంక్షన్ బస్టాండ్ వద్ద భక్తులకు అన్నదాన ప్రసాదం పంపిణీ చేస్తున్న సమితి సభ్యులు",
    aspect: "landscape",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-udayam-dhwani-news",
    titleTe:
      "‘ఉదయం ధ్వని’ పత్రికా కథనం: 785 మంది భక్తులకు అన్నదాన సమారాధన",
    category: "annadanam",
    categoryLabelTe: "అన్నదాన కార్యక్రమాలు",
    image: "/images/gallery/udayam-dhwani-annadanam.webp",
    altTe:
      "785 మంది భక్తులకు అన్నదాన సమారాధనపై ఉదయం ధ్వని దినపత్రికలో ప్రచురించబడిన వార్త",
    aspect: "square",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-prabhanews-800",
    titleTe:
      "‘ప్రభన్యూస్’ పత్రికా కథనం: మాఘ శుద్ధ పాడ్యమి & శ్రవణా నక్షత్రం 800 మందికి అన్న వితరణ",
    category: "annadanam",
    categoryLabelTe: "అన్నదాన కార్యక్రమాలు",
    image: "/images/gallery/prabhanews-800-annadanam.webp",
    altTe:
      "800 మంది భక్తులకు అన్నప్రసాద వితరణపై ప్రభన్యూస్ దినపత్రికలో వచ్చిన వార్తా కథనం",
    aspect: "portrait",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-garuda-ratham-side",
    titleTe: "స్వర్ణ శోభిత శ్రీవారి ప్రచార రథం — గరుడ వాహన అలంకరణతో గ్రామోత్సవం",
    category: "festivals",
    categoryLabelTe: "ధార్మిక ఉత్సవాలు",
    image: "/images/gallery/garuda-ratham-side.webp",
    altTe: "అరటి తోరణాలు మరియు గరుడ వాహనంతో అలంకరించబడిన స్వర్ణ శ్రీవారి రథం",
    aspect: "portrait",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-village-rathayatra-procession",
    titleTe:
      "1,800 గ్రామాలలో వాడవాడలా, పల్లెపల్లెన సాగుతున్న శ్రీవారి రథయాత్ర ఊరేగింపు",
    category: "festivals",
    categoryLabelTe: "ధార్మిక ఉత్సవాలు",
    image: "/images/gallery/village-rathayatra-procession.webp",
    altTe: "గ్రామ వీధులలో భక్తులతో కలిసి సాగుతున్న శ్రీవారి స్వర్ణ రథయాత్ర",
    aspect: "portrait",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-tulasi-pushpa-archana",
    titleTe: "తులసీ దళాలు, పుష్పాలు మరియు ఫలాలతో శ్రీవారి విశేష సహస్రార్చన",
    category: "spiritual",
    categoryLabelTe: "ఆధ్యాత్మిక కార్యక్రమాలు",
    image: "/images/gallery/tulasi-pushpa-archana.webp",
    altTe: "తులసీ దళాలు మరియు పుష్పాలతో శ్రీవారికి విశేష పూజా కైంకర్యం",
    aspect: "portrait",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-kalyanam-vedic-puja",
    titleTe: "ఉచిత శ్రీనివాస కల్యాణోత్సవంలో వేద మంత్రోచ్చారణలు మరియు కల్యాణ పూజలు",
    category: "spiritual",
    categoryLabelTe: "ఆధ్యాత్మిక కార్యక్రమాలు",
    image: "/images/gallery/kalyanam-vedic-puja.webp",
    altTe: "వేద పండితుల మంత్రోచ్చారణల మధ్య సాగుతున్న శ్రీనివాస కల్యాణ పూజలు",
    aspect: "landscape",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-mass-kalyanam-devotees-1",
    titleTe: "ఉచిత శ్రీనివాస కల్యాణంలో గోవింద నామస్మరణతో భక్తుల సముద్రం",
    category: "festivals",
    categoryLabelTe: "ధార్మిక ఉత్సవాలు",
    image: "/images/gallery/mass-kalyanam-devotees-1.webp",
    altTe: "ఉచిత శ్రీనివాస కల్యాణ వేడుకలో నమస్కరిస్తున్న వందలాది మంది భక్తులు",
    aspect: "landscape",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-mass-kalyanam-devotees-2",
    titleTe: "శ్రీనివాస కల్యాణ మహోత్సవంలో పాల్గొన్న వందలాది మంది మహిళా భక్తులు",
    category: "festivals",
    categoryLabelTe: "ధార్మిక ఉత్సవాలు",
    image: "/images/gallery/mass-kalyanam-devotees-2.webp",
    altTe: "శ్రీనివాస కల్యాణోత్సవంలో భక్తిశ్రద్ధలతో పాల్గొన్న భక్త సమూహం",
    aspect: "landscape",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-kalyana-mandapam-archakulu",
    titleTe:
      "శ్రీ భూనీళా సమేత వేంకటేశ్వర స్వామి కల్యాణ వేదిక వద్ద మారేపల్లి శ్రీనివాసాచార్యులు గారు",
    category: "spiritual",
    categoryLabelTe: "ఆధ్యాత్మిక కార్యక్రమాలు",
    image: "/images/gallery/kalyana-mandapam-archakulu.webp",
    altTe:
      "అలంకరించబడిన శ్రీవారి కల్యాణ మూర్తుల వద్ద మారేపల్లి శ్రీనివాసాచార్యులు మరియు అర్చక స్వాములు",
    aspect: "landscape",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-rural-clothes-distribution",
    titleTe:
      "గ్రామీణ నిరుపేద కుటుంబాలకు నూతన వస్త్రాలు మరియు నిత్యావసరాల పంపిణీ",
    category: "social",
    categoryLabelTe: "సేవా కార్యక్రమాలు",
    image: "/images/gallery/rural-clothes-distribution.webp",
    altTe:
      "గ్రామీణ ప్రాంతంలో నిరుపేదలకు నూతన వస్త్రాలు అందజేస్తున్న శ్రీ మారేపల్లి శ్రీనివాసాచార్యులు గారు",
    aspect: "landscape",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-kamaneeyam-kalyanam-news",
    titleTe:
      "‘కమనీయం శ్రీవారి కల్యాణం’ పత్రికా వార్త — నాలుగు గ్రామాలలో శ్రీవారి రథయాత్ర",
    category: "special",
    categoryLabelTe: "ప్రత్యేక కార్యక్రమాలు",
    image: "/images/gallery/kamaneeyam-kalyanam-news.webp",
    altTe:
      "తోచాలకరాయుడుపాలెం, ధర్మాజీగూడెం, మఠంగూడెం, లింగపాలెం గ్రామాలలో శ్రీవారి కల్యాణం వార్తా క్లిప్పింగ్",
    aspect: "landscape",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-deepotsavam-floral-deities",
    titleTe:
      "దీపోత్సవ శోభలో పుష్పాలంకృత శ్రీ భూనీళా సమేత వేంకటేశ్వర స్వామి మూర్తులు",
    category: "festivals",
    categoryLabelTe: "ధార్మిక ఉత్సవాలు",
    image: "/images/gallery/deepotsavam-floral-deities.webp",
    altTe:
      "వెలుగుతున్న దీపాల మధ్య పుష్పమాలలతో అలంకరించబడిన శ్రీ వేంకటేశ్వర స్వామి కల్యాణ మూర్తులు",
    aspect: "portrait",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-deepotsavam-srivari-darshan",
    titleTe:
      "లక్ష దీపారాధన మధ్య శ్రీ భూనీళా సమేత శ్రీ వేంకటేశ్వర స్వామి దివ్య దర్శనం",
    category: "spiritual",
    categoryLabelTe: "ఆధ్యాత్మిక కార్యక్రమాలు",
    image: "/images/gallery/deepotsavam-srivari-darshan.webp",
    altTe:
      "వరుసగా వెలిగించిన వందలాది దీపాల మధ్య శ్రీవారి దివ్య ఆలంకరణ దర్శనం",
    aspect: "landscape",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-yagashala-kalasha-seva",
    titleTe:
      "యాగశాలలో పూర్ణ కలశంతో మారేపల్లి శ్రీనివాసాచార్యులు గారు మరియు వేద పండితులు",
    category: "spiritual",
    categoryLabelTe: "ఆధ్యాత్మిక కార్యక్రమాలు",
    image: "/images/gallery/yagashala-kalasha-seva.webp",
    altTe:
      "వైదిక యాగశాలలో పూర్ణ కలశ పూజ నిర్వహిస్తున్న మారేపల్లి శ్రీనివాసాచార్యులు గారు",
    aspect: "landscape",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-rural-women-aid",
    titleTe:
      "గ్రామీణ ప్రాంతంలోని నిరుపేద మహిళలకు నూతన వస్త్రాలు మరియు నిత్యావసరాల పంపిణీ",
    category: "social",
    categoryLabelTe: "సేవా కార్యక్రమాలు",
    image: "/images/gallery/rural-women-aid-distribution.webp",
    altTe:
      "నిరుపేద మహిళలకు సహాయ సామగ్రిని అందజేస్తున్న శ్రీ మారేపల్లి శ్రీనివాసాచార్యులు గారు",
    aspect: "landscape",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-aditya-school-rice-felicitation",
    titleTe:
      "ఆదిత్య బధిర విద్యా శిక్షణా సంస్థకు బియ్యం, తువ్వాళ్లు అందజేసి నిర్వాహకులకు సన్మానం",
    category: "social",
    categoryLabelTe: "సేవా కార్యక్రమాలు",
    image: "/images/gallery/aditya-school-rice-felicitation.webp",
    altTe:
      "ఆదిత్య బధిర పాఠశాలలో బియ్యం బస్తాలు, తువ్వాళ్లు అందించి నిర్వాహకులను శాలువాతో సత్కరిస్తున్న దృశ్యం",
    aspect: "portrait",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-vijayawada-yagam-scholars",
    titleTe: "యాగశాలలో వైదిక పండితులతో మారేపల్లి శ్రీనివాసాచార్యులు గారు",
    descriptionTe:
      "విజయవాడ ఇందిరాగాంధీ మున్సిపల్ స్టేడియంలో నిర్వహించినటువంటి యాగం",
    category: "spiritual",
    categoryLabelTe: "ఆధ్యాత్మిక కార్యక్రమాలు",
    image: "/images/gallery/vijayawada-yagam-scholars.webp",
    altTe:
      "విజయవాడ ఇందిరాగాంధీ మున్సిపల్ స్టేడియంలో నిర్వహించినటువంటి యాగంలో వైదిక పండితులతో మారేపల్లి శ్రీనివాసాచార్యులు గారు",
    aspect: "landscape",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-vijayawada-yagam-mandalam",
    titleTe: "మండలము వద్ద శ్రీవారి ఉత్సవ మూర్తులతో శ్రీనివాసాచార్యులు గారు",
    descriptionTe:
      "విజయవాడ ఇందిరాగాంధీ మున్సిపల్ స్టేడియంలో నిర్వహించినటువంటి యాగం",
    category: "spiritual",
    categoryLabelTe: "ఆధ్యాత్మిక కార్యక్రమాలు",
    image: "/images/gallery/vijayawada-yagam-mandalam.webp",
    altTe:
      "విజయవాడ ఇందిరాగాంధీ మున్సిపల్ స్టేడియంలో నిర్వహించినటువంటి యాగంలో మండలము వద్ద పూజా వేదిక",
    aspect: "landscape",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-vijayawada-yagam-acharyulu",
    titleTe: "యాగశాలలో యజ్ఞాచార్యులు మరియు వేద పండితుల ఆధ్యాత్మిక సమాగమం",
    descriptionTe:
      "విజయవాడ ఇందిరాగాంధీ మున్సిపల్ స్టేడియంలో నిర్వహించినటువంటి యాగం",
    category: "spiritual",
    categoryLabelTe: "ఆధ్యాత్మిక కార్యక్రమాలు",
    image: "/images/gallery/vijayawada-yagam-acharyulu.webp",
    altTe:
      "విజయవాడ ఇందిరాగాంధీ మున్సిపల్ స్టేడియంలో నిర్వహించినటువంటి యాగంలో వేద పండితులు",
    aspect: "portrait",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-vijayawada-yagam-poornakumbham",
    titleTe:
      "పూర్ణకుంభము వేదిక వద్ద వైదిక బృందంతో మారేపల్లి శ్రీనివాసాచార్యులు గారు",
    descriptionTe:
      "విజయవాడ ఇందిరాగాంధీ మున్సిపల్ స్టేడియంలో నిర్వహించినటువంటి యాగం",
    category: "spiritual",
    categoryLabelTe: "ఆధ్యాత్మిక కార్యక్రమాలు",
    image: "/images/gallery/vijayawada-yagam-poornakumbham.webp",
    altTe:
      "విజయవాడ ఇందిరాగాంధీ మున్సిపల్ స్టేడియంలో నిర్వహించినటువంటి యాగంలో పూర్ణకుంభ వేదిక",
    aspect: "landscape",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-vijayawada-yagam-deities",
    titleTe: "పుష్ప, తులసీ అలంకృత శ్రీవారి ఉత్సవ మూర్తుల దివ్య దర్శనం",
    descriptionTe:
      "విజయవాడ ఇందిరాగాంధీ మున్సిపల్ స్టేడియంలో నిర్వహించినటువంటి యాగం",
    category: "spiritual",
    categoryLabelTe: "ఆధ్యాత్మిక కార్యక్రమాలు",
    image: "/images/gallery/vijayawada-yagam-deities.webp",
    altTe:
      "విజయవాడ ఇందిరాగాంధీ మున్సిపల్ స్టేడియంలో నిర్వహించినటువంటి యాగంలో అలంకరించబడిన శ్రీవారి మూర్తులు",
    aspect: "landscape",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-jeernoddharana-dhanyadhivasam",
    titleTe: "ధాన్యాధివాసం మరియు విగ్రహ ప్రతిష్ఠా పూజా కైంకర్యం",
    descriptionTe: "జీర్ణోద్ధరణ మరియు ప్రతిష్ఠ",
    category: "festivals",
    categoryLabelTe: "ధార్మిక ఉత్సవాలు",
    image: "/images/gallery/jeernoddharana-dhanyadhivasam.webp",
    altTe: "జీర్ణోద్ధరణ మరియు ప్రతిష్ఠలో భాగంగా నిర్వహిస్తున్న ధాన్యాధివాస పూజ",
    aspect: "landscape",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-jeernoddharana-pratishtha-puja",
    titleTe: "నూతన మూర్తుల అలంకరణ మరియు ప్రతిష్ఠా మహోత్సవ పూజలు",
    descriptionTe: "జీర్ణోద్ధరణ మరియు ప్రతిష్ఠ",
    category: "spiritual",
    categoryLabelTe: "ఆధ్యాత్మిక కార్యక్రమాలు",
    image: "/images/gallery/jeernoddharana-pratishtha-puja.webp",
    altTe: "జీర్ణోద్ధరణ మరియు ప్రతిష్ఠలో పూజలందుకుంటున్న ఉత్సవ మూర్తులు",
    aspect: "landscape",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-jeernoddharana-deities-darshan",
    titleTe: "శ్రీ భూనీళా సమేత శ్రీ వేంకటేశ్వర స్వామి మూర్తుల ప్రతిష్ఠాపన దర్శనం",
    descriptionTe: "జీర్ణోద్ధరణ మరియు ప్రతిష్ఠ",
    category: "spiritual",
    categoryLabelTe: "ఆధ్యాత్మిక కార్యక్రమాలు",
    image: "/images/gallery/jeernoddharana-deities-darshan.webp",
    altTe: "జీర్ణోద్ధరణ మరియు ప్రతిష్ఠలో శ్రీ భూనీళా సమేత స్వామివారి దివ్య అలంకరణ",
    aspect: "landscape",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-jeernoddharana-dhwajasthambham",
    titleTe: "దేవాలయ స్వర్ణ ధ్వజస్తంభ ప్రతిష్ఠ మరియు శంఖు చక్రాలంకరణ",
    descriptionTe: "జీర్ణోద్ధరణ మరియు ప్రతిష్ఠ",
    category: "festivals",
    categoryLabelTe: "ధార్మిక ఉత్సవాలు",
    image: "/images/gallery/jeernoddharana-dhwajasthambham.webp",
    altTe: "జీర్ణోద్ధరణ మరియు ప్రతిష్ఠ జరిగిన ఆలయ స్వర్ణ ధ్వజస్తంభం",
    aspect: "portrait",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-jeernoddharana-temple-courtyard",
    titleTe: "పునరుద్ధరించిన దేవాలయ ప్రాంగణం మరియు స్వర్ణ ధ్వజస్తంభం",
    descriptionTe: "జీర్ణోద్ధరణ మరియు ప్రతిష్ఠ",
    category: "special",
    categoryLabelTe: "ప్రత్యేక కార్యక్రమాలు",
    image: "/images/gallery/jeernoddharana-temple-courtyard.webp",
    altTe: "జీర్ణోద్ధరణ మరియు ప్రతిష్ఠ అనంతరం ఆలయ ప్రాంగణం మరియు ధ్వజస్తంభ దృశ్యం",
    aspect: "portrait",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-gajarohana-sanmanam",
    titleTe: "గజారోహణ సన్మాన మహోత్సవం",
    descriptionTe: "మాకు జరిగిన గజారోహణ సన్మానం",
    category: "special",
    categoryLabelTe: "ప్రత్యేక కార్యక్రమాలు",
    image: "/images/gallery/gajarohana-sanmanam.webp",
    altTe: "మాకు జరిగిన గజారోహణ సన్మాన మహోత్సవ ఊరేగింపు దృశ్యం",
    aspect: "landscape",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-gajarohana-elephant-garlands",
    titleTe:
      "గజారోహణ సన్మాన ఊరేగింపులో పుష్పమాలలతో అలంకరించబడిన మారేపల్లి శ్రీనివాసాచార్యులు గారు",
    descriptionTe: "మాకు జరిగిన గజారోహణ సన్మానం",
    category: "special",
    categoryLabelTe: "ప్రత్యేక కార్యక్రమాలు",
    image: "/images/gallery/gajarohana-elephant-garlands.webp",
    altTe:
      "గజారోహణ సన్మానం సందర్భంగా గజరాజుపై ఆశీనులైన మారేపల్లి శ్రీనివాసాచార్యులు గారు",
    aspect: "landscape",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-ratham-satagopam-blessing",
    titleTe:
      "శ్రీవారి స్వర్ణ రథం వద్ద భక్తుడికి శఠగోపం ఆశీర్వాదం అందిస్తున్న మారేపల్లి శ్రీనివాసాచార్యులు గారు",
    category: "spiritual",
    categoryLabelTe: "ఆధ్యాత్మిక కార్యక్రమాలు",
    image: "/images/gallery/ratham-satagopam-blessing.webp",
    altTe:
      "శ్రీవారి ప్రచార రథంలో భక్తునికి శఠగోపం పెట్టి ఆశీర్వదిస్తున్న మారేపల్లి శ్రీనివాసాచార్యులు గారు",
    aspect: "landscape",
    verification: USER_GALLERY_SOURCE,
  },
  {
    id: "gal-jeeyar-swamy-blessings",
    titleTe:
      "పూజ్య వైష్ణవ యతీశ్వరుల దివ్య ఆశీస్సులతో మారేపల్లి శ్రీనివాసాచార్యులు గారు",
    category: "special",
    categoryLabelTe: "ప్రత్యేక కార్యక్రమాలు",
    image: "/images/gallery/jeeyar-swamy-blessings.webp",
    altTe:
      "ఆధ్యాత్మిక కార్యక్రమంలో పూజ్య వైష్ణవ యతీశ్వరులతో మారేపల్లి శ్రీనివాసాచార్యులు గారు",
    aspect: "landscape",
    verification: USER_GALLERY_SOURCE,
  },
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
    id: "gal-annadanam-800",
    titleTe: "800 మంది భక్తులకు మహా అన్నప్రసాద వితరణ",
    category: "annadanam",
    categoryLabelTe: "అన్నదాన కార్యక్రమాలు",
    image: "/images/social-services/annadanam-800.webp",
    altTe: "800 మంది భక్తులు అన్నప్రసాదం స్వీకరిస్తున్న దృశ్యం",
    aspect: "landscape",
    verification: LEADERS_PAGE_SOURCE,
  },
  ...MAHALAKSHMI_YAGNAM_DATA.posters.map((poster) => ({
    id: `gal-${poster.id}`,
    titleTe: poster.titleTe,
    category: "kotinama-yagnam" as const,
    categoryLabelTe: "కోటినామ జప మహాయజ్ఞం",
    image: poster.src,
    altTe: poster.altTe,
    aspect: "portrait" as const,
    verification: {
      source: "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ట్రస్ట్ updates ఫోల్డర్",
      sourceUrl: LEADERS_PAGE_SOURCE.sourceUrl,
      date: "2026-12-30",
      verified: true,
    },
  })),
  ...MAHALAKSHMI_YAGNAM_DATA.devoteesGallery.map((photo) => ({
    id: `gal-${photo.id}`,
    titleTe: photo.titleTe,
    category: "kalash-devotees" as const,
    categoryLabelTe: photo.categoryTe,
    image: photo.src,
    altTe: photo.altTe,
    aspect: "landscape" as const,
    verification: {
      source: "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ట్రస్ట్ updates ఫోల్డర్",
      sourceUrl: LEADERS_PAGE_SOURCE.sourceUrl,
      date: "2026-12-30",
      verified: true,
    },
  })),
];
