import React from "react";

/**
 * EditorialSection
 * - Matches the screenshot: centered heading, subheading, and prose blocks.
 * - Soft off-white background, subtle circular ornaments on the left.
 *
 * Props:
 *  - heading?: string
 *  - subheading?: string
 *  - paragraphs?: string[]         // each item renders as a centered paragraph block
 *  - decoImg?: string              // decorative circles image (e.g. /assets/union2.png)
 */
export default function EditorialSection({
  heading = "Heading",
  subheading = "Sub-Heading",
  paragraphs = [
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It has survived not only five centuries, but also the leap into electronic typesetting",
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It has survived not only five centuries, but also the leap into electronic typesetting Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It has survived not only five centuries, but also the leap into electronic typesetting",
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It has survived not only five centuries, but also the leap into electronic typesetting",
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It has survived not only five centuries, but also the leap into electronic typesetting Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It has survived not only five centuries, but also the leap into electronic typesetting",
  ],
}) {
  return (
    <section className="relative w-full bg-[#F6F1E9] text-[#1E1E1E] overflow-hidden">
      {/* Left-side decorative circles (subtle, behind content) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-[38%] -translate-x-8 md:-translate-x-4"
      >
        <img
          src="/assets/union1.png"
          alt=""
          className="absolute top-[30rem] left-0 w-40 md:w-52"
        />
        <img
          src="/assets/union4.png"
          alt=""
          className="absolute top-[24rem] left-52 w-40 md:w-56"
        />
   
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 py-10 sm:py-14 md:py-20">
        {/* Heading */}
        {heading && (
          <h2 className="text-center text-xl sm:text-2xl md:text-[26px] font-medium tracking-wide">
            {heading}
          </h2>
        )}

        {/* First paragraph (tight to heading) */}
        {paragraphs?.[0] && (
          <p className="mt-5 text-center text-[13px] sm:text-[14px] leading-7 text-[#3C3C3C]  mx-auto">
            {paragraphs[0]}
          </p>
        )}

        {/* Mid paragraph block (before subheading) */}
        {paragraphs?.[1] && (
          <p className="mt-6 text-center text-[13px] sm:text-[14px] leading-7 text-[#3C3C3C] mx-auto">
            {paragraphs[1]}
          </p>
        )}

        {/* Sub-Heading */}
        {subheading && (
          <h3 className="mt-10 md:mt-14 text-center text-lg sm:text-xl md:text-2xl font-medium">
            {subheading}
          </h3>
        )}

        {/* Small single-line under subheading */}
        {paragraphs?.[2] && (
          <p className="mt-3 text-center text-[12.5px] sm:text-[13.5px] leading-7 text-[#555] mx-auto">
            {paragraphs[2]}
          </p>
        )}

        {/* Remaining blocks */}
        {paragraphs?.slice(3).map((para, i) => (
          <p
            key={i}
            className="mt-6 text-center text-[13px] sm:text-[14px] leading-7 text-[#3C3C3C] mx-auto"
          >
            {para}
          </p>
        ))}

        {/* Footer note (optional look) */}
        <p className="mt-10 md:mt-14 text-center text-[12.5px] sm:text-[13px] text-[#6A6A6A]">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry.
        </p>
      </div>
    </section>
  );
}
