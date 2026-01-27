function TracksHero() {
  return (
    <section className="relative px-6 md:px-16 pt-20 pb-16 overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        src="/hero-bg-video.mp4"
        className="absolute top-0 left-0 w-full h-full object-cover -z-20"
      />
      <div className="absolute inset-0 bg-black/40 -z-10" />
      <div className="max-w-[1200px]">
        <h1 className="landing-heading leading-none mb-10">TRACKS</h1>

        <div className="flex flex-col md:flex-row md:items-center gap-8">
          <p className="text-[#C4C4C4] text-[14px] max-w-[520px]">
            Know everything about each track, including covered topics, ideal
            participants, and study resources.
          </p>

          <svg
            width="777"
            height="3"
            viewBox="0 0 777 3"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="shrink-0 hidden md:block"
          >
            <path d="M0 2L777 1" stroke="#9A9A9A" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </section>
  );
}

export default TracksHero;
