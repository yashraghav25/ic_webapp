function Why() {
  return (
    <section className="min-h-screen w-full bg-[#0F0F0F] flex flex-col items-start justify-center p-16">
      <h2 className="landing-subheading mb-16">
        Why Should You <span className="text-[#F33F3F]">Participate</span>
      </h2>

      <div className="landing-why-grid">
        {/* Column 1 */}
        <div className="flex flex-col gap-6">
          <div className="landing-why-card card-a relative overflow-hidden">
            {/* Content */}
            <div className="relative z-10">
              <h3 className="landing-why-heading mb-2">
                COMPREHENSIVE COVERAGE
              </h3>
              <p className="landing-why-subheading max-w-[90%]">
                Eight tracks spanning Pure Mathematics, Applied Mathematics,
                Computational Mathematics, and Emerging Mathematical Sciences
              </p>
            </div>

            {/* Math sketch image */}
            <img
              src="/math-sketch.png"
              alt=""
              aria-hidden
              className="landing-math-sketch"
            />
          </div>

          <div className="landing-why-card card-d relative overflow-hidden">
            {/* Real Opportunities */}
            <div className="relative z-10">
              <h3 className="landing-why-heading mb-2">REAL OPPORTUNITIES</h3>
              <p className="landing-why-subheading max-w-[90%]">
                Top performers gain direct access to research internships,
                industry interviews, and the exclusive Vedanta Ganita Samanvaya
                winter camp
              </p>

              {/* Medal image */}
              <img src="/" alt="" aria-hidden className="landing-medal" />
            </div>
          </div>
        </div>

        {/* Column 2 */}
        {/* Column 2 */}
        <div className="flex flex-col h-full gap-4">
          {/* Card B */}
          <div className="landing-why-card card-b">
            <h3 className="landing-why-heading mb-2">MULTI-ROUND CHALLENGE</h3>
            <p className="landing-why-subheading max-w-[90%]">
              Three distinct rounds testing different mathematical
              competencies—speed, depth, and creative problem-solving
            </p>
          </div>

          {/* Gradient cell */}
          <div className="mt-auto flex justify-center">
            <img
              src="/gradient-bar.png"
              alt=""
              aria-hidden
              className="landing-gradient-img-grid"
            />
          </div>
        </div>

        {/* Column 3 */}
        <div className="flex flex-col gap-6">
          <div className="landing-why-card card-c relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="landing-why-heading">NATIONAL SCALE</h3>
              <p className="landing-why-subheading">
                40+ centers across India including every IIT, top NITs, IISc,
                BITS campuses, and ISI centers
              </p>
            </div>

            {/* Medal image */}
            <img
              src="/medal.png"
              alt=""
              aria-hidden
              className="landing-medal"
            />
          </div>

          <div className="landing-why-card card-e">
            {/* Community First */}
            <div className="relative z-10">
              <h3 className="landing-why-heading">COMMUNITY FIRST</h3>
              <p className="landing-why-subheading">
                Join a growing network of mathematics enthusiasts through
                webinars, forums, and preparation resources
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Why;
