"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { TESTIMONIALS } from "@/constants/testimonials";

// const TESTIMONIALS: Testimonial[] = [
//   {
//     id: 1,
//     name: "Vishesh Katiyar",
//     role: "IIT Roorkee Finalist",
//     text: "The most challenging and rewarding mathematical experience of my college life.",
//   },
//   {
//     id: 2,
//     name: "Participant 2",
//     role: "IIT Delhi",
//     text: "Questions that made us think beyond what education usually demands.",
//   },
//   {
//     id: 3,
//     name: "Participant 3",
//     role: "IISc Bangalore",
//     text: "A competition that truly tests depth, not just speed.",
//   }
// ];

export default function TestimonialsSection() {
  const [index, setIndex] = useState(1);

  const active = TESTIMONIALS[index];
  const prev = TESTIMONIALS[index - 1];
  const next = TESTIMONIALS[index + 1];

  const paginate = useCallback((dir: 1 | -1) => {
    setIndex((i) => {
      const nextIndex = i + dir;
      if (nextIndex < 0) return TESTIMONIALS.length - 1;
      if (nextIndex >= TESTIMONIALS.length) return 0;
      return nextIndex;
    });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        paginate(-1);
      } else if (e.key === "ArrowRight") {
        paginate(1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [paginate]);
  const ITEM_WIDTH = 260;
  const GAP = 80; // gap-20 = 80px
  const STEP = ITEM_WIDTH + GAP;

  return (
    <section className="relative min-h-screen bg-[#0F0F0F] px-6 md:px-16 py-16 md:py-32 overflow-hidden">
      {/* Heading */}
      <h2 className="landing-subheading max-w-[640px]">
        WHAT OUR <span className="text-[#F33F3F]">PAST <br /> PARTICIPANTS</span> HAVE
        TO SAY
      </h2>
      <div className="absolute left-1/2 top-0 h-full w-px pointer-events-none" />
      {/* Participant rail */}
      {/* Participant rail */}
      <div className="relative mt-24 overflow-hidden">
        <motion.div
          className="flex items-center gap-20"
          animate={{
            x: `calc(50vw - ${ITEM_WIDTH / 2}px - ${index * STEP}px)`,
          }}
          transition={{ type: "spring", stiffness: 140, damping: 22 }}
        >
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.id}
              onClick={() => setIndex(i)}
              className={`flex items-center gap-4 w-[260px] shrink-0 transition-opacity cursor-pointer ${
                i === index ? "opacity-100" : "opacity-30 hover:opacity-60"
              }`}
            >
              <Image
                src={t.image || "/participant-icon.svg"}
                alt={t.name}
                width={44}
                height={44}
                className="rounded-full object-cover"
              />
              <div className="whitespace-nowrap font-switzer">
                <p className="text-sm font-semibold font-switzer text-[#DEDEDE]">{t.name}</p>
                <p className="text-xs text-[#9A9A9A] font-switzer">{t.role}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Cards */}
      <div className="relative mt-32 flex items-center justify-center w-full min-h-[300px]">
        {/* Left ghost */}
        {prev && (
          <div className="absolute left-[-100px] md:left-[-200px] w-[300px] md:w-[420px] h-[160px] overflow-hidden border border-[#2A2A2A] opacity-30 hidden xl:block">
            <p className="p-6 text-sm text-[#B0B0B0] line-clamp-3 font-switzer">
              {prev.text}
            </p>
          </div>
        )}

        {/* Right ghost */}
        {next && (
          <div className="absolute right-[-100px] md:right-[-200px] w-[300px] md:w-[420px] h-[160px] overflow-hidden border border-[#2A2A2A] opacity-30 hidden xl:block">
            <p className="p-6 text-sm text-[#B0B0B0] line-clamp-3 font-switzer">
              {next.text}
            </p>
          </div>
        )}

        {/* Active */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-4xl bg-[#1D1D21] px-6 md:px-16 py-10  border border-[#333] min-h-[220px] flex flex-col justify-center"
          >
            <Image
              src="/quote.svg"
              alt=""
              width={36}
              height={36}
              className="mb-6"
            />
            <p className="text-base md:text-xl leading-relaxed text-[#E5E5E5] font-switzer">
              {active.text}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls (images only) */}
      <div className="mt-24 flex items-center justify-center gap-10">
        <Image
          src="/arrow-left.svg"
          alt="Previous"
          width={44}
          height={44}
          className="cursor-pointer opacity-70 hover:opacity-100 transition"
          onClick={() => paginate(-1)}
        />
        <Image
          src="/arrow-right.svg"
          alt="Next"
          width={44}
          height={44}
          className="cursor-pointer opacity-70 hover:opacity-100 transition"
          onClick={() => paginate(1)}
        />
      </div>
    </section>
  );
}
