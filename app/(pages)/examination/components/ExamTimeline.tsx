"use client";

import Image from "next/image";
import { EXAM_TIMELINE } from "../constants/examTimeline";

type Props = {
  season: "season1" | "season2";
};

export default function ExamTimeline({ season }: Props) {
  const data = EXAM_TIMELINE[season];

  return (
    <section className="relative bg-[#0F0F0F] px-16">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
        {/* LEFT — TITLE */}
        <div className="col-span-1 md:col-span-5 pt-12 md:pt-32">
          <h2 className="landing-subheading mb-4">
            <span className="text-[#F33F3F]">Rounds </span>
            {data.title}
          </h2>
          <p className="text-[#C4C4C4] text-[0.875rem] max-w-[360px] font-switzer">
            {data.description}
          </p>
        </div>

        {/* RIGHT — TIMELINE */}
        <div className="col-span-1 md:col-span-7 pb-16 md:pb-32">
          <div className="relative">
            {/* Single continuous vertical line */}
            <div className="absolute left-[36px] md:left-[72px] top-[6px] bottom-[6px] w-[24px] flex justify-center pointer-events-none">
              <Image
                src="/red-vertical-rectangle.png"
                alt=""
                width={2}
                height={1240}
                className="h-full object-cover object-top"
              />
            </div>

            <div className="pt-12 md:pt-32">
              {data.rounds.map((round, index) => {
                return (
                  <div key={round.id} className="relative flex pb-16 md:pb-24 last:pb-0 font-switzer">
                    {/* LEFT — ROUND LABEL */}
                    <div className="w-[36px] md:w-[72px] flex justify-end pr-1 md:pr-2 pt-[29px]">
                      <span className="text-[#F33F3F] uppercase text-[0.875rem] font-semibold">
                        {round.label}
                      </span>
                    </div>

                    {/* CENTER — MARKER */}
                    <div className="relative w-[24px] flex flex-col items-center mt-[34px]">
                      {/* Marker (centered on line) */}
                      <Image
                        src="/red-rectangle.png"
                        alt=""
                        width={12}
                        height={12}
                        className="relative z-10 "
                      />
                    </div>

                    {/* RIGHT — CARD */}
                    <div className="flex-1 bg-[#1D1D21] p-6">
                      <h3 className="text-[#DEDEDE] uppercase text-[1.25rem] font-semibold mb-3">
                        {round.title}
                      </h3>

                      {/* Divider */}
                      <Image
                        src="/timeline-divider.png"
                        alt=""
                        width={600}
                        height={2}
                        className="mb-3"
                      />

                      <p className="text-[#F33F3F] uppercase text-[0.875rem] mb-3">
                        {round.date}
                      </p>

                      {/* Divider */}
                      <Image
                        src="/timeline-divider.png"
                        alt=""
                        width={600}
                        height={2}
                        className="mb-4"
                      />

                      <ul className="space-y-2 text-[#C4C4C4] text-[0.875rem] font-semibold mb-4 uppercase">
                        {round.points.map((p, i) => (
                          <li key={i}>
                            <span className="text-[#F33F3F] mr-2">|</span>
                            {p}
                          </li>
                        ))}
                      </ul>

                      {round.subPoints && (
                        <ul className="ml-4 mb-4 text-[#C4C4C4] text-[0.875rem] space-y-1">
                          {round.subPoints.map((sp, i) => (
                            <li key={i}>• {sp}</li>
                          ))}
                        </ul>
                      )}

                      <p className="text-[#C4C4C4] text-[0.875rem] mb-3">
                        <strong className="text-[#DEDEDE]">
                          What to Expect —{" "}
                        </strong>
                        {round.whatToExpect}
                      </p>

                      <p className="text-[#C4C4C4] text-[0.875rem]">
                        <strong className="text-[#DEDEDE]">Medium — </strong>
                        {round.medium}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
