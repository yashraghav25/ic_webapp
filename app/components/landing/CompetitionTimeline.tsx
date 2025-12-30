"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STEPS = [
  {
    id: "registration",
    label: "REGISTRATION",
    title: "Registration",
    description:
      "Register on the website to participate in Season 1 and secure your place.",
  },
  {
    id: "round1",
    label: "ROUND 1",
    title: "Round 1",
    description: "Initial qualification round.",
  },
  {
    id: "round2",
    label: "ROUND 2",
    title: "Round 2",
    description: "Advanced problem solving round.",
  },
  {
    id: "round3",
    label: "ROUND 3",
    title: "Round 3",
    description: "Final championship round.",
  },
];

const PEAK_OFFSET = -64; // how high the peak is
const CURVE_PEAK_X = 0.2; // peak is at 20% of image width
const COLUMN_CENTERS = [0.125, 0.375, 0.625, 0.875];

export default function CompetitionTimeline() {
  const [active, setActive] = useState(0);
  const curveShift = (COLUMN_CENTERS[active] - CURVE_PEAK_X) * 100;
  return (
    <section className="relative bg-[#0F0F0F] px-16 py-24">
      {/* Heading */}
      <h2 className="landing-why-heading mb-24">
        HOW THE COMPETITION BE{" "}
        <span className="text-[#F33F3F]">STRUCTURED</span>
      </h2>

      {/* Curve (IMAGE, BUT MOVES) */}
      <div className="relative w-full h-[220px] overflow-hidden">
        <motion.img
          src="/curve.png"
          alt=""
          aria-hidden
          className="absolute bottom-0 w-[120%] select-none pointer-events-none"
          animate={{
            x: `${curveShift}%`,
          }}
          transition={{
            type: "spring",
            stiffness: 120,
            damping: 20,
          }}
        />
      </div>
      {/* Baseline */}
      <div className="relative w-full h-px mt-16 overflow-hidden">
        <div className="absolute inset-0 bg-[#7D7D7D] opacity-60" />
        <motion.div
          className="absolute inset-y-0 bg-transparent"
          animate={{
            left: `${COLUMN_CENTERS[active] * 100 - 6}%`,
            width: "12%",
          }}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* Nodes */}
      <div className="relative grid grid-cols-4 mt-[-8px]">
        {STEPS.map((step, i) => {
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
                    className="absolute -top-28 bg-[#1D1D21] px-6 py-4 w-[280px]"
                  >
                    <p className="text-[#F33F3F] text-xs uppercase mb-1">
                      {step.title}
                    </p>
                    <p className="text-sm text-[#C4C4C4]">{step.description}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
