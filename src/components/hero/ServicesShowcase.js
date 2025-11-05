import React from "react";
import ServicesMarquee from "../ServicesMarquee";

export default function ServicesShowcase() {
  const services = [
    { img: "/assets/services/interior.png", title: "Interior Design" },
    { img: "/assets/services/architecture.png", title: "Architecture" },
    { img: "/assets/services/furniture.png", title: "Furniture Design" },
  ];

  const marqueeItems = [
    { icon: "/assets/services/icons/icon.png", label: "Interior Design" },
    { icon: "/assets/services/icons/icon1.png", label: "Landscape" },
    { icon: "/assets/services/icons/icon2.png", label: "Architecture" },
    { icon: "/assets/services/icons/icon.png", label: "Interior Design" },
    { icon: "/assets/services/icons/icon1.png", label: "Spatial Experience / Landscape" },
    { icon: "/assets/services/icons/icon2.png", label: "Furniture" },
  ];

  return (
    <section className="w-full bg-[#F6F1E9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-10 py-12 md:py-16">
        {/* Eyebrow */}
        <div className="mb-4 flex items-center gap-3">
          <span className="h-[2px] w-12 bg-[#C7A57B]" />
          <p className="text-xs tracking-[0.18em] font-semibold text-[#9F8563] uppercase">
            Our Services
          </p>
        </div>

        {/* Heading */}
        <h2 className="hidden md:visible text-[28px] text-start leading-[1.15] sm:text-[36px] md:text-[44px] lg:text-[52px] text-[#1E1E1E] max-w-3xl">
          We provide the <em className="italic font-normal">best solutions</em>
          <br /> for your dream home
        </h2>
          <h2 className="visible md:hidden text-[40px] text-start leading-[1.15] sm:text-[36px] md:text-[44px] lg:text-[52px] text-[#1E1E1E] max-w-3xl">
          We provide the <em className="italic font-normal"> best solutions </em>
           for your dream home
        </h2>

        {/* Cards */}
        <div className="mt-8 lg:mt-20 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {services.map((s, i) => (
            <article
              key={i}
              className="relative overflow-hidden rounded-md md:rounded-xl bg-white"
            >
              <div className="aspect-[12/11] w-full overflow-hidden">
                <img
                  src={s.img}
                  alt={s.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="pointer-events-none absolute left-4 bottom-4 md:left-6 md:bottom-5">
                <h3 className="text-white text-base sm:text-lg md:text-xl font-semibold drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]">
                  {s.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* ✅ Reusable Marquee */}
      <ServicesMarquee items={marqueeItems} />
    </section>
  );
}
