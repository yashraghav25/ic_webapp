"use client";

import Image from "next/image";
import Link from "next/link";

import facebookIcon from "@/public/facebook.svg";
import youtubeIcon from "@/public/youtube.svg";
import twitterIcon from "@/public/twitter.svg";
import instagramIcon from "@/public/instagram.svg";
import arrowUpIcon from "@/public/arrow-up.svg";
import dividerIcon from "@/public/footer-divider.png";
import { Linkedin, Mail } from "lucide-react";
import { FaDiscord } from "react-icons/fa";
import { useState } from "react";
import MarkdownModal from "../ui/MarkdownModal";

export default function Footer() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalContent, setModalContent] = useState("");

  const handleOpenModal = async (type: "privacy" | "terms") => {
    try {
      const fileName = type === "privacy" ? "Privacy Policy.md" : "Terms & Conditions.md";
      const title = type === "privacy" ? "Privacy Policy" : "Terms & Conditions";
      
      const response = await fetch(`/footer/${fileName}`);
      if (!response.ok) throw new Error("Failed to load document");
      
      const text = await response.text();
      setModalTitle(title);
      setModalContent(text);
      setModalOpen(true);
    } catch (error) {
      console.error("Error loading markdown:", error);
    }
  };

  return (
    <footer className="ic-footer" role="contentinfo">
      {/* MAIN FOOTER */}
      <div className="ic-footer-main">
        {/* BRAND */}
        <section className="ic-footer-about">
          <h2 className="ic-footer-title">Integral Cup</h2>
          <p className="ic-footer-desc">
            India&apos;s Premier Mathematics Competition by STEMvibe
          </p>

          {/* SOCIALS */}
          <div className="ic-footer-socials">
            {/* <a href="#" aria-label="Facebook">
              <Image src={facebookIcon} alt="" />
            </a> */}
            <a href="https://m.youtube.com/@STEMvibeFoundation" target="_blank" aria-label="YouTube">
              <Image src={youtubeIcon} alt="" />
            </a>
            {/* <a href="#" aria-label="Twitter">
              <Image src={twitterIcon} alt="" />
            </a> */}
            <a href="https://www.instagram.com/theintegralcup?utm_source=qr&igsh=MTkzOGFrc2V5NGRzYw==" aria-label="Instagram" target="_blank">
              <Image src={instagramIcon} alt="" />
            </a>
            <a href="https://www.linkedin.com/company/theintegralcup/" aria-label="LinkedIn" target="_blank">
              <Linkedin className="w-6 h-6 text-red-500 " />
            </a>
            <a href="https://discord.gg/Vnvm4QAsHD" aria-label="Discord" target="_blank">
              <FaDiscord className="w-6 h-6 text-red-500" />
            </a>
          </div>

          {/* PARTNER CTA */}
          <div className="ic-footer-partner">
            <p className="ic-footer-partner-text">Want to partner with us? Reach out at</p>
            <a href="mailto:partnerships@stemvibe.org" className="ic-footer-partner-link" aria-label="Partner with us">
              <Mail className="ic-footer-partner-icon" aria-hidden="true" />
              <span>partnerships@stemvibe.org</span>
            </a>
          </div>
        </section>

        {/* LINKS */}
        <nav className="ic-footer-links" aria-label="Footer navigation">
          {/* QUICK LINKS */}
          <div className="ic-footer-col">
            <h3 className="ic-footer-col-title">Quick Links</h3>
            <div className="ic-footer-link-grid">
              <div>
                <Link href="/examination">Examination</Link>
                <Link href="/tracks">Tracks</Link>
                <Link href="/about-us">About Us</Link>
              </div>
              <div>
                <Link href="/sponsors">Sponsors</Link>
                <Link href="/last-edition">Last Edition</Link>
                <Link href="/registration">Register</Link>
              </div>
            </div>
          </div>

          {/* CONTACT */}
          <div className="ic-footer-col">
            <h3 className="ic-footer-col-title">Contact Us</h3>
            <address className="ic-footer-contact-info">
              <p>
                <a href="mailto:integralcup@stemvibe.org" className="hover:text-[#F33F3F] transition-colors">
                  integralcup@stemvibe.org
                </a>
              </p>
              <p>+91 78610 80021</p>
              <p>Support Hours: 9 AM – 6 PM</p>
            </address>
          </div>
        </nav>
      </div>

      {/* FOOTER BAR */}
      <div className="ic-footer-bar">
        <span className="ic-footer-copyright">
          © Integral Cup 2026. All Rights Reserved.
        </span>

        {/* BACK TO TOP */}
        <button
          className="ic-footer-topbtn"
          aria-label="Back to top"
          onClick={() => {
            const container = document.getElementById('site-scroll');
            if (container) container.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <Image src={arrowUpIcon} alt="" />
        </button>

        {/* LEGAL */}
        <div className="ic-footer-privacy">
          <button 
            onClick={() => handleOpenModal("privacy")}
            className="hover:underline bg-transparent border-none cursor-pointer text-[#dedede] font-semibold font-switzer text-[14px]"
          >
            Privacy Policy
          </button>
          <span>|</span>
          <button 
            onClick={() => handleOpenModal("terms")}
            className="hover:underline bg-transparent border-none cursor-pointer text-[#dedede] font-semibold font-switzer text-[14px]"
          >
            Terms & Conditions
          </button>
        </div>
      </div>

      <MarkdownModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        title={modalTitle} 
        markdownContent={modalContent} 
      />

      {/* DECORATIVE DIVIDER */}
      <div className="ic-footer-divider" aria-hidden>
        <Image src={dividerIcon} alt="" />
      </div>
    </footer>
  );
}
