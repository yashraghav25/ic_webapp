"use client";

import React from "react";
import { useRegistration } from "../../context/RegistrationContext";

const CONSENT_ITEMS = [
  "I confirm all information is accurate.",
  "I agree to abide by the competition rules and code of conduct.",
  "I consent to STEMVIBE using my anonymized performance data for research/analytics.",
  "I permit the use of my name/photo in promotional materials (if I place in top 400).",
];

export default function Step7Consent() {
  const { formData, updateFormData } = useRegistration();

  return (
    <section className="max-w-4xl space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">

      {/* Consent checkboxes */}
      <div className="space-y-6">
        {CONSENT_ITEMS.map((text, idx) => (
          <label
            key={idx}
            className="flex items-start gap-4 cursor-pointer select-none"
          >
            <div className="relative mt-0.5">
              <input
                type="checkbox"
                checked={formData.consent}
                onChange={(e) =>
                  updateFormData({ consent: e.target.checked })
                }
                className="
                  peer
                  h-5 w-5
                  appearance-none
                  border
                  border-gray-500
                  bg-white
                  checked:bg-black
                  checked:border-black
                  transition
                "
              />

              {/* Tick */}
              <svg
                className="
                  absolute
                  inset-0
                  m-auto
                  h-3.5
                  w-3.5
                  text-white
                  opacity-0
                  peer-checked:opacity-100
                  pointer-events-none
                "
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

            <span className="text-sm font-bold uppercase text-gray-900">
              {text}
            </span>
          </label>
        ))}
      </div>


    </section>
  );
}
