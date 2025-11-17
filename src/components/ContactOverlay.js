import { useEffect, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import ContactForm from "./ContactForm";

const SESSION_OVERLAY_SHOWN = "contactOverlayShown";

export default function ContactOverlay({
  delayMs = 2500,
}) {
  const [open, setOpen] = useState(false);

  // Lock body scroll when open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Auto open after delay only once per session (on page refresh or first visit)
  useEffect(() => {
    // Check if overlay was already shown this session
    if (sessionStorage.getItem(SESSION_OVERLAY_SHOWN) === "true") return;

    const t = setTimeout(() => {
      setOpen(true);
      // Mark that overlay has been shown this session
      sessionStorage.setItem(SESSION_OVERLAY_SHOWN, "true");
    }, delayMs);
    return () => clearTimeout(t);
  }, [delayMs]);

  // Close handlers
  const close = useCallback(() => {
    setOpen(false);
  }, []);

  // Close on ESC
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/60 overflow-hidden"
      onClick={close}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="relative w-[92%] max-w-2xl rounded-2xl bg-white shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          aria-label="Close"
          onClick={close}
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/80 text-white hover:bg-black focus:outline-none"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Scrollable form content */}
        <div className="overflow-y-auto p-6 sm:p-8 md:p-10">
          <div className="mb-6">
            <div className="mb-2 flex items-center gap-2">
              <span className="h-[2px] w-8 bg-[#C7A57B]" />
              <p className="text-[11px] font-semibold tracking-[0.15em] text-[#9F8563] uppercase">
                Contact Us
              </p>
            </div>

            <h2 className="text-[#222222] font-medium text-[24px] sm:text-[32px] leading-tight">
              How can we help you?
            </h2>
            <p className="mt-3 max-w-xl text-[13px] sm:text-[14px] leading-6 text-[#737373]">
              Got a question or need assistance? Our team is here to support you.
            </p>
          </div>

          {/* Compact form */}
          <ContactForm compact={true} />
        </div>
      </div>
    </div>,
    document.body
  );
}
