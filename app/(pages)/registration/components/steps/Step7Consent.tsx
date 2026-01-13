"use client";

import React from "react";
import { useRegistration } from "../../context/RegistrationContext";

export default function Step7Consent() {
  const { goToStep } = useRegistration();

  return (
    <section>
      <h3 className="text-lg font-semibold mb-4">Consent</h3>
      <div className="space-y-4">
        <label className="flex items-center gap-3">
          <input type="checkbox" /> I confirm all information is accurate.
        </label>
        <label className="flex items-center gap-3">
          <input type="checkbox" /> I agree to abide by the competition rules.
        </label>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          onClick={() => goToStep(7)}
          className="px-6 py-3 bg-black text-white"
        >
          Proceed to Payment →
        </button>
      </div>
    </section>
  );
}
