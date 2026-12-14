import { LEADERS_PAGE_SOURCE, SourceMetadata } from "./trust";

export interface NewsArticle {
  id: string;
  publicationTe: string;
  headlineTe: string;
  summaryTe: string;
  dateTe: string;
  sourceUrl: string;
  image: string;
  altTe: string;
  isClipping?: boolean;
  verification: SourceMetadata;
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: "leaders-page-profile",
    publicationTe: "ది లీడర్స్ పేజ్ (The Leaders Page)",
    headlineTe:
      "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ & మారేపల్లి శ్రీనివాసాచార్యులు ప్రొఫైల్",
    summaryTe:
      "బాపులపాడు మండలం హనుమాన్ జంక్షన్లో 2013లో ట్రస్ట్ స్థాపన నుండి ఆలయ జీర్ణోద్ధరణలు, ₹18 లక్షల శ్రీవారి రథ వితరణ, శ్రవణా నక్షత్ర అన్నదానం, కోవిడ్ సహాయక చర్యలు మరియు వ్యవస్థాపకుల జీవిత విశేషాలను ప్రచురించిన సమగ్ర కథనం.",
    dateTe: "2026 ఏప్రిల్ 7 (నవీకరించబడింది)",
    sourceUrl:
      "https://theleaderspage.com/shri-maha-vishnu-loka-kalyana-samithi-religious-trust/",
    image: "/images/spiritual/mahalakshmi-yagam.webp",
    altTe: "ది లీడర్స్ పేజ్ కథనంలో ప్రచురించబడిన ట్రస్ట్ కార్యక్రమ చిత్రం",
    isClipping: false,
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "udayam-dhwani-785-annadanam",
    publicationTe: "ఉదయం ధ్వని (హనుమాన్ జంక్షన్)",
    headlineTe: "అన్నదాన సమారాధన — 785 మంది భక్తులకు అన్నప్రసాద వితరణ",
    summaryTe:
      "శ్రీ వేంకటేశ్వర స్వామి జన్మ నక్షత్రమైన శ్రవణా నక్షత్రం సందర్భంగా హనుమాన్ జంక్షన్ ఆర్టీసీ బస్టాండ్ వద్ద దాతల సహకారంతో 785 మంది భక్తులకు అన్న సమారాధన నిర్వహించినట్లు ఉదయం ధ్వని పత్రిక ప్రచురించిన వార్త.",
    dateTe: "డిసెంబర్ 26",
    sourceUrl:
      "https://theleaderspage.com/shri-maha-vishnu-loka-kalyana-samithi-religious-trust/",
    image: "/images/gallery/udayam-dhwani-annadanam.webp",
    altTe: "785 మంది భక్తులకు అన్నదాన సమారాధనపై ఉదయం ధ్వని వార్తా క్లిప్పింగ్",
    isClipping: true,
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "prabhanews-800-annadanam",
    publicationTe: "ప్రభన్యూస్ (హనుమాన్ జంక్షన్)",
    headlineTe:
      "మహావిష్ణు లోకకళ్యాణ సమితి అన్న వితరణ — 800 మంది భక్తులకు ప్రసాదం",
    summaryTe:
      "బాపులపాడు మండలం హనుమాన్ జంక్షన్ బస్టాండ్ వద్ద మాఘ శుద్ధ పాడ్యమి మరియు శ్రవణా నక్షత్రాన్ని పురస్కరించుకొని 800 మంది భక్తులకు అన్నప్రసాద వితరణ నిర్వహించినట్లు ప్రభన్యూస్ పత్రికలో వచ్చిన కథనం.",
    dateTe: "జనవరి 22",
    sourceUrl:
      "https://theleaderspage.com/shri-maha-vishnu-loka-kalyana-samithi-religious-trust/",
    image: "/images/gallery/prabhanews-800-annadanam.webp",
    altTe: "800 మంది భక్తులకు అన్న వితరణపై ప్రభన్యూస్ వార్తా క్లిప్పింగ్",
    isClipping: true,
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "andhra-diary-785-annadanam",
    publicationTe: "ఆంధ్రడైరీ (హనుమాన్ జంక్షన్)",
    headlineTe:
      "స్వామి వారి జన్మ నక్షత్రం నాడు దాతల సహకారంతో ప్రతి నెల మహా అన్న సమారాధన",
    summaryTe:
      "శ్రవణా నక్షత్రం సందర్భంగా హనుమాన్ జంక్షన్ ఆర్టీసీ బస్టాండ్ వద్ద 785 మంది భక్తులకు అన్న సమారాధన నిర్వహించినట్లు ఆంధ్రడైరీ పత్రిక ప్రచురించిన వార్తా కథనం.",
    dateTe: "డిసెంబర్ 27",
    sourceUrl:
      "https://theleaderspage.com/shri-maha-vishnu-loka-kalyana-samithi-religious-trust/",
    image: "/images/news/press-8.webp",
    altTe:
      "785 మంది భక్తులకు అన్న సమారాధనపై ఆంధ్రడైరీ పత్రికలో వచ్చిన వార్తా క్లిప్పింగ్",
    isClipping: true,
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "major-news-500-annadanam",
    publicationTe: "మేజర్ న్యూస్ (హనుమాన్ జంక్షన్)",
    headlineTe: "శ్రీ మహావిష్ణు లోక కళ్యాణసమితి ఆధ్వర్యంలో 500 మందికి అన్నప్రసాద వితరణ",
    summaryTe:
      "వెంకటేశ్వర స్వామి జన్మ నక్షత్రమైన శ్రవణా నక్షత్రాన్ని పురస్కరించుకొని ఆర్టీసీ బస్టాండ్ వద్ద 500 మంది భక్తులకు అన్నప్రసాద వితరణ చేసిన వార్తా క్లిప్పింగ్.",
    dateTe: "ఫిబ్రవరి 19",
    sourceUrl:
      "https://theleaderspage.com/shri-maha-vishnu-loka-kalyana-samithi-religious-trust/",
    image: "/images/news/clipping-1.webp",
    altTe: "500 మందికి అన్నప్రసాద వితరణపై మేజర్ న్యూస్ పత్రిక క్లిప్పింగ్",
    isClipping: true,
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "krishnajyothi-aditya-school",
    publicationTe: "కృష్ణజ్యోతి (హనుమాన్ జంక్షన్)",
    headlineTe: "మానవసేవయే పరమావధిగా : మారేపల్లి శ్రీనివాసాచార్యులు",
    summaryTe:
      "ఆదిత్య బధిర విద్యా శిక్షణా సంస్థ విద్యార్థులకు ఒక క్వింటా బియ్యం, 120 తువ్వాళ్లు అందజేసి నిర్వాహకులను సన్మానించిన సందర్భంగా కృష్ణజ్యోతి పత్రికలో ప్రచురించబడిన వార్త.",
    dateTe: "ఏప్రిల్ 2022",
    sourceUrl:
      "https://theleaderspage.com/shri-maha-vishnu-loka-kalyana-samithi-religious-trust/",
    image: "/images/news/press-5.webp",
    altTe:
      "ఆదిత్య బధిర పాఠశాలకు సహాయంపై కృష్ణజ్యోతి పత్రికలో ప్రచురించబడిన క్లిప్పింగ్",
    isClipping: true,
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "lingapalem-srivari-kalyanam-news",
    publicationTe: "ప్రాంతీయ దినపత్రిక (లింగపాలెం)",
    headlineTe: "కమనీయం శ్రీవారి కల్యాణం — తోచాలకరాయుడుపాలెం & ధర్మాజీగూడెంలో రథయాత్ర",
    summaryTe:
      "తిరుమల తిరుపతి దేవస్థానం హిందూ ధర్మ ప్రచారంలో భాగంగా నిర్వహించిన భూనీళా సమేత వేంకటేశ్వర స్వామి కల్యాణం మరియు శ్రీవారి రథయాత్రపై పత్రికా కథనం.",
    dateTe: "ఏప్రిల్ 2022",
    sourceUrl:
      "https://theleaderspage.com/shri-maha-vishnu-loka-kalyana-samithi-religious-trust/",
    image: "/images/news/press-6.webp",
    altTe: "తోచాలకరాయుడుపాలెం శ్రీవారి కల్యాణంపై పత్రికా వార్తా క్లిప్పింగ్",
    isClipping: true,
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "aditya-institute-acknowledgement",
    publicationTe: "ఆదిత్య బధిర దివ్యాంగుల విద్యా శిక్షణాలయం ప్రకటన",
    headlineTe: "శ్రవణా నక్షత్రం సందర్భంగా 50 కిలోల బియ్యం సహాయానికి కృతజ్ఞతా పత్రం",
    summaryTe:
      "2023 మార్చి 18న శ్రవణా నక్షత్రం సందర్భంగా సంస్థకు 50 కిలోల బియ్యం అందించినందుకు ప్రిన్సిపాల్ శ్రీ ఆకుల వెంకట రమణ, సిబ్బంది మరియు విద్యార్థులు తెలిపిన కృతజ్ఞతా ప్రకటన.",
    dateTe: "2023 మార్చి 18",
    sourceUrl:
      "https://theleaderspage.com/shri-maha-vishnu-loka-kalyana-samithi-religious-trust/",
    image: "/images/news/clipping-2.webp",
    altTe: "ఆదిత్య బధిర విద్యా శిక్షణాలయం జారీ చేసిన కృతజ్ఞతా పత్రం",
    isClipping: true,
    verification: LEADERS_PAGE_SOURCE,
  },
];
