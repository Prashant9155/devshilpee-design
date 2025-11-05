import React from "react";
import Marquee from "react-fast-marquee";
import RotatingBadge from "../RotatingBadge";

/**
 * VisionSection
 * - Place partner logos in /public/home: logo.png, logo1.png, ...
 * - Main image: /public/assets/home/girl.png
 * - Rotating badge: /public/assets/home/Badge.png
 * - Install: npm i react-fast-marquee
 */
export default function VisionSection() {
  return (
    <section className="w-full bg-[#F7F3EA] text-[#2B2B2B] overflow-x-hidden">
      <div className="mx-auto max-w-7xl px-4 py-10 md:py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* LEFT SIDE */}
          <div className="flex flex-col items-start ">
            <div className="mb-6 flex items-center gap-3">
              <span className="w-10 h-[2px] md:w-14 bg-[#C7A57B]" />
              <p className="tracking-[0.18em] text-xs md:text-sm font-semibold text-[#A4865F] uppercase">
                The Designer’s Vision
              </p>
            </div>

            <h2 className="text-[2rem] sm:text-5xl/tight md:text-6xl/tight font-normal md:font-medium text-[#2F2F2F]">
              The Designer’s Vision
            </h2>

            <p className="mt-1 md:mt-6 md:max-w-xl text-[10px] md:text-lg leading-5 md:leading-7 text-[#4B4B4B] text-start">
              Architecture is not about walls, but the silence between them. I
              design spaces that evoke calm, light, and timeless connection.”
            </p>

            <p className="mt-6 text-base text-[#2F2F2F]">
              — Smriti Richa, Principal Architect
            </p>

            <div className="hidden md:visible mt-8">
              <button className="inline-flex items-center gap-2 rounded-full bg-[#1E1E1E] px-6 py-3 text-white shadow-md transition hover:shadow-lg">
                Read Her Philosophy <span aria-hidden>→</span>
              </button>
            </div>

            {/* Marquee logos */}
            <div className="hidden md:block mt-16 w-screen -ml-6 md:w-full md:ml-0 overflow-hidden">
              <Marquee gradient={false} speed={40} pauseOnHover className="z-0">
                <LogoImg src="/assets/home/logo5.png" alt="Logo 1" />
                <Spacer />
                <LogoImg src="/assets/home/logo6.png" alt="Logo 2" />
                <Spacer />
                <LogoImg src="/assets/home/logo7.png" alt="Logo 3" />
                <Spacer />
                <LogoImg src="/assets/home/logo8.png" alt="Logo 4" />
                <Spacer />
                <LogoImg src="/assets/home/logo5.png" alt="Logo 5" />
                <Spacer />
                <LogoImg src="/assets/home/logo6.png" alt="Logo 6" />
              </Marquee>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className=" relative">
            <img
              src="/assets/Union.png"
              alt="Rotating badge"
              className="md:visible hidden pointer-events-none absolute -right-28 -bottom-12 w-64"
            />
            {/* Image container */}
            <div className="relative overflow-visible rounded-3xl bg-white shadow-xl">
              <img
                src="/assets/home/girl.png"
                alt="Architect smiling at studio desk"
                className="h-[360px] w-full object-cover rounded-3xl md:h-[620px]"
              />

              {/* Reusable RotatingBadge */}
              <RotatingBadge
                src="/assets/home/Badge.png"
                className="absolute right-4 -top-8 md:-left-14 md:-top-14"
                duration={10}
              />

              {/* Bottom-right stats card overlay */}
              <div className="pointer-events-none absolute right-1 bottom-4 md:right-4">
                <div className="flex items-stretch rounded-xl bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 shadow-[0_12px_30px_rgba(0,0,0,0.12)] ring-1 ring-black/5">
                  <StatItem number="10" label="Years" />
                  <Divider />
                  <StatItem number="200+" label="Projects" />
                  <Divider />
                  <StatItem number="75" label="Partners" />
                </div>
              </div>
            </div>

            <div className="visible md:hidden mt-4 flex items-center justify-center">
              <button className="inline-flex items-center text-xs justify-center gap-2 rounded-full bg-[#1E1E1E] px-4 py-2 text-white shadow-md transition hover:shadow-lg">
                Read Her Philosophy<span aria-hidden>→</span>
              </button>
            </div>
               <div className="block md:hidden mt-16 w-screen -ml-6 md:w-full md:ml-0 overflow-hidden">
              <Marquee gradient={false} speed={40} pauseOnHover className="z-0">
                <LogoImg src="/assets/home/logo5.png" alt="Logo 1" />
                <Spacer />
                <LogoImg src="/assets/home/logo6.png" alt="Logo 2" />
                <Spacer />
                <LogoImg src="/assets/home/logo7.png" alt="Logo 3" />
                <Spacer />
                <LogoImg src="/assets/home/logo8.png" alt="Logo 4" />
                <Spacer />
                <LogoImg src="/assets/home/logo5.png" alt="Logo 5" />
                <Spacer />
                <LogoImg src="/assets/home/logo6.png" alt="Logo 6" />
              </Marquee>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --- helpers --- */

function LogoImg({ src = "", alt = "logo" }) {
  return (
    <div className="mx-6 inline-flex items-center overflow-hidden">
      <img src={src} alt={alt} className="h-8 w-auto md:h-9 object-contain" />
    </div>
  );
}

function Spacer() {
  return <span className="mx-6 inline-block" />;
}

function Divider() {
  return <div className="self-stretch w-px bg-black/45 mx-1" />;
}

function StatItem({ number, label }) {
  return (
    <div className="flex flex-col items-center justify-center px-3 py-2 text-center ">
      <div className="text-xs font-bold leading-none md:text-xl">{number}</div>
      <div className="mt-1 text-[8px] md:text-xs font-medium tracking-wide text-[#6E6E6E] uppercase">
        {label}
      </div>
    </div>
  );
}
