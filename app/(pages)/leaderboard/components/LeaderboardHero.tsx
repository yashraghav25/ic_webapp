"use client";

export default function LeaderboardHero() {
  return (
    <section className="w-full flex flex-col justify-end p-6 md:p-12 relative overflow-hidden z-0 min-h-[50vh] md:min-h-[60vh]">
      <video
        autoPlay
        loop
        muted
        playsInline
        src="/hero-bg-video.mp4"
        className="absolute top-0 left-0 w-full h-full object-cover -z-20"
      />
      <div className="absolute inset-0 bg-black/50 -z-10" />

      <div className="flex flex-col gap-2 max-w-[1360px] mx-auto w-full">
        <h1 className="font-parabolica text-[#DEDEDE] text-[3.5rem] md:text-[6rem] lg:text-[8rem] font-normal leading-none tracking-tight uppercase">
          WINNERS<br />LEADERBOARD
        </h1>
        <div className="flex items-center gap-4 mt-4 w-full">
          <span className="font-switzer text-[#dedede] text-sm md:text-base font-semibold uppercase tracking-widest whitespace-nowrap">
            Season 1
          </span>
          <div className="h-[1px] w-full bg-gradient-to-r from-white via-white/50 to-transparent"></div>
        </div>
      </div>
    </section>
  );
}
