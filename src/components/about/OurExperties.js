import React from "react";

const expertiseList = [
  { img: "/assets/about/commercial.png", label: "commercial" },
  { img: "/assets/about/residential.png", label: "residential" },
  { img: "/assets/about/offices.png", label: "offices" },
  { img: "/assets/about/hospitality.png", label: "hospitality" },
  { img: "/assets/about/institutional.png", label: "institutional" },
  { img: "/assets/about/houses.png", label: "houses" },
  { img: "/assets/about/master-planning.png", label: "master planning" },
  { img: "/assets/about/landscape.png", label: "landscape" },
  { img: "/assets/about/interior.png", label: "interior" },
];

const OurExperties = () => {
  return (
    <div className="hidden lg:block py-10">
      {/* Section Title */}
      <div className="flex items-center gap-3 mb-4 ml-12 bg-white">
        <span className="h-[1px] w-12 bg-[#C7A57B]" />
        <p className="text-xs md:text-sm font-semibold tracking-[0.15em] text-[#A4865F] uppercase">
          Our Experties
        </p>
      </div>

      {/* Expertise Icons */}
      <div className="flex items-center justify-start mt-8">
        {expertiseList.map(({ img, label }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-2 text-center"
          >
            <img src={img} alt={label} className="" />
            <p className="capitalize text-sm font-semibold">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurExperties;
