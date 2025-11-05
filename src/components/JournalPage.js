import Footer from "./footer/Footer";
import HeroSection from "./HeroSection";
import { ArticleDetail } from "./journal/ArticleDetail";
import { LatestArticle } from "./journal/LatestArticle";
import { OurJournalGrid } from "./journal/OurJournalGrid";
import Navbar from "./navbar/Navbar";
// src/components/journal/JournalPage.jsx
import { useMemo, useState } from "react";
import { JOURNAL } from "./journal/JOURNAL";
import ContactUsSection from "./hero/ContactUsSection";
import { FooterCTA } from "./footer/FooterCTA";


const JournalPage = () => {
  const title = ["Journal"];
  const subtitle =
    "At Dev Shilpee, we transform spaces with meticulous attention to detail and a touch of elegance Our expert designers create bespoke interiors that perfectly reflect your style and needs.";
  const ctas = [
    { label: "Explore Work", href: "#works", variant: "solid" },
    { label: "About Smriti Richa", href: "#about", variant: "outline" },
  ];

    const [active, setActive] = useState(null);
  const latest = useMemo(() => JOURNAL[0], []);
  const rest = useMemo(() => JOURNAL.slice(1), []);

  if (active) {
    return <ArticleDetail article={active} onBack={() => setActive(null)} />;
  }
  return (
    <>
      <Navbar />

      <HeroSection
        titleLines={title}
        subtitle={subtitle}
        ctas={ctas}
        bgImage="/assets/home/bg.png"
      />
      <LatestArticle article={latest} onReadMore={setActive} />
      <OurJournalGrid articles={rest} onOpen={setActive} />
      <ContactUsSection />
      <FooterCTA />
      <Footer />
    </>
  );
};

export default JournalPage;
