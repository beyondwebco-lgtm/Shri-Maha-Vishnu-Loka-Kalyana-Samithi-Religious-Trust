import { LEADERS_PAGE_SOURCE, SourceMetadata, TRUST_INFO } from "./trust";

export interface BankAccountDetails {
  id: string;
  labelTe: string;
  bankName: string;
  accountHolderName: string;
  accountNumber: string;
  ifscCode: string;
  micrCode: string | null;
  contactNumber: string;
  authorizationNoteTe: string;
  isVerified: boolean;
}

export interface DonationDetails {
  hasVerifiedTaxDetails: boolean;
  hasBankTransferDetails: boolean;
  hasOfficialQrCode: boolean;
  hasFcraApproval: boolean;
  fcraRegistrationNumber: string | null;
  fcraTitleTe: string;
  fcraDescriptionTe: string;
  trustNameTe: string;
  registrationNumber: string;
  registrationDateTe: string;
  panNumber: string;
  section80GRegNo: string;
  section80GEffectiveDateTe: string;
  taxExemptionNoteTe: string;
  noticeImage: string;
  noticeAltTe: string;
  officialQrPath: string;
  qrMerchantNameTe: string;
  qrPendingNoticeTe: string;
  supportedUpiAppsTe: string[];
  bankName: string;
  accountHolderName: string;
  accountNumber: string;
  ifscCode: string;
  micrCode: string | null;
  contactNumber: string;
  bankAuthorizationNoteTe: string;
  bankAccounts: BankAccountDetails[];
  upiId: string | null;
  verification: SourceMetadata;
}

export const DONATION_INFO: DonationDetails = {
  hasVerifiedTaxDetails: true,
  hasBankTransferDetails: true,
  hasOfficialQrCode: true,
  hasFcraApproval: TRUST_INFO.hasFcraApproval,
  fcraRegistrationNumber: null,
  fcraTitleTe: "FCRA అనుమతి (విదేశీ విరాళాలు)",
  fcraDescriptionTe:
    "మన ట్రస్ట్‌కు FCRA (ఫారెన్ కరెన్సీ రెగ్యులేషన్ యాక్ట్) అనుమతి లభించినట్లు ట్రస్ట్ తెలిపింది. ప్రస్తుత చెల్లుబాటు మరియు ప్రత్యేక FCRA బ్యాంకు ఖాతా వివరాలు అధికారికంగా నిర్ధారించబడే వరకు సాధారణ విరాళాల ఖాతాకు విదేశీ విరాళాలను పంపవద్దని విజ్ఞప్తి. వివరాలకు 8309116041, 9515786252 నంబర్లను సంప్రదించండి.",
  trustNameTe: TRUST_INFO.nameTe,
  registrationNumber: TRUST_INFO.registrationNumber,
  registrationDateTe: TRUST_INFO.establishedDateTe,
  panNumber: TRUST_INFO.panNumber,
  section80GRegNo: TRUST_INFO.section80GRegNo,
  section80GEffectiveDateTe: TRUST_INFO.section80GEffectiveDateTe,
  taxExemptionNoteTe:
    "సొసైటీకి అందించే అన్ని విరాళములకు ఆదాయపు పన్ను చట్టం 1961, సెక్షన్ 80G(5) (రిజిస్ట్రేషన్ నెం: AAMTS9906KF2022101) ప్రకారం 24-05-2022 నుండి పన్ను మినహాయింపు కలదు.",
  noticeImage: "/images/news/press-7.webp",
  noticeAltTe:
    "శ్రీ మహావిష్ణు లోకకళ్యాణ సమితి రిజిస్ట్రేషన్ నెంబర్, పాన్ మరియు 80G పన్ను మినహాయింపు అధికారిక ప్రకటన",
  officialQrPath: "/images/donation-qr.jpg",
  qrMerchantNameTe: "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి (SRI MAHAVISHNU LOKAKALYAN)",
  qrPendingNoticeTe: "విరాళాల వివరాల కోసం సంప్రదించండి: 8309116041",
  supportedUpiAppsTe: ["BHIM | UPI", "PhonePe", "Google Pay", "Paytm", "BharatQR"],
  bankName: "Axis Bank",
  accountHolderName: "SRI MAHAVISHNU LOKAKALYANA SAMITHI",
  accountNumber: "922020030654205",
  ifscCode: "UTIB0004570",
  micrCode: "521211003",
  contactNumber: "8309116041",
  bankAuthorizationNoteTe:
    "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ తరఫున విరాళాలు స్వీకరించడానికి అధికారికంగా ధృవీకరించబడిన యాక్సిస్ బ్యాంక్ ఖాతా. సందేహాలకు 8309116041 కు సంప్రదించవచ్చు.",
  bankAccounts: [
    {
      id: "axis-primary-verified",
      labelTe: "అధికారిక బ్యాంకు ఖాతా",
      bankName: "Axis Bank",
      accountHolderName: "SRI MAHAVISHNU LOKAKALYANA SAMITHI",
      accountNumber: "922020030654205",
      ifscCode: "UTIB0004570",
      micrCode: "521211003",
      contactNumber: "8309116041",
      authorizationNoteTe:
        "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ తరఫున విరాళాలు స్వీకరించడానికి అధికారికంగా ధృవీకరించబడిన యాక్సిస్ బ్యాంక్ ఖాతా. సందేహాలకు 8309116041 కు సంప్రదించవచ్చు.",
      isVerified: true,
    },
  ],
  upiId: null,
  verification: {
    ...LEADERS_PAGE_SOURCE,
    date: "2026-12-15",
  },
};
