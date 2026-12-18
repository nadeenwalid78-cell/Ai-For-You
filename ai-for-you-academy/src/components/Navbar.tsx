import { useState } from "react";
import { Globe, Menu, Moon, Sun, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { BrandLogo } from "./BrandLogo";

export function Navbar() {
  const { theme, toggleTheme, language, toggleLanguage, t } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: t.nav.home, to: "/", end: true },
    { label: t.nav.about, to: "/about", end: false },
    { label: t.nav.programs, to: "/programs", end: false },
    { label: t.nav.specificJobs, to: "/specific-jobs", end: false },
    { label: t.nav.pricing, to: "/pricing", end: false },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7DFF2] bg-[#FBF9FD]/92 backdrop-blur-md dark:border-[#32263F] dark:bg-[#18131D]/92 transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Logo */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          aria-label={t.brandFull}
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C3AED] rounded-md"
        >
          <BrandLogo size="header" />
        </Link>

        {/* Zone 2: Clean Single-Line Route Navigation Links */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C3AED] ${
                  isActive
                    ? "text-[#6D28D9] dark:text-[#C084FC]"
                    : "text-[#4D3E63] hover:text-[#1E1030] dark:text-[#C5B8D9] dark:hover:text-[#F8F5FC]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#7C3AED] dark:bg-[#C084FC]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Language Switcher, Theme Toggle & Primary Action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#E7DFF2] bg-white px-3 text-xs font-semibold text-[#1E1030] transition-colors duration-150 hover:border-[#C4B5FD] hover:bg-[#F5F0FA] dark:border-[#342940] dark:bg-[#221B29] dark:text-[#F8F5FC] dark:hover:border-[#6D28D9] dark:hover:bg-[#2B2234] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED]"
            aria-label={language === "en" ? "Switch language to Arabic" : "Switch language to English"}
          >
            <Globe className="h-3.5 w-3.5 text-[#6D28D9] dark:text-[#C084FC]" aria-hidden="true" />
            <span>{language === "en" ? t.controls.switchToArabic : t.controls.switchToEnglish}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E7DFF2] bg-white text-[#1E1030] transition-colors duration-150 hover:border-[#C4B5FD] hover:bg-[#F5F0FA] dark:border-[#342940] dark:bg-[#221B29] dark:text-[#F8F5FC] dark:hover:border-[#6D28D9] dark:hover:bg-[#2B2234] shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED]"
            aria-label={theme === "dark" ? t.controls.lightMode : t.controls.darkMode}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-[#C084FC]" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-[#6D28D9]" aria-hidden="true" />
            )}
          </button>

          <Link
            to="/programs"
            className="hidden sm:inline-flex h-10 items-center justify-center rounded-lg bg-[#6D28D9] px-4 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#5B21B6] dark:bg-[#9333EA] dark:hover:bg-[#A855F7] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED]"
          >
            {t.nav.startLearning}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E7DFF2] bg-white text-[#1E1030] md:hidden dark:border-[#342940] dark:bg-[#221B29] dark:text-[#F8F5FC] cursor-pointer"
            aria-label={mobileOpen ? t.controls.closeMenu : t.controls.openMenu}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div className="border-t border-[#E7DFF2] bg-[#FBF9FD] px-4 py-4 md:hidden dark:border-[#32263F] dark:bg-[#18131D]">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#F3EBFF] text-[#6D28D9] dark:bg-[#2B2038] dark:text-[#C084FC]"
                      : "text-[#3D2E54] hover:bg-[#F3EBFF]/60 dark:text-[#D5CBE6] dark:hover:bg-[#221B29]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/programs"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-11 items-center justify-center rounded-lg bg-[#6D28D9] px-4 py-2.5 text-sm font-semibold text-white dark:bg-[#9333EA]"
            >
              {t.nav.startLearning}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
