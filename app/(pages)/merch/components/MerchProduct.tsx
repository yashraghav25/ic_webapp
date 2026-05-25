"use client";

import { useState } from "react";
import Image from "next/image";

const IMAGES = [
  { id: "back", src: "/merch/back-merch.svg", alt: "Integral Cup Merch Back" },
  { id: "front", src: "/merch/front-merch.svg", alt: "Integral Cup Merch Front" },
];

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

export default function MerchProduct() {
  const [activeImage, setActiveImage] = useState(IMAGES[0]);

  return (
    <section className="px-6 md:px-16 py-12 md:py-24 max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 lg:gap-16">
      
      {/* THUMBNAILS (Desktop: Left, Mobile: Middle) */}
      <div className="order-2 lg:order-1 flex flex-row lg:flex-col gap-4 overflow-x-auto lg:overflow-visible">
        {IMAGES.map((img) => (
          <button
            key={img.id}
            onClick={() => setActiveImage(img)}
            className={`relative w-20 h-24 md:w-24 md:h-28 shrink-0 border transition-colors ${
              activeImage.id === img.id
                ? "border-gray-300"
                : "border-[#333] hover:border-gray-500"
            } bg-[#1D1D21]`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-contain p-2"
            />
          </button>
        ))}
      </div>

      {/* ACTIVE IMAGE MAIN DISPLAY (Desktop: Center, Mobile: Top) */}
      <div className="order-1 lg:order-2 flex-1 relative aspect-square md:aspect-auto md:min-h-[600px] border border-[#333] bg-[#0A0A0C]">
        <Image
          src={activeImage.src}
          alt={activeImage.alt}
          fill
          className="object-contain p-8 md:p-16"
        />
      </div>

      {/* PRODUCT DETAILS (Desktop: Right, Mobile: Bottom) */}
      <div className="order-3 lg:order-3 w-full lg:w-[400px] flex flex-col gap-10">
        
        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-black uppercase font-parabolica leading-none">
          INTEGRAL CUP
          <br />
          OFFICIAL MERCH
        </h2>

        {/* Divider */}
        <div className="h-[1px] w-full bg-[#333]" />

        {/* Sizes */}
        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-semibold text-gray-300 tracking-wide uppercase">
            AVAILABLE SIZES
          </h3>
          <div className="flex flex-wrap gap-3">
            {SIZES.map((size) => (
              <div
                key={size}
                className="border border-[#444] px-4 py-2 text-sm font-medium text-white cursor-not-allowed opacity-80"
              >
                {size}
              </div>
            ))}
          </div>
        </div>

        {/* Highlights */}
        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-semibold text-gray-300 tracking-wide uppercase">
            KEY HIGHLIGHTS
          </h3>
          <div className="grid grid-cols-2 gap-y-6 gap-x-4 text-sm">
            <div className="flex flex-col gap-1">
              <span className="text-gray-400">Design</span>
              <span className="font-bold text-white uppercase">SOLID</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-gray-400">Fit</span>
              <span className="font-bold text-white uppercase">OVERSIZED FIT</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-gray-400">Neck</span>
              <span className="font-bold text-white uppercase">ROUND</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-gray-400">Sleeve style</span>
              <span className="font-bold text-white uppercase">HALF SLEEVE</span>
            </div>
          </div>
        </div>

        {/* Buy Now Button */}
        <a
          href="https://thedopaminestore.in/collections/integral-cup-2026"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 w-full bg-white text-black text-center py-4 text-sm md:text-base font-semibold hover:bg-gray-200 transition-colors"
        >
          Buy Now
        </a>

      </div>
    </section>
  );
}
