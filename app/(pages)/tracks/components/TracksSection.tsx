"use client";

import { useState } from "react";
import { TRACKS } from "../constants/tracks";
import TrackAccordionItem from "./TrackAccordionItem";
export default function TracksSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const season1Tracks = TRACKS.filter((t) => t.season === "season1");
  const season2Tracks = TRACKS.filter((t) => t.season === "season2");

  return (
    <>
      <section className="px-6 md:px-16 py-16 md:py-32 space-y-16 md:space-y-32 bg-[#151618]">
        {/* SEASON 1 */}
        <div>
          <h2 className="text-[#F33F3F] landing-subheading mb-2">Season 1</h2>
          <p className="text-[#F33F3F] text-[0.875rem] uppercase mb-2 font-switzer">
            Registration from 7th Feb, 2026 – 10th March, 2026
          </p>
          <p className="text-[#C4C4C4] text-[0.875rem] mb-12 font-switzer">
            Four foundational domains collide. Integration meets optimization. Probability challenges intuition. Game theory tests strategic minds. Choose 3 tracks. Rank them wisely. Compete across 10,000+ participants for 40 finale spots.
          </p>

          <div className="space-y-6">
            {season1Tracks.map((track) => (
              <TrackAccordionItem
                key={track.id}
                track={track}
                isOpen={openId === track.id}
                onToggle={() =>
                  setOpenId(openId === track.id ? null : track.id)
                }
              />
            ))}
          </div>
        </div>
      </section>
      {/* <section className="px-16 py-32 space-y-32 bg-[#0F0F0F]"> */}
        {/* SEASON 2 */}
        {/* <div>
          <h2 className="text-[#F33F3F] landing-subheading mb-2">Season 2</h2>
          <p className="text-[#F33F3F] text-[0.875rem] uppercase mb-2">
            Registration from June – July, 2026
          </p>
          <p className="text-[#C4C4C4] text-[0.875rem] mb-12">
            This season will span from August to October consisting of 3 rounds
          </p>

          <div className="space-y-6">
            {season2Tracks.map((track) => (
              <TrackAccordionItem
                key={track.id}
                track={track}
                isOpen={openId === track.id}
                onToggle={() =>
                  setOpenId(openId === track.id ? null : track.id)
                }
              />
            ))}
          </div>
        </div> */}
      {/* </section> */}
    </>
  );
}
