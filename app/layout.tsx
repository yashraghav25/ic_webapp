import NavBar from "./components/layout/NavBar";
import Footer from "./components/layout/Footer";
import MobileActionMenu from "./components/layout/MobileActionMenu";
import GoogleAnalytics from "./components/GoogleAnalytics";
import "./globals.css";

import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.theintegralcup.in"),
  title: "Integral Cup 2026",
  description: "Integral Cup 2026 is India's premier mathematics competition designed to challenge and inspire the brightest young minds across the nation. Join us for an unparalleled mathematical journey.",
  openGraph: {
    title: "Integral Cup 2026",
    description: "Integral Cup 2026 is India's premier mathematics competition designed to challenge and inspire the brightest young minds across the nation. Join us for an unparalleled mathematical journey.",
    images: [
      {
        url: "https://www.theintegralcup.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "Integral Cup 2026",
      },
    ],
  },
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
      <GoogleAnalytics />
      <body className="overflow-hidden">
        {/* Site frame overlays */}
        <div className="site-frame-top" aria-hidden="true" />
        <div className="site-frame-left" aria-hidden="true" />
        <div className="site-frame-right" aria-hidden="true" />

        {/* Scrollable content area */}
        <div className="site-scroll-container" id="site-scroll">
          {/* Content wrapper — white side borders stop here, footer is outside */}
          <div className="site-content-frame">{children}</div>
          <Footer />
        </div>

        <MobileActionMenu />
        <NavBar visible={true} />
      </body>
    </html>
  );
}
