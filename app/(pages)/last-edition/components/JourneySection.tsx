import JourneyBlockItem from "./JourneyBlock";
import { JOURNEY_BLOCKS } from "../constants/journey";

export default function JourneySection() {
  return (
    <section className="bg-[#151618] text-white py-16 md:py-32 px-6 md:px-16">
      <div className="max-w-4xl mx-auto space-y-24">
        {/* Section Heading */}
        <h2 className="text-3xl md:text-4xl font-black uppercase font-parabolica">
          THE INTEGRAL CUP 2025
          <br />
          <span className="text-[#FF3B30]">
            FROM VISION TO VICTORY
          </span>
        </h2>

        {/* Blocks */}
        {JOURNEY_BLOCKS.map((block) => (
          <JourneyBlockItem key={block.id} block={block} />
        ))}
      </div>
    </section>
  );
}
