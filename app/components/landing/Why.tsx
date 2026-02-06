"use client";
import { MessageCircle, ArrowRight } from "lucide-react";
import { FaDiscord } from "react-icons/fa";

function Why() {
  return (
    <section className="min-h-screen w-full bg-[#0F0F0F] flex flex-col items-start justify-center px-6 py-16 md:p-16">
      <h2 className="landing-subheading mb-16">
        Why Should You <span className="text-[#F33F3F]"><br />Participate</span>
      </h2>

      <div className="landing-why-grid">
        {/* Column 1 */}
        <div className="flex flex-col gap-6">
          <div
            className="landing-why-card card-a relative overflow-hidden bg-cover bg-center"
            style={{ backgroundImage: "url('/bg-card-a.png')" }}
          >
            <div className="relative z-10">
              <h3 className="landing-why-heading mb-2">
                COMPREHENSIVE COVERAGE
              </h3>
              <p className="landing-why-subheading max-w-[90%]">
                Eight tracks spanning Pure Mathematics, Applied Mathematics,
                Computational Mathematics, and Emerging Mathematical Sciences
              </p>
            </div>
          </div>

          <div
  className="landing-why-card card-d relative overflow-hidden bg-cover bg-center"
  style={{ backgroundImage: "url('/bg-card-d.png')" }}
>
  <div className="relative z-10 h-full flex flex-col">
    <h3 className="landing-why-heading mb-2">
      REAL OPPORTUNITIES
    </h3>
    <p className="landing-why-subheading max-w-[90%]">
      Top performers gain direct access to research internships,
      industry interviews, and the exclusive Vedanta Ganita Samanvaya
      winter camp
    </p>

    {/* Logos */}
    <div className="mt-auto flex flex-col gap-4 pt-8">
      <img
        src="/optiver-logo.png"
        alt="Optiver"
        className="h-7.5 w-33.25"
      />
      {/* <img
        src="/jane-street-logo.png"
        alt="Jane Street"
        className="h-7.5 w-33.25"
      /> */}
    </div>
  </div>
</div>

        </div>

        {/* Column 2 */}
        <div className="flex flex-col h-full gap-4">
          <div
            className="landing-why-card card-b bg-cover bg-center"
            style={{ backgroundImage: "url('/bg-card-b.png')" }}
          >
            <h3 className="landing-why-heading mb-2">
              MULTI-ROUND CHALLENGE
            </h3>
            <p className="landing-why-subheading max-w-[90%]">
              Three distinct rounds testing different mathematical
              competencies—speed, depth, and creative problem-solving
            </p>
          </div>

          <div className="mt-auto">
            <div
              className="landing-gradient-img-grid bg-cover bg-center"
              style={{ backgroundImage: "url('/bg-gradient-bar.png')" }}
            />
          </div>
        </div>

        {/* Column 3 */}
        <div className="flex flex-col gap-6">
          <div
            className="landing-why-card card-c relative overflow-hidden bg-cover bg-center"
            style={{ backgroundImage: "url('/bg-card-c.png')" }}
          >
            <div className="relative z-10">
              <h3 className="landing-why-heading">NATIONAL SCALE</h3>
              <p className="landing-why-subheading">
                25 centers across India including every IIT, top NITs, IISc,
                BITS campuses, and ISI centers
              </p>
            </div>
          </div>

          <div
  className="landing-why-card card-e bg-cover bg-center"
  style={{ backgroundImage: "url('/bg-card-e.png')" }}
>
  <div className="relative z-10 h-full flex flex-col">
    <h3 className="landing-why-heading">COMMUNITY FIRST</h3>
    <p className="landing-why-subheading max-w-[90%]">
      Join a growing network of mathematics enthusiasts through
      webinars, forums, and preparation resources
    </p>

    {/* Bottom actions */}
    <div className="mt-auto pt-10 flex flex-col gap-6">
      {/* Discord row */}
      <div className="flex items-center gap-3 text-[#5865F2] font-semibold text-xl">
        {/* <FaDiscord size={28} /> */}
        {/* <span>Discord</span> */}
      </div>

      {/* Join button */}
      <button className="w-fit flex items-center gap-6 bg-[#E6E6E6] text-black px-8 py-4 font-semibold tracking-wide"
      onClick={() => window.open("https://discord.gg/Vnvm4QAsHD", "_blank")}
      >
        JOIN NOW
        <ArrowRight size={28} strokeWidth={2} />
      </button>
    </div>
  </div>
</div>

        </div>
      </div>
    </section>
  );
}

export default Why;
