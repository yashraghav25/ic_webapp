"use client";

import { useState, useEffect, useRef } from "react";

const EXAM_SECTIONS = [
  { label: "About", href: "#about" },
  { label: "Structure", href: "#structure" },
  { label: "Centres", href: "#centres" },
  { label: "FAQs", href: "#faqs" },
];

export type Season = "season1" | "season2";

type ExamHeaderProps = {
  season: Season;
  setSeason: (s: Season) => void;
};

export default function ExamHeader({ season, setSeason }: ExamHeaderProps) {
  const [activeSection, setActiveSection] = useState("About");
  const [indicatorWidth, setIndicatorWidth] = useState<number | string>(0);
  const navItemsRef = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const scroller = document.getElementById("site-scroll") || window;
    
    const onScroll = () => {
      // Offset up slightly past vertical center
      const triggerY = window.innerHeight * 0.4;
      let newActive = EXAM_SECTIONS[0].label;
      
      for (const section of EXAM_SECTIONS) {
        const id = section.href.replace("#", "");
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerY) {
            newActive = section.label;
          }
        }
      }
      setActiveSection(newActive);
    };

    scroller.addEventListener("scroll", onScroll, { passive: true });
    // Run once on mount
    setTimeout(onScroll, 100);

    return () => scroller.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const updateIndicator = () => {
      const activeIndex = EXAM_SECTIONS.findIndex(s => s.label === activeSection);
      if (activeIndex !== -1 && navItemsRef.current[activeIndex]) {
        const el = navItemsRef.current[activeIndex];
        if (el) {
          // If it's the very last tab, we want the bar to extend to the very end of the navbar
          // Otherwise, it just extends exactly up to the right edge of the text item.
          if (activeIndex === EXAM_SECTIONS.length - 1) {
            setIndicatorWidth("100%");
          } else {
            // Progress bar starts and anchors at the left edge (0) 
            // and its total length is the left offset of the active element + its own width
            setIndicatorWidth(`${el.offsetLeft + el.offsetWidth}px`);
          }
        }
      }
    };

    updateIndicator();
    // Handle resizes incase widths shift dynamically
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeSection]);

  return (
    <nav
      className="
        sticky top-6 md:top-8 z-50
        flex justify-center
        pointer-events-none
        overflow-x-auto
        no-scrollbar
        px-4
      "
    >
      {/* CENTERED BAR */}
      <div
        className="
          pointer-events-auto
          flex items-stretch
          bg-[#151618]
          w-auto md:w-fit
          min-w-full md:min-w-0
          font-switzer
          shadow-lg
        "
      >
        {/* SEASON LABEL (STATIC) */}
        <div className="shrink-0 sticky left-0 z-10">
          <div
            className="
              h-full
              bg-[#E5E5E5]
              px-6
              py-3
              text-[#151618]
              text-[14px]
              font-semibold
              uppercase
              flex
              items-center
              whitespace-nowrap
            "
          >
            SEASON 1
          </div>
        </div>

        {/* SECTION NAV */}
        <ul
          className="
            relative
            px-8
            py-3
            flex
            items-center
            gap-8
          "
        >
          {/* Animated Progress Line anchored to left edge (left: 0) */}
          <div
            className="absolute top-0 left-0 h-[2px] bg-white transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)]"
            style={{ width: indicatorWidth }}
          />

          {EXAM_SECTIONS.map((item, i) => (
            <li 
              key={item.label} 
              className="shrink-0 flex items-center"
              ref={(el) => {
                 navItemsRef.current[i] = el;
              }}
            >
              <a
                href={item.href}
                className="text-[#DEDEDE] text-[13px] font-medium uppercase hover:text-white transition-colors whitespace-nowrap block tracking-wide"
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
