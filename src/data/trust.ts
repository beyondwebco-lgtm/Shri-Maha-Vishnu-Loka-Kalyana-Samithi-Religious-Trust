export interface SourceMetadata {
  source: string;
  sourceUrl: string;
  date: string;
  verified: boolean;
}

export interface TrustMember {
  id: string;
  nameTe: string;
  roleTe: string;
  image?: string;
  verification: SourceMetadata;
}

export interface TrustMilestone {
  id: string;
  periodTe: string;
  titleTe: string;
  descriptionTe: string;
  verification: SourceMetadata;
}

export const LEADERS_PAGE_SOURCE: SourceMetadata = {
  source: "ది లీడర్స్ పేజ్ ప్రొఫైల్ & ట్రస్ట్ అధికారిక నోటీసు",
  sourceUrl:
    "https://theleaderspage.com/shri-maha-vishnu-loka-kalyana-samithi-religious-trust/",
  date: "2026-04-07",
  verified: true,
};

export const TRUST_INFO = {
  nameTe: "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్",
  shortNameTe: "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి",
  taglineTe: "ధర్మం • సేవ • ఆధ్యాత్మికత",
  establishedYear: "2013",
  establishedDateTe: "14 జూలై 2013",
  registrationNumber: "13K.1V 100/3",
  panNumber: "AAMTS9906K",
  section80GRegNo: "AAMTS9906KF2022101",
  section80GEffectiveDateTe: "24-05-2022",
  hasFcraApproval: true,
  fcraLabelTe: "FCRA అనుమతి (ఫారెన్ కరెన్సీ రెగ్యులేషన్ యాక్ట్)",
  fcraNoteTe:
    "మన ట్రస్ట్‌కు FCRA (ఫారెన్ కరెన్సీ రెగ్యులేషన్ యాక్ట్) అనుమతి కూడా కలదు. విదేశాలలో ఉన్న భక్తులు మరియు ప్రవాస భారతీయులు సమితి ధార్మిక, అన్నదాన సేవలకు విదేశీ విరాళాలు అందించవచ్చు.",
  emblemImage: "/images/trust/trust-emblem.webp",
  officialNoticeImage: "/images/news/press-7.webp",
  heroSlides: [
    {
      src: "/images/hero/krishnamma-pushkaram-annadanam.webp",
      altTe:
        "కృష్ణమ్మ తల్లి విగ్రహం, 2028 కృష్ణా పుష్కరాలు, పితృదేవతల స్మరణ మరియు మహా అన్నప్రసాద వితరణ దృశ్యం",
      captionTe: "కృష్ణమ్మ తల్లి సాక్షిగా 2028 కృష్ణా పుష్కర మహా అన్నప్రసాద వితరణ",
    },
    {
      src: "/images/hero/krishna-pushkaram-hero.webp",
      altTe:
        "కృష్ణా నది తీరంలో దేవాలయ గోపురాలు, సూర్యోదయం మరియు దీపాల ఆధ్యాత్మిక దృశ్యం",
      captionTe: "2028 కృష్ణా పుష్కర మహోత్సవం — మహా అన్నప్రసాద సేవా సంకల్పం",
    },
    {
      src: "/images/hero/srivari-kalyanam-hero.webp",
      altTe:
        "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ఆధ్వర్యంలో శ్రీనివాస కల్యాణ మూర్తుల ఊరేగింపు",
      captionTe: "శ్రీ భూనీళా సమేత శ్రీ వేంకటేశ్వర స్వామి వారి కల్యాణోత్సవం",
    },
    {
      src: "/images/hero/mahalakshmi-yagam-hero.webp",
      altTe:
        "విజయవాడ ఇందిరాగాంధీ మున్సిపల్ స్టేడియంలో మహాసుదర్శన సహిత శ్రీ మహాలక్ష్మి యాగం",
      captionTe: "మహాసుదర్శన సహిత శ్రీ మహాలక్ష్మి యాగ మహోత్సవం",
    },
    {
      src: "/images/hero/annadanam-hero.webp",
      altTe:
        "ప్రతి నెల శ్రవణా నక్షత్రం సందర్భంగా హనుమాన్ జంక్షన్ వద్ద అన్నప్రసాద వితరణ",
      captionTe: "ప్రతి శ్రవణా నక్షత్రం నాడు నిరంతర అన్నప్రసాద వితరణ",
    },
    {
      src: "/images/spiritual/ttd-ratham-kalyanam.webp",
      altTe:
        "తిరుమల తిరుపతి దేవస్థానం హిందూ ధర్మ ప్రచారంలో భాగంగా శ్రీవారి రథయాత్ర మరియు కల్యాణం",
      captionTe: "సనాతన ధర్మ ప్రచార రథయాత్ర మరియు గ్రామ కల్యాణోత్సవాలు",
    },
  ],
  aboutParagraphsTe: [
    "ఆంధ్రప్రదేశ్ రాష్ట్రం, కృష్ణా జిల్లా, గన్నవరం నియోజకవర్గం, బాపులపాడు మండలం, హనుమాన్ జంక్షన్ కేంద్రంగా ‘శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్’ (రిజిస్ట్రేషన్ నెం. 13K.1V 100/3) 2013 జూలై 14న స్థాపించబడింది. వ్యవస్థాపకులు మరియు చైర్మన్ శ్రీ మారేపల్లి శ్రీనివాసాచార్యులు గారి ఆధ్వర్యంలో సనాతన హిందూ ధర్మ పరిరక్షణ మరియు మానవ సేవయే పరమ లక్ష్యంగా ఈ సమితి నిరంతరంగా సేవలను అందిస్తోంది.",
    "చిన్ననాటి నుండే దైవ భక్తి, సేవా తత్పరత కలిగిన శ్రీనివాసాచార్యులు గారు, భగవంతుని సేవతో పాటు సమాజంలోని అవసరమైన వారికి అండగా నిలవాలనే మహోన్నత సంకల్పంతో ఈ ధార్మిక ట్రస్ట్‌ను ఏర్పాటు చేశారు. ఇప్పటివరకు ట్రస్ట్ ఆధ్వర్యంలో 1,800 గ్రామాలలో వాడవాడలా, పల్లెపల్లెన శ్రీవారి రథయాత్ర నిర్వహిస్తూ 1,163 ఉచిత శ్రీనివాస కల్యాణములు మరియు 70కి పైగా ఉదయాస్తమాన సేవలు అత్యంత భక్తిశ్రద్ధలతో జరిపించబడ్డాయి.",
    "ట్రస్ట్ స్థాపన నాటి నుండి శ్రీనివాస కల్యాణాలు, ఉదయాస్తమాన సేవలు, నిత్య ప్రాతఃకాల దైవ సేవలు, యజ్ఞయాగాదులు, ప్రాచీన ఆలయాల జీర్ణోద్ధరణ ప్రతిష్ఠాపన కార్యక్రమాలు మరియు నూతన ఆలయాల స్థాపనలో సమితి ప్రముఖ పాత్ర పోషిస్తోంది. తిరుమల తిరుపతి దేవస్థానం (టి.టి.డి.) హిందూ ధర్మ ప్రచార కార్యక్రమాలలో భాగస్వామ్యం వహిస్తూ గ్రామగ్రామాన భక్తి చైతన్యాన్ని నింపుతోంది.",
    "ఆధ్యాత్మిక సేవలతో పాటు మానవ సేవే మాధవ సేవగా భావిస్తూ ప్రతి నెల శ్రవణా నక్షత్రం నాడు అన్నప్రసాద వితరణ, గురువారాల్లో నిరుపేదలకు పులిహోర ప్యాకెట్లు, ఆదిత్య బధిర విద్యా శిక్షణా సంస్థకు బియ్యం మరియు వస్త్ర వితరణ, వేసవి చలివేంద్రాలు, కోవిడ్-19 విపత్కర సమయంలో నిత్యావసర సరుకులు, కోవిడ్ కిట్లు మరియు వైద్య సహాయం వంటి అనేక సామాజిక సంక్షేమ కార్యక్రమాలను సమితి విజయవంతంగా నిర్వహించింది.",
  ],
  visionTe:
    "సనాతన ధర్మం, భక్తి, ఆధ్యాత్మికత మరియు మానవతా విలువలతో కూడిన ఆదర్శ సమాజ నిర్మాణానికి నిరంతరం కృషి చేయడం.",
  missionTe:
    "శ్రీనివాస కల్యాణాలు, యజ్ఞయాగాదులు, ఆలయ జీర్ణోద్ధరణ వంటి ధార్మిక కార్యక్రమాలతో పాటు అన్నదానం, విద్యా-వైద్య సహాయం ద్వారా సమాజ శ్రేయస్సుకు తోడ్పడడం.",
  valuesTe:
    "ధర్మం, భక్తి, నిస్వార్థ సేవ, కరుణ, మానవత్వం, పారదర్శకత మరియు లోక కళ్యాణం.",
  verification: LEADERS_PAGE_SOURCE,
};

