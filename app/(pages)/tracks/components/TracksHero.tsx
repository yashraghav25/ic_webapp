function TracksHero() {
  return (
    <section className="relative bg-[#0F0F0F] px-16 pt-20 pb-16">
      <div className="max-w-[1200px]">
        <h1 className="landing-heading leading-none mb-10">TRACKS</h1>

        <div className="flex items-center gap-8">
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
            className="shrink-0"
          >
            <path d="M0 2L777 1" stroke="#9A9A9A" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </section>
  );
}

export default TracksHero;
