import React from "react";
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

export default function HeroPage() {
  const title = ["Crafting Interiors with", "Elegance and Precision"];
  const subtitle =
    "At Interior, we transform spaces with meticulous attention to detail and a touch of elegance.";
  const ctas = [
    { label: "Explore Work", href: "works", variant: "solid" },
    { label: "About Smriti Richa", href: "about", variant: "outline" },
  ];
  const brandLine = "DEV SHILPEE ARCHITECTS by Smriti Richa";
  const logos = [
    { src: "/assets/home/logo.png", width: 96 },
    { src: "/assets/home/logo1.png", width: 96 },
    { src: "/assets/home/logo2.png", width: 96 },
    { src: "/assets/home/logo3.png", width: 96 },
    { src: "/assets/home/logo4.png", width: 96 },
    { src: "/assets/home/logo5.png", width: 96 },
    { src: "/assets/home/logo6.png", width: 96 },
  ];

  return (
    <div className="relative">

      <div className="fixed bottom-6 right-0 lg:top-[42rem] z-10 lg:right-4 flex-col items-center space-y-2">
        {/* <img src="/assets/home/whtsapp.png" alt="whatsapp-connect" className="w-8 lg:w-12 shadow-xl cursor-pointer" /> */}
        <img src="/assets/home/call.png" alt="call-connect" className="w-10 lg:w-16 cursor-pointer" />
      </div>
      <Navbar logo="/logo.png" borderClr = "#fff" />
      <HeroSection
        titleLines={title}
        subtitle={subtitle}
        ctas={ctas}
        brandLine={brandLine}
        logos={logos}
        bgImage="/assets/home/bg.png"
        
      />
      <VisionSection />
      <ProjectsInMotion />
      <FeaturedProjects />
      <ServicesShowcase />
      <StudioEthosSection />
      <ProcessSection />
      <TestimonialShowcase />
      <ContactUsSection />
      <FooterCTA />
      <Footer />
    </div>
  );
}
