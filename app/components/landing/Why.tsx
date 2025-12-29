function Why() {
  return (
    <section className="min-h-screen w-full bg-[#0F0F0F] flex flex-col items-start justify-center p-16">
      <h2 className="landing-why-heading mb-16">
        Why Should You <span className="text-[#F33F3F]">Participate</span>
      </h2>

      <div className="landing-why-grid">
        {/* Column 1 */}
        <div className="flex flex-col gap-6">
          <div className="landing-why-card card-a">
            {/* Comprehensive Coverage */}
          </div>
          <div className="landing-why-card card-d">
            {/* Real Opportunities */}
          </div>
        </div>

        {/* Column 2 */}
        <div className="flex flex-col">
          <div className="landing-why-card card-b">
            {/* Multi-Round Challenge */}
          </div>
        </div>

        {/* Column 3 */}
        <div className="flex flex-col gap-6">
          <div className="landing-why-card card-c">{/* National Scale */}</div>
          <div className="landing-why-card card-e">{/* Community First */}</div>
        </div>
      </div>
    </section>
  );
}

export default Why;
