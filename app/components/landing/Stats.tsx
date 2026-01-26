function Stats() {
  return (
    <section className="min-h-screen w-full bg-[#151618] flex flex-col justify-center px-16 gap-20">

      {/* ROW 1 */}
      <div className="flex items-baseline w-full">
        <div className="h-px bg-[#7D7D7D] w-[467px] translate-y-[0.1em]" />
        <div className="flex items-baseline gap-6 ml-10 w-[520px]">
          <p className="landing-stats-number whitespace-nowrap">10,000+</p>
          <p className="landing-stats-label">Participants</p>
        </div>
      </div>

      {/* ROW 2 */}
      <div className="flex items-baseline w-full">
        <div className="h-px bg-[#7D7D7D] w-[786px] translate-y-[0.1em]" />
        <div className="flex items-baseline gap-6 ml-10 w-[520px]">
          <p className="landing-stats-number whitespace-nowrap">40</p>
          <p className="landing-stats-label">Premier Centers</p>
        </div>
      </div>

      {/* ROW 3 */}
      <div className="flex items-baseline w-full">
        <div className="h-px bg-[#7D7D7D] w-[865px] translate-y-[0.1em]" />
        <div className="flex items-baseline gap-6 ml-10 w-[520px]">
          <p className="landing-stats-number whitespace-nowrap">8</p>
          <p className="landing-stats-label">Mathematical Tracks</p>
        </div>
      </div>

      {/* ROW 4 */}
      <div className="flex items-baseline w-full">
        <div className="h-px bg-[#7D7D7D] w-[456px] translate-y-[0.1em]" />
        <div className="flex items-baseline gap-6 ml-10 w-[520px]">
          <p className="landing-stats-number whitespace-nowrap">1 CRORE</p>
          <p className="landing-stats-label whitespace-nowrap">Prize Pool</p>
        </div>
      </div>

    </section>
  );
}

export default Stats;
