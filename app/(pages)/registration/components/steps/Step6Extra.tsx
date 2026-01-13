"use client";

import React from "react";
import { useRegistration } from "../../context/RegistrationContext";

export default function Step6Extra() {
  const { goToStep } = useRegistration();

  return (
    <section>
      <h3 className="text-lg font-semibold mb-4">
        Extra Information (Optional)
      </h3>
      <textarea
        className="w-full border p-3"
        rows={6}
        placeholder="Achievements, research, competitions (200 words)"
      />

      <div className="mt-6 flex justify-end">
        <button
          onClick={() => goToStep(7)}
          className="px-6 py-3 bg-black text-white"
        >
          Next →
        </button>
      </div>
    </section>
  );
}
