/**
 * GoogleAnalytics – injects the GA4 gtag scripts into the document <head>.
 *
 * Rendered once inside the root layout (server component – no "use client"
 * directive needed).  next/script with strategy="afterInteractive" loads the
 * scripts after hydration so they never block the initial page render.
 *
 * Set your Measurement ID in .env:
 *   NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
 */

import Script from "next/script";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export default function GoogleAnalytics() {
  if (!GA_MEASUREMENT_ID) return null; // Skip in dev if env var is missing

  return (
    <>
      {/* 1. Load the gtag.js library */}
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />

      {/* 2. Initialise gtag and configure the data stream */}
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', {
            page_path: window.location.pathname,
          });
        `}
      </Script>
    </>
  );
}
