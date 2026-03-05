import Image from "next/image";
import examIntroRect from "@/public/exam-intro-rectangle.svg";
import examIntroRedRect from "@/public/exam-intro-red-rectangle.svg";
function ExamIntro() {
  return (
    <section className="relative bg-[#0F0F0F] px-6 md:px-16 py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-stretch">
        {/* LEFT — HEADING + CTA */}
        <div className="col-span-1 md:col-span-4">
          <h2 className="landing-subheading mb-6">
            What is the <span className="text-[#F33F3F]">Integral</span>
            <br />
            <span className="text-[#F33F3F]">Cup Examination?</span>
          </h2>

          {/* Registration badge */}
          <div className="relative inline-flex items-center">
            {/* Main badge */}
            <div className="relative">
              <Image src={examIntroRect} alt="" priority />
              {/* Text overlay */}
              <span
                className="
                    absolute inset-0
                    flex items-center justify-center
                    font-sans text-[#151618]
                    text-[14px] font-semibold uppercase
                    tracking-[0.04em]
                    pointer-events-none
                    font-switzer
                "
              >
                Registration Open
              </span>
            </div>

            {/* Red accent bars */}
            <div className="ml-[-10px] flex">
              <Image src={examIntroRedRect} alt="" priority className="-mr-2" />
              <Image src={examIntroRedRect} alt="" priority />
            </div>
          </div>
        </div>

        {/* CENTER — IMAGE */}
        <div className="col-span-1 md:col-span-4 flex justify-center">
          <div className="relative w-full max-w-[320px] aspect-[320/520] md:h-[520px]">
            <Image
              src="/exam-intro.png" // replace with your actual asset
              alt="Integral Cup Examination"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* RIGHT — DESCRIPTION */}
        <div className="col-span-1 md:col-span-4 flex flex-col justify-end h-full">
          <p className="text-[#C4C4C4] text-[14px] leading-relaxed mb-6 font-switzer">
            India's premier undergraduate mathematics championship where brilliance meets rigor. Across two seasons and eight specialized tracks, 10,000+ students compete through multi-stage elimination - offline preliminaries, online olympiads, and grand finales - for mathematical supremacy and elite career pathways in quantitative fields, research, and technology.
          </p>

          {/* <div className="space-y-2">
            {[
              "Integration and Analysis",
              "Probability and Statistics",
              "Linear Algebra & Optimization",
              "Game Theory",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-white"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
                <span className="text-[#DEDEDE] font-medium text-[16px]">
                  {item}
                </span>
              </div>
            ))}
          </div> */}
        </div>
      </div>
    </section>
  );
}

export default ExamIntro;
