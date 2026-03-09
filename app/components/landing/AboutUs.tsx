"use client";

import { useEffect, useRef } from "react";

// The text split into two segments:
// Segment 1 – lights up immediately when phase begins
// Segment 2 – words that fill progressively via scroll
const SEGMENT_1 = "The Integral Cup isn't just a";
const SEGMENT_2_WORDS = [
  "competition",
  "—",
  "it's",
  "a",
  "proving",
  "ground",
  "for",
  "mathematical",
  "brilliance.",
  "From",
  "Integration",
  "&",
  "Analysis",
  "to",
  "AI",
  "&",
  "Computational",
  "Mathematics,",
  "we",
  "offer",
  "eight",
  "distinct",
  "battlegrounds",
  "where",
  "theory",
  "meets",
  "ambition.",
];

const DIM = "#7D7D7D";
const LIT = "#DEDEDE";

function AboutUs() {
  // Refs for DOM nodes we animate imperatively (no re-renders = no jank)
  const panelRef = useRef<HTMLDivElement>(null);
  const seg1Ref = useRef<HTMLSpanElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const scroller = document.getElementById("site-scroll");
    if (!scroller) return;

    // Cache a live measurement of the scroller's visible height
    const getViewH = () => scroller.clientHeight;

    let rafId: number;

    function onScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    }

    function update() {
      const panel = panelRef.current;
      const seg1 = seg1Ref.current;
      if (!panel) return;

      const scrollTop = scroller!.scrollTop;
      const viewH = getViewH();

      // ── PHASE BOUNDARIES (matching Landing.tsx scroll zones) ──────────────
      // Zone 0: 0 → heroH           → Hero visible, no AboutUs yet
      // Zone 1: heroH → 2*heroH     → Slide-up transition (AboutUs slides in)
      // Zone 2: 2*heroH → 4*heroH   → Sticky pin + text fill
      // After 4*heroH               → About pin releases, normal scroll resumes

      // Hero takes ~viewH of natural scroll height, then we give an extra viewH
      // for the slide transition, then 2*viewH for text fill
      const heroZoneEnd = viewH;        // end of Hero's own scroll space
      const slideEnd = 2 * viewH;       // AboutUs fully covering viewport
      const textFillEnd = 4 * viewH;    // all text lit up

      // ── SLIDE-UP ANIMATION ────────────────────────────────────────────────
      // As scrollTop goes from heroZoneEnd → slideEnd,
      // translateY goes 100% → 0%
      if (scrollTop < heroZoneEnd) {
        // Hero zone – panel is off-screen below
        panel.style.transform = "translateY(100%)";
        panel.style.opacity = "1";
      } else if (scrollTop < slideEnd) {
        const slideProgress = (scrollTop - heroZoneEnd) / (slideEnd - heroZoneEnd);
        const ty = (1 - slideProgress) * 100;
        panel.style.transform = `translateY(${ty}%)`;
        panel.style.opacity = "1";
        // Keep text dim during slide
        if (seg1) seg1.style.color = DIM;
        wordRefs.current.forEach((el) => {
          if (el) el.style.color = DIM;
        });
      } else if (scrollTop < textFillEnd) {
        // Fully covering viewport
        panel.style.transform = "translateY(0%)";

        // Segment 1 lights up immediately on reaching full cover
        if (seg1) seg1.style.color = LIT;

        // Text fill progress: 0 → 1 over [slideEnd, textFillEnd]
        const fillProgress = (scrollTop - slideEnd) / (textFillEnd - slideEnd);
        const totalWords = SEGMENT_2_WORDS.length;

        wordRefs.current.forEach((el, i) => {
          if (!el) return;
          // Each word lights up when fillProgress passes its threshold
          const threshold = i / totalWords;
          el.style.color = fillProgress >= threshold ? LIT : DIM;
        });
      } else {
        // Pin fully released – panel stationary at translateY(0), text all lit
        panel.style.transform = "translateY(0%)";
        if (seg1) seg1.style.color = LIT;
        wordRefs.current.forEach((el) => {
          if (el) el.style.color = LIT;
        });
      }
    }

    scroller.addEventListener("scroll", onScroll, { passive: true });

    // ── SCROLL LOCK ────────────────────────────────────────────────────────────
    // During the fill phase, we fully take over wheel scrolling so trackpad
    // inertia cannot blow past textFillEnd before all words are lit.
    // Once scrollTop >= textFillEnd the condition is false and normal scroll
    // resumes — no extra clamping needed (and no rAF timing issues).
    function onWheel(e: WheelEvent) {
      const viewH = getViewH();
      const slideEnd = 2 * viewH;
      const textFillEnd = 4 * viewH;
      const scrollTop = scroller!.scrollTop;

      if (scrollTop >= slideEnd && scrollTop < textFillEnd) {
        // Full takeover — prevent all inertia from overshooting
        e.preventDefault();
        const next = Math.min(scrollTop + e.deltaY, textFillEnd);
        scroller!.scrollTop = Math.max(next, slideEnd);
      }
      // scrollTop >= textFillEnd → do nothing, browser handles scroll normally
    }

    scroller.addEventListener("wheel", onWheel, { passive: false });

    // Run once on mount so initial state is correct
    update();

    return () => {
      scroller.removeEventListener("scroll", onScroll);
      scroller.removeEventListener("wheel", onWheel);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    /*
     * The sticky panel fills the scroll container's viewport exactly.
     * It is positioned sticky (top: 0) inside a tall parent div created
     * in Landing.tsx. The transform handles the slide-in over the Hero.
     */
    <div
      ref={panelRef}
      className="about-sticky-panel"
      style={{ transform: "translateY(100%)" }}
    >
      <p className="landing-aboutus-text" style={{ color: DIM }}>
        {/* Segment 1 — entire phrase lights at once */}
        <span ref={seg1Ref} style={{ color: DIM }}>
          {SEGMENT_1}
        </span>{" "}

        {/* Segment 2 — word-by-word fill */}
        {SEGMENT_2_WORDS.map((word, i) => (
          <span
            key={i}
            ref={(el) => { wordRefs.current[i] = el; }}
            style={{ color: DIM }}
          >
            {word}
            {i < SEGMENT_2_WORDS.length - 1 ? " " : ""}
          </span>
        ))}
      </p>
    </div>
  );
}

export default AboutUs;
