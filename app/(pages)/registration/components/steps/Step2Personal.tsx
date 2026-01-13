"use client";

import React from "react";
import { useRegistration } from "../../context/RegistrationContext";

export default function Step2Personal() {
  const { goToStep } = useRegistration();

  return (
    <section>
      <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
      <div className="grid grid-cols-1 gap-4">
        <input className="border-b py-2" placeholder="Full name (as per ID)" />
        <select className="border-b py-2">
          <option>Gender</option>
        </select>
        <input className="border-b py-2" placeholder="Email address" />
        <input className="border-b py-2" placeholder="Phone number" />
      </div>

      <div className="mt-6 flex justify-end">
        <button
          onClick={() => goToStep(3)}
          className="px-6 py-3 bg-black text-white"
        >
          Next →
        </button>
      </div>
    </section>
  );
}
