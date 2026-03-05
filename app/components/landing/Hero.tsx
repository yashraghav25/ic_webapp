"use client";

import Image from "next/image";

function Hero() {
  return (
    <section
    id="hero" 
    className="w-full flex flex-col justify-between p-6 md:p-10 relative overflow-hidden z-0"
    style={{ minHeight: "calc(100vh - 1.25vw - 60px)" }}>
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

      <div className="flex flex-col gap-4">
        <h1 className="landing-heading text-white outline-text text-center">Integral Cup</h1>
        <div className="flex items-center gap-2 justify-center w-full">
             <span className="text-white text-xs md:text-sm tracking-widest font-medium font-switzer">POWERED BY</span>
             <div className="relative h-6 w-24 md:h-8 md:w-32">
                 <Image 
                   src="/optiver-logo.png" 
                   alt="Optiver Logo" 
                   fill
                   className="object-contain" // Use object-contain to keep aspect ratio
                 />
             </div>
        </div>
      </div>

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

