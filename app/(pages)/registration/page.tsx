"use client";

import React from "react";
import StepContainer from "./components/StepContainer";
import { useRegistration } from "./context/RegistrationContext";
import Step1Instructions from "./components/steps/Step1Instructions";
import Step2Personal from "./components/steps/Step2Personal";
import Step3Academic from "./components/steps/Step3Academic";
import Step4Track from "./components/steps/Step4Track";
import Step5Centre from "./components/steps/Step5Centre";
import Step6Extra from "./components/steps/Step6Extra";
import Step7Consent from "./components/steps/Step7Consent";

function StepRenderer() {
  const { currentStep } = useRegistration();

  switch (currentStep) {
    case 1:
      return <Step1Instructions />;
    case 2:
      return <Step2Personal />;
    case 3:
      return <Step3Academic />;
    case 4:
      return <Step4Track />;
    case 5:
      return <Step5Centre />;
    case 6:
      return <Step6Extra />;
    case 7:
      return <Step7Consent />;
    default:
      return <Step1Instructions />;
  }
}

export default function RegistrationPage() {
  return (
    <StepContainer>
      <StepRenderer />
    </StepContainer>
  );
}
