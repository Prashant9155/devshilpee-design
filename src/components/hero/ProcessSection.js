import React from "react";

/**
 * ProcessSection
 * - Exact layout like screenshot
 * - TailwindCSS required
 * - Replace /assets/process/room.jpg with your image
 */
export default function ProcessSection() {
  const steps = [
    {
      k: "STEP 01",
      title: "Planning",
      body:
        "We start by understanding your needs and preferences, then create detailed design concepts and mood boards to visualize your ideal space.",
    },
    {
      k: "STEP 02",
      title: "Estimating",
      body:
        "Our team presents the design proposal, incorporating your feedback to refine and perfect the plan, ensuring it meets your expectations.",
    },
    {
      k: "STEP 03",
      title: "Building",
      body:
        "We manage the execution of the design with meticulous attention to detail, coordinating all aspects to ensure a flawless transformation. Finally, we unveil your beautifully crafted space.",
    },
  ];

  return (
    <section className="w-full bg-[#F6F1E9]">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-14 md:py-20">
        <div className="flex md:flex-row flex-col justify-end gap-10  items-end">
          {/* LEFT: Heading + Steps */}
          <div className="md:w-3/5 w-full">
            {/* Eyebrow */}
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-14 bg-[#C7A57B]" />
              <p className="text-xs font-semibold tracking-[0.18em] text-[#9F8563] uppercase">
                Our Process
              </p>
            </div>

            {/* Big Heading */}
            <h2 className="text-[28px] text-start leading-tight sm:text-[36px] md:text-[48px] lg:text-[52px] text-[#1B1B1B]">
              We provide the <em className="italic font-normal">best solutions </em>
               for your dream home
            </h2>

            {/* Steps */}
            <div className="mt-10 text-start space-y-8 md:space-y-10 max-w-2xl">
              {steps.map((s, i) => (
                <div key={s.k}>
                  <p className="text-[11px] tracking-[0.18em] text-[#7A7A7A] font-semibold uppercase mb-2">
                    {s.k}
                  </p>
                  <h3 className="text-2xl md:text-[28px] leading-tight text-[#1B1B1B] mb-3">
                    {s.title}
                  </h3>
                  <p className="text-[#5B5B5B]">
                    {s.body}
                  </p>
                  {/* Divider */}
                  {i < steps.length && (
                    <div className="mt-6 h-px w-full bg-black/15" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Image card with soft shadow + circles */}
          <div className="relative w-full md:w-2/5">
            {/* Subtle circles behind the card */}
            <div className="hidden  pointer-events-none absolute -bottom-12 left-6 md:flex gap-8 opacity-90">
              <span className="h-28 w-28 rounded-full bg-[#EBE6E0] " />
              <span className="h-28 w-28 rounded-full bg-[#EBE6E0]" />
            </div>

            {/* Card */}
            <div className="relative rounded-md bg-white overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.15)] ring-1 ring-black/5">
              <img
                src="/assets/home/process.png"
                alt="Living room"
                className="w-full h-[280px] md:h-[560px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
