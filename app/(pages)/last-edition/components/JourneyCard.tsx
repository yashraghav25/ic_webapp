import Image from "next/image";
import { JourneyItem } from "../constants/journey";

export default function JourneyCard({ item }: { item: JourneyItem }) {
  return (
    <div className="bg-[#151515] p-6 md:p-8 space-y-4">
      <h4 className="text-sm font-semibold uppercase tracking-wide text-white">
        {item.title}
      </h4>

      <p className="text-sm text-gray-300 leading-relaxed">
        {item.description}
      </p>

      <div className="relative aspect-[16/9] w-full overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover"
        />
      </div>

      {item.stats && (
        <div className="grid grid-cols-3 gap-4 pt-4">
          {item.stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-xl font-bold text-white">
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
