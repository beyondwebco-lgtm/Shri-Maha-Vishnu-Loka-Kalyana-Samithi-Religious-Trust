export interface TrustCertificationItem {
  id: "12a" | "80g" | "fcra";
  codeTe: string;
  titleTe: string;
  descriptionTe: string;
  statusTe: string;
  isNumberVerified: boolean;
  registrationNumber: string | null;
  effectiveDateTe?: string;
  noteTe: string;
}

export const TRUST_CERTIFICATIONS_DATA = {
  headingTe: "ట్రస్ట్ ధృవపత్రాలు మరియు అధికారిక గుర్తింపులు",
  subtitleTe:
    "శ్రీమహావిష్ణులోక కళ్యాణ సమితి ట్రస్ట్ వారి ఆధ్యాత్మిక, సేవా కార్యక్రమాలకు సంబంధించిన నమోదు మరియు పన్ను మినహాయింపు గుర్తింపుల వివరాలు",
  verificationDisclaimerTe:
    "గమనిక: 12A మరియు FCRA ధృవపత్రాల అసలు పత్రాలు `updates` ఫోల్డర్‌లో లభ్యం కాలేదు. వాటి ప్రస్తుత చెల్లుబాటు మరియు నమోదు సంఖ్యలను ట్రస్ట్ అధికారికంగా నిర్ధారించిన తరువాత పూర్తి వివరాలు ప్రచురించబడతాయి.",
  fcraBankWarningTe:
    "విదేశీ విరాళాల కోసం ప్రత్యేకంగా అనుమతించబడిన FCRA బ్యాంకు ఖాతా వివరాలు అధికారికంగా నిర్ధారించబడే వరకు సాధారణ విరాళాల బ్యాంకు ఖాతాకు విదేశీ విరాళాలను పంపవద్దని భక్తులకు విజ్ఞప్తి.",
  items: [
    {
      id: "12a",
      codeTe: "12A",
      titleTe: "ఆదాయపు పన్ను సంబంధిత నమోదు (12A)",
      descriptionTe:
        "ధార్మిక మరియు సేవా సంస్థగా ఆదాయపు పన్ను చట్టం కింద ట్రస్ట్‌కు లభించే నమోదు గుర్తింపు.",
      statusTe: "ధృవపత్ర పత్రం నిర్ధారణలో ఉంది",
      isNumberVerified: false,
      registrationNumber: null,
      noteTe:
        "ట్రస్ట్ తెలిపిన సమాచారం ప్రకారం 12A నమోదు కలదు. నమోదు సంఖ్య మరియు ప్రస్తుత చెల్లుబాటు పత్రం నిర్ధారణ అనంతరం ప్రచురించబడును.",
    },
    {
      id: "80g",
      codeTe: "80G",
      titleTe: "పన్ను మినహాయింపు సదుపాయం (80G)",
      descriptionTe:
        "అర్హత కలిగిన విరాళాలకు ఆదాయపు పన్ను చట్టం 1961 సెక్షన్ 80G(5) ప్రకారం పన్ను మినహాయింపు సదుపాయం.",
      statusTe: "ట్రస్ట్ నోటీసు ద్వారా నమోదైంది",
      isNumberVerified: true,
      registrationNumber: "AAMTS9906KF2022101",
      effectiveDateTe: "24-05-2022",
      noteTe:
        "విరాళాల రసీదులు మరియు ప్రస్తుత చెల్లుబాటు వివరాల కోసం ట్రస్ట్ కార్యాలయాన్ని సంప్రదించగలరు.",
    },
    {
      id: "fcra",
      codeTe: "FCRA",
      titleTe: "విదేశీ విరాళాల స్వీకరణ అనుమతి (FCRA)",
      descriptionTe:
        "కేంద్ర ప్రభుత్వం ద్వారా వర్తించే నిబంధనల ప్రకారం విదేశీ విరాళాల స్వీకరణకు సంబంధించిన అనుమతి.",
      statusTe: "చెల్లుబాటు & ఖాతా నిర్ధారణలో ఉంది",
      isNumberVerified: false,
      registrationNumber: null,
      noteTe:
        "విదేశీ భక్తులు మరియు ప్రవాస భారతీయులు ప్రత్యేక FCRA బ్యాంకు ఖాతా వివరాల కోసం ముందుగా ట్రస్ట్ కార్యాలయాన్ని సంప్రదించగలరు. సాధారణ ఖాతాకు విదేశీ విరాళాలను పంపవద్దు.",
    },
  ] as TrustCertificationItem[],
};
