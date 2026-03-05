"use client";

import Image from "next/image";

export default function ExamEligibility() {
  return (
    <section className="bg-[#0F0F0F] px-6 md:px-16 py-16 md:py-32">
      <div className="max-w-[1400px] mx-auto">
        {/* SECTION TITLE */}
        <h2 className="text-[#F33F3F] landing-subheading mb-16">
          Eligibility
        </h2>

        {/* CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 font-switzer">
          {/* LEFT — WHO CAN PARTICIPATE */}
          <div className="bg-[#1D1D21] p-8">
            {/* HEADER */}
            <div className="flex items-center gap-4 mb-6">
              <Image
                src="/notification-icon.svg"
                alt=""
                width={20}
                height={20}
              />
              <h3 className="uppercase text-[#DEDEDE] text-[1.25rem] font-semibold">
                Who Can Participate?
              </h3>
            </div>

            {/* LIST */}
            <ul className="space-y-4 text-[#C4C4C4] text-[0.875rem]">
              <li className="flex gap-3">
                <span className="text-[#F33F3F]">|</span>
                Currently enrolled undergraduate students at any recognized Indian university or institute during the competition period (March–April 2026 for Season 1, August–October 2026 for Season 2)
              </li>
              <li className="flex gap-3">
                <span className="text-[#F33F3F]">|</span>
                All academic years and branches eligible — 1st year through final year students from any discipline (Engineering, Science, Mathematics, etc.) can participate
              </li>
              <li className="flex gap-3">
                <span className="text-[#F33F3F]">|</span>
                No age restrictions — eligibility based solely on current undergraduate enrollment status
              </li>
              <li className="flex gap-3">
                <span className="text-[#F33F3F]">|</span>
                Single registration per season — participants register once per season, select 3 out of 4 available tracks, and compete across all three rounds
              </li>
            </ul>
          </div>

          {/* RIGHT — GENERAL RULES */}
          <div className="bg-[#1D1D21] p-8">
            {/* HEADER */}
            <div className="flex items-center gap-4 mb-6">
              <Image
                src="/notification-icon.svg"
                alt=""
                width={20}
                height={20}
              />
              <h3 className="uppercase text-[#DEDEDE] text-[1.25rem] font-semibold">
                General Rules
              </h3>
            </div>

            {/* LIST */}
            <ul className="space-y-4 text-[#C4C4C4] text-[0.875rem]">
              <li className="flex gap-3">
                <span className="text-[#F33F3F]">|</span>
                Valid student ID and admit card mandatory
              </li>
              <li className="flex gap-3">
                <span className="text-[#F33F3F]">|</span>
                No electronic devices during offline exams (calculators provided
                if needed)
              </li>
              <li className="flex gap-3">
                <span className="text-[#F33F3F]">|</span>
                Academic integrity strictly enforced
              </li>
              <li className="flex gap-3">
                <span className="text-[#F33F3F]">|</span>
                Formula sheets provided for all tracks
              </li>
              <li className="flex gap-3">
                <span className="text-[#F33F3F]">|</span>
                Detailed rules shared post-registration
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
