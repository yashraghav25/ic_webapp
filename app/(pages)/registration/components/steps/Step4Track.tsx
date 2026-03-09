"use client";

import { useRegistration } from "../../context/RegistrationContext";
import { TRACKS } from "../../constants/tracks";

export default function Step4Track() {
    const { formData, updateFormData } = useRegistration();
    const isActive = (value?: string) => Boolean(value);

  const handleChange = (name: string, value: string) => {
    updateFormData({ [name]: value as any });
  };

  // Helper to filter out selected tracks
  const getAvailableTracks = (except: string[]) => {
    return TRACKS.filter(t => !except.includes(t));
  };

  return (
    <section className="w-full max-w-3xl space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <h2 className="text-xl font-bold mb-6">TRACK SELECTION</h2>

      {/* INFO MESSAGE */}
      <div className="p-4 bg-gray-100/50 border border-gray-200 rounded text-sm text-gray-600 mb-6">
         Please select your tracks in order of preference.
      </div>

       {/* Track 1 */}
      <div className="space-y-4">
          <div className="flex items-center gap-4">
              <div className="w-6 h-6 bg-black text-white flex items-center justify-center text-xs font-bold">1</div>
              <p className="text-xs text-gray-500 uppercase font-bold">CHOSE FIRST TRACK (YOUR STRONGEST)</p>
          </div>
          <select 
             className="w-full p-3 bg-gray-100 border-none outline-none font-bold text-sm"
             value={formData.track1}
             onChange={(e) => handleChange("track1", e.target.value)}
          >
              <option value="">Select Track</option>
              {TRACKS.map(t => (
                  <option key={t} value={t} disabled={formData.track2 === t || formData.track3 === t}>{t}</option>
              ))}
          </select>
          <div
            className={`h-px w-full transition-colors ${
              isActive(formData.track1) ? "bg-black" : "bg-gray-300"
            }`}
          />
      </div>

       {/* Track 2 */}
       <div className="space-y-4 pt-4">
          <div className="flex items-center gap-4">
              <div className="w-6 h-6 bg-black text-white flex items-center justify-center text-xs font-bold">2</div>
              <p className="text-xs text-gray-500 uppercase font-bold">CHOSE SECOND TRACK (SECONDARY)</p>
          </div>
          <select 
             className="w-full p-3 bg-gray-100 border-none outline-none font-bold text-sm"
             value={formData.track2}
             onChange={(e) => handleChange("track2", e.target.value)}
          >
              <option value="">Select Track</option>
              {TRACKS.map(t => (
                  <option key={t} value={t} disabled={formData.track1 === t || formData.track3 === t}>{t}</option>
              ))}
          </select>
          <div
            className={`h-px w-full transition-colors ${
              isActive(formData.track2) ? "bg-black" : "bg-gray-300"
            }`}
          />
      </div>

      {/* Track 3 */}
      <div className="space-y-4 pt-4">
          <div className="flex items-center gap-4">
              <div className="w-6 h-6 bg-black text-white flex items-center justify-center text-xs font-bold">3</div>
              <p className="text-xs text-gray-500 uppercase font-bold">CHOSE THIRD TRACK</p>
          </div>
          <select 
             className="w-full p-3 bg-gray-100 border-none outline-none font-bold text-sm"
             value={formData.track3}
             onChange={(e) => handleChange("track3", e.target.value)}
          >
              <option value="">Select Track</option>
              {TRACKS.map(t => (
                  <option key={t} value={t} disabled={formData.track1 === t || formData.track2 === t}>{t}</option>
              ))}
          </select>
          <div
            className={`h-px w-full transition-colors ${
              isActive(formData.track3) ? "bg-black" : "bg-gray-300"
            }`}
          />
      </div>

    </section>
  );
}
