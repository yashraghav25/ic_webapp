"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TIMELINE_NODES_SEASON_1,
  TIMELINE_NODES_SEASON_2,
} from "@/constants/timelineData";
import { CURVES } from "@/constants/curves";

export default function CompetitionStructure() {
  const [active, setActive] = useState(0);
  const [selectedSeason, setSelectedSeason] = useState(1);

  // Get timeline nodes based on selected season
  const timelineNodes =
    selectedSeason === 1 ? TIMELINE_NODES_SEASON_1 : TIMELINE_NODES_SEASON_2;

  // Reset active node when season changes
  useEffect(() => {
    setActive(0);
  }, [selectedSeason]);

  return (
    <section className="min-h-screen w-full bg-[#151618] px-16 py-24">
      {/* Heading */}
      <h2 className="landing-competition-heading mb-16">
        How the competition be{" "}
        <span className="text-[#F33F3F]">Structured</span>
      </h2>

      {/* Season Titles */}
      <div className="flex items-start gap-32 mb-24">
        <h3
          className={`landing-season-title cursor-pointer transition-opacity hover:opacity-80 ${
            selectedSeason === 1
              ? "landing-season-active"
              : "landing-season-inactive"
          }`}
          onClick={() => setSelectedSeason(1)}
        >
          Season 1
        </h3>
        <h3
          className={`landing-season-title cursor-pointer transition-opacity hover:opacity-80 ${
            selectedSeason === 2
              ? "landing-season-active"
              : "landing-season-inactive"
          }`}
          onClick={() => setSelectedSeason(2)}
        >
          Season 2
        </h3>
      </div>

      {/* Timeline wrapper */}
      <div className="relative w-full h-[400px]">
        {/* Tooltip */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="absolute -top-32"
            style={{
              left:
                active === 0
                  ? "0%"
                  : active === 1
                  ? "25%"
                  : active === 2
                  ? "50%"
                  : "75%",
              transform:
                active === 0
                  ? "translateX(0)"
                  : active === 3
                  ? "translateX(-100%)"
                  : "translateX(-50%)",
            }}
          >
            <div className="landing-tooltip">
              <p className="landing-tooltip-title">
                {timelineNodes[active].title}
              </p>
              <div className="landing-tooltip-divider" />
              <p className="landing-tooltip-description">
                {timelineNodes[active].description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* SVG Curve */}
        <svg
          viewBox="0 0 1200 300"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <motion.path
            d={CURVES[active]}
            fill="none"
            stroke="#7D7D7D"
            strokeWidth="2"
            transition={{
              duration: 0.6,
              ease: [0.4, 0, 0.2, 1],
            }}
          />
        </svg>

        {/* Hover columns */}
        <div className="absolute inset-0 grid grid-cols-4">
          {timelineNodes.map((node, i) => (
            <div
              key={`${selectedSeason}-${node.id}`}
              className="relative flex flex-col items-center justify-end cursor-pointer"
              onMouseEnter={() => setActive(i)}
            >
              {/* Node */}
              <motion.div
                className="landing-timeline-node"
                animate={{ scale: active === i ? 1.4 : 1 }}
                transition={{ duration: 0.25 }}
              />

              {/* Label */}
              <span className="landing-timeline-label">{node.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
