import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

/* ===================== Reusable CTA ===================== */
export function FooterCTA({
  desktopText = "Let’s design your dream space",
  mobileText = "Let’s talk your dream space",
  onClick, // optional prop for custom action
}) {
  const navigate = useNavigate();

  // fallback click handler
  const handleClick = onClick || (() => navigate("/contact"));

  return (
    <div className="px-1 sm:px-6 md:px-10 py-10 md:py-14 bg-[#F3F0EB]">
      {/* Desktop / Tablet */}
      <div className="hidden mx-auto max-w-7xl md:flex items-center justify-center gap-0 py-6 md:py-12">
        <div  onClick={handleClick} className=" cursor-pointer rounded-full bg-[#0F0F12] text-white px-12 lg:px-48 py-6 text-[28px] lg:text-[48px] leading-none font-light">
          {desktopText}
        </div>
        <button
          type="button"
          onClick={handleClick}
          aria-label="Start project"
          className="h-[96px] w-[96px] grid place-items-center rounded-full bg-[#0F0F12]"
        >
          <ArrowRight className="h-10 w-10 text-white" />
        </button>
      </div>

      {/* Mobile CTA */}
      <div className="md:hidden flex items-center justify-center gap-[.25px]">
        <div className="rounded-full bg-[#0F0F12] text-white px-6 py-4 text-base leading-none font-medium md:font-light">
          {mobileText}
        </div>
        <button
          type="button"
          onClick={handleClick}
          aria-label="Start project"
          className="h-12 w-12 grid place-items-center rounded-full bg-[#0F0F12]"
        >
          <ArrowRight className="h-5 w-5 text-white" />
        </button>
      </div>
    </div>
  );
}
