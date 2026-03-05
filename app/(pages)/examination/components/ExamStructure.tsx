import Image from "next/image";
import Link from "next/link";
function ExamStructure() {
  return (
    <section className="relative bg-[#151618] px-6 md:px-16 py-16 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto relative">
        {/* STRUCTURE LABEL */}
        <h2 className="landing-subheading mb-10">
          Structure
        </h2>
        <h3 className="text-[#F0F0F0]  text-[1rem] font-manrope mb-2 font-switzer">
          The Integral Cup 2026 unfolds across two seasons, each featuring three escalating rounds of elimination. From 10,000+ participants in offline preliminaries to 400 in online olympiads to 40 grand finalists - every stage intensifies in rigor and stakes. Round 1 tests speed and breadth across chosen tracks with Gaussian-weighted scoring. Round 2 demands proof-based depth in a 4-hour open-book format. Round 3 culminates in multi-day championship events blending speed, creativity, and communication
        </h3>

        {/* TYPOGRAPHY + BASELINE ANCHOR */}
        <div className="relative">
          {/* BACKGROUND TYPOGRAPHY */}
          <div className="absolute right-0 top-0 text-right leading-none pointer-events-none">
            <div className="landing-heading text-[#F33F3F]">2 SEASONS</div>
            <div className="landing-heading text-[#1D1D21]">4 TRACKS</div>
            <div className="landing-heading text-[#1D1D21]">PER SEASON</div>
          </div>
          {/* BASELINE SPACER — THIS DEFINES WHERE CARDS START */}
          <div className="relative h-64 md:h-105" />
        </div>

        {/* CARDS — START EXACTLY AT PER SEASON BASELINE */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 items-start mt-0 font-switzer">
          {/* cards go here */}
          {/* SEASON 1 */}
          <div className="col-span-1 md:col-span-4 bg-[#1D1D21] p-6">
            <Image
              src="/season-1-bg.png"
              alt=""
              width={400}
              height={260}
              className="mb-6 w-full object-cover"
            />

            <h3 className="text-[#DEDEDE] uppercase text-[18px] font-semibold mb-2">
              Season 1
            </h3>

            <p className="text-[#F33F3F] uppercase text-[12px] mb-4">
              Registration from 6 Feb, 2026 – 10 Mar, 2026
            </p>

            <ul className="space-y-2 text-[#C4C4C4] text-[14px]">
              <li>
                <span className="text-[#F33F3F] mr-2">|</span>Track 1:
                Integration & Analysis
              </li>
              <li>
                <span className="text-[#F33F3F] mr-2">|</span>Track 2: Linear
                Algebra & Optimization
              </li>
              <li>
                <span className="text-[#F33F3F] mr-2">|</span>Track 3:
                Probability & Statistics
              </li>
              <li>
                <span className="text-[#F33F3F] mr-2">|</span>Track 4: Game
                Theory
              </li>
            </ul>
          </div>
          {/* SEASON 2 */}
          <div className="col-span-1 md:col-span-4 bg-[#1D1D21] p-6">
            <Image
              src="/season-2-bg.png"
              alt=""
              width={400}
              height={260}
              className="mb-6 w-full object-cover"
            />

            <h3 className="text-[#DEDEDE] uppercase text-[18px] font-semibold mb-2">
              Season 2
            </h3>

            <p className="text-[#F33F3F] uppercase text-[12px] mb-4">
              Registration from June – July 2026
            </p>

            <ul className="space-y-2 text-[#C4C4C4] text-[14px]">
              <li>
                <span className="text-[#F33F3F] mr-2">|</span>Track 5: Discrete
                Mathematics
              </li>
              <li>
                <span className="text-[#F33F3F] mr-2">|</span>Track 6: Number
                Theory
              </li>
              <li>
                <span className="text-[#F33F3F] mr-2">|</span>Track 7: AI &
                Computational Mathematics
              </li>
              <li>
                <span className="text-[#F33F3F] mr-2">|</span>Track 8: Topology
              </li>
            </ul>
          </div>
          {/* SIDE CTA */}
          <div className="col-span-1 md:col-span-4 flex flex-col justify-end h-full gap-6">
            <p className="text-[#C4C4C4] text-[14px] max-w-[360px]">
              Eight specialized domains. Two competitive seasons. Each track tests distinct mathematical mastery - from analytical depth to strategic reasoning. Choose your battlefield. Prioritize wisely. Prove your edge where theory meets competition.
            </p>

            <Link href="/tracks">
  <button
    className="inline-flex items-center gap-4 bg-[#EDEDED] text-[#151618] px-6 py-3 uppercase text-[14px] font-semibold w-fit hover:cursor-pointer"
  >
    Explore Tracks
    <span>
      <Image
        src="/long-arrow-right.png"
        alt="arrow right"
        width={48}
        height={12}
      />
    </span>
  </button>
</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExamStructure;
