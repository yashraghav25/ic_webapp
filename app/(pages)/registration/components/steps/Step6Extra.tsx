"use client";

import React from "react";
import { useRegistration } from "../../context/RegistrationContext";

function UnderlineTextarea({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const ref = React.useRef<HTMLTextAreaElement>(null);

  React.useEffect(() => {
    if (ref.current) {
      ref.current.style.height = "auto";
      ref.current.style.height = `${ref.current.scrollHeight}px`;
    }
  }, [value]);

  return (
    <div className="space-y-1">
      <label className="text-[11px] font-semibold uppercase text-gray-600">
        {label}
      </label>

      {hint && (
        <p className="text-[11px] text-gray-400">{hint}</p>
      )}

      <textarea
        ref={ref}
        rows={1}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
          w-full
          overflow-hidden
          resize-none
          bg-transparent
          border-b
          border-gray-400
          text-sm
          py-1
          outline-none
          focus:border-black
          transition-colors
        "
      />
    </div>
  );
}


function UnderlineInput({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-1">
      <label className="text-[11px] font-semibold uppercase text-gray-600">
        {label}
      </label>
      {hint && (
        <p className="text-[11px] text-gray-400">{hint}</p>
      )}
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent border-b border-gray-400 text-sm py-1 outline-none focus:border-black transition-colors"
      />
    </div>
  );
}

export default function Step6Extra() {
  const { formData, updateFormData } = useRegistration();

  return (
    <section className="w-full max-w-4xl space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">

      {/* Mathematical Background */}
      <div className="space-y-6">
        <h3 className="text-xs font-bold text-red-600 uppercase">
          Mathematical Background (Recommended)
        </h3>

        <UnderlineInput
          label="Previous Mathematics Competitions Participated"
          hint="e.g., IMO, RMO, INMO"
          value={formData.mathCompetitions}
          onChange={(v) => updateFormData({ mathCompetitions: v })}
        />

        <UnderlineTextarea
          label="Research Experience or Projects in Mathematics"
          hint="200 words max"
          // rows={4}
          value={formData.mathResearch}
          onChange={(v) => updateFormData({ mathResearch: v })}
        />

        <UnderlineInput
          label="Publications or Preprints (If Any)"
          value={formData.mathPublications}
          onChange={(v) => updateFormData({ mathPublications: v })}
        />
      </div>

      {/* Achievements */}
      <div className="space-y-6">
        <h3 className="text-xs font-bold text-red-600 uppercase">
          Achievements & Recognition
        </h3>

        <UnderlineInput
          label="Academic Honors / Awards"
          hint="JEE rank, KVPY, etc."
          value={formData.academicHonors}
          onChange={(v) => updateFormData({ academicHonors: v })}
        />

        <UnderlineInput
          label="Competition Rankings (National / International)"
          value={formData.competitionRankings}
          onChange={(v) => updateFormData({ competitionRankings: v })}
        />

        <UnderlineInput
          label="Other Relevant Achievements"
          hint="Hackathons, Olympiads, Scholarships"
          value={formData.otherAchievements}
          onChange={(v) => updateFormData({ otherAchievements: v })}
        />
      </div>

      {/* Eligibility */}
      <div className="space-y-6">
        <h3 className="text-xs font-bold text-red-600 uppercase">
          Future Trajectory
        </h3>

        <p className="text-xs text-gray-500">
          This helps us understand your journey – and connect you with opportunities.
        </p>

        <UnderlineInput
          label="Primary Career Interest"
          value={formData.careerInterest}
          onChange={(v) => updateFormData({ careerInterest: v })}
        />

        <UnderlineTextarea
          label="Dream Role or Company"
          hint="100 words max"
          // rows={3}
          value={formData.dreamRole}
          onChange={(v) => updateFormData({ dreamRole: v })}
        />

        <UnderlineTextarea
          label="Why Are You Competing in the Integral Cup?"
          hint="150 words max"
          // rows={4}
          value={formData.reasonForCompeting}
          onChange={(v) => updateFormData({ reasonForCompeting: v })}
        />
      </div>

    </section>
  );
}
