import React from "react";

// Improved ProjectsInMotion component
// - Mobile now shows horizontal carousel with partial-peek and snap-center
// - Uses scrollIntoView for precise paging
// - Auto-pauses videos when they go out of view (IntersectionObserver)
// - Better sizing and responsive behavior
// - Cleaned up page detection logic

export default function ProjectsInMotion() {
  const sources = [
    "/videos/vid1.mp4",
    "/videos/vid2.mp4",
    "/videos/vid3.mp4",
    "/videos/vid4.mp4",
    "/videos/vid5.mp4",
    "/videos/vid6.mp4",
    "/videos/vid7.mp4",
    "/videos/vid8.mp4",
    "/videos/vid9.mp4",
    "/videos/vid10.mp4",
    "/videos/vid11.mp4",
    "/videos/vid4.mp4",
  ];

  const railRef = React.useRef(null);
  const videoRefs = React.useRef([]);
  const itemRefs = React.useRef([]);
  const [isDesktop, setIsDesktop] = React.useState(
    () => typeof window !== "undefined" && window.innerWidth >= 768
  );

  const [activePage, setActivePage] = React.useState(0);
  const [playingIndex, setPlayingIndex] = React.useState(-1);

  // pageSize: 4 on desktop, 1 on mobile
  const pageSize = isDesktop ? 4 : 1;
  const totalPages = Math.max(1, Math.ceil(sources.length / pageSize));

  const pauseAll = React.useCallback(() => {
    videoRefs.current.forEach((v) => v && v.pause());
    setPlayingIndex(-1);
  }, []);

  const togglePlay = (i) => {
    const v = videoRefs.current[i];
    if (!v) return;
    if (v.paused) {
      pauseAll();
      v.play();
      setPlayingIndex(i);
    } else {
      v.pause();
      setPlayingIndex(-1);
    }
  };

  // Resize listener
  React.useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // IntersectionObserver to auto-pause videos that are not visible
  React.useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.dataset.index);
          const v = videoRefs.current[idx];
          if (!v) return;
          // If video is less than 50% visible, pause it
          if (!entry.isIntersecting || entry.intersectionRatio < 0.5) {
            if (!v.paused) v.pause();
            setPlayingIndex((pi) => (pi === idx ? -1 : pi));
          }
        });
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    itemRefs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // Scroll handler to compute active page robustly
  React.useEffect(() => {
    const el = railRef.current;
    if (!el) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        // determine which child is closest to container left (or center on mobile)
        const children = Array.from(el.children).filter((c) => c.dataset && c.dataset.index != null);
        if (!children.length) return;

        if (isDesktop) {
          // desktop: compute page by scrollLeft and page width
          const pageWidth = el.clientWidth; // contains 4 items
          const page = Math.round(el.scrollLeft / pageWidth);
          setActivePage(Math.max(0, Math.min(page, totalPages - 1)));
        } else {
          // mobile: find child whose midpoint is closest to container center
          const containerRect = el.getBoundingClientRect();
          const centerX = containerRect.left + containerRect.width / 2;
          let bestIdx = 0;
          let bestDist = Infinity;
          children.forEach((child) => {
            const r = child.getBoundingClientRect();
            const mid = r.left + r.width / 2;
            const dist = Math.abs(mid - centerX);
            const idx = Math.floor(Number(child.dataset.index) / pageSize);
            if (dist < bestDist) {
              bestDist = dist;
              bestIdx = idx;
            }
          });
          setActivePage(Math.max(0, Math.min(bestIdx, totalPages - 1)));
        }
      });
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    // initialize
    onScroll();
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [isDesktop, pageSize, totalPages]);

  // Navigate to a page: use scrollIntoView on the first item of that page
  const goToPage = (page) => {
    const el = railRef.current;
    if (!el) return;
    const targetPage = Math.max(0, Math.min(page, totalPages - 1));
    const firstIndex = targetPage * pageSize;
    const targetEl = itemRefs.current[firstIndex];
    if (!targetEl) return;
    pauseAll();
    // scrollIntoView with inline alignment keeps consistent behavior across devices
    targetEl.scrollIntoView({ behavior: "smooth", inline: isDesktop ? "start" : "center" });
    setActivePage(targetPage);
  };

  // Inline SVG icons
  const PlayIcon = (props) => (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" {...props}>
      <path d="M8 5v14l11-7-11-7z" stroke="white" strokeWidth="2" fill="white" />
    </svg>
  );
  const PauseIcon = (props) => (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" {...props}>
      <rect x="6" y="5" width="4" height="14" fill="white" />
      <rect x="14" y="5" width="4" height="14" fill="white" />
    </svg>
  );

  return (
    <section className="w-full py-12 md:py-24 px-0 max-w-7xl mx-auto">
      <div className="px-4 md:px-0 flex flex-col items-start md:items-end justify-end md:gap-4 mb-8">
        <div className="mb-4 flex items-center gap-3">
          <span className="w-10 h-[2px] md:w-14 bg-[#C7A57B]" />
          <p className="tracking-[0.18em] text-xs md:text-sm font-semibold text-[#A4865F] uppercase">
            Video Gallery
          </p>
        </div>
        <h2 className="text-2xl md:text-5xl font-regular text-[#14251F]">
          PROJECTS In <span className="italic">Motion</span>
        </h2>
      </div>

      {/* Rail */}
      <div
        ref={railRef}
        aria-label="Projects reel scroller"
        className={[
          "relative w-full",
          "flex overflow-x-auto snap-x snap-mandatory",
          "touch-pan-x",
          "gap-4 md:gap-6",
          "px-4 md:px-0",
        ].join(" ")}
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        <style>{`
          [aria-label="Projects reel scroller"]::-webkit-scrollbar { display: none; }
        `}</style>

        {sources.map((src, i) => (
          <div
            key={i}
            data-index={i}
            ref={(el) => (itemRefs.current[i] = el)}
            className={[
              // MOBILE: show partial peek using 85% width & center snap
              "flex-none",
              "snap-center",
              "w-[85%] h-[60vh] md:w-auto md:basis-1/4 md:h-auto",
            ].join(" ")}
          >
            <div
              className={"relative w-full h-full md:aspect-[3/5] overflow-hidden rounded-3xl shadow-sm bg-black"}
            >
              <video
                ref={(el) => (videoRefs.current[i] = el)}
                src={src}
                muted
                loop
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
                onPlay={() => setPlayingIndex(i)}
                onPause={() => setPlayingIndex((pi) => (pi === i ? -1 : pi))}
              />

              {/* Icon overlay */}
              <button
                type="button"
                onClick={() => togglePlay(i)}
                aria-label={playingIndex === i ? "Pause video" : "Play video"}
                className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/20 transition"
              >
                <div className="bg-black/40 rounded-full p-3 md:p-4">
                  {playingIndex === i ? <PauseIcon /> : <PlayIcon />}
                </div>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Dots (desktop only) */}
      <div className="hidden md:flex justify-center items-center gap-2 mt-6 px-4 md:px-0">
        {Array.from({ length: totalPages }).map((_, p) => (
          <button
            key={p}
            onClick={() => goToPage(p)}
            aria-label={`Go to page ${p + 1}`}
            className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${
              p === activePage ? "bg-[#1E2B23] w-5" : "bg-gray-300 w-2"
            }`}
          />
        ))}
      </div>

      {/* Mobile pager: small progress + prev/next for accessibility */}
      <div className="flex md:hidden justify-between items-center mt-4 px-4">
        <button
          onClick={() => goToPage(activePage - 1)}
          aria-label="Previous"
          className="py-2 px-3 rounded-md bg-gray-100"
          disabled={activePage === 0}
        >
          Prev
        </button>
        <div className="text-sm">
          {activePage + 1} / {totalPages}
        </div>
        <button
          onClick={() => goToPage(activePage + 1)}
          aria-label="Next"
          className="py-2 px-3 rounded-md bg-gray-100"
          disabled={activePage === totalPages - 1}
        >
          Next
        </button>
      </div>
    </section>
  );
}
