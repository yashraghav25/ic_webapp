"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {SEASONS} from "@/constants/season-details";
const PEAK_OFFSET = -64; // how high the peak is
const CURVE_PEAK_X = 0.2; // peak is at 20% of image width
const COLUMN_CENTERS = [0.125, 0.375, 0.625, 0.875];

export default function CompetitionTimeline() {
  const [season, setSeason] = useState<1 | 2>(1);
  const [active, setActive] = useState(0);
  const steps = SEASONS[season].steps;
  // IMPORTANT: reset active node on season change
  const switchSeason = (s: 1 | 2) => {
    setSeason(s);
    setActive(0);
  };
  const curveShift = (COLUMN_CENTERS[active] - CURVE_PEAK_X) * 100;
  return (
    <section className="relative bg-[#151618] px-16 py-24">
      {/* Heading */}
      <h2 className="landing-subheading mb-24">
        HOW THE COMPETITION BE{" "}
        <span className="text-[#F33F3F]">STRUCTURED</span>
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
      <div className="relative w-full h-[600px] md:h-[260px] mt-16 overflow-hidden">
        {/* MOBILE VERTICAL LIST */}
        <div className="block md:hidden h-full overflow-y-auto px-4 space-y-8">
            {steps.map((step, i) => (
                <div key={step.id} className="flex gap-4">
                    <div className="flex flex-col items-center">
                        <div className={`w-4 h-4 rounded-full ${active === i ? "bg-[#F33F3F]" : "bg-[#7D7D7D]"}`} />
                        {i !== steps.length - 1 && <div className="w-0.5 flex-1 bg-[#333] my-1" />}
                    </div>
                    <div className="pb-8">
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
        {/* Curve (IMAGE, BUT MOVES) */}
        <motion.img
          src="/curve.png"
          alt=""
          aria-hidden
          className="absolute bottom-[32px] left-0 w-[120%] pointer-events-none select-none z-10 stroke-2"
          animate={{ x: `${curveShift}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
        {/* Baseline (with seamless peak mask) */}
        <div className="absolute bottom-[32px] left-0 w-full h-[2px] z-20 overflow-hidden">
          <div className="absolute inset-0 bg-[#7D7D7D] stroke-2" />
          {/* Gradient mask that hides baseline under peak */}
          <motion.div
            className="absolute inset-y-0 pointer-events-none"
            animate={{
              left: `${COLUMN_CENTERS[active] * 100 - 15}%`,
              // left: `${Math.max(0, COLUMN_CENTERS[active] * 100 - 15)}%`,
              width: "60%",
            }}
            transition={{
              type: "spring",
              stiffness: 120,
              damping: 20,
            }}
            style={{
              background:
                "linear-gradient(to right, transparent, #151618 10%, #151618 40%, transparent)",
            }}
          />
        </div>

        {/* Nodes */}
        <div className="absolute bottom-[32px] left-0 w-full grid grid-cols-4 z-30">
          {steps.map((step, i) => {
            const isActive = active === i;

            return (
              <div
                key={step.id}
                className="relative flex flex-col items-center cursor-pointer"
                onMouseEnter={() => setActive(i)}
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
                  className={`w-4 h-4 ${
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
                  className="mt-4 text-sm tracking-wide text-[#DEDEDE] uppercase"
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
                      className="absolute -top-28 bg-[#1D1D21] px-6 py-4 w-[280px] z-40"
                    >
                      <p className="text-[#F33F3F] text-xs uppercase mb-1">
                        {step.title}
                      </p>
                      <p className="text-sm text-[#C4C4C4]">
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
