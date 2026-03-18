import Link from "next/link";

export default function ExamCTA() {
  return (
    <section className="px-6 md:px-16 py-8 bg-[#0F0F0F] border-b border-[#222] font-switzer">
      <div className="max-w-[1400px] mx-auto">
        <div className="bg-[#151618] border border-[#2A2A2A] rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          {/* Subtle red glow effect */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#F33F3F]/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          
          <div className="flex items-center gap-5 z-10 w-full md:w-auto">
            <div className="w-12 h-12 rounded-full bg-[#F33F3F]/10 flex items-center justify-center shrink-0 border border-[#F33F3F]/20">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F33F3F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
            </div>
            <div>
              <h3 className="text-white text-lg md:text-xl font-semibold">
                Integral Cup 2026 — Track & Center Preference Change Request
              </h3>
              <p className="text-[#A1A1A1] text-sm mt-1">
                Need to update your preferences? Submit a request before the deadline.
              </p>
            </div>
          </div>

          <Link
            href="https://forms.gle/B66SHZc5ASWFGtEi6"
            target="_blank"
            rel="noopener noreferrer"
            className="z-10 shrink-0 w-full md:w-auto bg-[#F33F3F] hover:bg-[#D63636] text-white px-8 py-3.5 rounded-sm font-semibold text-sm transition-all flex items-center justify-center gap-2"
          >
            Fill Request Form
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
