import React from "react";
import Marquee from "react-fast-marquee";

/**
 * Props:
 *  - titleLines?: string[]           // each becomes a line
 *  - subtitle?: string
 *  - ctas?: Array<{ label: string; href?: string; variant?: "solid"|"outline" }>
 *  - logos?: Array<{ src: string; width?: string|number }> // public/ image paths and optional width
 *  - bgImage?: string                // public/ image path
 *  - brandLine?: string              // e.g. "DEV SHILPEE ARCHITECTS by Smriti Richa"
 */
export default function HeroSection({
  titleLines,
  subtitle,
  ctas,
  logos,
  bgImage,
  brandLine,
}) {
  const hasTitle = Array.isArray(titleLines) && titleLines.length > 0;
  const hasSubtitle = Boolean(subtitle);
  const hasCtas = Array.isArray(ctas) && ctas.length > 0;
  const hasLogos = Array.isArray(logos) && logos.length > 0;
  const hasBg = Boolean(bgImage);
  const hasBrand = Boolean(brandLine);

  return (
    <section className="md:min-h-screen w-full relative font-sans flex flex-col justify-start items-center text-center md:text-left md:items-start">
      {/* Background (only if bgImage provided) */}
      {hasBg && (
        <>
          <div
            className="absolute inset-0 bg-center bg-cover rounded-b-xl lg:rounded-b-[40px]"
            style={{ backgroundImage: `url(${bgImage})` }}
            aria-hidden
          />
          {/* Right-darkening gradient: transparent → black */}
          <div
            className="absolute inset-0 rounded-b-xl lg:rounded-b-[40px] pointer-events-none"
            style={{
              background:
                "linear-gradient(-90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 10%, rgba(0,0,0,0.6) 75%, rgba(0,0,0,.7) 100%)",
            }}
          />
        </>
      )}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-2 md:px-8 pt-12 md:pt-36 lg:pt-32 pb-8 flex flex-col items-center md:items-start text-white">
        {/* Title */}
        {hasTitle && (
          <h1 className="text-3xl sm:text-4xl md:text-7xl font-medium leading-tight mt-20">
            {titleLines.map((line, idx) => (
              <div key={idx}>{line}</div>
            ))}
          </h1>
        )}

        {/* Subtitle */}
        {hasSubtitle && (
          <p className="mt-4 md:mt-6 max-w-2xl text-sm sm:text-lg text-white/75">
            {subtitle}
          </p>
        )}

        {/* CTAs */}
        {hasCtas && (
          <div className="hidden mt-8 md:flex flex-wrap justify-center md:justify-start gap-4">
            {ctas.map((cta, i) => {
              const variant = cta?.variant === "outline" ? "outline" : "solid";
              return (
                <a
                  key={i}
                  href={cta?.href || "#"}
                  className={
                    "rounded-full px-5 py-3 font-medium shadow-sm transition " +
                    (variant === "outline"
                      ? "border border-white/40 text-white/90 bg-transparent"
                      : "bg-white text-gray-900")
                  }
                >
                  {cta?.label}
                </a>
              );
            })}
          </div>
        )}

        {/* Brand line */}
        {hasBrand && (
          <div className="mt-4 md:mt-6 text-base text-white/80">
            {brandLine.split("by").length > 1 ? (
              <>
                {brandLine.split("by")[0]}
                <span className="italic text-white/70">
                  by{brandLine.split("by")[1]}
                </span>
              </>
            ) : (
              brandLine
            )}
          </div>
        )}

           {hasCtas && (
          <div className="md:hidden mt-8 flex flex-wrap justify-center md:justify-start gap-4">
            {ctas.map((cta, i) => {
              const variant = cta?.variant === "outline" ? "outline" : "solid";
              return (
                <a
                  key={i}
                  href={cta?.href || "#"}
                  className={
                    "rounded-full px-4 py-2 text-[10px] font-medium shadow-sm transition " +
                    (variant === "outline"
                      ? "border border-white/40 text-white/90 bg-transparent"
                      : "bg-white text-gray-900")
                  }
                >
                  {cta?.label}
                </a>
              );
            })}
          </div>
        )}

        {/* Logos Marquee */}
        {hasLogos && (
          <div className="w-full md:w-3/4 mt-8 lg:mt-20">
            <Marquee gradient={false} speed={40} pauseOnHover={true}>
              {logos.map((logo, idx) => (
                <img
                  key={idx}
                  src={logo.src}
                  alt={`logo-${idx}`}
                  style={{ width: logo.width || 80, marginRight: 48 }}
                  className="inline-block opacity-90"
                />
              ))}
            </Marquee>
          </div>
        )}
      </main>
    </section>
  );
}
