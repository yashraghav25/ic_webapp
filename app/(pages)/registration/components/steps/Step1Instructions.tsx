"use client";
import { useRegistration } from "../../context/RegistrationContext";

export default function Step1Instructions() {
  const { startRegistration } = useRegistration();

  return (
    <section className="flex flex-col h-full w-full justify-between font-switzer">
      {/* CONTENT */}
      <div className="space-y-10 max-w-3xl">
        {/* ELIGIBILITY */}
        <div>
          <h3 className="text-sm font-semibold text-red-600 uppercase tracking-wide mb-2">
            Eligibility Criteria
          </h3>
          <div className="border-t border-gray-300 mb-4" />

          <ul className="space-y-2 text-sm text-gray-800">
            <li className="flex gap-3 font-bold">
              <span className="w-1 bg-red-600 mt-1" />
              <span>Currently enrolled undergraduate students at any recognized Indian university or institute during the competition period (March–April 2026 for Season 1, August–October 2026 for Season 2)</span>
            </li>

            <li className="flex gap-3 font-bold">
              <span className="w-1 bg-red-600 mt-1" />
              <span>All academic years and branches eligible — 1st year through final year students from any discipline (Engineering, Science, Mathematics, etc.) can participate</span>
            </li>

            <li className="flex gap-3 font-bold">
              <span className="w-1 bg-red-600 mt-1" />
              <span>No age restrictions — eligibility based solely on current undergraduate enrollment status</span>
            </li>
            <li className="flex gap-3 font-bold">
              <span className="w-1 bg-red-600 mt-1" />
              <span>Single registration per season — participants register once per season, select 3 out of 4 available tracks, and compete across all three rounds</span>
            </li>
          </ul>

          {/* <ul className="list-disc ml-10 mt-4 space-y-1 text-sm text-gray-700">
            <li>Speed Rounds: Quick thinking under pressure</li>
            <li>Proof Presentations: Defend your mathematical reasoning</li>
            <li>Collaborative Challenges: Team-based problem solving</li>
            <li>Grand Challenge: The ultimate mathematical test</li>
          </ul> */}
        </div>

        {/* DOCUMENTS */}
        <div>
          <h3 className="text-sm font-semibold text-red-600 uppercase tracking-wide mb-2">
            Documents Required
          </h3>
          <div className="border-t border-gray-300 mb-4" />

          <ul className="space-y-2 text-sm text-gray-800 font-bold">
            <li className="flex gap-3">
              <span className="w-1 bg-red-600 mt-1" />
              {/* <span>Your college ID card</span> */}
            </li>

            <li className="flex gap-3">
              <span className="w-1 bg-red-600 mt-1" />
              {/* <span>College marks sheet</span> */}
            </li>

            <li className="flex gap-3">
              <span className="w-1 bg-red-600 mt-1" />
              <span>Passport size photo</span>
            </li>
          </ul>
        </div>

      </div>

      {/* START BUTTON */}
      <div className="flex justify-end mt-12">
        <button
          onClick={startRegistration}
          className="flex items-center gap-4 bg-black text-white px-10 py-4 text-sm uppercase tracking-wide hover:opacity-90 transition"
          aria-label="Start registration"
        >
          Start
          <span className="text-lg">→</span>
        </button>
      </div>
    </section>
  );
}
