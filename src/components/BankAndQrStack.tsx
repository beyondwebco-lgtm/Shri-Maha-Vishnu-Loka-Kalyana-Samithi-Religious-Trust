import React from "react";
import { BankDetailsCard } from "./BankDetailsCard";
import { QRDonationCard } from "./QRDonationCard";

export function BankAndQrStack() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <BankDetailsCard />
      <div className="max-w-2xl mx-auto">
        <QRDonationCard />
      </div>
    </div>
  );
}
