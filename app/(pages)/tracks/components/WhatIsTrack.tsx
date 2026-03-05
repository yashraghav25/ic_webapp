export default function WhatIsTrack() {
  return (
    <section className="bg-[#0F0F0F] px-6 md:px-16 py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start">
        {/* LEFT */}
        <div className="col-span-1 md:col-span-5">
          <h2 className="landing-subheading">
            WHAT IS A <span className="text-[#F33F3F]">TRACK?</span>
          </h2>
        </div>

        {/* RIGHT */}
        <div className="col-span-1 md:col-span-7 space-y-6">
          <p className="text-[#C4C4C4] text-[15px] leading-relaxed max-w-[640px] font-switzer">
           A track is a specialized mathematical battlefield - a focused domain where theory meets problem-solving at the highest level. Each track isolates a distinct branch of mathematics, demanding mastery of specific techniques, conceptual depth, and competitive speed. You choose 3 tracks per season and assign them strategic priorities. Your performance across these domains - weighted by your choices - determines advancement. Tracks aren't just subjects; they're proving grounds where analytical strength, structural thinking, probabilistic reasoning, or strategic logic define your edge.
          </p>

          {/* <p className="text-[#C4C4C4] text-[15px] leading-relaxed max-w-[640px]">
            In Round 1 of either season, you’ll select two tracks out of the
            four available, based on your interests and strengths.
          </p> */}
        </div>
      </div>
    </section>
  );
}
