"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/constants/nav";
import { trackEvent } from "@/lib/analytics";

export default function MobileActionMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      {/* MOBILE ACTION BAR (Visible only on mobile) */}
      <div className="md:hidden w-full flex h-[60px] font-sans fixed bottom-0 left-0 right-0 z-[100]">
        {/* REGISTER BUTTON (Gray) */}
        <Link
          href="/registration"
          onClick={() =>
            trackEvent("navbar_click", {
              label: "Register",
              href: "/registration",
              position: "mobile_action_bar",
            })
          }
          className="flex-1 bg-[#DEDEDE] text-black flex items-center justify-center text-[16px] font-bold uppercase tracking-wide"
        >
          REGISTER
        </Link>
        
        {/* MENU BUTTON (Black) */}
        <button
          onClick={toggleMenu}
          className="flex-1 bg-[#0F0F0F] text-[#DEDEDE] flex items-center justify-center gap-3 text-[16px] font-bold uppercase tracking-wide border-l border-[#222]"
        >
          <Menu size={24} />
          MENU
        </button>
      </div>

      {/* SIDEBAR DRAWER */}
      <div
        className={`fixed inset-0 z-50 bg-black/90 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={toggleMenu} // Close on backdrop click
      >
        {/* Sidebar Content */}
        <div
          className={`absolute right-0 top-0 h-full w-[80%] max-w-[320px] bg-[#151618] border-l border-[#333] p-8 transform transition-transform duration-300 ease-out flex flex-col ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()} // Prevent closing when clicking sidebar
        >
          <div className="flex justify-end mb-10">
            <button onClick={toggleMenu} className="text-[#DEDEDE]">
              <X size={32} />
            </button>
          </div>

          <nav className="flex flex-col gap-6">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[#DEDEDE] text-[24px] font-bold uppercase tracking-wide hover:text-[#F33F3F] transition-colors"
                onClick={() => {
                  trackEvent("navbar_click", {
                    label: item.label,
                    href: item.href,
                    position: "mobile_drawer",
                  });
                  toggleMenu();
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
