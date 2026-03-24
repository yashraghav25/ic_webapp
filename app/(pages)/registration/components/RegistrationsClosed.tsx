"use client";

import React from "react";
import Link from "next/link";

export default function RegistrationsClosed() {
  return (
    <div className="min-h-[calc(100vh-1.25vw-60px)] md:min-h-[calc(100vh-1.25vw-48px)] flex flex-col items-center justify-center p-6 bg-[#0F0F0F] text-white">
      <div className="max-w-4xl w-full text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <h1 className="font-parabolica text-5xl md:text-8xl lg:text-9xl uppercase tracking-tighter leading-none text-center">
          REGISTRATIONS <br />
          <span className="text-red-600">ARE OVER</span>
        </h1>
        
        <div className="space-y-6">
          <p className="font-switzer text-lg md:text-2xl text-gray-400 max-w-2xl mx-auto uppercase tracking-wide">
            Season 1 registrations are now closed. <br />
            Thank you for the overwhelming response!
          </p>
          
          <div className="pt-8">
            <Link 
              href="/"
              className="inline-block px-10 py-4 bg-white text-black font-switzer font-bold uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all duration-300"
            >
              Back to Home
            </Link>
          </div>
        </div>

        <div className="pt-20 opacity-20 select-none pointer-events-none">
           <div className="font-parabolica text-[10vw] leading-none uppercase tracking-tighter text-transparent border-text stroke-white/20" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>
             INTEGRAL CUP
           </div>
        </div>
      </div>
    </div>
  );
}
