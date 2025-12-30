import Image from "next/image";
import ExamHeader from "./ExamHeader";

function ExamHero() {
  return (
    <section className="relative bg-[#0F0F0F] px-16 pt-20 pb-16">
      {/* HEADER */}
      <div className="mb-20">
        <ExamHeader />
      </div>

      {/* HERO CONTENT */}
      <div className="max-w-[1200px]">
        {/* TITLE */}
        <h1 className="landing-heading leading-none mb-10">EXAMINATION</h1>

        {/* SUBTEXT + LINE */}
        <div className="flex items-center gap-8">
          {/* Subtext */}
          <p className="text-[#C4C4C4] text-[14px] max-w-[520px]">
            Everything you need to know about the competition including
            timeline, structure, syllabus, etc.
          </p>

          {/* Figma line image (NO extra bar) */}
          {/* Figma line — inline SVG (pixel-perfect) */}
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

export default ExamHero;
