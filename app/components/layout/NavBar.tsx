"use client";

import { NAV_LINKS } from "@/constants/nav";
import { trackEvent } from "@/lib/analytics";

type NavBarProps = {
  visible: boolean;
};

export default function NavBar({ visible }: NavBarProps) {
  return (
    <nav
      className={`
        font-switzer
        hidden md:flex
        fixed bottom-0 left-0 right-0 z-50
        h-[48px]
        bg-[#0F0F0F]
        border-t border-[#111]
        items-center justify-center
        transition-transform duration-300 ease-out
        ${visible ? "translate-y-0" : "translate-y-full"}
      `}
      role="navigation"
      aria-label="Main navigation"
    >
      {/* LEFT */}
      <div className="absolute left-4 text-[10px] text-[#c4c4c4] tracking-tight">
        <span className="font-bold">X</span> 0012,{" "}
        <span className="font-bold">Y</span> 0014
      </div>

      {/* CENTER */}
      {/* CENTER */}
      <div className="flex w-full items-center justify-center gap-8 px-16">
        {/* Left Links */}
        <ul className="flex flex-1 justify-end gap-8">
          {NAV_LINKS.slice(0, 3).map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                onClick={() =>
                  trackEvent("navbar_click", {
                    label: item.label,
                    href: item.href,
                    position: "left",
                  })
                }
                className="text-[#DEDEDE] text-[14px] font-semibold uppercase hover:opacity-80"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Center Button (Register) */}
        <div className="flex-none">
          <a
            href={NAV_LINKS[3].href}
            onClick={() =>
              trackEvent("navbar_click", {
                label: NAV_LINKS[3].label,
                href: NAV_LINKS[3].href,
                position: "center",
              })
            }
            className="bg-[#DEDEDE] px-8 py-2 text-[#151618] text-[14px] font-semibold uppercase"
          >
            {NAV_LINKS[3].label}
          </a>
        </div>

        {/* Right Links */}
        <ul className="flex flex-1 justify-start gap-8">
          {NAV_LINKS.slice(4).map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                onClick={() =>
                  trackEvent("navbar_click", {
                    label: item.label,
                    href: item.href,
                    position: "right",
                  })
                }
                className="text-[#DEDEDE] text-[14px] font-semibold uppercase hover:opacity-80"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* RIGHT */}
      <div className="absolute right-4 text-[#7d7d7d]">
        <svg
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6.25 13.75L13.75 6.25M13.75 6.25H6.25M13.75 6.25V13.75"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </nav>
  );
}
