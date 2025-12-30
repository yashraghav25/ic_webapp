// Desktop-only NavBar, drop this into app/layout.tsx as <NavBar />
// Figma node: 1085:5307
// External-link icon is inlined as SVG for edge compatibility

import React from "react";

const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "EXAMINATION", href: "/examination" },
  { label: "TRACKS", href: "/tracks" },
  { label: "REGISTER", href: "/register", active: true },
  { label: "ABOUT US", href: "/about" },
  { label: "SPONSORS", href: "/sponsors" },
  { label: "LAST EDITION", href: "/last-edition" },
];

export default function NavBar() {
  return (
    <nav
      className="ic-navbar w-full bg-[#0F0F0F] px-6 flex items-center justify-center h-[48px] border-b border-[#111] relative select-none"
      role="navigation"
      aria-label="Main navigation"
    >
      {/* LEFT SECTION */}
      <div className="ic-nv-left absolute left-0 h-full flex items-center pl-4">
        <span className="ic-nv-coords font-sans text-[10px] text-[#c4c4c4] font-normal tracking-[-0.03em] leading-[1.35]">
          <span className="font-bold">X</span> 0012,{" "}
          <span className="font-bold">Y</span> 0014
        </span>
      </div>

      {/* CENTER SECTION */}
      <ul className="ic-nv-center flex flex-row items-center justify-center gap-8">
        {NAV_LINKS.map((item, i) =>
          item.active ? (
            <li key={item.label}>
              <div className="bg-[#DEDEDE] px-8 py-2 flex items-center justify-center">
                <a
                  href={item.href}
                  className="font-sans uppercase text-[#151618] text-[14px] font-semibold tracking-[0.02em] leading-5 focus:outline-none"
                  aria-current="page"
                  tabIndex={0}
                >
                  {item.label}
                </a>
              </div>
            </li>
          ) : (
            <li key={item.label}>
              <a
                href={item.href}
                className="font-sans uppercase text-[#dedede] text-[14px] font-semibold tracking-[0.02em] leading-5 hover:opacity-80 focus:underline focus:outline-none px-0 py-2 transition-opacity duration-150"
                tabIndex={0}
              >
                {item.label}
              </a>
            </li>
          )
        )}
      </ul>

      {/* RIGHT SECTION */}
      <div className="ic-nv-right absolute right-0 h-full flex items-center pr-4">
        <a
          href="#"
          className="inline-flex items-center justify-center text-[#7d7d7d] hover:opacity-80 transition-opacity duration-150"
          aria-label="External link"
          tabIndex={0}
        >
          {/* Inline SVG for arrow-up-right */}
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-[18px] h-[18px]"
          >
            <path
              d="M6.25 13.75L13.75 6.25M13.75 6.25H6.25M13.75 6.25V13.75"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </nav>
  );
}
