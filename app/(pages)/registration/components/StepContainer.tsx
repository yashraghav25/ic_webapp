"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Stepper from "./Stepper";
import { useRegistration } from "../context/RegistrationContext";
import { TOTAL_STEPS } from "../constants/steps";

export default function StepContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  const { currentStep, goToStep, formData } = useRegistration();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const isLastStep = currentStep === TOTAL_STEPS;

  async function handleNext() {
    if (isLastStep) {
      // Submit
      if (!formData.consent) {
        alert("Please provide your consent.");
        return;
      }

      setSubmitting(true);
      try {
        const res = await fetch("/api/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (!res.ok) throw new Error("Failed");

        // Success
        alert("Registration Successful!");
        router.push("/"); // Redirect home
      } catch (err) {
        alert("Something went wrong. Please try again.");
      } finally {
        setSubmitting(false);
      }
    } else {
      goToStep(Math.min(TOTAL_STEPS, currentStep + 1));
    }
  }

  return (
    <div className="min-h-screen flex bg-[#f5f5f5]">
      <aside className="w-80 p-12 border-r border-gray-200 hidden md:block">
        <div className="mb-12">
          <h2 className="text-3xl font-black uppercase tracking-tighter">REGISTER FOR</h2>
          <div className="text-4xl font-black text-red-600 uppercase tracking-tighter">SEASON 1</div>
        </div>
        <Stepper />
      </aside>

      <main className="flex-1 p-8 md:p-12 flex flex-col">
        <div className="max-w-3xl w-full mx-auto flex-1 flex flex-col">
          <div className="flex-1">
             {children}
          </div>

          <div className="flex justify-end gap-4 mt-12 pt-8 border-t border-gray-200">
            {currentStep > 1 && (
                <button
                onClick={() => goToStep(Math.max(1, currentStep - 1))}
                className="px-8 py-3 border border-black text-xs font-bold uppercase tracking-widest hover:bg-gray-100 transition-colors"
                disabled={submitting}
                >
                Previous Step
                </button>
            )}
            
            <button
              onClick={handleNext}
              disabled={submitting}
              className="px-8 py-3 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors flex items-center gap-2"
            >
              {submitting ? "Processing..." : isLastStep ? "Register" : "Next"}
              {!submitting && !isLastStep && <span>&rarr;</span>}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
