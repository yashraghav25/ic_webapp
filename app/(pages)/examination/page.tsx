"use client";
import { useState } from "react";
import ExamHero from "./components/ExamHero";
import ExamIntro from "./components/ExamIntro";
import ExamStructure from "./components/ExamStructure";
import ExamTimeline from "./components/ExamTimeline";
// import ExamCentres from "./components/ExamCentres";
// import ExamEligibility from "./components/ExamEligibility";
// import ExamJury from "./components/ExamJury";
// import ExamFAQ from "./components/ExamFAQ";
import { Season } from "./components/ExamHeader";
export default function ExaminationPage() {
    const [season, setSeason] = useState<Season>("season1");
  return (
    <>
      <ExamHero season={season} setSeason={setSeason} />
      <ExamIntro/>
      <ExamStructure/> 
      <ExamTimeline season={season} />
      {/* <ExamCentres />
      <ExamEligibility />
      <ExamJury />
      <ExamFAQ />  */}
    </>
  );
}
