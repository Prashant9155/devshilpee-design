import React from "react";
import Marquee from "react-fast-marquee";

/**
 * ServicesMarquee
 * Reusable scrolling label-icon marquee
 * Props:
 *  - items: Array<{ icon: string; label: string }>
 *  - speed?: number (default 40)
 *  - pauseOnHover?: boolean (default true)
 * 
 */

export default function ServicesMarquee({ items = [], speed = 50, pauseOnHover = true }) {
  return (
    <div className="w-screen relative left-1/2 -translate-x-1/2 py-4 md:py-6">
      <Marquee gradient={false} speed={speed} pauseOnHover={pauseOnHover}>
        {items.map((m, idx) => (
          <div key={idx} className="mx-0 inline-flex">
            {/* LABEL segment (black pill, right edge squared to attach) */}
            <div className="bg-black text-white px-4 md:px-12 h-10 md:h-11 inline-flex items-center rounded-full">
              <span className="text-sm md:text-base font-medium whitespace-nowrap">
                {m.label}
              </span>
            </div>
            {/* ICON segment (black circle, directly attached, no gap) */}
            <div className="bg-black h-10 w-10 md:h-11 md:w-11 grid place-items-center rounded-full -ml-px ring-1 ring-white/10 overflow-hidden">
              <img
                src={m.icon}
                alt={m.label}
                className="h-5 w-5 object-contain"
              />
            </div>
          </div>
        ))}
      </Marquee>
    </div>
  );
}
