import { Link, useNavigate, useLocation } from "react-router-dom";
import { useCallback } from "react";

/* ===================== Footer ===================== */
export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  // Scroll targets config
  const scrollTargets = { Services: "services" };

  // Desktop nav + legals
  const nav = [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
    { label: "Works", to: "/works" },
    { label: "Services", to: "/" }, // Services will use scroll-to instead
    { label: "Journal", to: "/journal" },
    { label: "Contact Us", to: "/contact" },
  ];

  const legal = [
    { label: "Terms & Condition", to: "/refund-policy" },
    { label: "Privacy & Policy", to: "/privacy-policy" },
    { label: "Cookies", to: "/cookies-policy" },
  ];

  // Mobile columns
  const company = [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
    { label: "Services", to: "/" },
    { label: "Blogs", to: "/journal" },
    { label: "Testimonials", to: "/work" },
  ];

  const others = [
    { label: "Contact Us", to: "/contact" },
    { label: "Privacy Policy", to: "/privacy-policy" },
    { label: "Refund Policy", to: "/refund-policy" },
    { label: "Cancellation Policy", to: "/cancellation-policy" },
    { label: "Terms & Conditions", to: "/booking-policy" },
  ];

  // Handle scroll-to-services logic (same as Navbar)
  const handleNavClick = useCallback((e, label) => {
    const targetId = scrollTargets?.[label];
    if (!targetId) return; // No scroll target, allow default navigation

    e.preventDefault();

    const tryScroll = () => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return true;
      }
      return false;
    };

    const homeRoute = "/";
    const homePaths = new Set([homeRoute, "/", "/home"]);

    // If already on home, try to scroll immediately
    if (homePaths.has(location.pathname)) {
      if (tryScroll()) return;

      // Poll if element not yet mounted
      let attempts = 0;
      const interval = 100;
      const maxAttempts = 30;
      const timer = setInterval(() => {
        attempts += 1;
        if (tryScroll() || attempts >= maxAttempts) {
          clearInterval(timer);
        }
      }, interval);
      return;
    }

    // Not on home — navigate there first
    if (location.pathname !== homeRoute) {
      navigate(homeRoute);
    }

    // Poll for element after navigation
    let attempts = 0;
    const interval = 100;
    const maxAttempts = 30;
    const timer = setInterval(() => {
      attempts += 1;
      if (tryScroll() || attempts >= maxAttempts) {
        clearInterval(timer);
      }
    }, interval);
  }, [location.pathname, navigate, scrollTargets]);

  return (
    <footer className="w-full bg-[#F3F0EB] text-[#161616]">
      {/* ======================= MAIN GRID ======================= */}
      <div className="mx-auto max-w-7xl pb-12 md:pb-16">
        {/* Desktop/Tablet layout */}
        <div className="hidden md:grid grid-cols-12 gap-x-8 gap-y-10 pt-14">
          {/* Left block */}
          <div className="col-span-6">
            <div className="flex flex-col items-start justify-center space-y-2">
              <img
                src="/blackDsktopLogo.png"
                alt="Devshilpee"
                className="w-24 mx-24"
              />

              <img
                src="/assets/footer/workLogo.png"
                alt="services"
                className="w-72"
              />
            </div>
            <p className="text-[18px] text-start text-[#2B2B2B] my-4">
              Crafting Interiors with Elegance and Precision
            </p>

            {/* socials */}
            <div className="flex gap-4">
              {[
                { k: "ig", to: "https://instagram.com" },
                { k: "x", to: "https://x.com" },
                { k: "in", to: "https://linkedin.com" },
              ].map(({ k, to }) => (
                <a
                  key={k}
                  href={to}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={k}
                >
                  <SocialIcon k={k} />
                </a>
              ))}
            </div>
          </div>

          {/* Right block */}
          <div className="col-span-6 flex flex-col items-end">
            {/* inline nav */}
            <ul className="flex items-center gap-8 text-[18px]">
              {nav.map((n) => (
                <li
                  key={n.label}
                  className="hover:underline underline-offset-4"
                >
                  {n.label === "Services" ? (
                    <a
                      href="#"
                      onClick={(e) => handleNavClick(e, n.label)}
                      className="cursor-pointer"
                    >
                      {n.label}
                    </a>
                  ) : (
                    <Link to={n.to}>{n.label}</Link>
                  )}
                </li>
              ))}
            </ul>

            {/* contact info */}
            <div className="mt-8 text-right space-y-3 text-sm ">
              <div className="flex items-center gap-1 justify-end">
                <strong>Delhi, India</strong>
                <img
                  src="/assets/footer/location.png"
                  alt="localtion-icon"
                  className="w-6 "
                />
              </div>

              <p className="text-[#444444]/50">
                DEVSHILPEE, D-476, near AAP ka Bazar, Block D, <br /> Sector 7
                Dwarka, Dwarka, Delhi, 110075
              </p>
              <p>+91 9769690070</p>
              <p>
                <a href="mailto:hello@interor.com" className="hover:underline">
                  hello@devshilpee.com
                </a>
              </p>
            </div>
          </div>

          {/* divider */}
          <div className="col-span-12 border-t border-black/20 mt-6" />

          {/* bottom row */}
          <div className="col-span-6">
            <p className="text-[16px] text-start text-[#2B2B2B]">
              Interior 2026 all rights reserved
            </p>
          </div>
          <div className="col-span-6">
            <ul className="flex items-center justify-end gap-10 text-[16px]">
              {legal.map((l) => (
                <li
                  key={l.label}
                  className="hover:underline underline-offset-4"
                >
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mobile layout */}
        <div className="md:hidden pt-4 px-2">
          <img
            src="/mobileFooterLogo.png"
            alt="Devshilpee"
            className="h-20 mx-auto"
          />

          <div className="flex items-center justify-center gap-3 mb-10 mt-4">
            {[
              { k: "in", to: "https://linkedin.com" },
              { k: "ig", to: "https://instagram.com" },
              { k: "fb", to: "https://facebook.com" },
              { k: "x", to: "https://x.com" },
            ].map(({ k, to }) => (
              <a
                key={k}
                href={to}
                target="_blank"
                rel="noreferrer"
                aria-label={k}
              >
                <SocialIcon k={k} />
              </a>
            ))}
          </div>

          {/* link groups */}
          <div className="grid grid-cols-2 gap-x-10 gap-y-6 mb-10 text-start">
            <div>
              <h5 className="font-semibold text-[20px] mb-4">Company</h5>
              <ul className="space-y-4 text-sm">
                {company.map((c) => (
                  <li key={c.label}>
                    {c.label === "Services" ? (
                      <a
                        href="#"
                        onClick={(e) => handleNavClick(e, c.label)}
                        className="hover:underline cursor-pointer"
                      >
                        {c.label}
                      </a>
                    ) : (
                      <Link to={c.to} className="hover:underline">
                        {c.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="font-semibold text-[20px] mb-4">Others</h5>
              <ul className="space-y-4 text-sm">
                {others.map((o) => (
                  <li key={o.label}>
                    <Link to={o.to} className="hover:underline">
                      {o.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* badges row */}
          <div className="flex items-center justify-between mb-6">
            <img
              src="/assets/footer/indic.png"
              alt="made by indiclancers"
              className="w-48"
            />
          </div>
          <div className="flex items-center justify-between">
            <p className="text-[12px] text-[#2B2B2B]">
              Copyright © Devshilpee 2026.
            </p>
            <img
              src="/assets/footer/indic.png"
              alt="made by indiclancers"
              className="w-24"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            />
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ k, alt }) {
  const map = {
    ig: "/assets/footer/insta.png",
    fb: "/assets/footer/fb.png",
    x: "/assets/footer/x.png",
    in: "/assets/footer/linkdn.png",
  };
  const src = map[k] || map.in;

  return (
    <img
      src={src}
      alt={alt || k}
      className="h-10 w-10 md:h-10 md:w-10  object-contain"
      loading="lazy"
      decoding="async"
    />
  );
}
