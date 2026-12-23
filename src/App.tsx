import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Navigate, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { Navigation } from "./components/Navigation";
import { HomePage } from "./components/HomePage";
import { SpeakersPage } from "./components/SpeakersPage";
import { SponsorsPage } from "./components/SponsorsPage";
import { SupportPage } from "./components/SupportPage";
import { NewsPage } from "./components/NewsPage";
import { AboutPage } from "./components/AboutPage";
import { AboutTEDPage } from "./components/AboutTEDPage";
import { Footer } from "./components/FooterPage";
import { About } from "./components/converge/About";
import { AboutTedx } from "./components/converge/AboutTedx";
import { ConvergeFooter } from "./components/converge/ConvergeFooter";
import { ConvergeNav } from "./components/converge/ConvergeNav";
import { ConvergePage } from "./components/converge/ConvergePage";
import { NotFoundPage } from "./components/converge/ErrorPages";
import { Speakers } from "./components/converge/Speakers";
import { Sponsors } from "./components/converge/Sponsors";
import { Support } from "./components/converge/Support";

const SITE_TITLE = "TEDxCongaree Vista";

// A new page also needs adding to the rewrites in vercel.json, or its address
// answers with a 404.
const PAGE_TITLES: Record<string, string> = {
  "": "",
  speakers: "Speakers",
  sponsors: "Sponsors",
  support: "Get involved",
  about: "About us",
  "about-ted": "About TEDx",
};

// The 2026 site is separate and lives under /2026.
const PAGE_TITLES_2026: Record<string, string> = {
  "2026": "2026",
  "2026/speakers": "Speakers | 2026",
  "2026/sponsors": "Sponsors | 2026",
  "2026/support": "Support | 2026",
  "2026/news": "News | 2026",
  "2026/about": "About | 2026",
  "2026/about-ted": "About TED | 2026",
};

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const page = location.pathname.replace(/^\/|\/$/g, "");
  const is2026 = page in PAGE_TITLES_2026;
  const pageTitle = { ...PAGE_TITLES, ...PAGE_TITLES_2026 }[page] ?? "Page not found";

  // Update document title on navigation
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} | ${SITE_TITLE}` : SITE_TITLE;
  }, [pageTitle]);

  // Backward-compatibility redirects for legacy hash URLs from the old Carrd site
  useEffect(() => {
    if (!location.hash) return;
    const hashMap: Record<string, string> = {
      "#speakers": "/speakers",
      "#sponsorships": "/sponsors",
      "#support": "/support",
      "#about-us": "/about",
    };
    const redirect = hashMap[location.hash];
    if (redirect) navigate(redirect, { replace: true });
  }, [location.hash, navigate]);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-black via-black/80 to-black">
      {is2026 ? <Navigation /> : <ConvergeNav />}

      <main className="flex-1" id="content">
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
          <motion.div
            key={location.pathname}
            // The Converge pages are dark, and would fade in over a pale background
            initial={is2026 ? { opacity: 0, y: 20 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<ConvergePage />} />
              <Route path="/speakers" element={<Speakers />} />
              <Route path="/sponsors" element={<Sponsors />} />
              <Route path="/support" element={<Support />} />
              <Route path="/about" element={<About />} />
              <Route path="/about-ted" element={<AboutTedx />} />
              <Route path="/2026" element={<HomePage />} />
              <Route path="/2026/speakers" element={<SpeakersPage />} />
              <Route path="/2026/sponsors" element={<SponsorsPage />} />
              <Route path="/2026/support" element={<SupportPage />} />
              <Route path="/2026/news" element={<NewsPage />} />
              <Route path="/2026/about" element={<AboutPage />} />
              <Route path="/2026/about-ted" element={<AboutTEDPage />} />
              <Route path="/2027" element={<Navigate to="/" replace />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer lives outside AnimatePresence to avoid being clipped during transitions */}
      {is2026 ? <Footer /> : <ConvergeFooter />}
    </div>
  );
}
