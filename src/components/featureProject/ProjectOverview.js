import RotatingBadge from "../RotatingBadge";

export default function ProjectOverview({
  title,
  description,
  detailsLeft = [],
  detailsRight = [],
  imageSrc,
  badgeSrc = "/assets/home/Badge.png",
  className = "",
}) {
  const hasLeft = Array.isArray(detailsLeft) && detailsLeft.length > 0;
  const hasRight = Array.isArray(detailsRight) && detailsRight.length > 0;

  return (
    <section className={`w-full bg-[#F5F1EA] ${className}`}>
      <div className="mx-auto max-w-7xl px-2 md:px-6 py-12 md:py-20">
        <div className="grid gap-10 md:gap-14 md:grid-cols-2 items-start">
          {/* LEFT */}
          <div>
            {title && (
              <h2 className="text-4xl md:text-5xl leading-tight font-medium text-[#222]">
                {title}
              </h2>
            )}

            {description && (
              <p className="mt-5 max-w-2xl text-[15px] md:text-[16px] leading-7 text-[#5b5b5b]">
                {description}
              </p>
            )}

            {(hasLeft || hasRight) && (
              <div className="mt-8 grid grid-cols-2 gap-x-2 gap-y-6">
                {hasLeft && (
                  <ul className="list-disc pl-5 space-y-3 text-[10px] md:text-base text-[#2a2a2a]">
                    {detailsLeft.map((it, i) => (
                      <li key={`l-${i}`}>
                        {it.label && (
                          <span className="font-semibold">{it.label}: </span>
                        )}
                        {it.value}
                      </li>
                    ))}
                  </ul>
                )}

                {hasRight && (
                  <ul className="list-disc pl-5 space-y-3 text-[10px] md:text-base text-[#2a2a2a]">
                    {detailsRight.map((it, i) => (
                      <li key={`r-${i}`}>
                        {it.label && (
                          <span className="font-semibold">{it.label}: </span>
                        )}
                        {it.value}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* RIGHT (two panels from ONE image source) */}
          <div className="relative">
            {/* Optional rotating badge */}
            {badgeSrc && (
              <RotatingBadge
                src={badgeSrc}
                duration={12}
                size="h-16 w-16 md:h-24 md:w-24"
                className="absolute right-24 -top-8 md:right-24 lg:right-60 md:-top-10 z-20"
              />
            )}

            {/* Large panel */}
           <img src="/assets/featureProjects/Section.png" alt="img"/>
          </div>
        </div>
      </div>
    </section>
  );
}
