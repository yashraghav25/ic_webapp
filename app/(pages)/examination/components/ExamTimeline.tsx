"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { EXAM_TIMELINE } from "../constants/examTimeline";

type Props = {
  season: "season1" | "season2";
};

export default function ExamTimeline({ season }: Props) {
  const data = EXAM_TIMELINE[season];
  const rounds = data.rounds;
  const zoneRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = document.getElementById("site-scroll");
    if (!scroller || !zoneRef.current) return;

    let isTicking = false;

    const onScroll = () => {
      // Only apply scroll animation logic on desktop
      const isDesktop = window.matchMedia("(min-width: 768px)").matches;
      if (!isDesktop) return;

      if (!isTicking) {
        requestAnimationFrame(() => {
          if (!zoneRef.current) return;
          const rect = zoneRef.current.getBoundingClientRect();
          const viewportHeight = window.innerHeight;

          // Track scroll inside the 300vh wrapper
          // Starts when top hits 0, ends at bottom - viewportHeight
          let scrollRaw = -rect.top;
          let totalScroll = rect.height - viewportHeight;
          
          let p = scrollRaw / totalScroll;
          p = Math.max(0, Math.min(1, p));

          // 3 items -> indices 0, 1, 2
          const virtIndex = p * (rounds.length - 1);

          rounds.forEach((_, i) => {
            const node = document.getElementById(`timeline-round-${season}-${i}`);
            if (!node) return;

            const distance = virtIndex - i;
            
            // Move item up as we scroll
            // 80vh step distance keeps them slightly packed but completely offscreen when faded
            const translateY = -distance * (viewportHeight * 0.8);

            // Opacity fades out if |distance| > 0
            const opacity = Math.max(0, 1 - Math.abs(distance) * 1.5);

            node.style.transform = `translateY(${translateY}px)`;
            node.style.opacity = opacity.toString();
            // Prevent clicks on invisible layers stacking above
            node.style.pointerEvents = opacity > 0.1 ? "auto" : "none";
          });

          // Line shrinking logic:
          // Base height is 100vh (extends off bottom naturally).
          // We want it to shrink to exactly 168px (the docking node center) 
          // WHEN the final node (index 2) is settling into place (virtIndex > 1.0 -> 2.0). 
          // p = 0 to 0.5 (node 1 -> node 2)
          // p = 0.5 to 1.0 (node 2 -> node 3)
          if (lineRef.current) {
            if (p <= 0.6) {
               // Keep line fully extended downward
               lineRef.current.style.height = '100vh';
            } else {
               // Calculate shrink from 100% viewport down to 168px
               // As p goes 0.6 -> 1.0, progress goes 0 -> 1
               const shrinkProgress = (p - 0.6) / 0.4;
               
               // Start at viewport height, end at 168
               const currentH = viewportHeight - (shrinkProgress * (viewportHeight - 168));
               lineRef.current.style.height = `${currentH}px`;
            }
          }

          isTicking = false;
        });
        isTicking = true;
      }
    };

    scroller.addEventListener("scroll", onScroll, { passive: true });
    
    // Initial paint calculation
    setTimeout(onScroll, 50);

    return () => scroller.removeEventListener("scroll", onScroll);
  }, [season, rounds.length]);

  return (
    <section className="bg-[#0F0F0F] relative w-full">
      {/* 300vh scroll space allows ~100vh scroll duration per box transition on desktop */}
      <div ref={zoneRef} className="h-auto md:h-[300vh] w-full">
        {/* Sticky Viewport on Desktop, normal flow on mobile */}
        <div className="relative md:sticky top-0 h-auto md:h-dvh w-full flex md:items-center overflow-hidden">
          {/* Max-width container wrapping layout grid */}
          <div className="max-w-[1400px] mx-auto w-full h-full flex flex-col md:grid md:grid-cols-12 gap-6 md:gap-16 px-6 md:px-16 pt-12 pb-24 md:py-0">
            
            {/* LEFT — TITLE (Static) */}
            <div className="col-span-1 md:col-span-5 flex flex-col justify-start z-10 md:pt-32">
              <h2 className="landing-subheading mb-4">
                <span className="text-[#F33F3F]">Rounds </span>
                {data.title}
              </h2>
              <p className="text-[#C4C4C4] text-[0.875rem] max-w-[360px] font-switzer">
                {data.description}
              </p>
            </div>

            {/* RIGHT — TIMELINE WINDOW (Animated on Desktop) */}
            <div className="col-span-1 md:col-span-7 relative flex-1 w-full mt-12 md:mt-0">
               
               {/* Vertical red line
                   Starts extremely high (off-screen top) and drops down.
                   The nodes dock at top-[128px] on desktop. 
                   We want the line to end precisely at the marker's center.
                   Marker center is at: 128px (top pos) + 34px (pt) + 6px (half icon) = 168px.
                   So a top-0 container with h-[168px] makes the line drop and terminate correctly.
               */}
               <div ref={lineRef} className="absolute left-[36px] md:left-[80px] top-[40px] bottom-[40px] md:top-0 md:bottom-auto md:h-screen w-[24px] flex justify-center pointer-events-none max-md:h-auto!">
                 <div className="w-[2px] h-full bg-[#F33F3F]" />
               </div>

               {/* The Round Cards */}
               <div className="flex flex-col gap-16 md:block">
                 {rounds.map((round, i) => (
                   <div 
                     key={round.id}
                     id={`timeline-round-${season}-${i}`}
                     className="relative md:absolute md:inset-x-0 md:top-[128px] w-full md:transition-opacity md:duration-75 max-md:opacity-100! max-md:transform-none! max-md:pointer-events-auto!"
                     // Starting hidden except first item (handles pre-hydration correctly on desktop)
                     style={{ opacity: i === 0 ? 1 : 0, transform: `translateY(${i === 0 ? 0 : 100}vh)` }}
                   >
                      {/* No translate-y offsets needed since we're fixed to top-[128px] instead of top-1/2 */}
                      <div className="flex w-full font-switzer">
                          
                          {/* LEFT — ROUND LABEL */}
                          <div className="w-[36px] md:w-[80px] flex justify-end pr-2 md:pr-3 pt-[29px]">
                            <span className="text-[#F33F3F] uppercase text-[0.875rem] font-semibold text-right leading-tight">
                              {round.label}
                            </span>
                          </div>

                          {/* CENTER — MARKER */}
                          <div className="relative w-[24px] flex flex-col items-center pt-[34px]">
                             <Image
                               src="/red-rectangle.png"
                               alt=""
                               width={12}
                               height={12}
                               className="relative z-10"
                             />
                          </div>

                          {/* RIGHT — CARD */}
                          <div className="flex-1 bg-[#1D1D21] p-6 ml-4 md:ml-8 max-h-[60vh] overflow-y-auto custom-scrollbar shadow-xl">
                             <h3 className="text-[#DEDEDE] uppercase text-[1.25rem] md:text-[1.5rem] font-semibold mb-3">
                               {round.title}
                             </h3>
                             
                             {/* Divider */}
                             <div className="w-full h-[2px] bg-[#333] mb-3" />
                             
                             <p className="text-[#F33F3F] uppercase text-[0.875rem] md:text-[1rem] mb-3">
                               {round.date}
                             </p>
                             
                             {/* Divider */}
                             <div className="w-full h-[2px] bg-[#333] mb-4" />
                             
                             <ul className="space-y-2 text-[#C4C4C4] text-[0.875rem] font-semibold mb-4 uppercase leading-relaxed">
                               {round.points.map((p, j) => (
                                 <li key={j}><span className="text-[#F33F3F] mr-2">|</span>{p}</li>
                               ))}
                             </ul>
                             
                             {round.subPoints && (
                               <ul className="ml-4 mb-4 text-[#C4C4C4] text-[0.875rem] space-y-2">
                                 {round.subPoints.map((sp, j) => (
                                   <li key={j}>• {sp}</li>
                                 ))}
                               </ul>
                             )}
                             
                             <p className="text-[#C4C4C4] text-[0.875rem] mb-3 leading-relaxed">
                               <strong className="text-[#DEDEDE]">What to Expect — </strong>
                               {round.whatToExpect}
                             </p>
                             
                             <p className="text-[#C4C4C4] text-[0.875rem]">
                               <strong className="text-[#DEDEDE]">Medium — </strong>
                               {round.medium}
                             </p>
                             
                             
                             {round.rulesLink && (
                               <div className="mt-6">
                                 <a 
                                   href={round.rulesLink} 
                                   target="_blank" 
                                   rel="noopener noreferrer"
                                   className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F33F3F]/10 text-[#F33F3F] border border-[#F33F3F]/30 hover:bg-[#F33F3F] hover:text-white transition-all duration-300 font-semibold text-[0.875rem] uppercase tracking-wider group"
                                 >
                                   <svg className="w-4 h-4 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                   </svg>
                                   Download Rules
                                 </a>
                               </div>
                             )}
                          </div>
                      </div>
                   </div>
                 ))}
               </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
