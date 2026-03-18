"use client";
import { useState } from "react";
import ExamHeader, { Season } from "./components/ExamHeader";
import ExamHero from "./components/ExamHero";
import ExamIntro from "./components/ExamIntro";
import ExamStructure from "./components/ExamStructure";
import ExamTimeline from "./components/ExamTimeline";
import ExamCentres from "./components/ExamCentres";
import ExamEligibility from "./components/ExamEligibility";
import ExamJury from "./components/ExamJury";
import ExamFAQ from "./components/ExamFAQ";
import ExamCTA from "./components/ExamCTA";
export default function ExaminationPage() {
    const [season, setSeason] = useState<Season>("season1");
  return (
    <>
      <ExamHeader season={season} setSeason={setSeason} />
      <ExamHero />
      <ExamCTA />
      <div id="about">
        <ExamIntro />
      </div>
      <div id="structure">
        <ExamStructure />
      </div>
      <div id="timeline">
        <ExamTimeline season={season} />
      </div>
      <div id="centres">
        <ExamCentres />
      </div>
      <div id="eligibility">
        <ExamEligibility />
      </div>
      {/* <ExamJury /> */}
      <div id="faqs">
        <ExamFAQ />
      </div> 
    </>
  );
}
