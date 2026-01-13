"use client";

import React from "react";
import { useRegistration } from "../../context/RegistrationContext";

export default function Step3Academic() {
  const { goToStep } = useRegistration();

  return (
    <section>
      <h3 className="text-lg font-semibold mb-4">Academic Information</h3>
      <div className="grid grid-cols-1 gap-4">
        <input className="border-b py-2" placeholder="Current institute name" />
        <input className="border-b py-2" placeholder="Degree program" />
        <input
          className="border-b py-2"
          placeholder="Current CPI/Cgpa/Percentage"
        />
      </div>

      <div className="mt-6 flex justify-end">
        <button
          onClick={() => goToStep(4)}
          className="px-6 py-3 bg-black text-white"
        >
          Next →
        </button>
      </div>
    </section>
  );
}
