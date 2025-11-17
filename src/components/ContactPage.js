import React from "react";
import HeroSection from "./HeroSection";
import Navbar from "./navbar/Navbar";
import ContactUsSection from "./hero/ContactUsSection";
import Footer from "./footer/Footer";
import VisionSection from "./hero/VisionSection";
import VisitUs from "./hero/VisitUs";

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
      <ContactUsSection />
      <VisitUs />
      <Footer />
    </>
  );
};

export default ContactPage;
