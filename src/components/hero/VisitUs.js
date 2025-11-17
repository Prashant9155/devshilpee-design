export default function VisitUs() {
  const locations = [
    {
      city: "Delhi, India",
      address: ["A-123, Business District", "Connaught Place, New Delhi 110001"],
      timing: "Mon–Sat • 10:00 AM – 7:00 PM",
    },
    {
      city: "Purnea, Bihar",
      address: ["2nd Floor, Main Market Road", "Purnea 854301"],
      timing: "Mon–Sat • 10:00 AM – 7:00 PM",
    },
  ];

  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-7xl px-4 md:px-8 py-12 md:py-20">
        {/* Eyebrow */}
        <div className="mb-6 flex items-center gap-4">
          <span className="h-[2px] w-16 bg-[#C7A57B]" />
          <span className="uppercase tracking-[0.18em] text-[11px] md:text-xs font-semibold text-[#A4865F]">
            Visit Us
          </span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          {locations.map((loc, i) => (
            <div key={i} className="flex flex-col">
              {/* City heading */}
              <h3 className="text-[28px] md:text-[40px] leading-none font-medium text-[#172A23] mb-4 md:mb-6">
                {loc.city}
              </h3>

              {/* Card */}
              <div className="relative rounded-[22px] bg-[#F2EEE8]/60 p-5 md:p-8 min-h-[240px] md:min-h-[360px] shadow-[0_10px_40px_rgba(0,0,0,0.04)] ring-1 ring-black/[0.05] overflow-hidden">
           

                {/* Corner Image */}
                <img
                  src="/assets/cornerRing.png"
                  alt=""
                  className="absolute bottom-0 right-0 w-[140px] md:w-[200px] opacity-40 pointer-events-none select-none"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
