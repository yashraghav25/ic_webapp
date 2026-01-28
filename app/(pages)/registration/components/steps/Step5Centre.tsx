"use client";

import React, { useState } from "react";
import { useRegistration } from "../../context/RegistrationContext";
import { CENTRES } from "../../constants/centre";

const REGIONS = ["NORTH", "SOUTH", "EAST", "WEST", "CENTRAL"] as const;

export default function Step5Centre() {
  const { formData, updateFormData } = useRegistration();

  // Helper to get available centres (excluding already selected ones)
  const getAvailableCentres = (except: string[]) => {
    const allCentres: string[] = [];
    Object.values(CENTRES).forEach((regionCentres) => {
      allCentres.push(...regionCentres);
    });
    return allCentres.filter((centre) => !except.includes(centre));
  };

  return (
    <section className="max-w-3xl space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <h2 className="text-xl font-bold mb-6">CENTRE SELECTION</h2>

      {/* Preference 1 - Primary */}
      <PreferenceSelector 
        number={1} 
        label="FIRST PREFERENCE (PRIMARY)"
        value={formData.centre1}
        onChange={(val) => updateFormData({ centre1: val })}
        excludedCentres={[formData.centre2, formData.centre3].filter(Boolean)}
      />

      {/* Preference 2 - Secondary */}
      <PreferenceSelector 
        number={2} 
        label="SECOND PREFERENCE (SECONDARY)"
        value={formData.centre2}
        onChange={(val) => updateFormData({ centre2: val })}
        excludedCentres={[formData.centre1, formData.centre3].filter(Boolean)}
        defaultOpen={true}
      />

      {/* Preference 3 - Tertiary */}
      <PreferenceSelector 
        number={3} 
        label="THIRD PREFERENCE (TERTIARY)"
        value={formData.centre3}
        onChange={(val) => updateFormData({ centre3: val })}
        excludedCentres={[formData.centre1, formData.centre2].filter(Boolean)}
      />

      <p className="text-xs text-gray-500 mt-6 leading-relaxed bg-gray-50 p-4 border border-gray-100 rounded">
        <strong>Open vs. Restricted Centers:</strong> Select centers (marked
        distinctly) are open to all participants nationwide. Unmarked centers
        are restricted to students enrolled at that specific institution only.
      </p>
    </section>
  );
}

interface PreferenceSelectorProps {
  number: number;
  label: string;
  value: string;
  onChange: (value: string) => void;
  excludedCentres?: string[];
  defaultOpen?: boolean;
}

function PreferenceSelector({ 
  number, 
  label, 
  value, 
  onChange, 
  excludedCentres = [],
  defaultOpen = false 
}: PreferenceSelectorProps) {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    const [region, setRegion] = useState<typeof REGIONS[number]>("NORTH");

    // Filter out excluded centres from current region
    const availableCentres = CENTRES[region]?.filter(
      (centre) => !excludedCentres.includes(centre)
    ) || [];

    return (
        <div className="border-b pb-6">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex flex-col items-start md:flex-row md:items-center md:justify-between py-4 gap-2"
            >
                <div className="flex items-center gap-4">
                    <div className="w-6 h-6 bg-black text-white flex items-center justify-center text-xs font-bold shrink-0">{number}</div>
                    <span className="text-xs font-bold text-gray-500 uppercase">{label}</span>
                </div>
                <div className="font-bold text-sm text-left md:text-right">{value || "Select Centre"}</div>
            </button>

            {isOpen && (
                <div className="mt-4 bg-gray-50 p-4 rounded-sm">
                    {/* Tabs */}
                    <div className="flex border-b mb-4 overflow-x-auto pb-1 no-scrollbar">
                        {REGIONS.map(r => (
                            <button
                                key={r}
                                onClick={() => setRegion(r)}
                                className={`px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                                    region === r ? "border-b-2 border-black text-black" : "text-gray-400 hover:text-gray-600"
                                }`}
                            >
                                {r}
                            </button>
                        ))}
                    </div>

                    {/* Options */}
                    <div className="space-y-2">
                        {availableCentres.length > 0 ? (
                            availableCentres.map((centre: string) => (
                                <label key={centre} className="flex items-center gap-3 p-2 hover:bg-gray-100 cursor-pointer">
                                    <input 
                                        type="radio" 
                                        name={`pref-${number}`}
                                        checked={value === centre}
                                        onChange={() => onChange(centre)}
                                        className="accent-black w-4 h-4"
                                    />
                                    <span className="text-sm flex-1">{centre}</span>
                                </label>
                            ))
                        ) : (
                            <div className="text-sm text-gray-500 p-2">
                                No available centres in this region (already selected)
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}
