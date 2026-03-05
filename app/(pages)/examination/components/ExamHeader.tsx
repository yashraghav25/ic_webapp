"use client";

import { useState } from "react";

const EXAM_SECTIONS = [
  { label: "About", href: "#about" },
  { label: "Structure", href: "#structure" },
  { label: "Centres", href: "#centres" },
  // { label: "Prizes", href: "#prizes" },
  { label: "FAQs", href: "#faqs" },
];

export type Season = "season1" | "season2";

type ExamHeaderProps = {
  season: Season;
  setSeason: (s: Season) => void;
};

export default function ExamHeader({ season, setSeason }: ExamHeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="
        sticky top-0 z-40
        h-[48px]
        flex justify-center
        pointer-events-none
        overflow-x-auto
        no-scrollbar
      "
    >
      {/* CENTERED BAR */}
      <div
        className="
          pointer-events-auto
          h-[48px]
          border border-[#111]
          flex items-center
          bg-[#1D1D21]
          w-auto md:w-fit
          min-w-full md:min-w-0
          font-switzer
        "
      >
        {/* SEASON SELECT */}
        <div className="relative shrink-0 sticky left-0 z-10 border-r border-[#111]">
          <button
            onClick={() => setOpen((v) => !v)}
            className="
              h-[48px]
              bg-[#E5E5E5]
              px-6
              text-[#151618]
              text-[14px]
              font-semibold
              uppercase
              flex
              items-center
              gap-2
              whitespace-nowrap
            "
          >
            {season === "season1" ? "Season 1" : "Season 2"}
            <span
              className={`text-[10px] transition-transform ${
                open ? "rotate-180" : ""
              }`}
            >
              {/* ▼ */}
            </span>
          </button>

          {open && (
            <div className="absolute top-full left-0 bg-[#1D1D21] border border-[#2A2A2A] w-full min-w-[140px]">
              <button
                onClick={() => {
                  setSeason("season1");
                  setOpen(false);
                }}
                className="block w-full px-4 py-2 text-left text-[#DEDEDE] text-[14px] hover:bg-[#25252A]"
              >
                Season 1
              </button>
              <button
                onClick={() => {
                  setSeason("season2");
                  setOpen(false);
                }}
                className="block w-full px-4 py-2 text-left text-[#DEDEDE] text-[14px] hover:bg-[#25252A]"
              >
                Season 2
              </button>
            </div>
          )}
        </div>

        {/* SECTION NAV */}
        <ul
          className="
            h-[48px]
            bg-[#1D1D21]
            px-8
            flex
            items-center
            gap-8
            overflow-x-auto
          "
        >
          {EXAM_SECTIONS.map((item) => (
            <li key={item.label} className="shrink-0">
              <a
                href={item.href}
                className="text-[#DEDEDE] text-[14px] font-semibold uppercase hover:opacity-80 whitespace-nowrap"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
