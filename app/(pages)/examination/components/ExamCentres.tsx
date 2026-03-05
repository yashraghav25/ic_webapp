"use client";

import Image from "next/image";
import { EXAM_CENTRES } from "../constants/examCentres";

const ZONE_IMAGE_MAP: Record<string, string> = {
  "North India": "/North India.svg",
  "South India": "/South India.svg",
  "East India": "/East India.svg",
  "West India": "/West India.svg",
  "Central India": "/Central India.svg",
  "Northeast India": "/NorthEast India.svg",
};

export default function ExamCentres() {
  return (
    <section className="bg-[#151618] px-6 md:px-16 py-16 md:py-32">
      <div className="max-w-[1400px] mx-auto space-y-24">
        {/* TITLE */}
        <h2 className="landing-subheading">
          <span className="text-[#F33F3F]">25 Test Centres</span> Across
          <br />
          Entire India
        </h2>
        <div className="font-manrope text-[#F0F0F0] text-[0.875rem] font-switzer">From IITs to IISc, from premier NITs to leading research institutes—The Integral Cup 2026 brings rigorous mathematical competition directly to India's top academic institutions. Compete locally. Think nationally. Round 1 preliminary examinations conducted simultaneously across 25 centers spanning North, South, East, West, and Central India in March 2026.</div>

        {/* ZONES */}
        <div className="space-y-12 md:space-y-20">
          {EXAM_CENTRES.map((zone) => (
            <div key={zone.zone} className="flex flex-col md:flex-row items-start gap-10 font-switzer">
              {/* LEFT — BIG RED RECTANGLE */}
              <div className="shrink-0 flex items-start pt-1">
  <Image
    src={ZONE_IMAGE_MAP[zone.zone]}
    alt={zone.zone}
    width={100}
    height={100}
    className="object-contain"
  />
</div>


              {/* RIGHT — ZONE CONTENT */}
              <div className="flex-1 w-full">
                {/* ZONE NAME */}
                <h3 className="uppercase text-[#DEDEDE] text-[1.25rem] font-semibold mb-2">
                  {zone.zone}
                </h3>

                {/* DIVIDER */}
                <div className="relative w-full h-[1px] mb-6">
                <Image
                  src="/exam-centre-divider.png"
                  alt=""
                  fill
                  className="object-cover"
                />
                </div>

                {/* COLLEGES GRID */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {zone.colleges.map((college) => (
                    <div
                      key={college}
                      className="
                        flex
                        items-center
                        justify-center
                        px-4
                        py-2
                        bg-[#1D1D21]
                        text-[#C4C4C4]
                        text-[0.875rem]
                        text-center
                        min-h-[48px]
                      "
                    >
                      {college}
                    </div>
                  ))}

                  {/* Fill empty cells to keep grid clean */}
                  {Array.from({
                    length: (4 - (zone.colleges.length % 4)) % 4,
                  }).map((_, i) => (
                    <div key={i} className="hidden md:block" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CENTRE SELECTION BOX */}
        <div className="bg-[#1D1D21] p-8 grid grid-cols-[24px_1fr] gap-6 font-switzer">
          <Image src="/notification-icon.svg" alt="" width={24} height={24} />

          <div>
            <h4 className="uppercase text-[#DEDEDE] font-semibold text-[1.25rem] mb-4">
              Centre Selection
            </h4>

            <div className="space-y-6 text-[#C4C4C4] text-[0.875rem]">
              <div>
                <strong className="text-[#F33F3F]">1. Registration Basis: </strong>
                First-come, first-served. Choose your preferred test center during
                registration - availability closes once capacity is reached.
              </div>
              {/* <div>
                <strong className="text-[#F33F3F]">
                  2. Open vs. Restricted Centers:{" "}
                </strong>
                Select centers (marked distinctly) are open to all participants
                nationwide. Unmarked centers are restricted to students enrolled
                at that specific institution only.
              </div> */}
              <div>
                <strong className="text-[#F33F3F]">
                  2. External Applicants:{" "}
                </strong>
                Students applying to write exams at centers outside their home
                institution undergo merit-based selection - evaluated on
                previous mathematical achievements, competition records,
                academic CV, and demonstrated excellence in relevant domains.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
