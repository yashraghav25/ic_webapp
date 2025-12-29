function Stats() {
  return (
    <section className="min-h-screen w-full bg-[#151618] flex flex-col justify-center px-16 gap-20">
      {/* ROW 1 */}
      <div className="flex items-center w-full">
        <div className="h-px bg-[#7D7D7D] w-[467px]" />
        <div className="flex items-center gap-6 ml-10 w-[520px]">
          <p className="landing-stats-number">10,000+</p>
          <p className="landing-stats-label">Participants</p>
        </div>
      </div>

      {/* ROW 2 */}
      <div className="flex items-center w-full">
        <div className="h-px bg-[#7D7D7D] w-[786px]" />
        <div className="flex items-center gap-6 ml-10 w-[520px]">
          <p className="landing-stats-number">40</p>
          <p className="landing-stats-label">Premier Centers</p>
        </div>
      </div>

      {/* ROW 3 */}
      <div className="flex items-center w-full">
        <div className="h-px bg-[#7D7D7D] w-[865px]" />
        <div className="flex items-center gap-6 ml-10 w-[520px]">
          <p className="landing-stats-number">8</p>
          <p className="landing-stats-label">Mathematical Tracks</p>
        </div>
      </div>

      {/* ROW 4 */}
      <div className="flex items-center w-full">
        <div className="h-px bg-[#7D7D7D] w-[456px]" />
        <div className="flex items-center gap-6 ml-10 w-[520px]">
          <p className="landing-stats-number">1 CRORE</p>
          <p className="landing-stats-label">Prize Pool</p>
        </div>
      </div>
    </section>
  );
}

export default Stats;
