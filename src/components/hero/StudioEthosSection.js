import React from "react";

/**
 * StudioEthosSection
 * - Left: 3 groups of images (2 + 1 + 2) with spacing
 * - Right: Text block with heading and CTA
 * - Add your own image paths in /public/assets/ethos/
 */
export default function StudioEthosSection() {
  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
        {/* Left Images */}
        <div className="flex justify-center md:justify-start md:flex-nowrap gap-2 md:gap-1 lg:gap-2">
          {/* Group 1: First two */}
          <div className="flex flex-col gap-2 md:gap-3 lg:gap-4">
            <img
              src="/assets/ethos/img1.png"
              alt="Structure 1"
            //   className="w-28 md:w-36 lg:w-40 object-cover rounded-sm shadow-md"
            />
          </div>

          {/* Group 2: Single middle */}
          <div className="flex items-center">
            <img
              src="/assets/ethos/img2.png"
              alt="Structure Center"
            //   className="w-28 md:w-36 lg:w-40 object-cover rounded-sm shadow-md"
            />
          </div>

          {/* Group 3: Last two */}
          <div className="flex flex-col gap-2 md:gap-3 lg:gap-4">
            <img
              src="/assets/ethos/img3.png"
              alt="Structure 4"
            //   className="w-28 md:w-36 lg:w-40 object-cover rounded-sm shadow-md"
            />
          </div>
        </div>

        {/* Right Text */}
        <div className="text-start md:text-left">
          <div className="flex items-center md:items-center gap-3 mb-4">
            <span className="h-[1px] w-12 bg-[#C7A57B]" />
            <p className="text-xs md:text-sm font-semibold tracking-[0.15em] text-[#A4865F] uppercase">
              Studio Ethos
            </p>
          </div>

          <p className="text-xs md:text-lg leading-relaxed text-[#3A3A3A] max-w-xl">
            Founded by Architect Smriti Richa, Devshilpee is an interdisciplinary
            studio exploring the intersection of art, architecture, and
            atmosphere. Each space reflects a narrative — one that balances
            heritage, nature, and quiet luxury. Include minimal team photo or
            workspace snippet.
          </p>

          <div className="mt-6">
            <button className="inline-flex items-center gap-2 rounded-full bg-[#1E1E1E] px-6 py-3 text-white text-sm md:text-base shadow-md transition hover:shadow-lg">
              Discover the Studio →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
