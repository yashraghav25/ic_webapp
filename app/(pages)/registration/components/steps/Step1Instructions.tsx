"use client";

import React from "react";
import { useRegistration } from "../../context/RegistrationContext";

export default function Step1Instructions() {
  const { startRegistration } = useRegistration();

  return (
    <section>
      <h3 className="text-lg font-semibold mb-4">Eligibility Criteria</h3>
      <ul className="list-disc ml-6 text-sm text-gray-700">
        <li>2 days of intensive mathematical challenges</li>
        <li>Top 40 finalists</li>
        <li>
          Multiple components: speed rounds, proofs, collaborative challenges
        </li>
      </ul>

      <div className="mt-8 flex justify-end">
        <button
          onClick={startRegistration}
          className="px-6 py-3 bg-black text-white"
          aria-label="Start registration"
        >
          START →
        </button>
      </div>
    </section>
  );
}
