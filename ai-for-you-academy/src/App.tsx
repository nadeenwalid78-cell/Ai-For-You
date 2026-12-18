import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { AppProvider, useApp } from "./context/AppContext";
import { AboutPage } from "./pages/AboutPage";
import { HomePage } from "./pages/HomePage";
import { PricingPage } from "./pages/PricingPage";
import { ProgramsPage } from "./pages/ProgramsPage";
import { SpecificJobsPage } from "./pages/SpecificJobsPage";

function ScrollToTopAndTitle() {
  const { pathname } = useLocation();
  const { language, t } = useApp();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  useEffect(() => {
    const titleMap: Record<string, string> = {
      "/": `${t.brandFull} — ${language === "ar" ? "تعليم عملي للذكاء الاصطناعي" : "Practical AI Learning Paths & Career Sessions"}`,
      "/about": `${t.nav.about} — ${t.brandFull}`,
      "/programs": `${t.programsPage.title} — ${t.brandFull}`,
      "/pricing": `${t.nav.pricing} — ${t.brandFull}`,
      "/specific-jobs": `${t.specificJobsPage.title} — ${t.brandFull}`,
    };
    document.title = titleMap[pathname] ?? t.brandFull;
  }, [pathname, language, t]);

  return null;
}

function AppShell() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9FD] text-[#1E1030] dark:bg-[#18131D] dark:text-[#F8F5FC] transition-colors duration-200">
      <ScrollToTopAndTitle />
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/specific-jobs" element={<SpecificJobsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </AppProvider>
  );
}
