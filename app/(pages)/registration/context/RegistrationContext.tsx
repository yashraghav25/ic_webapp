"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { TOTAL_STEPS } from "../constants/steps";

export type FormData = {
  // Step 2: Personal
  fullName: string;
  gender: string;
  email: string;
  phone: string;
  whatsapp: boolean | null;
  photo: string | null; // Base64 string for preview/storage
  
  // Step 3: Academic
  institute: string;
  degree: string;
  branch: string;
  yearOfStudy: string;
  gradYear: string;
  cpi: string;
  rollNumber: string;
  resume: string | null;

  // Step 4: Track
  track1: string;
  track2: string;
  track3: string;
  centre1: string;
  centre2: string;
  centre3: string;
  
  // Step 6: Extra
  mathCompetitions: string;
  mathResearch: string;
  mathPublications: string;
  
  academicHonors: string;
  competitionRankings: string;
  otherAchievements: string;
  
  careerInterest: string;
  dreamRole: string;
  reasonForCompeting: string;
  extraInfo: string; // Keeping for backward compatibility if needed, or remove? User didn't say to remove, but implied "make these 9 paras". I'll keep it as "Anything Else".

  // Step 7: Consent (array of booleans for each consent checkbox)
  consents: boolean[];
};

const INITIAL_DATA: FormData = {
  fullName: "",
  gender: "",
  email: "",
  phone: "",
  whatsapp: null,
  photo: null,
  institute: "",
  degree: "",
  branch: "",
  yearOfStudy: "",
  gradYear: "",
  cpi: "",
  rollNumber: "",
  resume: null,
  track1: "",
  track2: "",
  track3: "",
  centre1: "",
  centre2: "",
  centre3: "",
  
  mathCompetitions: "",
  mathResearch: "",
  mathPublications: "",
  academicHonors: "",
  competitionRankings: "",
  otherAchievements: "",
  careerInterest: "",
  dreamRole: "",
  reasonForCompeting: "",
  extraInfo: "",
  
  consents: [false, false, false, false], // 4 consent checkboxes
};

type RegistrationState = {
  currentStep: number;
  hasStarted: boolean;
  formData: FormData;
  startRegistration: () => void;
  goToStep: (step: number) => void;
  updateFormData: (data: Partial<FormData>) => void;
  updateConsent: (index: number, value: boolean) => void;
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
  const [formData, setFormData] = useState<FormData>(INITIAL_DATA);

  // Optional: functionality to load from localStorage can be added here
  
  function startRegistration() {
    setHasStarted(true);
    setCurrentStep((prev) => Math.min(Math.max(2, prev + 1), TOTAL_STEPS));
  }

  function goToStep(step: number) {
    const bounded = Math.min(Math.max(1, Math.floor(step)), TOTAL_STEPS);
    setCurrentStep(bounded);
  }

  function updateFormData(data: Partial<FormData>) {
    setFormData((prev) => ({ ...prev, ...data }));
  }

  function updateConsent(index: number, value: boolean) {
    setFormData((prev) => {
      const newConsents = [...prev.consents];
      newConsents[index] = value;
      return { ...prev, consents: newConsents };
    });
  }

  const value: RegistrationState = {
    currentStep,
    hasStarted,
    formData,
    startRegistration,
    goToStep,
    updateFormData,
    updateConsent,
  };

  return (
    <RegistrationContext.Provider value={value}>
      {children}
    </RegistrationContext.Provider>
  );
}

export default RegistrationContext;
