import { ArrowLeft, ArrowRight } from "lucide-react";
import React, { useState } from "react";
import {
  FaBed,
  FaCouch,
  FaUtensils,
  FaSwimmer,
  FaToilet,
  FaBath,
  FaTree,
  FaHome,
} from "react-icons/fa";

/* ---------- icon resolver ---------- */
const getIcon = (name) => {
  if (typeof name !== "string") return null;
  const lower = name.toLowerCase();
  if (lower.includes("bedroom")) return FaBed;
  if (lower.includes("living")) return FaCouch;
  if (lower.includes("dining")) return FaUtensils;
  if (lower.includes("outdoor")) return FaSwimmer;
  if (lower.includes("jacuzzi") || lower.includes("pool")) return FaBath;
  if (lower.includes("washroom") || lower.includes("bathroom")) return FaToilet;
  if (lower.includes("garden")) return FaTree;
  if (lower.includes("exterior")) return FaHome;
  return null;
};

/* ---------- main component ---------- */
export default function PhotoGallery({
  galleryData = [],
  initialSelectedIndex = 0,
}) {
  // ✅ Fallback if galleryData is missing or empty
  const safeData =
    Array.isArray(galleryData) && galleryData.length > 0 ? galleryData : [];

  const [selectedItemIndex, setSelectedItemIndex] = useState(
    Math.min(Math.max(initialSelectedIndex, 0), safeData.length - 1)
  );
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const selectedItem = safeData[selectedItemIndex] || { images: [] };
  const images = Array.isArray(selectedItem.images) ? selectedItem.images : [];
  const activeImage = images[activeImageIndex] || {};

  const handlePrev = () => {
    if (images.length === 0) return;
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    if (images.length === 0) return;
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };

  const handleItemClick = (index) => {
    setSelectedItemIndex(index);
    setActiveImageIndex(0);
  };

  return (
    <div className="relative p-4 lg:p-16 bg-white">
      {/* Top Heading */}
      <div className="flex flex-col md:items-start items-center lg:mb-12">
        <div className="mb-6  flex items-center gap-3 ">
          <span className="h-[2px] w-14 bg-[#C7A57B]" />
          <p className="tracking-[0.18em] text-sm font-semibold text-[#A4865F] uppercase">
            Gallery
          </p>
        </div>

        <h2 className="text-4xl/tight sm:text-5xl/tight md:text-6xl/tight text-[#000000]">
          We provide the <em>best solutions</em>
          <br /> for your dream home
        </h2>
      </div>

      {/* Main Container */}
      <div className="flex flex-col md:flex-row lg:gap-12">
        {/* Left side (list) */}
        <div className="md:w-1/3 space-y-4 overflow-x-auto md:overflow-x-hidden">
          {/* Small screen icons */}
          <div className="md:hidden flex space-x-2 overflow-x-auto py-2">
            {safeData.map((item, index) => {
              const IconComponent = getIcon(item?.name);
              const isActive = selectedItemIndex === index;
              return (
                <button
                  key={index}
                  onClick={() => handleItemClick(index)}
                  className={`flex w-12 h-10 rounded-full ${
                    isActive ? "bg-[#FFD1A0] text-[#14251F]" : "bg-gray-200"
                  } p-2 justify-center items-center transition-all`}
                >
                  {IconComponent ? (
                    <IconComponent
                      className={isActive ? "text-[#14251F]" : "text-gray-500"}
                      size={20}
                    />
                  ) : (
                    <span className="text-xs text-gray-600">
                      {item?.name?.charAt(0) || "•"}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Large screen labels */}
          <div className="hidden md:block">
            <div className="flex flex-col space-y-4">
              {safeData.map((item, index) => {
                const IconComponent = getIcon(item?.name);
                const isActive = selectedItemIndex === index;
                return (
                  <button
                    key={index}
                    onClick={() => handleItemClick(index)}
                    className={`block w-full text-left px-4 py-2 rounded transition-colors ${
                      isActive
                        ? "bg-[#14251F] font-normal text-[#FFD1A0]"
                        : "bg-gray-100 hover:bg-gray-200"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {IconComponent ? (
                        <IconComponent
                          className={
                            isActive ? "text-[#FFD1A0]" : "text-gray-500"
                          }
                          size={16}
                        />
                      ) : (
                        <span className="text-[10px] text-gray-600">
                          {item?.name?.charAt(0) || "•"}
                        </span>
                      )}
                      <span>{item?.name || "Untitled"}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right side (active image + thumbnails) */}
        <div className="md:w-3/4 flex flex-col items-center relative mt-6 md:mt-0">
          <div className="relative w-full mb-4">
            {activeImage?.url ? (
              <>
                <img
                  src={activeImage.url}
                  alt={activeImage.label || "gallery image"}
                  className="w-full h-48 lg:h-96 rounded shadow-md object-cover"
                />
                {activeImage?.label && (
                  <span className="absolute bottom-2 left-2 bg-white text-black px-5 py-1 text-sm rounded-full">
                    {activeImage.label}
                  </span>
                )}
              </>
            ) : (
              <div className="w-full h-48 lg:h-96 rounded shadow-md bg-gray-100 grid place-items-center text-gray-400">
                No image
              </div>
            )}

            {/* Arrows */}
            <button
              onClick={handlePrev}
              className="absolute right-24 -bottom-4 -translate-y-1/2 bg-[#fff] hover:bg-white rounded-full p-2"
              aria-label="Previous image"
            >
            <ArrowLeft />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-8 -bottom-4 -translate-y-1/2 bg-[#fff] hover:bg-white rounded-full p-2"
              aria-label="Next image"
            >
            <ArrowRight />
            </button>
          </div>

          {/* Thumbnails (small screens: horizontal scroll with 4 per view) */}
          <div className="w-full">
            {images.length > 0 ? (
              <div className="thumbnails-row overflow-x-auto scrollbar-none">
                <div className="flex gap-3 px-2">
                  {images.map((img, idx) => (
                    <img
                      key={idx}
                      src={img.url}
                      alt={img.label || `thumb-${idx}`}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`min-w-[25%] flex-shrink-0 h-14 object-cover rounded cursor-pointer border-2 transition ${
                        activeImageIndex === idx
                          ? "border-blue-500"
                          : "border-transparent hover:border-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-sm text-gray-400">No thumbnails</div>
            )}
          </div>

          {/* hide native scrollbar for supported browsers */}
          <style>{`
            .scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }
            .scrollbar-none::-webkit-scrollbar { display: none; }
          `}</style>
        </div>
      </div>
    </div>
  );
}
