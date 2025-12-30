import Image from "next/image";
import examIntroRect from "@/public/exam-intro-rectangle.svg";
import examIntroRedRect from "@/public/exam-intro-red-rectangle.svg";
function ExamIntro() {
  return (
    <section className="relative bg-[#0F0F0F] px-16 py-24">
      <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-12 items-start">
        {/* LEFT — HEADING + CTA */}
        <div className="col-span-4">
          <h2 className="font-sans text-[#DEDEDE] text-[32px] leading-tight uppercase mb-6">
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
        <div className="col-span-4 flex justify-center">
          <div className="relative w-[320px] h-[520px]">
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
        <div className="col-span-4 flex flex-col justify-end pt-32">
          <h3 className="text-[#DEDEDE] uppercase text-[18px] font-semibold mb-4">
            A grand prix for the mathematical mind
          </h3>

          <p className="text-[#C4C4C4] text-[14px] leading-relaxed max-w-[420px]">
            The Integral Cup is structured as a two-season championship, each
            season featuring three progressive rounds designed to test different
            aspects of mathematical excellence. Think of it as Formula 1 for
            mathematics — multiple races (tracks), increasing complexity, and a
            thrilling grand finale.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ExamIntro;
