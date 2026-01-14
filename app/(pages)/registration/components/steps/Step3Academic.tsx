"use client";

import React from "react";
import { GraduationCap, BookOpen, Calendar, Award, Book, Hash } from "lucide-react";
import { useRegistration } from "../../context/RegistrationContext";
import FormRow from "../FormRow";
import { MAJORS } from "../../constants/tracks";

export default function Step3Academic() {
  const { formData, updateFormData } = useRegistration();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    updateFormData({ [e.target.name]: e.target.value });
  };

  return (
    <section className="max-w-3xl space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <h2 className="text-xl font-bold mb-6">ACADEMIC INFORMATION</h2>

      {/* INSTITUTE */}
      <FormRow icon={GraduationCap} label="CURRENT INSTITUTE NAME">
        <input
            name="institute"
            value={formData.institute}
            onChange={handleChange}
            placeholder="Search or Type Institute Name"
            className="w-full bg-transparent outline-none text-sm placeholder:text-gray-400 font-medium"
        />
      </FormRow>

      {/* DEGREE */}
      <FormRow icon={BookOpen} label="DEGREE PROGRAM">
        <select
          name="degree"
          value={formData.degree}
          onChange={handleChange}
          className="w-full bg-transparent outline-none text-sm font-medium"
        >
          <option value="">Select Degree</option>
          <option>B.Tech / B.E.</option>
          <option>B.Sc / B.S.</option>
          <option>M.Tech / M.E.</option>
          <option>M.Sc / M.S.</option>
          <option>PhD</option>
          <option>Dual Degree</option>
          <option>Other</option>
        </select>
      </FormRow>

      {/* BRANCH */}
      <FormRow icon={Book} label="BRANCH/MAJOR/SPECIALIZATION">
         <select
          name="branch"
          value={formData.branch}
          onChange={handleChange}
          className="w-full bg-transparent outline-none text-sm font-medium"
        >
          <option value="">Select Branch</option>
          {MAJORS.map(m => <option key={m}>{m}</option>)}
        </select>
      </FormRow>

      {/* YEAR OF STUDY */}
      <FormRow icon={Calendar} label="CURRENT YEAR OF STUDY">
        <select
          name="yearOfStudy"
          value={formData.yearOfStudy}
          onChange={handleChange}
          className="w-full bg-transparent outline-none text-sm font-medium"
        >
          <option value="">Select Year</option>
          <option>1st Year</option>
          <option>2nd Year</option>
          <option>3rd Year</option>
          <option>4th Year</option>
          <option>5th Year</option>
        </select>
      </FormRow>

      {/* GRADUATION YEAR */}
      <FormRow icon={Calendar} label="EXPECTED GRADUATION YEAR">
        <select
          name="gradYear"
          value={formData.gradYear}
          onChange={handleChange}
          className="w-full bg-transparent outline-none text-sm font-medium"
        >
          <option value="">Select Year</option>
          {Array.from({ length: 6 }, (_, i) => 2025 + i).map(y => (
            <option key={y}>{y}</option>
          ))}
        </select>
      </FormRow>

       {/* CPI */}
       <FormRow icon={Award} label="CURRENT CPI/CGPA/PERCENTAGE">
        <input
            name="cpi"
            value={formData.cpi}
            onChange={handleChange}
            placeholder="e.g. 9.5 or 85%"
            className="w-full bg-transparent outline-none text-sm placeholder:text-gray-400 font-medium"
        />
      </FormRow>

      {/* ROLL NUMBER */}
      <FormRow icon={Hash} label="COLLEGE ROLL NUMBER/STUDENT ID">
        <input
            name="rollNumber"
            value={formData.rollNumber}
            onChange={handleChange}
            className="w-full bg-transparent outline-none text-sm font-medium"
        />
      </FormRow>

    </section>
  );
}
