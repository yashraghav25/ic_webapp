"use client";

import { useEffect, useState } from "react";
import NavBar from "./components/layout/NavBar";
import Footer from "./components/layout/Footer";
import MobileActionMenu from "./components/layout/MobileActionMenu";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showNav, setShowNav] = useState(false);

  useEffect(() => {
    let heroHeight = 0;

    const hero = document.getElementById("hero");
    if (hero) {
      heroHeight = hero.offsetHeight;
    }

    const onScroll = () => {
      setShowNav(window.scrollY >= heroHeight - 20);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <html lang="en">
      <body className="pb-[48px]">
        {children}
        <MobileActionMenu />
        <Footer />
        <NavBar visible={showNav} />
      </body>
    </html>
  );
}
