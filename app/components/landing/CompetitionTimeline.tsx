"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {SEASONS} from "@/constants/season-details";
// Coordinate system: ViewBox 0 0 1000 200
// Base Line Y = 160
// Active Node Y = 160 + PEAK_OFFSET (-64) = 96 
// Peak Between Nodes Y = 80 -> No, now peak is AT the node (96)

const PEAK_OFFSET = -64; 
const BASE_Y = 160;
const ACTIVE_Y = 160 + PEAK_OFFSET;
const WIDTH = 120; // Width of the bell curve base (half-width or full? Let's say +/- WIDTH)

function generatePath(activeIndex: number) {
    const nodesX = [125, 375, 625, 875]; 
    const activeX = nodesX[activeIndex];
    
    // We want a curve that is flat at BASE_Y, rises to ACTIVE_Y at activeX, and goes back to BASE_Y.
    // Using Cubic Bezier:
    // Start of curve: activeX - WIDTH
    // Peak: activeX
    // End of curve: activeX + WIDTH
    
    // Control Points for smooth infinite continuity (C1 continuous):
    // Tangent at Start (y=BASE_Y) should be horizontal. -> CP1 = (Start + K, BASE_Y)
    // Tangent at Peak (y=ACTIVE_Y) should be horizontal. -> CP2 = (Active - K, ACTIVE_Y)
    
    const startX = activeX - WIDTH;
    const endX = activeX + WIDTH;
    const smoothing = WIDTH * 0.5; // Tuning for shape
    
    let d = `M 0 ${BASE_Y}`;
    
    // Line to start of bump (if startX > 0)
    // If startX < 0, we can still draw L startX (it goes backward/off-screen) or just M to startX if we didn't start at 0.
    // Simplest: Always L to startX.
    d += ` L ${startX} ${BASE_Y}`;
    
    // Curve Up
    d += ` C ${startX + smoothing} ${BASE_Y}, ${activeX - smoothing} ${ACTIVE_Y}, ${activeX} ${ACTIVE_Y}`;
    
    // Curve Down
    d += ` C ${activeX + smoothing} ${ACTIVE_Y}, ${endX - smoothing} ${BASE_Y}, ${endX} ${BASE_Y}`;
    
    // Line to end
    d += ` L 1000 ${BASE_Y}`;
    
    return d;
}



export default function CompetitionTimeline() {
  const [season, setSeason] = useState<1 | 2>(1);
  const [active, setActive] = useState(0);
  const steps = SEASONS[season].steps;
  // IMPORTANT: reset active node on season change
  const switchSeason = (s: 1 | 2) => {
    setSeason(s);
    setActive(0);
  };
  return (
    <section className="relative bg-[#151618] px-16 py-24">
      {/* Full-height invisible hover columns (desktop only) — each column
           spans the entire section height so hovering anywhere in a column
           activates that node. z-0 keeps them below all content. */}
      <div className="hidden md:grid absolute inset-0 grid-cols-4 z-0 pointer-events-none">
        {steps.map((_, i) => (
          <div
            key={i}
            className="h-full cursor-pointer pointer-events-auto"
            onMouseEnter={() => setActive(i)}
          />
        ))}
      </div>

      {/* Heading */}
      <h2 className="landing-subheading mb-24">
        COMPETITION {" "}
        <span className="text-[#F33F3F]">STRUCTURE</span>
      </h2>
      <div className="hidden md:flex items-center gap-24 mb-20 justify-around">
        {/* {[1, 2].map((s) => (
          <button
            key={s}
            onClick={() => switchSeason(s as 1 | 2)}
            className={`text-[6rem] font-semibold uppercase transition-all font-parabolica 
              ${
              season === s
                ? "text-[#6E2628]"
                : "text-[#2A2A2E] hover:text-[#3A3A3E]"
            }`}
          >
            Season {s}
          </button>
        ))} */}
      </div>

      {/* TIMELINE STAGE */}
      <div className="relative w-full h-[600px] md:h-[260px] mt-16 overflow-hidden md:overflow-visible">
        {/* MOBILE VERTICAL LIST */}
        <div className="block md:hidden h-full overflow-y-auto px-4 space-y-8">
            {steps.map((step, i) => (
                <div key={step.id} className="flex gap-4">
                    <div className="flex flex-col items-center">
                        <div className={`w-4 h-4 rounded-full ${active === i ? "bg-[#F33F3F]" : "bg-[#7D7D7D]"}`} />
                        {i !== steps.length - 1 && <div className="w-0.5 flex-1 bg-[#333] my-1" />}
                    </div>
                    <div className="pb-8 font-switzer">
                         <p className={`text-sm uppercase font-semibold mb-1 ${active === i ? "text-[#DEDEDE]" : "text-[#7D7D7D]"}`}
                         onClick={() => setActive(i)}>
                            {step.label}
                        </p>
                         {active === i && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                className="text-gray-400 text-sm mt-2"
                            >
                                <p className="text-[#F33F3F] text-xs uppercase mb-1">{step.title}</p>
                                {step.description}
                            </motion.div>
                         )}
                    </div>
                </div>
            ))}
        </div>


        {/* DESKTOP WAVE (Hidden on mobile) */}
        <div className="hidden md:block absolute inset-0">
        
         <div className="absolute bottom-[32px] left-0 w-full h-[200px] pointer-events-none z-20">
            <svg
              className="w-full h-full overflow-visible"
              viewBox="0 0 1000 200"
              preserveAspectRatio="none"
            >
              <motion.path
                d=""
                fill="none"
                stroke="#7D7D7D"
                strokeWidth="2"
                initial={false}
                animate={{
                    d: generatePath(active)
                }}
                transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30
                }}
              />
            </svg>
         </div>

        {/* Nodes */}
        <div className="absolute bottom-[32px] left-0 w-full grid grid-cols-4 z-30">
          {steps.map((step, i) => {
            const isActive = active === i;
            
            return (
              <div
                key={step.id}
                className="relative flex flex-col items-center cursor-pointer"
              >
                {/* Node */}
                <motion.div
                  animate={{
                    y: isActive ? PEAK_OFFSET : 0,
                    scale: isActive ? 1.4 : 1,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 25,
                  }}
                  className={`w-4 h-4 rounded-full ${
                    isActive ? "bg-[#F33F3F]" : "bg-[#7D7D7D]"
                  }`}
                />

                {/* Label */}
                <motion.p
                  animate={{ y: isActive ? PEAK_OFFSET : 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 25,
                  }}
                  className="mt-4 text-sm tracking-wide text-[#DEDEDE] uppercase font-switzer"
                >
                  {step.label}
                </motion.p>

                {/* Tooltip */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: -16 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="absolute bottom-[130px] bg-[#1D1D21] px-6 py-4 w-[280px] z-40"
                    >
                      <p className="text-[#F33F3F] text-xs uppercase mb-1 font-switzer">
                        {step.title}
                      </p>
                      <p className="text-sm text-[#C4C4C4] font-switzer">
                        {step.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
      </div>
    </section>
  );
}
