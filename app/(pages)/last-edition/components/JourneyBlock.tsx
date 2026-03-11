import Image from "next/image";
import { JourneyItem } from "../constants/journey";

export default function JourneyBlockItem({
  block,
}: {
  block: JourneyItem;
}) {
  return (
    <div className="space-y-6 bg-[#1D1D21] p-4 font-switzer">
      {/* Heading with red square */}
      <div className="flex items-start gap-3">
        <span className="w-3 h-3 bg-[#FF3B30] mt-2 shrink-0" />
        <h3 className="text-2xl font-semibold uppercase tracking-[-0.06rem] leading-8 text-[#DEDEDE]">
          {block.title}
        </h3>
      </div>

      {/* Description */}
      <p className="text-sm font-normal text-[#DEDEDE] leading-[22px] tracking-[0.0175rem] max-w-2xl">
        {block.description}
      </p>

      {/* Image (optional) */}
      {block.image && (
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <Image
            src={block.image}
            alt={block.title}
            fill
            className="object-cover"
          />
        </div>
      )}

      {/* Stats (optional) */}
      {block.stats && (
        <div className="grid grid-cols-2 md:flex gap-6 md:gap-10 pt-4">
          {block.stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-[2rem] font-bold text-white">
                {stat.value}
              </p>
              <p className="text-xs uppercase text-gray-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
