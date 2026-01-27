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
      <Hero />
      <AboutUs />
      <Stats />
      <Why />
      <CompetitionTimeline />
      <TestimonialsSection />
      <Updates />
    </div>
  );
}

export default Landing;
