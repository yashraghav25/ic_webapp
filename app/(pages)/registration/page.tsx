"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function RegistrationPage() {
  return (
    <div className="min-h-[calc(100vh-1.25vw-60px)] md:min-h-[calc(100vh-1.25vw-48px)] flex items-center justify-center p-6 md:p-10 bg-[#0F0F0F] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#F33F3F]/5 rounded-full blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-3xi w-full text-center relative z-10 flex flex-col items-center gap-8"
      >
        <div className="flex flex-col gap-4">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="font-parabolica text-[#F33F3F] text-[3.5rem] md:text-[6.5rem] leading-[0.9] tracking-[-0.04em] md:tracking-[-0.06em] uppercase"
          >
            Registrations <br /> <span className="text-[#DEDEDE]">Are Over</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="font-switzer text-[#C4C4C4] text-lg md:text-xl max-w-lg mx-auto leading-relaxed mt-4 font-medium"
          >
            Thank you for your overwhelming interest in Integral Cup 2026. 
            Official registrations have now concluded. Stay tuned for more updates!
          </motion.p>
        </div>

        <motion.div
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.6, duration: 0.5 }}
        >
          <Link 
            href="/"
            className="group flex items-center gap-3 bg-[#DEDEDE] px-8 py-4 text-[#151618] text-sm font-bold uppercase tracking-widest hover:bg-white transition-all duration-300 active:scale-95"
          >
            Back to Home
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 20 20" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className="group-hover:translate-x-1 transition-transform"
            >
              <path 
                d="M6.25 13.75L13.75 6.25M13.75 6.25H6.25M13.75 6.25V13.75" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
            </svg>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
