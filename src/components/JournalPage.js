import React, { useMemo } from "react";
import Navbar from "./navbar/Navbar";
import { JOURNAL } from "./journal/JOURNAL";
import { LatestArticle } from "./journal/LatestArticle";
import { OurJournalGrid } from "./journal/OurJournalGrid";
import ContactUsSection from "./hero/ContactUsSection";
import { FooterCTA } from "./footer/FooterCTA";
import Footer from "./footer/Footer";

const JournalPage = () => {
  const latest = useMemo(() => JOURNAL[0], []);
  const rest = useMemo(() => JOURNAL.slice(1), []);

  return (
    <>
      <Navbar logo="/logo.png" borderClr="#fff" />
      <LatestArticle article={latest} />
      
      {/* Our Journal Title & Subtitle */}
      <div className="w-full bg-[#F6F1E9] pt-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pb-8">
          <div className="text-center">
            <h2 className="text-2xl md:text-[32px] font-semibold text-[#2B2B2B]">
              Our Journal
            </h2>
            <p className="mt-2 text-sm text-[#6A6A6A] max-w-2xl mx-auto">
              Catch up with our latest news and stay in the loop on recent updates!
            </p>
          </div>
        </div>
      </div>
      
      <OurJournalGrid articles={rest} />
      <ContactUsSection />
      <FooterCTA />
      <Footer />
    </>
  );
};

export default JournalPage;
