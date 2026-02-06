import NavBar from "./components/layout/NavBar";
import Footer from "./components/layout/Footer";
import MobileActionMenu from "./components/layout/MobileActionMenu";
import "./globals.css";

import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Integral Cup 2026",
  description: "India's Premier Mathematics Competition",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="pb-[60px] md:pb-[48px] overflow-x-hidden">
        {children}
        <MobileActionMenu />
        <Footer />
        <NavBar visible={true} />
      </body>
    </html>
  );
}
