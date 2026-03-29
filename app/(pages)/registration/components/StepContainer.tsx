"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Toaster, toast } from "sonner";
import Stepper from "./Stepper";
import { useRegistration } from "../context/RegistrationContext";
import { TOTAL_STEPS } from "../constants/steps";
import { isStepValid } from "../utils/validators";
import { trackEvent } from "@/lib/analytics";

export default function StepContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  const { currentStep, goToStep, formData, startRegistration } =
    useRegistration();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const isLastStep = currentStep === TOTAL_STEPS;
  const isFirstStep = currentStep === 1;

  // Check if current step is valid
  const isCurrentStepValid = useMemo(() => {
    if (currentStep === 7) {
      return isStepValid(7, formData, formData.consents);
    }
    return isStepValid(currentStep, formData);
  }, [currentStep, formData]);

  // Check if all previous steps are valid (for navigation guards)
  const arePreviousStepsValid = useMemo(() => {
    if (currentStep <= 1) return true;

    for (let step = 2; step < currentStep; step++) {
      if (!isStepValid(step, formData)) {
        return false;
      }
    }
    return true;
  }, [currentStep, formData]);

  // Find first invalid step
  const findFirstInvalidStep = (): number | null => {
    for (let step = 2; step <= TOTAL_STEPS; step++) {
      if (step === 7) {
        if (!isStepValid(7, formData, formData.consents)) {
          return step;
        }
      } else {
        if (!isStepValid(step, formData)) {
          return step;
        }
      }
    }
    return null;
  };

  async function handleNext() {
    // Step 1 should not reach here (button hidden), but safety check
    if (isFirstStep) {
      startRegistration();
      return;
    }

    // Validate current step before proceeding
    if (!isCurrentStepValid) {
      toast.error("Please fill all required fields before proceeding");
      return;
    }

    if (isLastStep) {
      // Final submission - validate all consents
      if (!isStepValid(7, formData, formData.consents)) {
        toast.error("Please check all consent boxes before proceeding");
        return;
      }

      // Track the submit event before the async request
      trackEvent("registration_submit", { step: currentStep });

      setSubmitting(true);
      try {
        const res = await fetch("/api/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...formData,
            consent: formData.consents.every((c) => c === true), // Backward compatibility
          }),
        });

        if (!res.ok) {
          const errorData = await res.json();
          throw new Error(errorData.error || "Failed to register");
        }

        const result = await res.json();

        // Success - redirect to success page with registration ID
        router.push(`/registration/success?id=${result.id}`);
      } catch (err: any) {
        toast.error(err.message || "Something went wrong. Please try again.");
      } finally {
        setSubmitting(false);
      }
    } else {
      // Check if next step is accessible
      const nextStep = currentStep + 1;
      if (nextStep > 1) {
        // Validate all previous steps before allowing navigation
        for (let step = 2; step < nextStep; step++) {
          if (!isStepValid(step, formData)) {
            toast.error("Please complete all previous steps before proceeding");
            return;
          }
        }
      }

      // Track step advancement
      trackEvent("registration_next", {
        from_step: currentStep,
        to_step: nextStep,
      });

      goToStep(nextStep);
    }
  }

  function handlePrevious() {
    if (currentStep > 1) {
      trackEvent("registration_previous", {
        from_step: currentStep,
        to_step: currentStep - 1,
      });
      goToStep(currentStep - 1);
    }
  }

  // Guard against direct navigation to invalid steps
  React.useEffect(() => {
    if (!arePreviousStepsValid && currentStep > 1) {
      const firstInvalid = findFirstInvalidStep();
      if (firstInvalid && currentStep > firstInvalid) {
        toast.error("Please complete all previous steps first");
        goToStep(firstInvalid);
      }
    }
  }, [currentStep, arePreviousStepsValid]);

  return (
    <>
      <Toaster position="top-center" />
      <div className="min-h-screen flex bg-[#f5f5f5] overflow-x-hidden">
        <aside className="w-80 p-12 border-r border-gray-200 hidden md:block shrink-0">
          <div className="mb-12">
            <h2 className="text-3xl font-black uppercase tracking-tighter">
              REGISTER FOR
            </h2>
            <div className="text-4xl font-black text-red-600 uppercase tracking-tighter">
              SEASON 1
            </div>
          </div>
          <Stepper />
        </aside>

        <main className="flex-1 p-4 sm:p-8 md:p-12 flex flex-col min-w-0">
          <div className="max-w-3xl w-full mx-auto flex-1 flex flex-col">
            <div className="flex-1">{children}</div>

            <div className="flex flex-wrap justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
              {currentStep > 1 && (
                <button
                  onClick={handlePrevious}
                  className="px-4 sm:px-8 py-3 border border-black text-xs font-bold uppercase tracking-widest hover:bg-gray-100 transition-colors"
                  disabled={submitting}
                >
                  Previous Step
                </button>
              )}

              {/* Only show NEXT button if not Step 1 */}
              {!isFirstStep && (
                <button
                  onClick={handleNext}
                  disabled={submitting || !isCurrentStepValid}
                  className={`px-4 sm:px-8 py-3 text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2 ${
                    submitting || !isCurrentStepValid
                      ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                      : "bg-black text-white hover:bg-gray-800"
                  }`}
                >
                  {submitting
                    ? "Processing..."
                    : isLastStep
                    ? "Register"
                    : "Next"}
                  {!submitting && !isLastStep && <span>&rarr;</span>}
                </button>
              )}
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
