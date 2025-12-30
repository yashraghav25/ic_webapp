import LandingHero from "./landing/Hero";
import AboutUs from "./landing/AboutUs";
import Stats from "./landing/Stats";
import Why from "./landing/Why";
import CompetitionTimeline from "./landing/CompetitionTimeline";
function Landing() {
  return (
    <div>
      <LandingHero />
      <AboutUs />
      <Stats />
      <Why />
      <CompetitionTimeline />
    </div>
  );
}

export default Landing;
