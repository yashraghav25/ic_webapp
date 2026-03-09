import Hero from "./Hero";
import AboutUs from "./AboutUs";
import Stats from "./Stats";
import Why from "./Why";
import CompetitionTimeline from "./CompetitionTimeline";
import TestimonialsSection from "./Testimonial";
import Updates from "./Updates";

function Landing() {
  return (
    <div>
      {/*
       * Tall scroll zone for Hero + AboutUs animations.
       *
       * Height breakdown (each unit = 100vh of the scroll container):
       *   0 → 1×vh   Hero's natural height (it lives in normal flow)
       *   1 → 2×vh   Slide-up transition zone (AboutUs slides in)
       *   2 → 4×vh   Sticky pin zone (text fill animation)
       *
       * Total wrapper height = 4 × 100vh so the scroller has room.
       * AboutUs panel is position:sticky top:0 inside this wrapper,
       * which means it pins to the top of #site-scroll during zones 2-4.
       */}
      <div className="about-scroll-zone">
        {/* Hero is sticky so it stays pinned in place (z-index 1).
            AboutUs slides up on top of it (z-index 2) — Hero never moves. */}
        <div className="hero-sticky-wrapper">
          <Hero />
        </div>
        <AboutUs />
      </div>

      {/* The rest of the page scrolls normally after the 4×vh zone */}
      <Stats />
      <Why />
      <CompetitionTimeline />
      <TestimonialsSection />
      <Updates />
    </div>
  );
}

export default Landing;
