import { describe, it, expect } from "vitest";
import { DONATION_INFO } from "@/data/donations";

describe("Donation Configuration", () => {
  it("matches exact client-supplied Axis Bank details", () => {
    expect(DONATION_INFO.bankName).toBe("Axis Bank");
    expect(DONATION_INFO.accountHolderName).toBe("SRI MAHAVISHNU LOKAKALYANA SAMITHI");
    expect(DONATION_INFO.accountNumber).toBe("922020030654205");
    expect(DONATION_INFO.ifscCode).toBe("UTIB0004570");
    expect(DONATION_INFO.micrCode).toBe("521211003");
  });

  it("includes official QR code path", () => {
    expect(DONATION_INFO.officialQrPath).toBe("/images/donation-qr.jpg");
  });
});
