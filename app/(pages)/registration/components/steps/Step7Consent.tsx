"use client";

import React from "react";
import { useRegistration } from "../../context/RegistrationContext";

export default function Step7Consent() {
  const { formData, updateFormData } = useRegistration();

  return (
    <section className="max-w-3xl space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <h2 className="text-xl font-bold mb-6">CONSENT</h2>
      
      <div className="p-6 bg-gray-50 border border-gray-200 rounded-sm space-y-4">
        <p className="text-sm text-gray-700 leading-relaxed">
            By registering for Season 1, I hereby declare that the information provided above is true and correct to the best of my knowledge. I understand that any discrepancy found in the details may lead to disqualification.
        </p>
        
        <label className="flex items-start gap-3 cursor-pointer select-none">
            <div className="relative flex items-center">
                <input 
                    type="checkbox"
                    checked={formData.consent}
                    onChange={(e) => updateFormData({ consent: e.target.checked })}
                    className="peer h-5 w-5 cursor-pointer appearance-none border border-gray-400 bg-white checked:bg-black checked:border-black transition-all"
                />
                 <svg
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none opacity-0 peer-checked:opacity-100 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <polyline points="20 6 9 17 4 12" />
                </svg>
            </div>
            <span className="text-sm font-bold pt-0.5">I agree to the terms and conditions</span>
        </label>
      </div>
    </section>
  );
}
