"use client";

import React from "react";
import Stepper from "./Stepper";
import { useRegistration } from "../context/RegistrationContext";

export default function StepContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  const { currentStep, goToStep } = useRegistration();

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 p-8 border-r border-transparent">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">REGISTER FOR</h2>
          <div className="text-3xl font-extrabold text-red-700">SEASON 1</div>
        </div>
        <Stepper />
      </aside>

      <main className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          {children}

          <div className="flex justify-end gap-4 mt-8">
            <button
              onClick={() => goToStep(Math.max(1, currentStep - 1))}
              className="px-6 py-3 border"
            >
              Previous Step
            </button>
            <button
              onClick={() => goToStep(Math.min(7, currentStep + 1))}
              className="px-6 py-3 bg-black text-white"
            >
              Next
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
