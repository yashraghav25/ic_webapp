"use client";

import React, { useState } from "react";
import { GraduationCap, BookOpen, Calendar, Award, Book, Hash, FileText, Upload } from "lucide-react";
import { useRegistration } from "../../context/RegistrationContext";
import FormRow from "../FormRow";
import { MAJORS } from "../../constants/tracks";

export default function Step3Academic() {
  const { formData, updateFormData } = useRegistration();
  const [uploading, setUploading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    updateFormData({ [e.target.name]: e.target.value });
  };

  const handleResume = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Only PDF files are allowed");
      return;
    }

    // Vercel serverless functions have a 4.5MB payload limit
    if (file.size > 4 * 1024 * 1024) {
      alert("File size must be less than 4MB");
      return;
    }

    setUploading(true);

    // Convert to Base64
    const reader = new FileReader();
    reader.onload = async () => {
      const base64File = reader.result as string;

      try {
        const response = await fetch("/api/upload-resume", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ file: base64File }),
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.error || "Failed to upload resume");
        }

        updateFormData({ resume: result.url });
      } catch (error: any) {
        console.error("Upload error:", error);
        alert(error.message || "Failed to upload resume");
      } finally {
        setUploading(false);
      }
    };

    reader.onerror = () => {
        alert("Failed to read file");
        setUploading(false);
    };

    reader.readAsDataURL(file);
  };

  return (
    <section className="w-full max-w-3xl space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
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

      {/* RESUME UPLOAD */}
      <FormRow icon={FileText} label="RESUME UPLOAD (PDF) — OPTIONAL">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            {formData.resume ? (
                <div className="flex items-center gap-2">
                    <FileText className="w-8 h-8 text-red-500" />
                    <div className="flex flex-col">
                        <span className="text-sm font-bold text-green-600">Resume Uploaded</span>
                        <a href={formData.resume} target="_blank" rel="noopener noreferrer" className="text-xs text-gray-400 hover:text-white underline">
                            View PDF
                        </a>
                    </div>
                </div>
            ) : (
                <div className="text-xs text-gray-500">
                   Format PDF. Max 4 MB.
                </div>
            )}
            
            <label className={`flex items-center gap-2 cursor-pointer bg-gray-200 hover:bg-gray-300 transition px-4 py-2 rounded-sm w-full md:w-auto justify-center ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                <span className="text-xs font-bold uppercase">{formData.resume ? (uploading ? "Uploading..." : "Change Resume") : (uploading ? "Uploading..." : "Upload PDF")}</span>
                <Upload className="w-4 h-4" />
                <input
                    type="file"
                    accept="application/pdf"
                    onChange={handleResume}
                    hidden
                    disabled={uploading}
                />
            </label>
        </div>
      </FormRow>

    </section>
  );
}
