// App.jsx
import "./App.css";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { useEffect } from "react";
import HeroPage from "./components/HeroPage";
import { AboutPage } from "./components/AboutPage";
import { WorkPage } from "./components/WorkPage";
import FeaturedProjectDetail from "./components/FeaturedProjectDetail";
import JournalPage from "./components/JournalPage";
import ContactPage from "./components/ContactPage";
import PrivacyPolicy from "./components/policy/PrivacyPolicy";
import RefundPolicy from "./components/policy/RefundPolicy";
import CancelationPolicy from "./components/policy/CancelationPolicy";
import BookingPolicy from "./components/policy/BookingPolicy";
import CookiesPolicy from "./components/policy/CookiesPolicy";
import ContactOverlay from "./components/ContactOverlay";
import ArticleDetailPage from "./components/journal/ArticleDetailPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="fixed bottom-20 right-1 lg:top-[38rem] z-10 lg:right-6 flex-col items-center space-y-2">
        <img
          src="/assets/home/whtsapp.png"
          alt="whatsapp-connect"
          onClick={() => window.open("https://wa.me/919769690070", "_blank")}
          className="w-8 lg:w-14 cursor-pointer hover:opacity-80 transition"
        />
      </div>
      {/* ⬇️ Auto-open contact form overlay after ~2.5s on every page load/refresh */}
      <ContactOverlay delayMs={2500} />

      <Routes>
        <Route path="/" element={<HeroPage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/works" element={<WorkPage />} />
        <Route path="/services/:id" element={<FeaturedProjectDetail />} />
        <Route path="/journal" element={<JournalPage />} />
        <Route path="/journal/:id" element={<ArticleDetailPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/cancellation-policy" element={<CancelationPolicy />} />
        <Route path="/booking-policy" element={<BookingPolicy />} />
        <Route path="/cookies-policy" element={<CookiesPolicy />} />
        {/* <Route path="*" element={<div>Not Found</div>} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
