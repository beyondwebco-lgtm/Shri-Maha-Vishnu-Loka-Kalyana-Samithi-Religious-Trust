"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

interface DonationModalContextValue {
  isOpen: boolean;
  selectedAmount: number;
  setSelectedAmount: (amount: number) => void;
  openDonationModal: (amount?: number) => void;
  closeDonationModal: () => void;
}

const DonationModalContext = createContext<DonationModalContextValue | null>(
  null
);

export function DonationModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState<number>(800);

  const openDonationModal = useCallback((amount?: number) => {
    if (typeof amount === "number" && amount > 0) {
      setSelectedAmount(amount);
    }
    setIsOpen(true);
  }, []);

  const closeDonationModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <DonationModalContext.Provider
      value={{
        isOpen,
        selectedAmount,
        setSelectedAmount,
        openDonationModal,
        closeDonationModal,
      }}
    >
      {children}
    </DonationModalContext.Provider>
  );
}

export function useDonationModal() {
  const ctx = useContext(DonationModalContext);
  if (!ctx) {
    throw new Error(
      "useDonationModal must be used within a DonationModalProvider"
    );
  }
  return ctx;
}
