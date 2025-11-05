import React from "react";
import HeroSection from "./HeroSection";
import Navbar from "./navbar/Navbar";
import ContactUsSection from "./hero/ContactUsSection";
import Footer from "./footer/Footer";

const ContactPage = () => {
  const title = ["Contact Us"];
  const subtitle =
    "At Dev Shilpee, we transform spaces with meticulous attention to detail and a touch of elegance Our expert designers create bespoke interiors that perfectly reflect your style and needs.";
  const ctas = [
    { label: "Explore Work", href: "#works", variant: "solid" },
    { label: "About Smriti Richa", href: "#about", variant: "outline" },
  ];
  return (
    <>
    <Navbar />
      <HeroSection
        titleLines={title}
        subtitle={subtitle}
        ctas={ctas}
        bgImage="/assets/home/bg.png"
      />
      <ContactUsSection />
      <Footer />
    </>
  );
};

export default ContactPage;
