"use client";

import Image from "next/image";
import {
  CHIEF_ACADEMIC_ADVISORS,
  PROBLEM_SETTING_COMMITTEE,
  EVALUATION_PANEL,
} from "../constants/examJury";

export default function ExamJury() {
  return (
    <section className="bg-[#151618] px-16 py-32">
      <div className="max-w-[1400px] mx-auto flex flex-col gap-24">
        {/* SECTION TITLE */}
        <h2 className=" landing-subheading text-[#F33F3F] ">
          Jury
        </h2>

        {/* CHIEF ACADEMIC ADVISOR */}
        <div className="grid grid-cols-[240px_1fr] gap-16">
          <h3 className="uppercase text-[#DEDEDE] text-[1.5rem] font-semibold">
            Chief Academic Advisor
          </h3>

          <div className="grid grid-cols-2 gap-12">
            {CHIEF_ACADEMIC_ADVISORS.map((member, i) => (
              <JuryCard key={i} {...member} />
            ))}
          </div>
        </div>

        {/* PROBLEM SETTING COMMITTEE */}
        <div className="grid grid-cols-[240px_1fr] gap-16">
          <h3 className="uppercase text-[#DEDEDE] text-[1.5rem] font-semibold">
            Problem Setting Committee
          </h3>

          <div className="grid grid-cols-2 gap-12">
            {PROBLEM_SETTING_COMMITTEE.map((member, i) => (
              <JuryCard key={i} {...member} />
            ))}
          </div>
        </div>

        {/* EVALUATION PANEL */}
        <div className="grid grid-cols-[240px_1fr] gap-16">
          <h3 className="uppercase text-[#DEDEDE] text-[1.5rem] font-semibold">
            Evaluation Panel
          </h3>

          <div className="grid grid-cols-2">
            <div className="col-span-2 bg-[#1D1D21] p-8 min-h-[260px] flex flex-col justify-end">
              <div className="text-[#DEDEDE] text-[1.5rem] font-semibold mb-1">
                {EVALUATION_PANEL.count}
              </div>
              <div className="uppercase text-[#DEDEDE] text-[0.875rem] mb-3">
                {EVALUATION_PANEL.title}
              </div>
              <p className="text-[#C4C4C4] text-[0.875rem] max-w-[420px]">
                {EVALUATION_PANEL.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------- */
/* Jury Card Component  */
/* -------------------- */

function JuryCard({
  name,
  institute,
  specialization,
  image,
}: {
  name: string;
  institute: string;
  specialization: string;
  image: string;
}) {
  return (
    <div className="bg-[#1D1D21]">
      <div className="relative w-full h-[260px]">
        <Image src={image} alt={name} fill className="object-cover" />
      </div>

      <div className="p-4">
        <div className="uppercase text-[#DEDEDE] text-[1.25rem] font-semibold">
          {name}
        </div>
        <div className="uppercase text-[#9A9A9A] text-[0.875rem] mb-2">
          {institute}
        </div>
        <div className="text-[#C4C4C4] text-[0.875rem]">{specialization}</div>
      </div>
    </div>
  );
}
