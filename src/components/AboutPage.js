import Navbar from "./navbar/Navbar";
import HeroSection from "./HeroSection";
import VisionSection from "./hero/VisionSection";
import ProjectsInMotion from "./hero/ProjectsInMotion";
import FeaturedProjects from "./hero/FeaturedProjects";
import ServicesShowcase from "./hero/ServicesShowcase";
import StudioEthosSection from "./hero/StudioEthosSection";
import ProcessSection from "./hero/ProcessSection";
import TestimonialShowcase from "./hero/TestimonialShowcase";
import ContactUsSection from "./hero/ContactUsSection";
import Footer from "./footer/Footer";
import { FooterCTA } from "./footer/FooterCTA";
import AboutUs from "./about/AboutUs";
import OurExperties from "./about/OurExperties";
import About from "./about/About";

export const AboutPage = () => {
  const title = ["About Us"];
  const subtitle =
    "At Dev Shilpee, we transform spaces with meticulous attention to detail and a touch of elegance Our expert designers create bespoke interiors that perfectly reflect your style and needs.";
  const ctas = [
    { label: "Explore Work", href: "#works", variant: "solid" },
    { label: "About Smriti Richa", href: "#about", variant: "outline" },
  ];
  const logos = [
    "/assets/home/logo.png",
    "/assets/home/logo1.png",
    "/assets/home/logo2.png",
    "/assets/home/logo3.png",
    "/assets/home/logo4.png",
  ];
  return (
    <>
      <Navbar
        /* Dark logos for light page background */
        logoMobile="/blackMblLogo.png"
        logoDesktop="/blackDsktopLogo.png"
        menuColor="#000000"
        menuColorMbl="#ffffff"
        contactBg="#444444"
        contactTxt="#ffffff"
        scrolledBg="bg-[#F3F0EB] backdrop-blur"
      />
      <AboutUs />
      <About />
      {/* <TestimonialShowcase /> */}
      <ContactUsSection />
      <FooterCTA />
      <Footer />
    </>
  );
};
