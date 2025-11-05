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
    { label: "Explore Work", href: "#works", variant: "solid" },
    { label: "About Smriti Richa", href: "#about", variant: "outline" },
  ];
  const brandLine = "DEV SHILPEE ARCHITECTS by Smriti Richa";
  const logos = [
    "/assets/home/logo.png",
    "/assets/home/logo1.png",
    "/assets/home/logo2.png",
    "/assets/home/logo3.png",
    "/assets/home/logo4.png",
  ];

  return (
    <div>
      <Navbar logo="/logo.png" />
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
