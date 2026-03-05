import Image from "next/image";
import { SPONSOR_TIERS } from "../constants/sponsors";

export default function SponsorsSection() {
  return (
    <section className="bg-black text-white py-16 md:py-32 px-6 md:px-8 font-switzer">
      <div className="max-w-7xl mx-auto space-y-24 md:space-y-40">
        {SPONSOR_TIERS.map((tier) => (
          <div key={tier.title}>
            {/* Tier Header */}
            <div className="flex items-center gap-6 mb-12 md:mb-16">
              <h3 className="text-[1.5rem] md:text-[2rem] font-semibold uppercase tracking-wide font-parabolica whitespace-nowrap">
                {tier.title}
              </h3>
              <div className="flex-1 h-px bg-white/20" />
            </div>

            {tier.sponsors.map((sponsor) => (
              <div key={sponsor.name}>
                {/* Sponsor Name + Logo */}
                <div className="flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-10 mb-8 md:mb-16">
                  <h2 className="text-[2rem] md:text-[2.5rem] font-black font-parabolica hidden">
                    {/* {sponsor.name} */}
                  </h2>

                  <div className="relative w-full h-24 md:h-48 aspect-[3/1] md:aspect-auto">
                    <Image
                      src={sponsor.logo}
                      alt={sponsor.name}
                      fill
                      className="object-contain object-left md:object-center"
                    />
                  </div>
                </div>

                {/* Description + Button */}
                <div className="w-full md:max-w-3xl md:ml-auto">
                  <div className="bg-[#151515] p-6 md:p-10 text-sm text-gray-300 leading-relaxed shadow-lg">
                    {sponsor.description}
                  </div>

                  <a
                    href={sponsor.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 border border-white/40 px-6 py-3 mt-6 uppercase text-sm font-semibold hover:bg-white hover:text-black transition w-full md:w-auto justify-center md:justify-start"
                  >
                    Visit Website
                    <span>→</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
