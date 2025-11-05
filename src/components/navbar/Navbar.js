import React, { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";

export default function Navbar({
  menuItems = ["Home", "About Us", "Works", "Philosophy", "Journal"],
  /** Separate logos for responsive needs */
  logoMobile = "/logo.png",
  logoDesktop = "/logo.png",
  logoAlt = "logo",

  /** Center menu color (desktop & mobile list) */
  menuColor = "#ffffff",
  menuColorMbl ="#ffffff",
  contactBg = "#f4ede2",
  contactTxt = "#444444",

  /** Optional override for specific labels → paths */
  routeMap = {
    Home: "/",
    "About Us": "/about",
    Works: "/work",
    Philosophy: "/philosophy",
    Journal: "/journal",
  },

  /** Header backgrounds */
  scrolledBg = "bg-black/40 backdrop-blur-sm",
  defaultBg = "bg-transparent",
}) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const resolvePath = (label) => {
    if (routeMap[label]) return routeMap[label];
    const slug = label.toLowerCase().replace(/\s+/g, "-");
    return `/${slug}`;
  };

  const getLinkClass = ({ isActive }) =>
    `transition-opacity ${isActive ? "opacity-100" : "opacity-80"} hover:opacity-100`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b-[0.25px] transition-colors duration-300 ${
        scrolled ? scrolledBg : defaultBg
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Top row */}
        <nav className="flex items-center justify-between min-h-16 px-6 md:px-8">
          {/* Logo (left) */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3">
              {/* Mobile logo */}
              <img
                src={logoMobile}
                alt={logoAlt}
                className="w-12 md:w-20 object-cover md:hidden"
              />
              {/* Desktop logo */}
              <img
                src={logoDesktop}
                alt={logoAlt}
                className="hidden md:block h-16 w-16 object-cover"
              />
            </Link>
          </div>

          {/* Center menu (desktop) */}
          <div className="hidden md:flex md:gap-10 md:justify-center">
            {menuItems.map((item) => {
              const to = resolvePath(item);
              return (
                <NavLink
                  key={item}
                  to={to}
                  className={getLinkClass}
                  style={{ color: menuColor }}
                >
                  {item}
                </NavLink>
              );
            })}
          </div>

          {/* Contact + Hamburger */}
          <div className="flex items-center gap-[.2px]">
            <a
              href="/contact"
              className="hidden md:inline-block px-5 py-2 rounded-full font-medium shadow-sm"
              style={{ backgroundColor: contactBg, color: contactTxt }}
            >
              Contact Us
            </a>

            <a
              href="/contact"
              className="inline-flex items-center gap-2 md:hidden px-5 py-1 rounded-full font-medium"
              style={{ backgroundColor: contactBg, color: contactTxt }}
            >
              Contact Us
            </a>

            <button
              className="md:hidden inline-flex items-center justify-center p-2 rounded-full shadow"
              aria-expanded={mobileOpen}
              aria-label="Toggle menu"
              onClick={() => setMobileOpen((v) => !v)}
              style={{ backgroundColor: contactBg, color: contactTxt }}
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile dropdown INSIDE header so height expands */}
        <div
          className={`
            md:hidden overflow-hidden transition-[max-height] duration-300
            ${mobileOpen ? "max-h-96 w-full" : "max-h-0"}
          `}
        >
          <div className="">
            <div className="rounded px-8 py-8 bg-black/80 backdrop-blur-sm">
              <div className="flex flex-col gap-3">
                {menuItems.map((item) => {
                  const to = resolvePath(item);
                  return (
                    <NavLink
                      key={item}
                      to={to}
                      className="text-base"
                      onClick={() => setMobileOpen(false)}
                      style={{ color: menuColorMbl }}
                    >
                      {item}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        {/* End mobile dropdown */}
      </div>
    </header>
  );
}
