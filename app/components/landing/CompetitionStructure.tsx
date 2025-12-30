"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SEASONS } from "@/constants/timeline";

export default function CompetitionStructure() {
  const [season, setSeason] = useState<"season1" | "season2">("season1");
  const [active, setActive] = useState(0);

  const steps = SEASONS[season].steps;
  const current = steps[active];

  return (
    <section className="relative bg-[#151618] px-16 py-24">
      {/* Heading */}
      <h2 className="landing-competition-heading mb-20">
        How the competition be{" "}
        <span className="text-[#F33F3F]">Structured</span>
      </h2>

      {/* Season toggle */}
      <div className="flex gap-32 mb-24">
        {(["season1", "season2"] as const).map((s) => (
          <button
            key={s}
            onClick={() => {
              setSeason(s);
              setActive(0);
            }}
            className={`landing-season-title ${
              season === s ? "landing-season-active" : "landing-season-inactive"
            }`}
          >
            {s === "season1" ? "Season 1" : "Season 2"}
          </button>
        ))}
      </div>

      {/* Timeline */}
      <div className="relative h-[420px] w-full">
        {/* Tooltip */}
        <AnimatePresence>
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="absolute"
            style={{
              left: `${current.peak.x * 100}%`,
              top: `${current.peak.y * 100}%`,
              transform: "translate(-50%, -120%)",
            }}
          >
            <div className="landing-tooltip">
              <p className="landing-tooltip-title">{current.title}</p>
              <div className="landing-tooltip-divider" />
              <p className="landing-tooltip-description">
                {current.description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Curve */}
        <svg
          viewBox="0 0 1399 124"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <motion.path
            d={current.path}
            stroke="#7D7D7D"
            strokeWidth="2"
            fill="none"
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          />
        </svg>

        {/* Nodes */}
        {steps.map((step, i) => (
          <div
            key={step.id}
            onMouseEnter={() => setActive(i)}
            className="absolute cursor-pointer"
            style={{
              left: `${step.peak.x * 100}%`,
              top: `${step.peak.y * 100}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <motion.div
              className="landing-timeline-node"
              animate={{ scale: active === i ? 1.4 : 1 }}
            />
            <div className="landing-timeline-label mt-3">{step.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
