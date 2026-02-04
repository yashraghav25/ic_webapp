"use client";

import React, { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Download, Home } from "lucide-react";

function SuccessPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = React.useState<string>("");
  const [photoUrl, setPhotoUrl] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    // Prevent direct access - redirect if no registration ID
    const registrationId = searchParams.get("id");
    
    if (!registrationId) {
      router.push("/");
      return;
    }

    // Fetch registration data
    async function fetchRegistration() {
      try {
        const response = await fetch(`/api/registration/get?id=${registrationId}`);
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.error || "Failed to fetch registration");
        }

        if (result.data) {
          setEmail(result.data.email || "");
          setPhotoUrl(result.data.photo || null);
        }
      } catch (err: any) {
        console.error("Error fetching registration:", err);
        setError(err.message || "Failed to load registration data");
        // Redirect to home on error
        setTimeout(() => {
          router.push("/");
        }, 2000);
      } finally {
        setLoading(false);
      }
    }

    fetchRegistration();
  }, [searchParams, router]);

  const handleDownloadForm = () => {
    // TODO: Implement download functionality for registration form
    // This could be a PDF download or redirect to a form view
    console.log("Download registration form");
  };

  const handleBackToHome = () => {
    router.push("/");
  };

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg font-bold">Loading...</div>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center p-8">
        <div className="text-center">
          <div className="text-lg font-bold text-red-600 mb-2">{error}</div>
          <div className="text-sm text-gray-600">Redirecting to homepage...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center p-8">
      <div className="max-w-2xl w-full space-y-12">
        {/* Confetti Graphic / Profile Photo */}
        <div className="flex justify-center">
          {photoUrl ? (
            <div className="w-32 h-32 rounded-lg overflow-hidden border-4 border-black shadow-lg">
              <img
                src={photoUrl}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-32 h-32 bg-black relative">
              {/* Confetti-like dashes radiating outward */}
              <div className="absolute inset-0 flex items-center justify-center">
                {Array.from({ length: 20 }).map((_, i) => {
                  const angle = (i * 360) / 20;
                  const radius = 60;
                  const x = Math.cos((angle * Math.PI) / 180) * radius;
                  const y = Math.sin((angle * Math.PI) / 180) * radius;
                  return (
                    <div
                      key={i}
                      className="absolute w-1 h-4 bg-black"
                      style={{
                        transform: `translate(${x}px, ${y}px) rotate(${angle}deg)`,
                        transformOrigin: "center",
                      }}
                    />
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Main Heading */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-black">
            SUCCESSFULLY REGISTERED FOR
          </h1>
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-red-600">
            SEASON 1
          </h2>
        </div>

        {/* Next Steps Box */}
        <div className="bg-white border border-black p-8 space-y-6">
          {/* Title */}
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-red-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">+</span>
            </div>
            <h3 className="text-lg font-black uppercase tracking-wide text-black">
              YOU'RE IN.
            </h3>
          </div>

          {/* List Items */}
          <div className="space-y-4 pl-2">
            <div className="flex gap-4">
              <div className="w-1 bg-red-600 shrink-0" />
              <p className="text-sm text-gray-800">
                All the updates will be shared on your email address:{" "}
                {email ? (
                  <span className="text-red-600 font-bold">{email}</span>
                ) : (
                  <span className="text-gray-400">Loading...</span>
                )}
              </p>
            </div>

            <div className="flex gap-4">
              <div className="w-1 bg-red-600 shrink-0" />
              <p className="text-sm text-gray-800">Your tracks are locked - priorities set <br />Weighted scoring begins Round 1</p>
            </div>

            <div className="flex gap-4">
              <div className="w-1 bg-red-600 shrink-0" />
              <p className="text-sm text-gray-800">
                Test center confirmation <br />Students outside registered centers: confirmed in 5-6 days via email
              </p>
            </div>

            <div className="flex gap-4">
              <div className="w-1 bg-red-600 shrink-0" />
              <p className="text-sm text-gray-800">
                Join the community <br />Discord: <span className="text-red-600 font-bold">https://discord.gg/Vnvm4QAsHD</span> - connect with participants, ask questions, stay sharp
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {/* <button
            onClick={handleDownloadForm}
            className="flex items-center justify-center gap-3 px-8 py-4 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors"
          >
            <Download className="w-4 h-4" />
            REGISTRATION FORM
          </button> */}

          <button
            onClick={handleBackToHome}
            className="flex items-center justify-center gap-3 px-8 py-4 bg-white border border-black text-black text-xs font-bold uppercase tracking-widest hover:bg-gray-50 transition-colors"
          >
            <Home className="w-4 h-4" />
            BACK TO HOMEPAGE
          </button>
        </div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg font-bold">Loading...</div>
        </div>
      </div>
    }>
      <SuccessPageContent />
    </Suspense>
  );
}
