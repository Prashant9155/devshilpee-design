import { useEffect, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import ContactUsSection from "./hero/ContactUsSection";

const SESSION_FLAG = "contactOverlayDismissed";

export default function ContactOverlay({
  delayMs = 2500,
  oncePerSession = true,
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

  // Auto open after delay (unless dismissed this session)
  useEffect(() => {
    if (oncePerSession && sessionStorage.getItem(SESSION_FLAG) === "1") return;
    const t = setTimeout(() => setOpen(true), delayMs);
    return () => clearTimeout(t);
  }, [delayMs, oncePerSession]);

  // Close handlers
  const close = useCallback(() => {
    if (oncePerSession) sessionStorage.setItem(SESSION_FLAG, "1");
    setOpen(false);
  }, [oncePerSession]);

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
      className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/60"
      onClick={close} // click on backdrop closes
      aria-modal="true"
      role="dialog"
    >
      <div
        className="relative w-[92%] max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()} // prevent backdrop close when clicking inside
      >
        {/* Close button */}
        <button
          aria-label="Close"
          onClick={close}
          className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/80 text-white hover:bg-black focus:outline-none"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Your form section reused as-is */}
        <ContactUsSection />
      </div>
    </div>,
    document.body
  );
}
