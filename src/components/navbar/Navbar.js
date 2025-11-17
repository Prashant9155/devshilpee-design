import React from "react";
import { NavLink, Link, useNavigate, useLocation } from "react-router-dom";

export default function Navbar({
  menuItems = ["Home", "About Us", "Works", "Services", "Journal"],
  logoMobile = "/logo.png",
  logoDesktop = "/logo.png",
  logoAlt = "logo",
  menuColor = "#ffffff",
  menuColorMbl = "#ffffff",
  contactBg = "#f4ede2",
  contactTxt = "#444444",
  borderClr = "#000000",
  routeMap = {
    Home: "/",
    "About Us": "/about",
    Works: "/works",
    Journal: "/journal",
  },
  scrollTargets = { Services: "services" },
  scrolledBg = "bg-black/40 backdrop-blur-sm",
  defaultBg = "bg-transparent",
}) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navigate = useNavigate();
  const location = useLocation();

  // Helper to resolve a label → path
  const resolvePath = (label) => {
    if (routeMap && routeMap[label]) return routeMap[label];
    const slug = label.toLowerCase().replace(/\s+/g, "-");
    return `/${slug}`;
  };

  const getLinkClass = ({ isActive }) =>
    `transition-opacity ${isActive ? "opacity-100" : "opacity-80"} hover:opacity-100`;

  // Modified handleNavClick to ensure "services" scrolls on the home route
  const handleNavClick = (e, label, to) => {
    const targetId = scrollTargets?.[label];
    // If there's no scroll target, default behaviour (navigation) allowed
    if (!targetId) return;

    // Prevent default navigation — we'll control it
    e.preventDefault();

    const tryScroll = () => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return true;
      }
      return false;
    };

    // Define what counts as a "home" route — include routeMap['Home'] if provided
    const homeRoute = routeMap?.Home || "/";
    const homePaths = new Set([homeRoute, "/", "/home"]);

    // If we're already on a home-like path, try to scroll immediately
    if (homePaths.has(location.pathname)) {
      if (tryScroll()) {
        // scrolled successfully — nothing else to do
        return;
      }
      // If element isn't mounted yet (rare on same page), poll briefly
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

    // Not on home — navigate to homeRoute first (only if different), then poll & scroll
    if (homeRoute && location.pathname !== homeRoute) {
      navigate(homeRoute);
    }

    // Poll for the element after navigation/mount (allows React to mount the section)
    let attempts = 0;
    const interval = 100; // ms
    const maxAttempts = 30; // ~3s
    const timer = setInterval(() => {
      attempts += 1;
      if (tryScroll() || attempts >= maxAttempts) {
        clearInterval(timer);
      }
    }, interval);
  };

  return (
    <header
      style={{
        borderBottom: `0.10px solid ${borderClr}`,
      }}
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled ? scrolledBg : defaultBg
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <nav className="flex items-center justify-between min-h-16 px-6 md:px-8 py-2">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3">
              <img
                src={logoMobile}
                alt={logoAlt}
                className="w-12 md:w-20 object-cover md:hidden"
              />
              <img
                src={logoDesktop}
                alt={logoAlt}
                className="hidden md:block h-16 w-16 object-cover"
              />
            </Link>
          </div>

          <div className="hidden md:flex md:gap-10 md:justify-center">
            {menuItems.map((item) => {
              const to = resolvePath(item);
              return (
                <NavLink
                  key={item}
                  to={to}
                  className={getLinkClass}
                  style={{ color: menuColor }}
                  onClick={(e) => handleNavClick(e, item, to)}
                >
                  {item}
                </NavLink>
              );
            })}
          </div>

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
                      onClick={(e) => {
                        handleNavClick(e, item, to);
                        setMobileOpen(false);
                      }}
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
      </div>
    </header>
  );
}
