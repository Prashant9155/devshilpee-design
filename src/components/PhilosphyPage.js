import Navbar from "./navbar/Navbar";
import HeroSection from "./HeroSection";

import Footer from "./footer/Footer";
import SubHero from "./philosphy/SubHero";
import EditorialSection from "./philosphy/EditorialSection";
import ContactUsSection from "./hero/ContactUsSection";
import { FooterCTA } from "./footer/FooterCTA";

export const PhiloshpyPage = () => {
   const title = ["Philosophy"];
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
         <Navbar logo="/logo.png" />
           <HeroSection titleLines={title} subtitle={subtitle} ctas={ctas} logos={logos} bgImage="/assets/home/bg.png" />
           <SubHero />
           <EditorialSection />
           <ContactUsSection />
           <FooterCTA />
           <Footer />
     </>
   )
}
