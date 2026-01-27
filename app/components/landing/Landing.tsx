import Hero from "./Hero";
import AboutUs from "./AboutUs";
import Stats from "./Stats";
import Why from "./Why";
import CompetitionTimeline from "./CompetitionTimeline";
import TestimonialsSection from "./Testimonial";
import Updates from "./Updates";
import MobileActionMenu from "../layout/MobileActionMenu";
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
      <MobileActionMenu />
    </div>
  );
}

export default Landing;
