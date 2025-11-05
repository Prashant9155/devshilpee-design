import { Link } from "react-router-dom";

/* ===================== Footer ===================== */
export default function Footer() {
  // Desktop nav + legals
  const nav = [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
    { label: "Services", to: "/journal" },
    { label: "Portfolio", to: "/works" },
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
    { label: "Gallery", to: "/gallery" },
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

  return (
    <footer className="w-full bg-[#F3F0EB] text-[#161616]">
      {/* ======================= MAIN GRID ======================= */}
      <div className="mx-auto max-w-7xl pb-12 md:pb-16">
        {/* Desktop/Tablet layout */}
        <div className="hidden md:grid grid-cols-12 gap-x-8 gap-y-10 pt-14">
          {/* Left block */}
          <div className="col-span-6">
            <img
              src="/footerLogo1.png"
              alt="Devshilpee"
              className="h-12 mb-6"
            />
            <p className="text-[18px] text-start text-[#2B2B2B] mb-6">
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
                  <Link to={n.to}>{n.label}</Link>
                </li>
              ))}
            </ul>

            {/* contact info */}
            <div className="mt-8 text-right space-y-3 text-[18px]">
              <p>123 Design Street, Creativity City, Country</p>
              <p>+123-456-7890</p>
              <p>
                <a href="mailto:hello@interor.com" className="hover:underline">
                  hello@interor.com
                </a>
              </p>
            </div>
          </div>

          {/* divider */}
          <div className="col-span-12 border-t border-black/20 mt-6" />

          {/* bottom row */}
          <div className="col-span-6">
            <p className="text-[16px] text-start text-[#2B2B2B]">
              Interior 2024 all rights reserved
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
            className="h-20 mb-10"
          />

          <h4 className="text-[18px] font-semibold mb-4 text-start">
            Follow Us
          </h4>
          <div className="flex gap-3 mb-10">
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
                    <Link to={c.to} className="hover:underline">
                      {c.label}
                    </Link>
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
              Copyright © Devshilpee 2024.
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
