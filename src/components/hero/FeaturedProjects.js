import React, { useRef, useState, useEffect } from "react";
import { featuredProjects } from "../featuredProjects";

export default function FeaturedProjects({ basePath = "project", onNavigate }) {
  const items = featuredProjects; // <- single source of truth
  const scrollerRef = useRef(null);
  const [index, setIndex] = useState(0);

  const openItem = (item) => {
    if (typeof onNavigate === "function") return onNavigate(item);
    window.location.href = `/${basePath}/${item.id}`;
  };

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const handler = () => {
      const w = el.clientWidth;
      const i = Math.round(el.scrollLeft / (w * 0.66));
      setIndex(Math.max(0, Math.min(items.length - 1, i)));
    };
    el.addEventListener("scroll", handler, { passive: true });
    return () => el.removeEventListener("scroll", handler);
  }, [items.length]);

  const scrollByCard = (dir = 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.66), behavior: "smooth" });
  };

  const paddedIndex = (index + 1).toString().padStart(2, "0");
  const paddedTotal = items.length.toString().padStart(2, "0");

  return (
    <section className="relative w-full bg-[#18181B] text-white overflow-hidden">
      {/* Background Union Circles */}
      <div className="hidden md:block absolute inset-0 z-0 pointer-events-none">
        <img
          src="/assets/union2.png"
          alt="Union circle 1"
          className="absolute left-0 top-0 w-24 md:w-56 opacity-80"
        />
        <img
          src="/assets/union3.png"
          alt="Union circle 2"
          className="absolute left-56 top-0 w-24 md:w-64 opacity-80"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-2 sm:px-8 md:px-10 lg:px-12 py-4 sm:py-14 md:py-16 lg:py-20">
        {/* Header */}
        <div className="flex items-end justify-between gap-6 mb-8 sm:mb-10 md:mb-12">
          <div className="max-w-3xl">
            <h2 className="text-lg text-start leading-tight sm:text-[36px] md:text-[48px] font-normal md:font-medium tracking-tight">
              OUR FEATURED PROJECTS
            </h2>
            <p className="mt-4 text-[10px] sm:text-base text-white/70 max-w-2xl text-start">
              Discover our exceptional projects. Each one a testament to our
              commitment to excellence in interior design. Get inspired for your
              own space.
            </p>
          </div>

          <div className="shrink-0 text-right text-white/80 text-lg sm:text-xl md:text-2xl tracking-wide">
            {paddedIndex} <span className="text-white/50">/</span> {paddedTotal}
          </div>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Edge fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-16 bg-gradient-to-r from-[#18181B] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-16 bg-gradient-to-l from-[#18181B] to-transparent" />

          <div
            ref={scrollerRef}
            className="scrollbar-none overflow-x-auto snap-x snap-mandatory"
          >
            <div className="flex gap-2 md:gap-8 pr-6 sm:pr-8">
              {items.map((it, i) => (
                <article
                  key={it.id}
                  role="link"
                  tabIndex={0}
                  aria-label={`${it.title} – open details`}
                  onClick={() => openItem(it)}
                  onKeyDown={(e) => e.key === "Enter" && openItem(it)}
                  className="group cursor-pointer snap-start shrink-0 w-[40%] md:w-[46%] lg:w-[42%] xl:w-[38%] outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-[20px]"
                >
                  <div className="rounded-lg overflow-hidden bg-[#111113] ring-1 ring-white/5 shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
                    <div className="relative aspect-[5/4] sm:aspect-[16/9] overflow-hidden">
                      <img
                        src={it.coverImage}
                        alt={it.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="px-[2px] sm:px-2 pt-4 pb-6">
                      <h3 className="text-[10px] sm:text-[22px] md:text-[26px] font-medium leading-snug">
                        {it.title}
                      </h3>
                      <p className="mt-2 text-[8px] sm:text-[14px] text-white/65">
                        {it.meta}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Overlay Nav buttons (centered vertically) */}
          <button
            onClick={() => scrollByCard(-1)}
            aria-label="Previous"
            className={`absolute top-1/2 -translate-y-1/2 left-3 sm:left-4 h-11 w-11 grid place-items-center rounded-full bg-white/30 hover:bg-white/35 ring-1 ring-white/20 transition ${
              index === 0 ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={() => scrollByCard(1)}
            aria-label="Next"
            className="absolute top-1/2 -translate-y-1/2 right-3 sm:right-4 h-11 w-11 grid place-items-center rounded-full bg-white/30 hover:bg-white/35 ring-1 ring-white/20 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Hide scrollbars cross-browser */}
      <style jsx>{`
        .scrollbar-none {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-none::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
