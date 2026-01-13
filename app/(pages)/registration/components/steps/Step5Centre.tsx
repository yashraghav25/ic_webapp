"use client";

import React from "react";
import { useRegistration } from "../../context/RegistrationContext";

export default function Step5Centre() {
  const { goToStep } = useRegistration();

  return (
    <section>
      <h3 className="text-lg font-semibold mb-4">Centre Selection</h3>
      <div className="space-y-2">
        <label className="flex items-center gap-2">
          <input type="radio" name="centre" /> IIT Roorkee
        </label>
        <label className="flex items-center gap-2">
          <input type="radio" name="centre" /> Chandigarh University
        </label>
        <label className="flex items-center gap-2">
          <input type="radio" name="centre" /> BITS Pilani
        </label>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          onClick={() => goToStep(6)}
          className="px-6 py-3 bg-black text-white"
        >
          Next →
        </button>
      </div>
    </section>
  );
}
