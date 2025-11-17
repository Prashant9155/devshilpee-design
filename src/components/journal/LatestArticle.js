import Marquee from "react-fast-marquee";
import { Link } from "react-router-dom";

export function LatestArticle({ article }) {
  const logos = [
    { src: "/assets/home/logo.png", width: 96 },
    { src: "/assets/home/logo1.png", width: 96 },
    { src: "/assets/home/logo2.png", width: 96 },
    { src: "/assets/home/logo3.png", width: 96 },
    { src: "/assets/home/logo4.png", width: 96 },
    { src: "/assets/home/logo5.png", width: 96 },
    { src: "/assets/home/logo6.png", width: 96 },
  ];

  const hasLogos = Array.isArray(logos) && logos.length > 0;
  return (
    <section className="w-full bg-[#F3F0EB]">
      <div className="w-full">
        <div
          className="
            overflow-hidden shadow-sm
            rounded-b-xl lg:rounded-b-[5rem] max-h-[40rem]  lg:min-h-screen relative
          "
        >
          {/* Background Image */}
          <div
            className="
              h-[30rem] lg:min-h-screen w-full inset-0
              bg-center bg-cover rounded-b-3xl
            "
            style={{ backgroundImage: `url(${article.cover})` }}
            aria-hidden="true"
          />

          {/* Foreground Content */}
          <div
            className="
              absolute inset-x-0 top-24 
              px-5 sm:px-6 lg:px-24 py-5
              max-w-7xl mx-auto
              lg:max-w-none lg:mx-0  /* FULL WIDTH ON DESKTOP */
            "
            style={{ pointerEvents: "none" }}
          >
            <div className="block md:hidden text-white z-50 ">
              {/* <p className="mt-2 text-2xl sm:text-3xl font-medium"></p> */}

              <div className="flex flex-col gap-4 space-y-2">
                <div className="text-center">
                  <h1 className="title font-semibold text-3xl">
                    Latest Articles
                  </h1>
                  <h4 className="subtitle text-base my-3">
                    At Interior, we transform spaces with meticulous attention
                    to detail and a touch of elegance. Our expert designers
                    create bespoke interiors that perfectly reflect your style
                    and needs.
                  </h4>
                </div>

                <div
                  className="mt-4 flex gap-3"
                  style={{ pointerEvents: "auto" }}
                >
                  <Link
                    to="/works"
                    className="inline-flex items-center rounded-full bg-white text-black text-sm px-6 py-2"
                  >
                    Explore Works
                  </Link>

                  <Link to="/about" className="inline-flex items-center rounded-full border border-white/40 text-white text-sm px-5 py-2 hover:bg-white hover:text-black transition">
                    About Smrita Rita
                  </Link>
                </div>

                {/* Logos Marquee */}
                {hasLogos && (
                  <div
                    className="w-full md:hidden mt-12 "
                    style={{ pointerEvents: "auto" }}
                  >
                    <Marquee gradient={false} speed={40} pauseOnHover={true}>
                      {logos.map((logo, idx) => (
                        <img
                          key={idx}
                          src={logo.src}
                          alt={`logo-${idx}`}
                          style={{ width: logo.width || 80, marginRight: 48 }}
                          className="inline-block opacity-90"
                        />
                      ))}
                    </Marquee>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
