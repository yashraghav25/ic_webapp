"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { TOTAL_STEPS } from "../constants/steps";

type RegistrationState = {
  currentStep: number;
  hasStarted: boolean;
  startRegistration: () => void;
  goToStep: (step: number) => void;
};

const RegistrationContext = createContext<RegistrationState | undefined>(
  undefined
);

export function useRegistration() {
  const ctx = useContext(RegistrationContext);
  if (!ctx)
    throw new Error("useRegistration must be used within RegistrationProvider");
  return ctx;
}

export function RegistrationProvider({ children }: { children: ReactNode }) {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [hasStarted, setHasStarted] = useState<boolean>(false);

  function startRegistration() {
    setHasStarted(true);
    setCurrentStep((prev) => Math.min(Math.max(2, prev + 1), TOTAL_STEPS));
  }

  function goToStep(step: number) {
    const bounded = Math.min(Math.max(1, Math.floor(step)), TOTAL_STEPS);
    setCurrentStep(bounded);
  }

  const value: RegistrationState = {
    currentStep,
    hasStarted,
    startRegistration,
    goToStep,
  };

  return (
    <RegistrationContext.Provider value={value}>
      {children}
    </RegistrationContext.Provider>
  );
}

export default RegistrationContext;
