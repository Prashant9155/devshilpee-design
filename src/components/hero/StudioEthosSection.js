import React from "react";
import { Link } from "react-router-dom";

export default function StudioEthosSection() {
  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-0 items-center">
        {/* Left Images */}
        <div className="w-full">
          <img src="/assets/ethos/img.png" alt='dev-shilpee' className="w-full md:w-4/5"/>
        </div>

        {/* Right Text */}
        <div className="text-left">
          <div className="flex items-center justify-start gap-3 mb-4">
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
            <Link to="works" className="inline-flex items-center gap-2 rounded-full bg-[#1E1E1E] px-6 py-3 text-white text-sm md:text-base shadow-md transition hover:shadow-lg">
              Discover the Studio →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
