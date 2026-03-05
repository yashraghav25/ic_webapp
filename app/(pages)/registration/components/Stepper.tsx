"use client";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { STEPS } from "../constants/steps";
import { useRegistration } from "../context/RegistrationContext";
import { isStepValid } from "../utils/validators";

export default function Stepper() {
  const { currentStep, hasStarted, goToStep, formData } = useRegistration();

  // Check if a future step is accessible (all previous steps are valid)
  const isStepAccessible = (targetStep: number): boolean => {
    if (targetStep <= currentStep || targetStep === 1) return true;
    
    // Check if all previous steps are valid
    for (let step = 2; step < targetStep; step++) {
      if (step === 7) {
        if (!isStepValid(7, formData, formData.consents)) {
          return false;
        }
      } else {
        if (!isStepValid(step, formData)) {
          return false;
        }
      }
    }
    return true;
  };

  const handleStepClick = (targetStep: number) => {
    // Allow clicking on current step (no-op)
    if (targetStep === currentStep) {
      return;
    }

    // If clicking a previous step or Step 1, always allow it
    if (targetStep <= currentStep || targetStep === 1) {
      goToStep(targetStep);
      return;
    }

    // If clicking a future step, validate all previous steps
    if (!isStepAccessible(targetStep)) {
      // Find first invalid step
      for (let step = 2; step < targetStep; step++) {
        if (step === 7) {
          if (!isStepValid(7, formData, formData.consents)) {
            toast.error("Please complete all previous steps before proceeding");
            goToStep(step);
            return;
          }
        } else {
          if (!isStepValid(step, formData)) {
            toast.error("Please complete all previous steps before proceeding");
            goToStep(step);
            return;
          }
        }
      }
      return;
    }

    // All previous steps are valid, allow navigation
    goToStep(targetStep);
  };

  return (
    <div className="flex flex-col font-switzer">
      {STEPS.map((s, idx) => {
        const step = s.id;
        const isCompleted = step < currentStep || (step === 1 && hasStarted && currentStep > 1);
        const isActive = step === currentStep;
        // Steps are clickable if they're current/previous steps, Step 1, or if accessible via validation
        const isClickable = step <= currentStep || step === 1 || isStepAccessible(step);
        
        return (
          <div key={step} className="flex relative">
            <div className="flex flex-col items-center mr-4">
              {/* Box/Circle */}
              <button
                onClick={() => handleStepClick(step)}
                disabled={!isClickable && step > currentStep}
                className={`w-8 h-8 flex items-center justify-center border transition-colors z-10 ${
                  isCompleted
                    ? "bg-green-100 border-green-600 text-green-600 cursor-pointer hover:bg-green-200"
                    : isActive
                    ? "bg-black border-black text-white cursor-pointer"
                    : step > currentStep
                    ? "bg-transparent border-gray-300 text-gray-300 cursor-not-allowed"
                    : "bg-transparent border-gray-400 text-gray-400 cursor-pointer hover:border-gray-600"
                }`}
              >
                {isCompleted ? (
                   <Check className="w-4 h-4" />
                ) : (
                  <span className="text-sm font-bold">{step}</span>
                )}
              </button>
              
              {/* Connector */}
              {idx < STEPS.length - 1 && (
                <div
                  className={`w-px flex-1 my-1 ${
                    step < currentStep ? "bg-black" : "bg-gray-300"
                  }`}
                />
              )}
            </div>
            
            {/* Label */}
            <button
              onClick={() => handleStepClick(step)}
              disabled={!isClickable && step > currentStep}
              className={`pt-1 pb-8 text-left ${
                isActive
                  ? "font-bold text-black cursor-pointer"
                  : step > currentStep
                  ? "text-gray-300 cursor-not-allowed"
                  : "text-gray-500 font-medium cursor-pointer hover:text-gray-700"
              }`}
            >
              {s.title.toUpperCase()}
            </button>
          </div>
        );
      })}
    </div>
  );
}
