import React from "react";
import { BankDetailsCard } from "./BankDetailsCard";
import { QRDonationCard } from "./QRDonationCard";

export function BankAndQrStack() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 order-2 lg:order-1">
        <BankDetailsCard />
      </div>
      <div className="lg:col-span-5 order-1 lg:order-2">
        <QRDonationCard />
      </div>
    </div>
  );
}
