"use client";

import React, { useState } from "react";
import { User, Users, Upload, Mail, Phone, Info } from "lucide-react";
import { useRegistration } from "../../context/RegistrationContext";
import FormRow from "../FormRow";

export default function Step2Personal() {
  const { formData, updateFormData } = useRegistration();
  const [errors, setErrors] = useState<Record<string, string>>({});

  /* ---------------- validators ---------------- */

  function validateEmail(v: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  function validatePhone(v: string) {
    return /^[6-9]\d{9}$/.test(v);
  }

  /* ---------------- handlers ---------------- */

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    updateFormData({ [name]: value });
    
    // Clear error on change
    if (errors[name]) {
      setErrors(prev => {
        const newErrs = { ...prev };
        delete newErrs[name];
        return newErrs;
      });
    }
  }

  async function handlePhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      setErrors((e) => ({ ...e, photo: "Only JPG/PNG allowed" }));
      return;
    }

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      setErrors((e) => ({ ...e, photo: "Max size 2MB" }));
      return;
    }

    // Validate format (JPG/PNG only)
    const validTypes = ["image/jpeg", "image/jpg", "image/png"];
    if (!validTypes.includes(file.type.toLowerCase())) {
      setErrors((e) => ({ ...e, photo: "Only JPG and PNG images are allowed" }));
      return;
    }

    // Convert to Base64 for upload
    const reader = new FileReader();
    reader.onload = async () => {
      const base64Image = reader.result as string;

      try {
        // Upload to Cloudinary via API
        const response = await fetch("/api/upload", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ image: base64Image }),
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.error || "Failed to upload image");
        }

        // Store Cloudinary URL in form data
        updateFormData({ photo: result.url });
        setErrors((e) => {
          const newE = { ...e };
          delete newE.photo;
          return newE;
        });
      } catch (error: any) {
        console.error("Upload error:", error);
        setErrors((e) => ({
          ...e,
          photo: error.message || "Failed to upload image. Please try again.",
        }));
      }
    };

    reader.onerror = () => {
      setErrors((e) => ({ ...e, photo: "Failed to read image file" }));
    };

    reader.readAsDataURL(file);
  }

  return (
    <section className="w-full max-w-3xl space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <h2 className="text-xl font-bold mb-6">PERSONAL INFORMATION</h2>

      {/* FULL NAME */}
      <FormRow icon={User} label="FULL NAME (AS PER ID PROOF)" error={errors.fullName}>
        <input
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          placeholder=""
          className="w-full bg-transparent outline-none text-sm placeholder:text-gray-400 font-medium"
        />
      </FormRow>

      {/* GENDER */}
      <FormRow icon={Users} label="GENDER" error={errors.gender}>
        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          className="w-full bg-transparent outline-none text-sm font-medium"
        >
          <option value="">Select</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
          <option>Prefer not to say</option>
        </select>
      </FormRow>

      {/* PROFILE PHOTO */}
      <FormRow icon={Upload} label="PROFILE PHOTO UPLOAD" error={errors.photo}>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
             {formData.photo ? (
                 <div className="relative w-24 h-24 md:w-32 md:h-32 shrink-0">
                    <img 
                      src={formData.photo} 
                      alt="Preview" 
                      className="w-full h-full object-cover rounded-md border border-gray-700" 
                    />
                 </div>
             ) : (
                 <div className="text-xs text-gray-500">
                    File format JPG/PNG. Max 2 MB.
                 </div>
             )}
             
            <label className="flex items-center gap-2 cursor-pointer bg-gray-200 hover:bg-gray-300 transition px-4 py-2 rounded-sm w-full md:w-auto justify-center">
                <span className="text-xs font-bold uppercase">{formData.photo ? "Change Photo" : "Upload file"}</span>
                <Upload className="w-4 h-4" />
                <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhoto}
                    hidden
                />
            </label>
        </div>
      </FormRow>

      {/* EMAIL */}
      <FormRow
        icon={Mail}
        label="EMAIL ADDRESS (PRIMARY)"
        error={
          (formData.email && !validateEmail(formData.email))
            ? "INCORRECT EMAIL ADDRESS\nPlease enter a valid Email Address"
            : undefined
        }
      >
        <input
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full bg-transparent outline-none text-sm font-medium"
        />
      </FormRow>

      {/* PHONE */}
      <FormRow icon={Phone} label="PHONE NUMBER (+91)" error={errors.phone}>
        <input
          name="phone"
          value={formData.phone}
          onChange={(e) =>
            updateFormData({ phone: e.target.value.replace(/\D/g, "") })
          }
          maxLength={10}
          className="w-full bg-transparent outline-none text-sm font-medium"
        />
      </FormRow>

      {/* WHATSAPP */}
      <FormRow icon={Info} label="IS THIS NUMBER AVAILABLE ON WHATSAPP?">
        <div className="flex justify-end gap-0">
          {["YES", "NO"].map((v) => {
             const isYes = v === "YES";
             const isSelected = formData.whatsapp === isYes;
             return (
                <button
                key={v}
                type="button"
                onClick={() => updateFormData({ whatsapp: isYes })}
                className={`px-6 py-2 text-xs font-bold border transition-colors ${
                    isSelected
                    ? "bg-black text-white border-black"
                    : "bg-gray-200 text-gray-700 border-transparent hover:bg-gray-300"
                }`}
                >
                {v}
                </button>
             )
          })}
        </div>
      </FormRow>
    </section>
  );
}
