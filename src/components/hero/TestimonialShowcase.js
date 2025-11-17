import React, { useRef, useState, useEffect } from "react";

/**
 * TestimonialShowcase
 * - TailwindCSS required
 * - Left gallery now supports finger/trackpad horizontal scroll with snap
 * - Dots stay in sync with scroll; tapping a dot scrolls to that image
 */
export default function TestimonialShowcase() {
  // Left gallery images (independent from testimonials)
  const gallery = [
    { src: "/assets/review/architecture.png", attribution: "Michael Smith attribute" },
    { src: "/assets/services/furniture.png", attribution: "Laura K. attribute" },
    { src: "/assets/services/interior.png", attribution: "Yash S. attribute" },
    { src: "/assets/services/interior.png", attribution: "Aditi P. attribute" },
  ];

  // Right testimonials (quote, person, role, avatar)
  const testimonials = [
    {
      quote:
        "Working with Interor was an absolute pleasure. Their attention to detail and creativity transformed our home into a stunning and functional space. We couldn't be happier with the results!",
      name: "Michael Smith",
      role: "Cafe Manager",
      avatar: "/assets/review/team.png",
    },
    {
      quote:
        "From concept to execution, everything felt effortless. The team listened and delivered a space that genuinely reflects our taste.",
      name: "Laura Kim",
      role: "Product Designer",
      avatar: "/assets/review/team.png",
    },
    {
      quote:
        "Super professional. The mood boards, materials, and final finish were beyond expectations. Highly recommended.",
      name: "Yash Sharma",
      role: "Entrepreneur",
      avatar: "/assets/review/team.png",
    },
    {
      quote:
        "Elegant, warm, and practical—exactly what we wanted. Communication was clear at every step.",
      name: "Aditi Patel",
      role: "Architect",
      avatar: "/assets/review/team.png",
    },
  ];

  const [imgIndex, setImgIndex] = useState(0);
  const [tIndex, setTIndex] = useState(0);

  // horizontal rail for left gallery
  const imgRailRef = useRef(null);

  // sync imgIndex with finger/trackpad scroll
  useEffect(() => {
    const el = imgRailRef.current;
    if (!el) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const first = el.firstElementChild;
        if (!first) return;

        const styles = getComputedStyle(el);
        const gap = parseFloat(styles.columnGap || styles.gap || "0") || 0;
        const slideWidth = first.getBoundingClientRect().width + gap;
        if (!slideWidth) return;

        const idx = Math.round(el.scrollLeft / slideWidth);
        setImgIndex(Math.max(0, Math.min(idx, gallery.length - 1)));
      });
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [gallery.length]);

  const goToImage = (i) => {
    const el = imgRailRef.current;
    if (!el) return;
    const target = el.children[i];
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    setImgIndex(i);
  };

  const next = () => setTIndex((i) => (i + 1) % testimonials.length);
  const prev = () =>
    setTIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="relative w-full bg-[#F6F1E9]">
      {/* subtle circles background (top-right) */}
      <div className="pointer-events-none absolute -top-10 -right-6 hidden md:block opacity-50">
        <div className="flex gap-1">
          <span className="h-28 w-28 rounded-full bg-black/10" />
          <span className="h-28 w-28 rounded-full bg-black/10" />
        </div>
        <div className="mt-10 ml-20">
          <span className="h-28 w-28 rounded-full bg-black/50" />
          <span className="h-28 w-28 rounded-full bg-black/50" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10 py-14 md:py-20">
        <div className="flex md:flex-row flex-col items-center gap-10 lg:gap-16">
          {/* LEFT: swipeable image rail with dots */}
          <div className="relative w-full md:w-1/2">
            <div className="rounded-[22px] overflow-hidden bg-white ring-1 ring-black/5 shadow-[0_30px_70px_rgba(0,0,0,0.18)]">
              {/* Horizontal rail */}
              <div
                ref={imgRailRef}
                aria-label="Gallery scroller"
                className={[
                  "flex overflow-x-auto scroll-smooth snap-x snap-mandatory",
                  "gap-3 md:gap-4",
                  "[touch-action:pan-x pan-y]",
                  "[overscroll-behavior-x:contain]",
                ].join(" ")}
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                <style>{`
                  [aria-label="Gallery scroller"]::-webkit-scrollbar { display: none; }
                `}</style>

                {gallery.map((g, i) => (
                  <div
                    key={i}
                    className="snap-start flex-none w-full"
                    style={{ width: "100%" }} // ensures each slide equals card width
                  >
                    <img
                      src={g.src}
                      alt={g.attribution}
                      className="w-full h-[320px] md:h-[520px] object-cover"
                    />
                  </div>
                ))}
              </div>

              {/* dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
                {gallery.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goToImage(i)}
                    aria-label={`Go to image ${i + 1}`}
                    className={`h-2.5 w-2.5 rounded-full transition ${
                      i === imgIndex ? "bg-white" : "bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: heading + testimonial slides via buttons */}
          <div className="md:w-1/2 w-full flex flex-col h-full">
            {/* eyebrow */}
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-14 bg-[#C7A57B]" />
              <p className="text-xs font-semibold tracking-[0.18em] text-[#9F8563] uppercase">
                Review
              </p>
            </div>

            {/* main heading */}
            <h2 className="text-[28px] text-start leading-tight sm:text-[36px] md:text-[40px] font-medium text-[#1F1F1F]">
              WHAT PEOPLE SAY ABOUT US
            </h2>

            {/* quote */}
            <p className="mt-8 text-start text-xl md:text-2xl leading-[1.6] text-[#262626]">
              “{testimonials[tIndex].quote}”
            </p>

            {/* person */}
            <div className="mt-8 flex items-center gap-3">
              <img
                src={testimonials[tIndex].avatar}
                alt={testimonials[tIndex].name}
                className="h-12 w-12 rounded-full object-cover ring-1 ring-black/10"
              />
              <div className="text-start">
                <div className="text-[15px] font-medium text-[#1F1F1F]">
                  {testimonials[tIndex].name}
                </div>
                <div className="text-sm text-black/60">{testimonials[tIndex].role}</div>
              </div>
            </div>

            {/* nav buttons */}
            <div className="mt-10 flex items-center gap-4 self-end">
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="h-11 w-11 grid place-items-center rounded-full bg-white hover:bg-white/90 ring-1 ring-black/10 transition"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-black"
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
                onClick={next}
                aria-label="Next testimonial"
                className="h-11 w-11 grid place-items-center rounded-full bg-white hover:bg-white/90 ring-1 ring-black/10 transition"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-black"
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
        </div>
      </div>
    </section>
  );
}
