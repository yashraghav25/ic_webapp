"use client";

import { useEffect, useRef, useState } from "react";
import TeamCard from "./TeamCard";
import {
  CORE_TEAM,
  HEADS,
  CONTRIBUTORS,
  DEVELOPER,
  DESIGNERS,
} from "../constants/team";

export default function TeamSection() {
  const [activeTitle, setActiveTitle] = useState("Team");
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const scroller = document.getElementById("site-scroll") || window;
    
    let frameId: number;
    const handleScroll = () => {
      frameId = requestAnimationFrame(() => {
        const windowHeight = window.innerHeight;
        const triggerPoint = windowHeight * 0.95;
        
        let newTitle = "Team"; // default
        // Loop backwards to find the last (bottom-most) active section that passed the line
        for (let i = sectionRefs.current.length - 1; i >= 0; i--) {
          const el = sectionRefs.current[i];
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= triggerPoint) {
              newTitle = el.getAttribute("data-title") || "Team";
              break;
            }
          }
        }
        
        setActiveTitle(newTitle);
      });
    };

    scroller.addEventListener("scroll", handleScroll, { passive: true });
    // Run once on mount to set initial state
    handleScroll();
    
    return () => {
      scroller.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section className="bg-black text-white relative w-full">
      {/* STICKY BACKGROUND TEXT */}
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center z-0 pointer-events-none px-4">
        <h2 className="text-center landing-heading uppercase font-parabolica select-none leading-[0.9]">
          Meet the <br /> 
          <span className="text-[#FF3B30] transition-colors duration-500">{activeTitle}</span>
        </h2>
      </div>

      {/* FOREGROUND CARDS */}
      <div className="relative z-10 font-switzer px-6 md:px-16" style={{ marginTop: "-100vh" }}>
        
        {/* Empty space to show "Meet the Team" initially purely */}
        <div 
          ref={(el) => { sectionRefs.current[0] = el }}
          data-title="Team"
          className="h-screen w-full flex items-end justify-center pb-20 opacity-0 md:opacity-100" 
        >
           {/* Invisible ghost div to establish initial spacing */}
        </div>

        {/* LEADERS */}
        <div 
          ref={(el) => { sectionRefs.current[1] = el }}
          data-title="Leaders"
          className="max-w-6xl mx-auto pb-[40vh]"
        >
          {/* Top 3 Leaders */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CORE_TEAM.slice(0, 3).map((member) => (
              <TeamCard key={member.name} {...member} />
            ))}
          </div>
          {/* Bottom 2 Centered */}
          <div className="flex flex-col md:flex-row justify-center gap-8 mt-8">
            {CORE_TEAM.slice(3).map((member) => (
              <div key={member.name} className="w-full md:w-[calc(33.333%-1.33rem)]">
                <TeamCard {...member} />
              </div>
            ))}
          </div>
        </div>

        {/* ACADEMIC COMMITTEE */}
        <div 
          ref={(el) => { sectionRefs.current[2] = el }}
          data-title="Academic Committee"
          className="max-w-6xl mx-auto pb-[40vh]"
        >
          {/* Centered Taraash */}
          <div className="flex justify-center mb-16">
            {HEADS.map((member) => (
              <div key={member.name} className="w-full md:w-[calc(33.333%-1.33rem)]">
                <TeamCard {...member} />
              </div>
            ))}
          </div>
          
          {/* Rest of Contributors */}
          <div className="grid grid-cols-2 lg:grid-cols-7 gap-4">
            {CONTRIBUTORS.map((member) => (
              <TeamCard key={member.name} {...member} />
            ))}
          </div>
        </div>

        {/* DESIGNERS */}
        <div 
          ref={(el) => { sectionRefs.current[3] = el }}
          data-title="Designers"
          className="max-w-6xl mx-auto pb-[40vh]"
        >
          {/* Top 3 Designers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {DESIGNERS.slice(0, 3).map((member) => (
              <TeamCard key={member.name} {...member} />
            ))}
          </div>
          {/* Bottom 2 Centered */}
          <div className="flex flex-col md:flex-row justify-center gap-8 mt-8">
            {DESIGNERS.slice(3).map((member) => (
              <div key={member.name} className="w-full md:w-[calc(33.333%-1.33rem)]">
                <TeamCard {...member} />
              </div>
            ))}
          </div>
        </div>

        {/* DEVELOPERS */}
        <div 
          ref={(el) => { sectionRefs.current[4] = el }}
          data-title="Developer"
          className="max-w-6xl mx-auto pb-[20vh]"
        >
          <div className="flex justify-center">
            {DEVELOPER.map((member) => (
              <div key={member.name} className="w-full md:w-[calc(33.333%-1.33rem)]">
                <TeamCard {...member} />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