export const TRUST_MEMBERS: TrustMember[] = [
  {
    id: "marepalli-srinivasacharyulu",
    nameTe: "శ్రీ మారేపల్లి శ్రీనివాసాచార్యులు గారు",
    roleTe: "వ్యవస్థాపకులు మరియు చైర్మన్",
    image: "/images/founder/founder-portrait.webp",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "marepalli-lakshmi-tulasi",
    nameTe: "శ్రీమతి మారేపల్లి లక్ష్మీ తులసి గారు",
    roleTe: "వైస్ ప్రెసిడెంట్ (ఉపాధ్యక్షులు)",
    image: "/images/founder/vp-lakshmi-tulasi.webp",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "marepalli-narasimhacharyulu",
    nameTe: "శ్రీ మారేపల్లి నరసింహాచార్యులు గారు",
    roleTe: "ట్రస్ట్ సభ్యులు మరియు కోశాధికారి (ట్రెజరర్)",
    image: "/images/founder/treasurer-narasimhacharyulu.webp",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "katakam-venkata-shiva-ranjith-kumar",
    nameTe: "శ్రీ కటకం వెంకట శివ రంజిత్ కుమార్ గారు",
    roleTe: "ట్రస్టీ",
    image: "/images/founder/trustee-ranjith.webp",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "marepalli-devakidevi",
    nameTe: "శ్రీమతి మారేపల్లి దేవకీదేవి గారు",
    roleTe: "ట్రస్టీ",
    image: "/images/founder/trustee-devakidevi.webp",
    verification: LEADERS_PAGE_SOURCE,
  },
];

