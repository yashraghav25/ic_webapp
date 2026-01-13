"use client";

import React from "react";
import { useRegistration } from "../../context/RegistrationContext";

export default function Step4Track() {
  const { goToStep } = useRegistration();

  return (
    <section>
      <h3 className="text-lg font-semibold mb-4">Track Selection</h3>
      <div className="space-y-3">
        <label className="block border p-3">
          Real Analysis & Measure Theory
        </label>
        <label className="block border p-3">
          Algebra: Groups, Rings & Fields
        </label>
        <label className="block border p-3">
          Probability, Statistics & Stochastic Processes
        </label>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          onClick={() => goToStep(5)}
          className="px-6 py-3 bg-black text-white"
        >
          Next →
        </button>
      </div>
    </section>
  );
}
