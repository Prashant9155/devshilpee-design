// src/pages/FeaturedProjectDetail.jsx
import { useParams } from "react-router-dom";
import { projectById } from "./featuredProjects";
import HeroSection from "./HeroSection";
import ProjectOverview from "./featureProject/ProjectOverview";
import PhotoGallery from "./featureProject/PhotoGallery";
import Navbar from "./navbar/Navbar";
import Footer from "./footer/Footer";
import ServicesMarquee from "./ServicesMarquee";
import ProjectsInMotion from "./hero/ProjectsInMotion";
import ContactUsSection from "./hero/ContactUsSection";
import { FooterCTA } from "./footer/FooterCTA";

const marqueeItems = [
  { icon: "/assets/services/icons/icon.png", label: "Interior Design" },
  { icon: "/assets/services/icons/icon1.png", label: "Landscape" },
  { icon: "/assets/services/icons/icon2.png", label: "Architecture" },
  { icon: "/assets/services/icons/icon.png", label: "Interior Design" },
  {
    icon: "/assets/services/icons/icon1.png",
    label: "Spatial Experience / Landscape",
  },
  { icon: "/assets/services/icons/icon2.png", label: "Furniture" },
];

export default function FeaturedProjectDetail() {
  const { id } = useParams(); // /project/:id
  const project = projectById[id];

  if (!project) return <div className="p-12">Project not found.</div>;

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
      <div className="bg-[#F7F3EA] pt-20">
        <ProjectOverview
          title={project.overview.title}
          description={project.overview.description}
          detailsLeft={project.overview.detailsLeft}
          detailsRight={project.overview.detailsRight}
          imageSrc={project.overview.imageSrc}
        />

        <ServicesMarquee items={marqueeItems} />

        <PhotoGallery
          title="Gallery"
          subtitle="We provide the best solutions for your dream home"
          galleryData={project.gallery}
        />
        <ProjectsInMotion />
        <ContactUsSection />
      </div>
      <FooterCTA />
      <Footer />
    </>
  );
}
