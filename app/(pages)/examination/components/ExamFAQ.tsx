"use client";

import { useState } from "react";
import Image from "next/image";
import { EXAM_FAQ } from "../constants/examFAQ";

export default function ExamFAQ() {
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <section className="bg-[#0F0F0F] px-6 md:px-16 py-16 md:py-32">
      <div className="max-w-[1200px] mx-auto font-switzer">
        {/* TITLE */}
        <h2 className="text-[#F33F3F] landing-subheading mb-12">FAQ</h2>

        {/* FAQ LIST */}
        <div className="space-y-6">
          {EXAM_FAQ.map((item) => {
            const isOpen = openId === item.id;

            return (
              <div key={item.id} className="group">
                {/* QUESTION ROW */}
                <button
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full text-left flex items-center justify-between gap-6"
                >
                  <span className="text-[#DEDEDE] uppercase text-[1.25rem] font-semibold">
                    {item.question}
                  </span>

                  <Image
                    src={isOpen ? "/minus.svg" : "/add.svg"}
                    alt=""
                    width={16}
                    height={16}
                    className="shrink-0"
                  />
                </button>

                {/* ANSWER */}
                <div
                  className={`
                    overflow-hidden transition-all duration-300 ease-in-out
                    ${isOpen ? "max-h-[200px] mt-4" : "max-h-0"}
                  `}
                >
                  <p className="text-[#C4C4C4] text-[0.875rem] max-w-[720px] pb-4">
                    {item.answer.split(/(\[[^\]]+\]\(https?:\/\/[^\)]+\))/g).map((part, i) => {
                      const match = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\)]+)\)$/);
                      if (match) {
                        const [, label, url] = match;
                        return (
                          <a
                            key={i}
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#F33F3F] underline break-all hover:text-[#ff6b6b]"
                          >
                            {label}
                          </a>
                        );
                      }
                      return part;
                    })}
                  </p>
                </div>

                {/* DIVIDER (center-out animation) */}
                <div className={`relative h-[1px] bg-[#2A2A2A] overflow-hidden ${isOpen ? 'mt-0' : 'mt-4'}`}>
                  <span
                    className="
                      absolute left-1/2 top-0 h-full w-0
                      bg-[#DEDEDE]
                      transition-all duration-300 ease-out
                      group-hover:left-0
                      group-hover:w-full
                    "
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* CONTACT BOX */}
        <div className="mt-20 bg-[#1D1D21] p-8">
          {/* HEADER — spans full width */}
          <div className="flex items-center gap-3 mb-8">
            <Image src="/notification-icon.svg" alt="" width={20} height={20} />
            <h3 className="text-[#DEDEDE] uppercase text-[1.25rem] font-semibold">
              Still have a question? Contact us.
            </h3>
          </div>

          {/* BULLETS — perfectly aligned */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* LEFT BULLETS */}
            <ul className="space-y-3 text-[#C4C4C4] text-[0.875rem]">
              <li>
                <span className="text-[#F33F3F] mr-2">|</span>
                General Inquiries: <a href="mailto:info@stemvibe.org" className="hover:text-white transition-colors">info@stemvibe.org</a>
              </li>
              <li>
                <span className="text-[#F33F3F] mr-2">|</span>
                Registration Support: <a href="mailto:integralcup@stemvibe.org" className="hover:text-white transition-colors">integralcup@stemvibe.org</a>
              </li>
              {/* <li>
                <span className="text-[#F33F3F] mr-2">|</span>
                Centre Queries: [EMAIL_ADDRESS]
              </li> */}
            </ul>

            {/* RIGHT BULLETS */}
            <ul className="space-y-3 text-[#C4C4C4] text-[14px]">
              <li>
                <span className="text-[#F33F3F] mr-2">|</span>
                Phone: +91 78610 80021 (10 AM – 6 PM IST, Mon–Sat)
              </li>
              <li>
                <span className="text-[#F33F3F] mr-2">|</span>
                WhatsApp: +91 78610 80021
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
