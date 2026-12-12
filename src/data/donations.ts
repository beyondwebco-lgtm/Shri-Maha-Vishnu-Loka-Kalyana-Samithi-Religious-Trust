import { LEADERS_PAGE_SOURCE, SourceMetadata, TRUST_INFO } from "./trust";

export interface DonationDetails {
  hasVerifiedTaxDetails: boolean;
  hasBankTransferDetails: boolean;
  trustNameTe: string;
  registrationNumber: string;
  registrationDateTe: string;
  panNumber: string;
  section80GRegNo: string;
  section80GEffectiveDateTe: string;
  taxExemptionNoteTe: string;
  noticeImage: string;
  noticeAltTe: string;
  // Unverified fields remain null until provided officially by the trust
  bankName: string | null;
  accountHolderName: string | null;
  accountNumber: string | null;
  ifscCode: string | null;
  upiId: string | null;
  qrCodeImage: string | null;
  verification: SourceMetadata;
}

export const DONATION_INFO: DonationDetails = {
  hasVerifiedTaxDetails: true,
  hasBankTransferDetails: false,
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
  bankName: null,
  accountHolderName: null,
  accountNumber: null,
  ifscCode: null,
  upiId: null,
  qrCodeImage: null,
  verification: LEADERS_PAGE_SOURCE,
};
