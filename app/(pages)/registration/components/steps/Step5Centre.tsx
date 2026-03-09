"use client";

import React, { useRef, useState, useEffect } from "react";
import { ChevronDown, ChevronUp, ChevronRight } from "lucide-react";
import { useRegistration } from "../../context/RegistrationContext";
import { CENTRES } from "../../constants/centre";

export default function Step5Centre() {
  const { formData, updateFormData } = useRegistration();

  return (
    <section className="w-full max-w-3xl animate-in fade-in slide-in-from-right-4 duration-500">
      <h2 className="text-xl font-bold mb-6">CENTRE SELECTION</h2>

      {/* Preference 1 */}
      <PreferenceSelector
        number={1}
        label="FIRST PREFERENCE"
        value={formData.centre1}
        onChange={(val) => updateFormData({ centre1: val })}
        excludedCentres={[formData.centre2, formData.centre3].filter(Boolean)}
      />

      {/* Preference 2 */}
      <PreferenceSelector
        number={2}
        label="SECOND PREFERENCE"
        value={formData.centre2}
        onChange={(val) => updateFormData({ centre2: val })}
        excludedCentres={[formData.centre1, formData.centre3].filter(Boolean)}
      />

      {/* Preference 3 */}
      <PreferenceSelector
        number={3}
        label="THIRD PREFERENCE"
        value={formData.centre3}
        onChange={(val) => updateFormData({ centre3: val })}
        excludedCentres={[formData.centre1, formData.centre2].filter(Boolean)}
      />

      <p className="text-xs text-gray-400 mt-6 leading-relaxed">
        <strong className="text-gray-600">★ Restricted centres</strong> — can only be selected by students of that institution.
        All other centres are open to participants from any college.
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
}

function PreferenceSelector({
  number,
  label,
  value,
  onChange,
  excludedCentres = [],
}: PreferenceSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [region, setRegion] = useState<string>(CENTRES[0]?.zone || "");

  // Show the tab scroll hint arrow
  const tabsRef = useRef<HTMLDivElement>(null);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    const el = tabsRef.current;
    if (!el) return;
    const check = () => setCanScrollRight(el.scrollWidth > el.clientWidth + 4);
    check();
    el.addEventListener("scroll", check);
    window.addEventListener("resize", check);
    return () => {
      el.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [isOpen]);

  // All colleges in the current zone
  const currentZone = CENTRES.find((z) => z.zone === region);
  const allCentresInZone = currentZone?.colleges || [];

  return (
    <div className="border-b border-gray-200">
      {/* Header row — always visible */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full flex items-center gap-4 py-5 text-left"
      >
        {/* Number badge */}
        <div className="w-7 h-7 bg-black text-white flex items-center justify-center text-xs font-bold shrink-0">
          {number}
        </div>

        {/* Label + selected value stacked */}
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
            {label}
          </p>
          {value && (
            <p className="text-sm font-bold text-black mt-0.5 truncate">{value}</p>
          )}
        </div>

        {/* Chevron */}
        <div className="shrink-0 text-gray-500">
          {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </button>

      {/* Expanded panel */}
      {isOpen && (
        <div className="pb-6">
          {/* Zone tabs row with right-arrow scroll hint */}
          <div className="relative mb-1">
            <div
              ref={tabsRef}
              className="flex overflow-x-auto no-scrollbar border-b border-gray-200"
            >
              {CENTRES.map((z) => {
                const isActive = region === z.zone;
                return (
                  <button
                    key={z.zone}
                    type="button"
                    onClick={() => setRegion(z.zone)}
                    className={`whitespace-nowrap px-4 py-3 text-xs font-bold transition-colors shrink-0 ${
                      isActive
                        ? "text-black border-b-2 border-black -mb-px"
                        : "text-gray-400 hover:text-gray-600"
                    }`}
                  >
                    {/* Show short zone name for narrow screens */}
                    {z.zone.replace(" India", "").toUpperCase()}
                  </button>
                );
              })}
            </div>

            {/* Right-edge scroll hint */}
            {canScrollRight && (
              <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 flex items-center justify-end bg-gradient-to-l from-white to-transparent pr-1">
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </div>
            )}
          </div>

          {/* College list */}
          <div className="mt-3 space-y-1">
            {allCentresInZone.length === 0 ? (
              <p className="text-sm text-gray-400 px-2 py-3">
                No centres in this zone.
              </p>
            ) : (
              allCentresInZone.map((centre) => {
                const isSelected = value === centre;
                const isDisabled = excludedCentres.includes(centre);

                return (
                  <label
                    key={centre}
                    className={`flex items-center gap-4 px-2 py-3 rounded transition-colors ${
                      isDisabled
                        ? "opacity-40 cursor-not-allowed"
                        : "cursor-pointer hover:bg-gray-50"
                    }`}
                  >
                    {/* Custom large radio */}
                    <div className="relative shrink-0 w-6 h-6">
                      <input
                        type="radio"
                        name={`pref-${number}`}
                        checked={isSelected}
                        onChange={() => !isDisabled && onChange(centre)}
                        disabled={isDisabled}
                        className="peer sr-only"
                      />
                      {/* Outer ring */}
                      <div
                        className={`w-6 h-6 rounded-full border-2 transition-colors ${
                          isSelected
                            ? "border-red-500"
                            : isDisabled
                            ? "border-gray-300"
                            : "border-gray-400"
                        }`}
                      />
                      {/* Inner fill */}
                      {isSelected && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-3 h-3 rounded-full bg-red-500" />
                        </div>
                      )}
                      {isDisabled && !isSelected && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-3 h-3 rounded-full bg-gray-300" />
                        </div>
                      )}
                    </div>

                    <span
                      className={`text-sm flex-1 ${
                        isSelected
                          ? "font-semibold text-black"
                          : isDisabled
                          ? "text-gray-400"
                          : "text-gray-700"
                      }`}
                    >
                      {centre}
                    </span>
                  </label>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
