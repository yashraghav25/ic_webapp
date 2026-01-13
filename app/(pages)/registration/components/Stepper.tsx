"use client";

import React, { useState } from "react";
import { STEPS, stepImageName } from "../constants/steps";
import { useRegistration } from "../context/RegistrationContext";

type ImgState = { [key: number]: boolean };

export default function Stepper() {
  const { currentStep, hasStarted } = useRegistration();
  const [imgError, setImgError] = useState<ImgState>({});

  function renderTile(step: number) {
    const completed = step < currentStep || (step === 1 && hasStarted);
    const current = step === currentStep;

    const file = completed
      ? stepImageName(step, "success")
      : current
      ? stepImageName(step, "black")
      : stepImageName(step, "white");
    const src = `/registration/steps/${file}`;

    if (imgError[step]) {
      return (
        <div className="w-10 h-10 flex items-center justify-center border border-gray-300 bg-white text-sm font-bold text-gray-700">
          {step}
        </div>
      );
    }

    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={`step-${step}`}
        onError={() => setImgError((s) => ({ ...s, [step]: true }))}
        className="w-10 h-10 object-contain"
      />
    );
  }

  return (
    <div className="w-32 flex flex-col items-center">
      {STEPS.map((s, idx) => {
        const step = s.id;
        const completed = step < currentStep || (step === 1 && hasStarted);
        const connectorActive =
          step < currentStep || (step === 1 && hasStarted);

        return (
          <div key={step} className="flex items-center flex-col">
            {renderTile(step)}
            {idx < STEPS.length - 1 && (
              <div
                className={`w-px h-8 my-2 ${
                  connectorActive ? "bg-black" : "bg-gray-300"
                }`}
                aria-hidden
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
