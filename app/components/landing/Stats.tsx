"use client";

import { useEffect, useRef } from "react";

// Easing: ease-out cubic — fast start, smooth stop (matches ReactBits style)
function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

interface CountUpProps {
  to: number;
  duration?: number; // ms
  prefix?: string;
  suffix?: string;
  separator?: boolean; // add thousands commas
  className?: string;
}

function CountUp({
  to,
  duration = 1800,
  prefix = "",
  suffix = "",
  separator = false,
  className = "",
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    function fmt(n: number) {
      const rounded = Math.round(n);
      if (separator) {
        return prefix + rounded.toLocaleString("en-IN") + suffix;
      }
      return prefix + rounded + suffix;
    }

    // Initialise with 0
    el.textContent = fmt(0);

    function runCount() {
      if (started.current) return;
      started.current = true;

      const start = performance.now();

      function tick(now: number) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const value = easeOutCubic(progress) * to;
        el!.textContent = fmt(value);

        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el!.textContent = fmt(to);
        }
      }

      requestAnimationFrame(tick);
    }

    // Trigger when the number enters the viewport (scroll container aware)
    const scroller = document.getElementById("site-scroll");
    const root = scroller ?? null;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          runCount();
          observer.disconnect();
        }
      },
      { root, threshold: 0.3 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [to, duration, prefix, suffix, separator]);

  return <span ref={ref} className={className} />;
}

function Stats() {
  return (
    <section className="min-h-screen w-full bg-[#151618] flex flex-col justify-center px-6 md:px-16 gap-12 md:gap-20 py-20 md:py-0">

      {/* ROW 1 */}
      <div className="flex flex-col md:flex-row items-end md:items-baseline w-full">
        <div className="h-px bg-[#7D7D7D] w-full md:w-[467px] translate-y-[0.1em] text-right" />
        <div className="flex flex-col md:flex-row items-end md:items-baseline gap-2 md:gap-6 md:ml-10 w-full md:w-[520px]">
          <p className="landing-stats-number whitespace-nowrap">
            <CountUp to={10000} suffix="+" separator duration={1800} />
          </p>
          <p className="landing-stats-label text-right md:text-left">Participants</p>
        </div>
      </div>

      {/* ROW 2 */}
      <div className="flex flex-col md:flex-row items-end md:items-baseline w-full">
        <div className="h-px bg-[#7D7D7D] w-full md:w-[786px] translate-y-[0.1em]" />
        <div className="flex flex-col md:flex-row items-end md:items-baseline gap-2 md:gap-6 md:ml-10 w-full md:w-[520px]">
          <p className="landing-stats-number whitespace-nowrap">
            <CountUp to={25} duration={1400} />
          </p>
          <p className="landing-stats-label text-right md:text-left">Premier Centers</p>
        </div>
      </div>

      {/* ROW 3 */}
      <div className="flex flex-col md:flex-row items-end md:items-baseline w-full">
        <div className="h-px bg-[#7D7D7D] w-full md:w-[865px] translate-y-[0.1em]" />
        <div className="flex flex-col md:flex-row items-end md:items-baseline gap-2 md:gap-6 md:ml-10 w-full md:w-[520px]">
          <p className="landing-stats-number whitespace-nowrap">
            <CountUp to={8} duration={1000} />
          </p>
          <p className="landing-stats-label text-right md:text-left">Mathematical Tracks</p>
        </div>
      </div>

      {/* ROW 4 — "1 CRORE" — count up to 1, then append " CRORE" */}
      <div className="flex flex-col md:flex-row items-end md:items-baseline w-full">
        <div className="h-px bg-[#7D7D7D] w-full md:w-[456px] translate-y-[0.1em]" />
        <div className="flex flex-col md:flex-row items-end md:items-baseline gap-2 md:gap-6 md:ml-10 w-full md:w-[520px]">
          <p className="landing-stats-number whitespace-nowrap text-right md:text-left">
            <CountUp to={1} suffix=" CRORE" duration={800} />
          </p>
          <p className="landing-stats-label whitespace-nowrap text-right md:text-left">Prize Pool</p>
        </div>
      </div>

    </section>
  );
}

export default Stats;
