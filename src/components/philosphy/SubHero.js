import RotatingBadge from "../RotatingBadge";

export default function SubHero() {
  return (
    <section className={`w-full bg-[#F5F1EA] lg:py-12`}>
      <div className="mx-auto max-w-7xl px-2 md:px-6 py-12 md:py-20">
        <div className="grid gap-10 md:gap-14 md:grid-cols-2 items-center">
          {/* LEFT */}
          <div className="relative">
            {/* Optional rotating badge */}
         
              <RotatingBadge
                src="/assets/home/Badge.png"
                duration={12}
                size="h-16 w-16 md:h-24 md:w-24"
                className="absolute right-24 -top-8 md:right-24 lg:right-60 md:-top-10 z-20"
              />


            {/* Large panel */}
            <img src="/assets/featureProjects/Section.png" alt="img" />
          </div>

          {/* Right Side */}
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl leading-tight text-[#000000]">
              We help to bring your dream home to reality
            </h2>

            <p className="mt-5 lg:mt-10 max-w-2xl text-[15px] md:text-[16px] leading-7 text-[#5b5b5b]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Faucibus fringilla dui amet faucibus nam. Erat id laoreet posuere etiam morbi.
            </p>
             <p className="mt-5 max-w-2xl text-[15px] md:text-[16px] leading-7 text-[#5b5b5b]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Faucibus fringilla dui amet faucibus nam. Erat id laoreet posuere etiam morbi.
            </p>
          </div>

          {/* RIGHT (two panels from ONE image source) */}
        </div>
      </div>
    </section>
  );
}
