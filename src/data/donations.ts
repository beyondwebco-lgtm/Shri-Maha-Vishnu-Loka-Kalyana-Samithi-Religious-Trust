import { LEADERS_PAGE_SOURCE, SourceMetadata, TRUST_INFO } from "./trust";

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
  qrPendingNoticeTe: string;
  supportedUpiAppsTe: string[];
  // Unverified fields remain null until provided officially by the trust
  bankName: string | null;
  accountHolderName: string;
  accountNumber: string | null;
  ifscCode: string | null;
  upiId: string | null;
  verification: SourceMetadata;
}

export const DONATION_INFO: DonationDetails = {
  hasVerifiedTaxDetails: true,
  hasBankTransferDetails: false,
  hasOfficialQrCode: false,
  hasFcraApproval: TRUST_INFO.hasFcraApproval,
  fcraRegistrationNumber: null,
  fcraTitleTe: "FCRA అనుమతి (విదేశీ విరాళాలు)",
  fcraDescriptionTe:
    "మన ట్రస్ట్‌కు FCRA (ఫారెన్ కరెన్సీ రెగ్యులేషన్ యాక్ట్) ప్రకారం విదేశీ విరాళాలు స్వీకరించడానికి అనుమతి కలదు. విదేశీ భక్తులు మరియు ప్రవాస భారతీయులు (NRIs) అధికారిక FCRA బ్యాంకు వివరాల కోసం ట్రస్ట్ కార్యాలయాన్ని సంప్రదించగలరు.",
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
  officialQrPath: "/images/donations/trust-upi-qr.png",
  qrPendingNoticeTe: "విరాళాల వివరాల కోసం సంప్రదించండి: 8309116041",
  supportedUpiAppsTe: ["PhonePe", "Google Pay", "Paytm", "BHIM"],
  bankName: null,
  accountHolderName: TRUST_INFO.nameTe,
  accountNumber: null,
  ifscCode: null,
  upiId: null,
  verification: LEADERS_PAGE_SOURCE,
};
