"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

function ExamStructure() {
  const [highlightCount, setHighlightCount] = useState(6); // Initially "2 SEAS" (6 chars)
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = document.getElementById("site-scroll");
    if (!scroller || !containerRef.current) return;

    let isTicking = false;
    // Total characters across lines: 
    // "2 SEASONS" -> 9
    // "4 TRACKS" -> 8
    // "PER SEASON" -> 10
    // Total: 27
    const totalChars = 27;

    const onScroll = () => {
      if (!isTicking) {
        requestAnimationFrame(() => {
          if (!containerRef.current) return;
          const rect = containerRef.current.getBoundingClientRect();
          const viewportHeight = window.innerHeight;

          // Start animation when the element is in the middle of the screen
          const startTrigger = viewportHeight * 0.7;
          // End animation when the element leaves the middle of the screen
          const endTrigger = viewportHeight * 0.2;

          let progress = 0;
          if (rect.top <= endTrigger) {
             progress = 1;
          } else if (rect.top >= startTrigger) {
             progress = 0;
          } else {
             progress = 1 - ((rect.top - endTrigger) / (startTrigger - endTrigger));
          }

          // We want to interpolate between 6 and 27
          const currentHighlight = 6 + Math.round(progress * (totalChars - 6));
          setHighlightCount(currentHighlight);

          isTicking = false;
        });
        isTicking = true;
      }
    };

    scroller.addEventListener("scroll", onScroll, { passive: true });
    setTimeout(onScroll, 50); // Initial paint

    return () => scroller.removeEventListener("scroll", onScroll);
  }, []);

  const renderTextLine = (text: string, startIndex: number) => {
    return (
      <div className="exam-display-heading flex justify-center xl:justify-end gap-[1px] md:gap-[2px]">
        {text.split("").map((char, i) => {
          const globalIdx = startIndex + i;
          const isHighlighted = globalIdx < highlightCount;
          
          return (
            <span
              key={i}
              className={`transition-colors duration-200 ${
                isHighlighted ? "text-[#F33F3F]" : "text-[#1D1D21]"
              }`}
            >
              {/* Preserve spaces structurally */}
              {char === " " ? "\u00A0" : char}
            </span>
          );
        })}
      </div>
    );
  };

  return (
    <section className="relative bg-[#151618] px-6 md:px-16 py-16 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto relative">
        {/* TOP SECTION: HEADING + TYPOGRAPHY + DESCRIPTION */}
        <div className="flex flex-col xl:flex-row justify-between items-start mb-16 xl:mb-24 relative z-10 w-full">
          {/* LEFT SIDE: HEADING and TEXT */}
          <div className="flex flex-col max-w-[500px] xl:max-w-[600px]">
            {/* STRUCTURE LABEL */}
            <h2 className="landing-subheading mb-6 xl:mb-10 uppercase">
              Structure
            </h2>
            {/* DESCRIPTION */}
            <p className="text-[#C4C4C4] text-[16px] leading-[24px] font-switzer">
              The Integral Cup 2026 unfolds across two seasons, each featuring three escalating rounds of elimination. 
              From 10,000+ participants in offline preliminaries to 400 in online olympiads to 40 grand finalists - 
              every stage intensifies in rigor and stakes. Round 1 tests speed and breadth across chosen tracks with 
              Gaussian-weighted scoring. Round 2 demands proof-based depth in a 4-hour open-book format. Round 3 
              culminates in multi-day championship events blending speed, creativity, and communication.
            </p>
          </div>

          {/* RIGHT SIDE: BACKGROUND TYPOGRAPHY */}
          <div ref={containerRef} className="mt-12 xl:mt-0 text-center xl:text-right flex flex-col items-center xl:items-end w-full xl:w-auto">
             {/* Text Reveal Animation */}
             <div>
               {renderTextLine("2 SEASONS", 0)}
               {renderTextLine("4 TRACKS", 9)}
               {renderTextLine("PER SEASON", 17)}
             </div>
          </div>
        </div>

        {/* CARDS — START EXACTLY AT PER SEASON BASELINE */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 items-start mt-0 font-switzer">
          {/* cards go here */}
          {/* SEASON 1 */}
          <div className="col-span-1 md:col-span-4 bg-[#1D1D21] p-6">
            <Image
              src="/season-1-bg.png"
              alt=""
              width={400}
              height={260}
              className="mb-6 w-full object-cover"
            />

            <h3 className="text-[#DEDEDE] uppercase text-[18px] font-semibold mb-2">
              Season 1
            </h3>

            <p className="text-[#F33F3F] uppercase text-[12px] mb-4">
              Registration from 6 Feb, 2026 – 10 Mar, 2026
            </p>

            <ul className="space-y-2 text-[#C4C4C4] text-[14px]">
              <li>
                <span className="text-[#F33F3F] mr-2">|</span>Track 1:
                Integration & Analysis
              </li>
              <li>
                <span className="text-[#F33F3F] mr-2">|</span>Track 2: Linear
                Algebra & Optimization
              </li>
              <li>
                <span className="text-[#F33F3F] mr-2">|</span>Track 3:
                Probability & Statistics
              </li>
              <li>
                <span className="text-[#F33F3F] mr-2">|</span>Track 4: Game
                Theory
              </li>
            </ul>
          </div>
          {/* SEASON 2 */}
          <div className="col-span-1 md:col-span-4 bg-[#1D1D21] p-6">
            <Image
              src="/season-2-bg.png"
              alt=""
              width={400}
              height={260}
              className="mb-6 w-full object-cover"
            />

            <h3 className="text-[#DEDEDE] uppercase text-[18px] font-semibold mb-2">
              Season 2
            </h3>

            <p className="text-[#F33F3F] uppercase text-[12px] mb-4">
              Registration from June – July 2026
            </p>

            <ul className="space-y-2 text-[#C4C4C4] text-[14px]">
              <li>
                <span className="text-[#F33F3F] mr-2">|</span>Track 5: Discrete
                Mathematics
              </li>
              <li>
                <span className="text-[#F33F3F] mr-2">|</span>Track 6: Number
                Theory
              </li>
              <li>
                <span className="text-[#F33F3F] mr-2">|</span>Track 7: AI &
                Computational Mathematics
              </li>
              <li>
                <span className="text-[#F33F3F] mr-2">|</span>Track 8: Topology
              </li>
            </ul>
          </div>
          {/* SIDE CTA */}
          <div className="col-span-1 md:col-span-4 flex flex-col justify-end h-full gap-6">
            <p className="text-[#C4C4C4] text-[14px] max-w-[360px]">
              Eight specialized domains. Two competitive seasons. Each track tests distinct mathematical mastery - from analytical depth to strategic reasoning. Choose your battlefield. Prioritize wisely. Prove your edge where theory meets competition.
            </p>

            <Link href="/tracks">
  <button
    className="inline-flex items-center gap-4 bg-[#EDEDED] text-[#151618] px-6 py-3 uppercase text-[14px] font-semibold w-fit hover:cursor-pointer"
  >
    Explore Tracks
    <span>
      <Image
        src="/long-arrow-right.png"
        alt="arrow right"
        width={48}
        height={12}
      />
    </span>
  </button>
</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExamStructure;
