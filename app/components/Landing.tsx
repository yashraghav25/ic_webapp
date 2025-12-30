import LandingHero from "./landing/Hero";
import AboutUs from "./landing/AboutUs";
import Stats from "./landing/Stats";
import Why from "./landing/Why";
import CompetitionTimeline from "./landing/CompetitionTimeline";
import Testimonial from "./landing/Testimonial";
import Updates from "./landing/Updates";
function Landing() {
  return (
    <div>
      <LandingHero />
      <AboutUs />
      <Stats />
      <Why />
      <CompetitionTimeline />
      <Testimonial />
      <Updates />
    </div>
  );
}

export default Landing;
