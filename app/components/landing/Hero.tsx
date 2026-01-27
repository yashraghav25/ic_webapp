"use client";

import React from "react";

function Hero() {
  return (
    <section
    id="hero" 
    className="min-h-screen w-full flex flex-col justify-between p-6 md:p-10 relative overflow-hidden z-0">
      <video
        autoPlay
        loop
        muted
        playsInline
        src="/hero-bg-video.mp4"
        className="absolute top-0 left-0 w-full h-full object-cover -z-20"
        onError={(e) => console.error("Video load error:", e)}
      />
      <div className="absolute inset-0 bg-black/40 -z-10" />

      <h1 className="landing-heading text-white outline-text">Integral Cup</h1>

      <div className="w-full md:w-1/2 flex flex-col gap-4 text-white">
        <div className="landing-subheading">
          India's Premier Mathematics Grand Prix
        </div>
        <p className="font-switzer">
          Experience the ultimate mathematics competition across India's top
          institutions. Two seasons, eight diverse tracks, and one extraordinary
          journey to mathematical excellence
        </p>
      </div>
    </section>
  );
}

export default Hero;
