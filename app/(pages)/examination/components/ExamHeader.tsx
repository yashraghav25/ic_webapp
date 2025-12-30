"use client";

import { useState } from "react";

const EXAM_SECTIONS = [
  { label: "About", href: "#about" },
  { label: "Structure", href: "#structure" },
  { label: "Centres", href: "#centres" },
  { label: "Prizes", href: "#prizes" },
  { label: "Jury", href: "#jury" },
  { label: "FAQs", href: "#faqs" },
];

export default function ExamHeader() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="
    fixed top-0 left-0 right-0 z-40
    h-[48px]
    flex items-center justify-center
    pointer-events-none
  "
    >
      {/* CENTERED NAV BAR */}
      {/* CENTERED NAV BAR (NO BACKGROUND HERE) */}
      <div
        className="
    pointer-events-auto
    h-[48px]
    border border-[#111]
    flex items-center
  "
        style={{ width: "fit-content" }}
      >
        {/* SEASON — WHITE BLOCK */}
        <div className="relative">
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
      "
          >
            Season 1
            <span
              className={`text-[10px] transition-transform ${
                open ? "rotate-180" : ""
              }`}
            >
              ▼
            </span>
          </button>

          {open && (
            <div className="absolute top-full left-0 bg-[#1D1D21] border border-[#2A2A2A] w-full">
              <button className="block w-full px-4 py-2 text-left text-[#DEDEDE] text-[14px] hover:bg-[#25252A]">
                Season 1
              </button>
              <button className="block w-full px-4 py-2 text-left text-[#DEDEDE] text-[14px] hover:bg-[#25252A]">
                Season 2
              </button>
            </div>
          )}
        </div>

        {/* NAV — DARK BLOCK */}
        <ul
          className="
      h-[48px]
      bg-[#1D1D21]
      px-8
      flex
      items-center
      gap-8
    "
        >
          {EXAM_SECTIONS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="text-[#DEDEDE] text-[14px] font-semibold uppercase hover:opacity-80"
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
