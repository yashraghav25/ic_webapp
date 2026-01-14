"use client";
import { Check } from "lucide-react";
import { STEPS } from "../constants/steps";
import { useRegistration } from "../context/RegistrationContext";

export default function Stepper() {
  const { currentStep, hasStarted } = useRegistration();

  return (
    <div className="flex flex-col">
      {STEPS.map((s, idx) => {
        const step = s.id;
        const isCompleted = step < currentStep || (step === 1 && hasStarted && currentStep > 1);
        const isActive = step === currentStep;
        
        return (
          <div key={step} className="flex relative">
            <div className="flex flex-col items-center mr-4">
              {/* Box/Circle */}
              <div
                className={`w-8 h-8 flex items-center justify-center border transition-colors z-10 ${
                  isCompleted
                    ? "bg-green-100 border-green-600 text-green-600"
                    : isActive
                    ? "bg-black border-black text-white"
                    : "bg-transparent border-gray-400 text-gray-400"
                }`}
              >
                {isCompleted ? (
                   <Check className="w-4 h-4" />
                ) : (
                  <span className="text-sm font-bold">{step}</span>
                )}
              </div>
              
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
            <div className={`pt-1 pb-8 ${isActive ? "font-bold text-black" : "text-gray-500 font-medium"}`}>
              {s.title.toUpperCase()}
            </div>
          </div>
        );
      })}
    </div>
  );
}
