"use client";
import { useState } from "react";
import ExamHero from "./components/ExamHero";
import ExamIntro from "./components/ExamIntro";
import ExamStructure from "./components/ExamStructure";
import ExamTimeline from "./components/ExamTimeline";
import ExamCentres from "./components/ExamCentres";
import ExamEligibility from "./components/ExamEligibility";
import ExamJury from "./components/ExamJury";
import ExamFAQ from "./components/ExamFAQ";
import { Season } from "./components/ExamHeader";
export default function ExaminationPage() {
    const [season, setSeason] = useState<Season>("season1");
  return (
    <>
      <ExamHero season={season} setSeason={setSeason} />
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
