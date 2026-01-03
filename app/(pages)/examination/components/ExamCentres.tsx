"use client";

import Image from "next/image";
import { EXAM_CENTRES } from "../constants/examCentres";

export default function ExamCentres() {
  return (
    <section className="bg-[#151618] px-16 py-32">
      <div className="max-w-[1400px] mx-auto space-y-24">
        {/* TITLE */}
        <h2 className="landing-subheading">
          <span className="text-[#F33F3F]">40 Test Centres</span> Across
          <br />
          Entire India
        </h2>

        {/* ZONES */}
        <div className="space-y-20">
          {EXAM_CENTRES.map((zone) => (
            <div key={zone.zone} className="flex items-start gap-10">
              {/* LEFT — BIG RED RECTANGLE */}
              <div className="shrink-0">
                <Image
                  src="/big-red-rectangle.png"
                  alt=""
                  width={84}
                  height={84}
                />
              </div>

              {/* RIGHT — ZONE CONTENT */}
              <div className="flex-1">
                {/* ZONE NAME */}
                <h3 className="uppercase text-[#DEDEDE] text-[1.25rem] font-semibold mb-2">
                  {zone.zone}
                </h3>

                {/* DIVIDER */}
                <Image
                  src="/exam-centre-divider.png"
                  alt=""
                  width={1500}
                  height={1}
                  className="mb-6"
                />

                {/* COLLEGES GRID */}
                <div className="grid grid-cols-4 gap-4">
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
                    <div key={i} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CENTRE SELECTION BOX */}
        <div className="bg-[#1D1D21] p-8 grid grid-cols-[24px_1fr] gap-6">
          <Image src="/notification-icon.svg" alt="" width={24} height={24} />

          <div>
            <h4 className="uppercase text-[#DEDEDE] font-semibold text-[1.25rem] mb-4">
              Centre Selection
            </h4>

            <div className="grid grid-cols-3 gap-6 text-[#C4C4C4] text-[0.875rem]">
              <ul className="space-y-2">
                <li><span className="text-[#F33F3F]">|</span> Air-Conditioned Examination Halls</li>
                <li><span className="text-[#F33F3F]">|</span> 24/7 Technical Support Teams</li>
                <li><span className="text-[#F33F3F]">|</span> Clear Signage & Navigation Support</li>
              </ul>
              <ul className="space-y-2">
                <li><span className="text-[#F33F3F]">|</span> Seating capacity for 100–500</li>
                <li><span className="text-[#F33F3F]">|</span> Refreshments (select centres)</li>
              </ul>
              <ul className="space-y-2">
                <li><span className="text-[#F33F3F]">|</span> Secure Storage for Belongings</li>
                <li><span className="text-[#F33F3F]">|</span> Trained Registration Volunteers</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
