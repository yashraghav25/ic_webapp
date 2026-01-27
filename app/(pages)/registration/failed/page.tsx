"use client";

import React, { Suspense } from "react";
import { useRouter } from "next/navigation";
import { Home, AlertCircle } from "lucide-react";

function FailedPageContent() {
  const router = useRouter();

  const handleBackToHome = () => {
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center p-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 border border-black shadow-lg">
        {/* Icon */}
        <div className="flex justify-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
            <AlertCircle className="w-10 h-10 text-red-600" />
          </div>
        </div>

        {/* Main Heading */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-black uppercase tracking-tight text-red-600">
            REGISTRATION FAILED
          </h1>
          <p className="text-gray-600">
            Something went wrong while processing your registration. Please try again later or contact support.
          </p>
        </div>

        {/* Action Button */}
        <div className="flex justify-center">
          <button
            onClick={handleBackToHome}
            className="flex items-center justify-center gap-3 px-8 py-4 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors w-full"
          >
            <Home className="w-4 h-4" />
            BACK TO HOMEPAGE
          </button>
        </div>
      </div>
    </div>
  );
}

export default function FailedPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg font-bold">Loading...</div>
        </div>
      </div>
    }>
      <FailedPageContent />
    </Suspense>
  );
}
