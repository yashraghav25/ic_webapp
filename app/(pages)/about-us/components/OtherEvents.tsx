"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { OTHER_EVENTS } from "../constants/events";

export default function OtherEvents() {
  const [cursorLogo, setCursorLogo] = useState<string | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section className="bg-black text-white px-6 md:px-8 py-16 md:py-32 relative">
      {/* Custom Cursor */}
      {cursorLogo && (
        <div
          className="custom-cursor"
          style={{ top: pos.y, left: pos.x }}
        >
          <Image
            src={cursorLogo}
            alt="cursor logo"
            width={143}
            height={56}
            className="w-[143px] h-14 object-contain"
          />
        </div>
      )}

      {/* Heading */}
      <h2 className="text-4xl md:text-5xl font-black uppercase mb-20 font-parabolica">
        OUR OTHER <span className="text-[#FF3B30]">EVENTS/</span>
        <br />
        <span className="text-[#FF3B30]">COMPETITIONS</span>
      </h2>

      {/* Events */}
      <div className="max-w-6xl mx-auto font-switzer">
        {OTHER_EVENTS.map((event) => (
          <div
            key={event.id}
            className="event-cursor grid grid-cols-1 md:grid-cols-12 gap-8 py-12 border-t border-white/20"
            onMouseEnter={() => setCursorLogo(event.cursorLogo)}
            onMouseLeave={() => setCursorLogo(null)}
          >
            {/* Title */}
            <div className="md:col-span-3 text-lg font-semibold uppercase">
              {event.title}
            </div>

            {/* Description */}
            <div className="md:col-span-7 text-gray-300 text-sm leading-relaxed">
              {event.description}
            </div>

            {/* Link */}
            <div className="md:col-span-2 text-right">
              <Link
                href={event.link}
                className="text-[#FF3B30] uppercase text-sm font-semibold hover:underline"
              >
                Know More
              </Link>
            </div>
          </div>
        ))}

        {/* bottom border */}
        <div className="border-t border-white/20" />
      </div>
    </section>
  );
}