export const SPIRITUAL_MILESTONE_STATS = [
  {
    id: "villages-rathayatra",
    valueTe: "1,800",
    labelTe: "గ్రామాలలో రథయాత్ర",
    detailTe: "వాడవాడలా, పల్లెపల్లెన శ్రీవారి రథయాత్ర & ఉచిత కల్యాణాలు",
  },
  {
    id: "kalyanams",
    valueTe: "1,163",
    labelTe: "శ్రీనివాస కల్యాణములు",
    detailTe: "భక్తుల సమక్షంలో నిర్వహించిన ఉచిత కల్యాణ మహోత్సవాలు",
  },
  {
    id: "udayastamana",
    valueTe: "70+",
    labelTe: "ఉదయాస్తమాన సేవలు",
    detailTe: "70కి పైగా ఉదయాస్తమాన కైంకర్యాలు",
  },
  {
    id: "approvals",
    valueTe: "80G & FCRA",
    labelTe: "అధీకృత గుర్తింపులు",
    detailTe: "2013 స్థాపన • భారతీయ & విదేశీ విరాళాల అనుమతి",
  },
];

export const TRUST_JOURNEY: TrustMilestone[] = [
  {
    id: "founder-birth",
    periodTe: "1979 ఫిబ్రవరి 6",
    titleTe: "వ్యవస్థాపకుల జననం మరియు ఆధ్యాత్మిక నేపథ్యం",
    descriptionTe:
      "బాపులపాడు మండలం, హనుమాన్ జంక్షన్లో శ్రీ మారేపల్లి నరసింహాచార్యులు మరియు శ్రీమతి దేవకీదేవి దంపతులకు శ్రీ మారేపల్లి శ్రీనివాసాచార్యులు గారు జన్మించారు. అర్చకత్వం, యాజ్ఞికం మరియు వేద సంప్రదాయాలలో 18 సంవత్సరాలకు పైగా అనుభవాన్ని ఆర్జించారు.",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "trust-establishment",
    periodTe: "2013 జూలై 14",
    titleTe: "ధార్మిక ట్రస్ట్ స్థాపన",
    descriptionTe:
      "రిజిస్ట్రేషన్ నెం. 13K.1V 100/3 తో ‘శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్’ స్థాపించబడింది. ధర్మ పరిరక్షణ, ఆలయ పునరుద్ధరణ మరియు పేదల సేవ లక్ష్యంగా ప్రస్థానం ప్రారంభమైంది.",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "temples-ratham",
    periodTe: "ధార్మిక కైంకర్యాలు",
    titleTe:
      "1,800 గ్రామాలలో రథయాత్ర, 1,163 ఉచిత శ్రీనివాస కల్యాణాలు & 70+ ఉదయాస్తమాన సేవలు",
    descriptionTe:
      "వాడవాడలా, పల్లెపల్లెన 1,800 గ్రామాలలో శ్రీవారి రథయాత్రతో పాటు 1,163 ఉచిత శ్రీనివాస కల్యాణములు, 70కి పైగా ఉదయాస్తమాన సేవలు నిర్వహించబడ్డాయి. శ్రీ భూనీళా సమేత నిత్య కల్యాణం శుభ సందర్భంగా ₹18 లక్షల విలువైన రథాన్ని వితరణ చేసి, శతాధిక ఆలయ ప్రతిష్ఠాపనలు జరిపించారు.",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "covid-relief-2020-2021",
    periodTe: "2020 – 2021",
    titleTe: "కోవిడ్-19 విపత్కర సమయంలో సేవలు",
    descriptionTe:
      "మొదటి మరియు రెండవ దశ లాక్‌డౌన్ సమయంలో పేదలకు, నిరాశ్రయులకు, మున్సిపాలిటీ కార్మికులకు కూరగాయలు, పండ్లు, కోవిడ్ కిట్లు అందజేయడంతో పాటు గ్రామంలో సోడియం హైపోక్లోరైట్ పిచికారీ మరియు టీకా అవగాహన కార్యక్రమాలు నిర్వహించారు.",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "80g-recognition-2022",
    periodTe: "2022 మే 24",
    titleTe: "ఆదాయపు పన్ను సెక్షన్ 80G(5) గుర్తింపు",
    descriptionTe:
      "సమితికి అందించే విరాళాలకు ఆదాయపు పన్ను చట్టం 1961 సెక్షన్ 80G(5) (రిజిస్ట్రేషన్ నెం. AAMTS9906KF2022101) ప్రకారం పన్ను మినహాయింపు గుర్తింపు లభించింది.",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "mahalakshmi-yagam-2023",
    periodTe: "2023 మే 12 – 17",
    titleTe: "విజయవాడలో మహాసుదర్శన సహిత శ్రీ మహాలక్ష్మి యాగం",
    descriptionTe:
      "విజయవాడ ఇందిరాగాంధీ మున్సిపల్ స్టేడియంలో మహాసుదర్శన సహిత శ్రీ మహాలక్ష్మి యాగం నిర్వహించి, వేద పండితులు మరియు భక్తుల సమక్షంలో లోక కళ్యాణార్థం మహా క్రతువు జరిపించారు.",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "ongoing-seva",
    periodTe: "నిరంతర సేవ",
    titleTe: "నెలవారీ శ్రవణా నక్షత్ర అన్నదానం & దివ్యాంగ విద్యార్థుల సహాయం",
    descriptionTe:
      "ప్రతి నెల శ్రవణా నక్షత్రం నాడు హనుమాన్ జంక్షన్లో వందలాది మంది భక్తులకు అన్నప్రసాద వితరణ, అలాగే ఆదిత్య బధిర విద్యా శిక్షణా సంస్థకు బియ్యం మరియు వస్త్ర సహాయం నిరంతరాయంగా కొనసాగుతున్నాయి.",
    verification: LEADERS_PAGE_SOURCE,
  },
];
