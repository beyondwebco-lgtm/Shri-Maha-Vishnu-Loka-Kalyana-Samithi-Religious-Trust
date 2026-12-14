import { LEADERS_PAGE_SOURCE, SourceMetadata } from "./trust";

export interface AchievementItem {
  id: string;
  titleTe: string;
  yearTe: string;
  categoryTe: string;
  descriptionTe: string;
  image?: string;
  altTe?: string;
  verification: SourceMetadata;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "kalyanam-udayastamana-milestone",
    titleTe:
      "1,800 గ్రామాలలో రథయాత్ర, 1,163 ఉచిత శ్రీనివాస కల్యాణములు & 70+ ఉదయాస్తమాన సేవలు",
    yearTe: "2013 – నేటి వరకు",
    categoryTe: "ఆధ్యాత్మిక మైలురాయి",
    descriptionTe:
      "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ ఆధ్వర్యంలో వాడవాడలా, పల్లెపల్లెన 1,800 గ్రామాలలో శ్రీవారి రథయాత్ర, 1,163 ఉచిత శ్రీనివాస కల్యాణములు మరియు 70కి పైగా ఉదయాస్తమాన సేవలను భక్తుల సమక్షంలో దిగ్విజయంగా నిర్వహించారు.",
    image: "/images/hero/srivari-kalyanam-hero.webp",
    altTe: "1,163 శ్రీనివాస కల్యాణముల మైలురాయి కార్యక్రమ దృశ్యం",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "ibp-felicitation",
    titleTe: "ఇండియన్ బ్రాహ్మిన్ పార్లమెంట్ (IBP) సేవా సత్కారం",
    yearTe: "2022",
    categoryTe: "సేవా పురస్కారం",
    descriptionTe:
      "సమాజానికి మరియు సనాతన ధర్మానికి శ్రీ మారేపల్లి శ్రీనివాసాచార్యులు గారు అందిస్తున్న నిరంతర ఆధ్యాత్మిక, సామాజిక సేవలను గుర్తిస్తూ ఇండియన్ బ్రాహ్మిన్ పార్లమెంట్ (IBP) సభ్యులు ఘనంగా సత్కరించారు.",
    image: "/images/awards/ibp-felicitation.webp",
    altTe:
      "ఇండియన్ బ్రాహ్మిన్ పార్లమెంట్ సభ్యులచే మారేపల్లి శ్రీనివాసాచార్యులు గారికి సత్కారం",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "yagnika-titles",
    titleTe: "యాజ్ఞిక విశారద • యాజ్ఞిక సార్వభౌమ • యాజ్ఞిక సామ్రాట్",
    yearTe: "వైదిక బిరుదులు",
    categoryTe: "ఆధ్యాత్మిక గౌరవం",
    descriptionTe:
      "18 సంవత్సరాలకు పైగా అర్చకత్వం, యాజ్ఞికం, మహా క్రతువుల నిర్వహణలో చూపిన పాండిత్యం మరియు నిష్ఠకు గాను వైదిక పెద్దలచే ‘యాజ్ఞిక విశారద’, ‘యాజ్ఞిక సార్వభౌమ’, ‘యాజ్ఞిక సామ్రాట్’ బిరుదులతో సత్కరించబడ్డారు.",
    image: "/images/spiritual/mahalakshmi-yagam.webp",
    altTe: "శ్రీ మహాలక్ష్మి యాగంలో వైదిక పండితులతో శ్రీనివాసాచార్యులు గారు",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "gajarohana-suvarna-ghanta",
    titleTe: "గజారోహణ & సువర్ణ ఘంటా కంకణ సన్మానం",
    yearTe: "ప్రత్యేక సత్కారం",
    categoryTe: "సన్మానం",
    descriptionTe:
      "శ్రీ మహాలక్ష్మి మరియు శ్రీ మహా విష్ణు యాగ సంకల్పక, యాగ బ్రహ్మగా నిర్వహించిన ధార్మిక సేవలకు గాను గజారోహణ మరియు సువర్ణ ఘంటా కంకణ సన్మానం అందుకున్నారు.",
    image: "/images/gallery/srivari-seva-4.webp",
    altTe: "ధార్మిక కార్యక్రమంలో శ్రీ మారేపల్లి శ్రీనివాసాచార్యులు గారు",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "sathadhika-pratishtapana",
    titleTe: "శతాధిక ప్రతిష్ఠాపనాచార్య & ముహూర్త సరస్వతి",
    yearTe: "ఆగమ & జ్యోతిష్య గౌరవం",
    categoryTe: "ఆధ్యాత్మిక గుర్తింపు",
    descriptionTe:
      "పురాతన ఆలయాల పునరుద్ధరణ, నూతన దేవాలయాల విగ్రహ మరియు ధ్వజస్తంభ ప్రతిష్ఠాపన మహోత్సవాలను శతాధికంగా నిర్వహించినందుకు ‘శతాధిక ప్రతిష్ఠాపనాచార్య’ మరియు ముహూర్త, జ్యోతిష్య శాస్త్ర ప్రావీణ్యానికి ‘ముహూర్త సరస్వతి’ బిరుదులను పొందారు.",
    image: "/images/spiritual/dasanjaneya-jeevadhwaja.webp",
    altTe: "దేవాలయ ప్రతిష్ఠాపన మహోత్సవ దృశ్యం",
    verification: LEADERS_PAGE_SOURCE,
  },
  {
    id: "ttd-chaturagama-recognition",
    titleTe: "తిరుమల తిరుపతి దేవస్థానం చతురాగమ సదస్సులో భాగస్వామ్యం",
    yearTe: "టి.టి.డి. సదస్సు",
    categoryTe: "ధార్మిక గుర్తింపు",
    descriptionTe:
      "తిరుమల తిరుపతి దేవస్థానం (టి.టి.డి.) నిర్వహించిన చతురాగమ సదస్సులో వేద పండితులతో కలిసి పాల్గొని, హిందూ ధర్మ ప్రచార కార్యక్రమాలలో సమితి తరపున విశేష సహకారం అందించారు.",
    image: "/images/spiritual/ttd-chaturagama-sadassu.webp",
    altTe: "టి.టి.డి. చతురాగమ సదస్సులో శ్రీనివాసాచార్యులు గారు",
    verification: LEADERS_PAGE_SOURCE,
  },
];
