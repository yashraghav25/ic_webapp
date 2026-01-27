"use client";

import Image from "next/image";

type Props = {
  track: any;
  isOpen: boolean;
  onToggle: () => void;
};

export default function TrackAccordionItem({
  track,
  isOpen,
  onToggle,
}: Props) {
  return (
    <div className="bg-[#111] overflow-hidden">
      {/* HEADER */}
      <button
        onClick={onToggle}
        className="w-full flex justify-between items-center text-left"
      >
        <div
          className="flex-1 px-8 py-6"
          style={{
            backgroundImage: `url(${track.bgImage})`,
            backgroundSize: "cover",
            backgroundPosition: "right",
          }}
        >
          <div className="text-[#C4C4C4] text-[0.875rem] uppercase mb-1">
            {track.trackNumber}
          </div>

          <h3 className="text-[#DEDEDE] uppercase text-[1.5rem] font-semibold mb-2">
            {track.title}
          </h3>

          <p className="text-[#C4C4C4] text-[0.875rem] max-w-[720px]">
            {track.description}
          </p>
        </div>

        <div className="pr-6">
          <svg
            className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
            width="18"
            height="18"
            viewBox="0 0 20 20"
          >
            <path
              d="M6 8l4 4 4-4"
              stroke="#DEDEDE"
              strokeWidth="1.5"
              fill="none"
            />
          </svg>
        </div>
      </button>

      {/* DROPDOWN CONTENT */}
      {isOpen && (
        <div className="bg-[#1D1D21] px-8 py-10 space-y-10">
          {/* IDEAL FOR */}
          <div>
            <h4 className="uppercase text-[#DEDEDE] text-[1.25rem] font-semibold mb-2">
              Ideal For
            </h4>
            <p className="text-[#C4C4C4] text-[0.875rem] max-w-[900px]">
              {track.idealFor}
            </p>
          </div>

          {/* TOPICS */}
          <div>
            <h4 className="uppercase text-[#DEDEDE] text-[1.25rem] font-semibold mb-4">
              Topics Covered
            </h4>
            <div className="flex flex-wrap gap-3">
              {track.topics.map((topic: string) => (
                <span
                  key={topic}
                  className="border border-[#2A2A2A] px-4 py-2 text-[0.875rem] uppercase text-[#C4C4C4]"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          {/* SAMPLE PAPERS */}
          <div>
            {/* <h4 className="uppercase text-[#DEDEDE] text-[1.25rem] font-semibold mb-4">
              Sample Paper
            </h4> */}

            <div className="grid grid-cols-2 gap-6">
              {/* {track.samplePapers.map((paper: any) => (
                <a
                  key={paper.file}
                  href={paper.file}
                  download
                  className="border border-[#2A2A2A] p-4 flex justify-between items-center hover:border-[#F33F3F] transition"
                >
                  <div className="flex items-center gap-3">
                    <Image src="/pdf-icon.svg" alt="" width={16} height={16} />
                    <span className="text-[#C4C4C4] text-[0.875rem]">
                      {paper.title}
                    </span>
                  </div>

                  <Image
                    src="/download-icon.svg"
                    alt=""
                    width={16}
                    height={16}
                  />
                </a>
              ))} */}
            </div>
          </div>

          {/* RESOURCES */}
          <div>
            <h4 className="uppercase text-[#DEDEDE] text-[1.25rem] font-semibold mb-3">
              Resources
            </h4>

            <ol className="list-decimal ml-5 space-y-2 text-[#C4C4C4] text-[0.875rem] max-w-[900px]">
              {track.resources.map((res: string, i: number) => (
                <li key={i}>{res}</li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}
