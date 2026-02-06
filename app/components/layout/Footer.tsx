"use client";

import Image from "next/image";
import Link from "next/link";

import facebookIcon from "@/public/facebook.svg";
import youtubeIcon from "@/public/youtube.svg";
import twitterIcon from "@/public/twitter.svg";
import instagramIcon from "@/public/instagram.svg";
import arrowUpIcon from "@/public/arrow-up.svg";
import dividerIcon from "@/public/footer-divider.png";
import { Linkedin } from "lucide-react";
import { FaDiscord } from "react-icons/fa";

export default function Footer() {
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
                <a href="mailto:integalcup@stemvibe.org" className="hover:text-[#F33F3F] transition-colors">
                  integalcup@stemvibe.org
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
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <Image src={arrowUpIcon} alt="" />
        </button>

        {/* LEGAL */}
        <div className="ic-footer-privacy">
          <Link href="https://docs.google.com/document/d/1RTfbjqSw8yGvp0leNeVnuoW04moZDAyunGswi1zMGfE/edit?usp=sharing" target="_blank">Privacy Policy</Link>
          <span>|</span>
          <Link href="https://docs.google.com/document/d/1mjrRR3V-JdiozB_Mec-GgQgRBwOBzkbg42ebUdk298g/edit?usp=sharing" target="_blank">Terms & Conditions</Link>
        </div>
      </div>

      {/* DECORATIVE DIVIDER */}
      <div className="ic-footer-divider" aria-hidden>
        <Image src={dividerIcon} alt="" />
      </div>
    </footer>
  );
}
