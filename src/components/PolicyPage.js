import React from "react";

/**
 * PolicyPage Component
 * 
 * Props:
 *  - title: string                // e.g., "Privacy Policy"
 *  - sections: Array<{ heading?: string, paragraphs: string[] }>
 *  - decoImg?: string             // optional decorative pattern (default union circles)
 *
 * Example usage:
 * <PolicyPage
 *   title="Privacy Policy"
 *   sections={[
 *     { paragraphs: [ "Lorem ipsum ...", "More text ..." ] },
 *     { heading: "Sub-Heading", paragraphs: [ "Lorem ipsum ...", "More text ..." ] },
 *   ]}
 * />
 */

export default function PolicyPage({
  title = "Policy Title",
  sections = [],
}) {
  return (
    
    <section className="relative w-full bg-[#EBE6E0] overflow-hidden text-[#1E1E1E] py-10 lg:py-20 ">
      {/* Decorative Circles */}
     <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-[38%] -translate-x-8 md:-translate-x-4"
      >
        <img
          src="/assets/Union.png"
          alt=""
          className="absolute top-[16rem] -right-20 w-32 md:w-44"
        />
        <img
          src="/assets/union4.png"
          alt=""
          className="absolute top-[9rem] right-24 w-40 md:w-56"
        />
   
      </div>

      <div className="relative max-w-5xl mx-auto px-6 md:px-10 py-12 md:py-20">
        {/* Title */}
        <h1 className="text-center text-2xl md:text-[30px] font-medium mb-8">
          {title}
        </h1>

        {/* Sections */}
        {sections.map((section, i) => (
          <div key={i} className="mb-12 last:mb-0">
            {section.heading && (
              <h2 className="text-center text-lg md:text-xl font-medium mt-8 mb-4">
                {section.heading}
              </h2>
            )}
            {section.paragraphs?.map((para, idx) => (
              <p
                key={idx}
                className="text-center text-[13.5px] md:text-[14px] text-[#3C3C3C] leading-7 max-w-4xl mx-auto mb-6"
              >
                {para}
              </p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
