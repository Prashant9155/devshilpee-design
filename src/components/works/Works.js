import React, { useState, useEffect, useRef } from "react";

const tabs = [
  "Architecture",
  "Retail",
  "Interior Design",
  "Commercial Spaces",
  "Bedroom",
  "Wardrobe",
  "Lobby",
  "Kitchen",
];

const imagesByTab = {
  Architecture: [
    "/assets/works/architecture/img1.png",
    "/assets/works/architecture/img2.png",
    "/assets/works/architecture/img3.png",
    "/assets/works/architecture/img4.png",
    "/assets/works/architecture/img5.png",
    "/assets/works/architecture/img6.png",
    "/assets/works/architecture/img7.png",
    "/assets/works/architecture/img8.png",
    "/assets/works/architecture/img9.png",
  ],
  Retail: [
    "/assets/works/retail/img1.png",
    "/assets/works/retail/img2.png",
    "/assets/works/retail/img3.png",
    "/assets/works/retail/img4.png",
    "/assets/works/retail/img5.png",
    "/assets/works/retail/img6.png",
    "/assets/works/retail/img7.png",
    "/assets/works/retail/img8.png",
    "/assets/works/retail/img9.png",
  ],
  "Interior Design": [
    "/assets/works/interior/img1.png",
    "/assets/works/interior/img2.png",
    "/assets/works/interior/img3.png",
    "/assets/works/interior/img4.png",
    "/assets/works/interior/img5.png",
    "/assets/works/interior/img6.png",
    "/assets/works/interior/img7.png",
    "/assets/works/interior/img8.png",
    "/assets/works/interior/img9.png",
  ],
  "Commercial Spaces": [
    "/assets/works/commercial/img1.png",
    "/assets/works/commercial/img2.png",
    "/assets/works/commercial/img3.png",
    "/assets/works/commercial/img4.png",
    "/assets/works/commercial/img5.png",
    "/assets/works/commercial/img6.png",
    "/assets/works/commercial/img7.png",
    "/assets/works/commercial/img8.png",
    "/assets/works/commercial/img9.png",
  ],
  Bedroom: [
    "/assets/works/bedrooms/img1.png",
    "/assets/works/bedrooms/img2.png",
    "/assets/works/bedrooms/img3.png",
    "/assets/works/bedrooms/img4.png",
    "/assets/works/bedrooms/img5.png",
    "/assets/works/bedrooms/img6.png",
    "/assets/works/bedrooms/img7.png",
    "/assets/works/bedrooms/img8.png",
    "/assets/works/bedrooms/img9.png",
  ],
  Wardrobe: [
    "/assets/works/wardrobe/img1.png",
    "/assets/works/wardrobe/img2.png",
    "/assets/works/wardrobe/img3.png",
    "/assets/works/wardrobe/img4.png",
    "/assets/works/wardrobe/img5.png",
    "/assets/works/wardrobe/img6.png",
    "/assets/works/wardrobe/img7.png",
    "/assets/works/wardrobe/img8.png",
    "/assets/works/wardrobe/img9.png",
  ],
  Lobby: [
    "/assets/works/lobby/img1.png",
    "/assets/works/lobby/img2.png",
    "/assets/works/lobby/img3.png",
    "/assets/works/lobby/img4.png",
    "/assets/works/lobby/img5.png",
    "/assets/works/lobby/img6.png",
    "/assets/works/lobby/img7.png",
    "/assets/works/lobby/img8.png",
    "/assets/works/lobby/img9.png",
  ],
  Kitchen: [
    "/assets/works/kitchen/img1.png",
    "/assets/works/kitchen/img2.png",
    "/assets/works/kitchen/img3.png",
    "/assets/works/kitchen/img4.png",
    "/assets/works/kitchen/img5.png",
    "/assets/works/kitchen/img6.png",
    "/assets/works/kitchen/img7.png",
    "/assets/works/kitchen/img8.png",
    "/assets/works/kitchen/img9.png",
  ],
};

export default function Works() {
  const [activeTab, setActiveTab] = useState("Architecture");
  const images = imagesByTab[activeTab] || [];

  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const touchStartX = useRef(null);

  const openLightbox = (idx) => {
    setLightboxIndex(idx);
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => setIsLightboxOpen(false);

  const next = () => setLightboxIndex((i) => (i + 1) % images.length);
  const prev = () => setLightboxIndex((i) => (i - 1 + images.length) % images.length);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    if (isLightboxOpen) document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (!isLightboxOpen) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isLightboxOpen]);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStartX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const threshold = 40;
    if (dx > threshold) prev();
    else if (dx < -threshold) next();
    touchStartX.current = null;
  };

  return (
    <section className="w-full px-2 bg-[#f8f7f4] pt-20 pb-8 md:py-28">
      {/* Tabs */}
      <div className="max-w-7xl mx-auto grid grid-cols-4 gap-2 md:gap-3 items-center mb-5">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-2 md:px-5 md:py-2.5 mt-2 rounded-full text-[6px] sm:text-xs md:text-base font-medium transition-all duration-300 ${
              activeTab === tab ? "bg-black text-white" : "bg-[#D9D9D9] text-gray-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Image Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-3 gap-2 md:gap-4">
        {images.map((src, idx) => (
          <button
            key={idx}
            onClick={() => openLightbox(idx)}
            className="overflow-hidden rounded-md shadow-md hover:shadow-lg transition-all duration-300"
          >
            <img src={src} alt={`${activeTab}-${idx}`} className="w-full md:h-[250px] object-cover" />
          </button>
        ))}
      </div>

      {/* LIGHTBOX */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-[999] bg-black/90 backdrop-blur-sm flex items-center justify-center"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {/* Close */}
            <button
              aria-label="Close"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                closeLightbox();
              }}
              className="absolute top-4 right-4 md:top-6 md:right-6 h-10 w-10 grid place-items-center rounded-full bg-white/15 hover:bg-white/25 text-white"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M6 18L18 6" />
              </svg>
            </button>

            {/* Prev */}
            <button
              aria-label="Previous image"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                prev();
              }}
              className="absolute left-3 md:left-6 h-10 w-10 md:h-12 md:w-12 grid place-items-center rounded-full bg-white/15 hover:bg-white/25 text-white"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            {/* Next */}
            <button
              aria-label="Next image"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                next();
              }}
              className="absolute right-3 md:right-6 h-10 w-10 md:h-12 md:w-12 grid place-items-center rounded-full bg-white/15 hover:bg-white/25 text-white"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>

            {/* Fullscreen Image */}
            <div className="max-w-[95vw] max-h-[90vh] overflow-hidden">
              <img
                src={images[lightboxIndex]}
                alt={`${activeTab}-zoom-${lightboxIndex}`}
                className="select-none object-contain w-[95vw] h-[90vh]"
                draggable={false}
              />
            </div>

            {/* Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm bg-white/10 px-3 py-1 rounded-full">
              {lightboxIndex + 1} / {images.length}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
