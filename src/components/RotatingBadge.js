import React from "react";

/**
 * RotatingBadge Component
 * - Reusable rotating image (e.g., badge, logo, etc.)
 * - Accepts props:
 *   @param {string} src - image source path
 *   @param {string} alt - alt text
 *   @param {string} size - tailwind size (e.g., 'h-20 w-20')
 *   @param {string} className - extra tailwind classes (for positioning)
 *   @param {number} duration - rotation speed in seconds (default 10)
 */

export default function RotatingBadge({
  src = "/assets/home/Badge.png",
  alt = "Rotating badge",
  size = "h-20 w-20 md:h-32 md:w-32",
  className = "",
  duration = 10,
}) {
  return (
    <img
      src={src}
      alt={alt}
      className={`pointer-events-none select-none animate-spin will-change-transform ${size} ${className}`}
      style={{ animationDuration: `${duration}s` }}
    />
  );
}
