import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Play, Pause } from "lucide-react";

export default function ProjectsInMotion() {
  const [active, setActive] = useState(0);
  const [playingIndex, setPlayingIndex] = useState(null); // which card is playing
  const videosRef = useRef([]); // refs to <video> elements

  const sources = ["/mp4.mp4", "/mp4.mp4", "/mp4.mp4", "/mp4.mp4"];

  const next = () => {
    setActive((p) => {
      pauseAll();
      return (p + 1) % sources.length;
    });
  };

  const prev = () => {
    setActive((p) => {
      pauseAll();
      return (p - 1 + sources.length) % sources.length;
    });
  };

  const pauseAll = () => {
    videosRef.current.forEach((v) => v && v.pause());
    setPlayingIndex(null);
  };

  const togglePlay = (i) => {
    const vid = videosRef.current[i];
    if (!vid) return;

    // Pause others
    videosRef.current.forEach((v, idx) => {
      if (idx !== i && v) v.pause();
    });

    if (vid.paused) {
      vid.play();
      setPlayingIndex(i);
    } else {
      vid.pause();
      setPlayingIndex(null);
    }
  };

  return (
    <section className="w-full bg-white py-20 px-6 md:px-10 lg:px-20">

        <div className="flex flex-col items-start md:items-end justify-end md:gap-4 mb-12">
            <div className="mb-6 flex items-center gap-3">
              <span className="w-10 h-[2px] md:w-14 bg-[#C7A57B]" />
              <p className="tracking-[0.18em] text-xs md:text-sm font-semibold text-[#A4865F] uppercase">
                Video Gallery
              </p>
            </div>
          <h2 className="text-3xl md:text-5xl font-regular text-[#14251F]">
            PROJECTS In <span className="italic">Motion</span>
          </h2>
        </div>
    

      <div className="flex flex-col items-center">
        {/* Slider */}
        <div className="relative w-full overflow-hidden">
          <motion.div
            className="flex gap-6 transition-transform duration-500"
            animate={{ x: `-${active * 100}%` }}
          >
            {sources.map((src, i) => (
              <div
                key={i}
                className="min-w-full md:min-w-[25%] aspect-[3/5] overflow-hidden rounded-3xl relative group shadow-sm"
              >
                <video
                  ref={(el) => (videosRef.current[i] = el)}
                  src={src}
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                  onPlay={() => setPlayingIndex(i)}
                  onPause={() => setPlayingIndex((idx) => (idx === i ? null : idx))}
                />

                {/* Play/Pause overlay button */}
                <button
                  type="button"
                  onClick={() => togglePlay(i)}
                  className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/30 transition"
                >
                  <div className="bg-white/10 backdrop-blur rounded-full p-5">
                    {playingIndex === i ? (
                      <Pause className="w-8 h-8 text-white" />
                    ) : (
                      <Play className="w-8 h-8 text-white" />
                    )}
                  </div>
                </button>
              </div>
            ))}
          </motion.div>

          {/* Pagination Dots */}
          <div className="flex justify-center items-center gap-2 mt-6">
            {sources.map((_, i) => (
              <span
                key={i}
                onClick={() => {
                  setActive(i);
                  pauseAll();
                }}
                className={`h-2 w-2 rounded-full cursor-pointer transition-all duration-300 ${
                  i === active ? "bg-[#1E2B23] w-5" : "bg-gray-300"
                }`}
              />
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="hidden md:flex justify-end gap-6 mt-10">
            <button
              onClick={prev}
              className="bg-[#F8EFE3] hover:bg-[#E6D6C2] transition p-4 rounded-full"
            >
              <ArrowLeft className="text-[#1E2B23] w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="bg-[#F8EFE3] hover:bg-[#E6D6C2] transition p-4 rounded-full"
            >
              <ArrowRight className="text-[#1E2B23] w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
