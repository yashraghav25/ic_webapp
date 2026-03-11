import JourneyBlockItem from "./JourneyBlock";
import { JOURNEY_BLOCKS } from "../constants/journey";

export default function JourneySection() {
  return (
    <section className="bg-[#151618] text-white py-16 md:py-32 px-6 md:px-16 overflow-hidden">
      <div className="flex flex-col xl:max-w-[79.5rem] mx-auto w-full">
        {/* Section Heading */}
        <h2 className="text-2xl md:text-3xl font-bold uppercase mb-20">
          THE INTEGRAL CUP 2025: FROM VISION TO VICTORY
        </h2>

        {/* Staggered Blocks Container */}
        <div className="flex flex-col w-full gap-6">
          
          {/* Box 1 (Left, 59.4375rem) */}
          <div className="w-full xl:w-[59.4375rem] self-start">
            <JourneyBlockItem block={JOURNEY_BLOCKS[0]} />
          </div>

          {/* Box 2 (Right, 59.4375rem) */}
          <div className="w-full xl:w-[59.4375rem] self-end">
            <JourneyBlockItem block={JOURNEY_BLOCKS[1]} />
          </div>

          {/* Box 3 (Right, 59.4375rem) */}
          <div className="w-full xl:w-[59.4375rem] self-end">
            <JourneyBlockItem block={JOURNEY_BLOCKS[2]} />
          </div>

          {/* Box 4 (Left, 39.25rem) */}
          <div className="w-full xl:w-[39.25rem] self-start">
            <JourneyBlockItem block={JOURNEY_BLOCKS[3]} />
          </div>

          {/* Box 5 (Right, 39.25rem, Staggered Overlap) */}
          <div className="w-full xl:w-[39.25rem] self-end xl:-mt-[22rem] z-10 relative">
            <JourneyBlockItem block={JOURNEY_BLOCKS[4]} />
          </div>

          {/* Box 6 (Custom Full Width, 79.5rem) */}
          <div className="w-full xl:w-[79.5rem] self-start bg-[#1D1D21] p-4 flex flex-col justify-end items-start gap-4 font-switzer mt-4">
            {/* Heading with red square */}
            <div className="flex items-start gap-3 w-full">
              <span className="w-3 h-3 bg-[#FF3B30] mt-2 shrink-0" />
              <h3 className="text-2xl font-semibold uppercase tracking-[-0.06rem] leading-8 text-[#DEDEDE]">
                LEGACY CALCULUS ...
              </h3>
            </div>

            {/* Description */}
            <p className="text-sm font-normal text-[#DEDEDE] leading-[22px] tracking-[0.0175rem] max-w-2xl">
              The Integral Cup 2025 proved India's mathematical talent needs only stages, structure, stakes. From JEE-era daydream to multi-city championship backed by global trading firms, it became India's answer to Putnam—where ∫f(x)dx speaks ambition.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 md:gap-10 pt-4 w-full md:max-w-xl text-left">
              <div>
                <p className="text-[2rem] font-bold text-white">2026</p>
                <p className="text-xs uppercase text-gray-400">GRAND PRIX EDITION LAUNCHES</p>
              </div>
              <div>
                <p className="text-[2rem] font-bold text-white">8</p>
                <p className="text-xs uppercase text-gray-400">MATHEMATICAL TRACKS</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
