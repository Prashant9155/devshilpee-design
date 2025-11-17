import React from "react";

const StudioAbout = ({ data }) => {
  const { designStatement, founderDesk, journey, values, promise } = data || {};

  return (
    <section className="w-full bg-[#f8f7f4] text-[#1e1e1e] px-4 md:px-12 py-12 md:py-20 space-y-20">
      {/* ========== DESIGN STATEMENT ========== */}
      {designStatement && (
        <div className="max-w-7xl  mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold text-center tracking-wide mb-4 md:mb-20">
            Design Statement
          </h2>

          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center md:items-start justify-center gap-12 ">
            <img src="/assets/about/icon4.png" alt="" className="w-28 mt-4" />
            <p className="text-base md:text-[16px] leading-[2rem] text-gray-700 whitespace-pre-line">
              Design, to us, is more than form — it’s feeling, flow, and
              functionality.
              <br />
              At <strong>Dev Shilpee</strong>, we approach every project as a
              conversation between architecture, nature, and lifestyle. Our
              philosophy centers on creating spaces that evoke serenity, natural
              light, and meaningful human connection. From concept sketches to
              final execution, we emphasize balance, proportion, and
              sustainability. Each design is crafted to enhance the way you live
              — whether it’s a calm home sanctuary, a vibrant workspace, or a
              contemporary retail experience.
            </p>
          </div>
        </div>
      )}

      {/* ========== FOUNDER'S DESK ========== */}
      {founderDesk && (
        <div className="max-w-6xl mx-auto ">
          <h2 className="text-2xl md:text-3xl font-semibold text-center mb-5 md:mb-20">
            From Founder’s Desk
          </h2>
          <div className="flex flex-col md:flex-row gap-10 items-end">
            <div>
              <div className="text-gray-700 md:leading-[2.5rem] leading-9 text-sm md:text-[16px] whitespace-pre-line">
                <strong>Dev Shilpee</strong> was founded with a singular belief
                — that architecture should create experiences, not just
                enclosures.
                <br /> As the Principal Architect, I’ve always viewed design as
                a dialogue between people and their spaces. Every project is an
                opportunity to balance emotion with precision — crafting
                environments that inspire, nurture, and evolve with time.
                <br /> From the quiet sophistication of a modern residence to
                the grandeur of a corporate space, our goal remains constant —
                to create interiors that reflect clarity, calmness, and
                character. Each space we design tells a story — of thoughtful
                planning, honest materials, and a deep respect for context. Our
                journey is guided by integrity, craftsmanship, and the belief
                that timeless design stems from empathy and understanding.
              </div>
              <img
                src="/assets/about/sign.png"
                alt="/sign"
                className="w-36 md:w-48 mt-2 md:mt-5"
              />
            </div>
            {founderDesk.image && (
              <div className="flex-shrink-0">
                <img
                  src="/assets/home/girl.png"
                  alt="Founder"
                  className="w-full md:w-80 md:h-96 object-cover md:rounded-xl shadow-md"
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========== OUR JOURNEY ========== */}
      <div className="max-w-7xl  mx-auto">
        <h2 className="text-2xl md:text-3xl font-semibold text-center tracking-wide mb-8 lg:mb-20">
          Our Journey
        </h2>

        <div className="max-w-5xl mx-auto flex  flex-col md:flex-row items-center md:items-start justify-center gap-12">
          <img src="/assets/about/icon3.png" alt="" className="w-28 mt-2" />
          <p className="text-base md:text-[16px] leading-[2rem] text-gray-700 whitespace-pre-line">
            Our story began in <strong>Delhi</strong>, where Dev Shilpee was
            founded as a boutique architecture and interior-design studio driven
            by passion, precision, and purpose. Over time, our commitment to
            timeless design and meticulous execution helped us expand our
            presence to Bihar, where we established{" "}
            <strong>our flagship office in Purnea</strong>. <br />
            <br />
            Today, Dev Shilpee proudly operates across India, offering
            comprehensive design and architecture services that merge creativity
            with context. From luxury residences in Delhi NCR to bespoke
            commercial spaces in Eastern India, we continue to bring refined
            aesthetics and functional design to life. Each milestone in our
            journey reflects our belief that great design transcends boundaries
            — connecting people, culture, and space through thoughtful
            craftsmanship and innovation.
          </p>
        </div>
      </div>

      {/* ========== OUR VALUES ========== */}
      {values && values.length > 0 && (
        <div className="max-w-5xl mx-auto space-y-8">
          <h2 className="text-2xl md:text-3xl font-semibold text-center mb-8 lg:mb-20">
            Our Values
          </h2>
          <div className="flex flex-col md:flex-row items-center md:items-start justify-center gap-12">
            <ul className="space-y-6 text-gray-700">
              {values.map((val, index) => (
                <li key={index}>
                  <p className="font-semibold text-base flex items-center gap-2">
                    <span className="bg-[#444444] w-1 h-1 rounded-full"></span>
                    <span>{val.title}</span>
                  </p>
                  <p className="text-sm leading-relaxed">{val.text}</p>
                </li>
              ))}
            </ul>
            <img src="/assets/about/icon2.png" alt="icon-2" className="w-20" />
          </div>
        </div>
      )}

      {/* ========== PROMISE ========== */}
      <div className="max-w-7xl  mx-auto">
        <h2 className="text-2xl md:text-3xl font-semibold text-center tracking-wide mb-4 md:mb-20">
          Promise
        </h2>

        <div className="max-w-5xl mx-auto flex md:flex-row flex-col items-center md:items-start justify-center gap-12">
          <img src="/assets/about/icon1.png" alt="" className="w-20 md:w-28 mt-2" />
          <p className="text-base md:text-[16px] leading-[2rem] text-gray-700 whitespace-pre-line">
            At Dev Shilpee Architects, we promise to deliver designs that
            inspire, spaces that endure, and experiences that resonate.Your
            satisfaction is our priority—we combine artistic excellence,
            technical precision, and heartfelt collaboration to transform
            visions into living environments. <br />
            <br />
            We go beyond building spaces; we build relationships based on trust,
            transparency, and timeless design.Thank you for being part of our
            journey as we continue shaping India’s design landscape—one elegant
            space at a time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default StudioAbout;
