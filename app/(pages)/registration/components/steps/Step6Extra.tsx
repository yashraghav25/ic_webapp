"use client";

import React from "react";
import { useRegistration } from "../../context/RegistrationContext";

export default function Step6Extra() {
  const { formData, updateFormData } = useRegistration();

  return (
    <section className="max-w-3xl space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <h2 className="text-xl font-bold mb-6">EXTRA INFORMATION (OPTIONAL)</h2>
      
      <div className="space-y-2">
        <label className="text-xs text-gray-500 uppercase font-bold">ANYTHING ELSE WE SHOULD KNOW?</label>
        <textarea
            value={formData.extraInfo}
            onChange={(e) => updateFormData({ extraInfo: e.target.value })}
            className="w-full bg-gray-50 border border-gray-200 p-4 text-sm min-h-[150px] outline-none focus:border-black transition-colors"
            placeholder="Share any additional details..."
        />
      </div>
    </section>
  );
}
