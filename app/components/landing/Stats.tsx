function Stats() {
  return (
    <section className="min-h-screen w-full bg-[#151618] flex flex-col justify-center px-6 md:px-16 gap-12 md:gap-20 py-20 md:py-0">

      {/* ROW 1 */}
      <div className="flex flex-col md:flex-row items-end md:items-baseline w-full">
        <div className="h-px bg-[#7D7D7D] w-full md:w-[467px] translate-y-[0.1em] text-right" />
        <div className="flex flex-col md:flex-row items-end md:items-baseline gap-2 md:gap-6 md:ml-10 w-full md:w-[520px]">
          <p className="landing-stats-number whitespace-nowrap">10,000+</p>
          <p className="landing-stats-label text-right md:text-left">Participants</p>
        </div>
      </div>

      {/* ROW 2 */}
      <div className="flex flex-col md:flex-row items-end md:items-baseline w-full">
        <div className="h-px bg-[#7D7D7D] w-full md:w-[786px] translate-y-[0.1em]" />
        <div className="flex flex-col md:flex-row items-end md:items-baseline gap-2 md:gap-6 md:ml-10 w-full md:w-[520px]">
          <p className="landing-stats-number whitespace-nowrap">40</p>
          <p className="landing-stats-label text-right md:text-left">Premier Centers</p>
        </div>
      </div>

      {/* ROW 3 */}
      <div className="flex flex-col md:flex-row items-end md:items-baseline w-full">
        <div className="h-px bg-[#7D7D7D] w-full md:w-[865px] translate-y-[0.1em]" />
        <div className="flex flex-col md:flex-row items-end md:items-baseline gap-2 md:gap-6 md:ml-10 w-full md:w-[520px]">
          <p className="landing-stats-number whitespace-nowrap">8</p>
          <p className="landing-stats-label text-right md:text-left">Mathematical Tracks</p>
        </div>
      </div>

      {/* ROW 4 */}
      <div className="flex flex-col md:flex-row items-end md:items-baseline w-full">
        <div className="h-px bg-[#7D7D7D] w-full md:w-[456px] translate-y-[0.1em]" />
        <div className="flex flex-col md:flex-row items-end md:items-baseline gap-2 md:gap-6 md:ml-10 w-full md:w-[520px]">
          <p className="landing-stats-number whitespace-nowrap text-right md:text-left">1 CRORE</p>
          <p className="landing-stats-label whitespace-nowrap text-right md:text-left">Prize Pool</p>
        </div>
      </div>

    </section>
  );
}

export default Stats;
