import LandingHero from "./landing/Hero";
import AboutUs from "./landing/AboutUs";
import Stats from "./landing/Stats";
import Why from "./landing/Why";
import CompetitionTimeline from "./landing/CompetitionTimeline";
import Testimonial from "./landing/Testimonial";
function Landing() {
  return (
    <div>
      <LandingHero />
      <AboutUs />
      <Stats />
      <Why />
      <CompetitionTimeline />
      <Testimonial />
    </div>
  );
}

export default Landing;
