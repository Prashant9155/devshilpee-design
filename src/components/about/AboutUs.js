import RotatingBadge from "../RotatingBadge";

export default function AboutUs() {
  return (
    <section className="w-full bg-[#F3F0EB] py-20 md:py-32">
      <div className="relative mx-auto max-w-7xl px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-1 md:gap-8 items-center">
        {/* Left Images */}

        <RotatingBadge
          src="/assets/home/Badge.png"
          className="absolute left-36 md:left-[17rem] top-2"
          duration={10}
        />
          <RotatingBadge
          src="/assets/home/Badge.png"
          className="absolute right-20 -bottom-8 hidden md:block"
          duration={10}
        />
         
        <div className="w-full">
          <img
            src="/assets/about/about.png"
            alt="dev-shilpee"
            className="w-full"
          />
        </div>

        {/* Right Text */}
        <div className="text-start md:text-left mt-6 md:mt-1">
          <h1 className=" text-2xl md:text-4xl font-bold tracking-[0.15em] text-[#000]/80">
            About us
          </h1>

          <p className="text-xs md:text-base leading-relaxed text-[#3A3A3A] max-w-xl mt-4">
            At <strong>Dev Shilpee Architects</strong>, we believe great design
            tells a story.Founded by <strong>Smriti Richa</strong>, our{" "}
            <strong>
              Delhi NCR and Bihar-based architecture and interior-design studio
            </strong>{" "}
            specializes in creating bespoke residential, commercial, and
            institutional spaces that balance aesthetics, function, and emotion.
            <br />
            <br />
            Every project we undertake begins with understanding how people
            live, work, and connect with their surroundings. Our team transforms
            these insights into spaces that are elegant, efficient, and timeless
            — where every material, texture, and form is carefully curated to
            elevate everyday living.
            <br />
            <br /> With a portfolio spanning modern homes, corporate offices,
            retail outlets, and luxury villas, Dev Shilpee has become a trusted
            name for clients who value thoughtful design, craftsmanship, and
            sustainability.
          </p>
        </div>
      </div>
    </section>
  );
}
