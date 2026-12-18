import { ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { applicationLinks } from "../config/links";
import { useApp } from "../context/AppContext";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const { t } = useApp();

  return (
    <footer className="border-t border-[#E7DFF2] bg-[#F6F2FA] dark:border-[#32263F] dark:bg-[#141019] transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-block" aria-label={t.brandFull}>
              <BrandLogo size="footer" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#5C4D70] dark:text-[#B5A8C9]">
              {t.footer.tagline}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#1E1030] dark:text-[#F8F5FC]">
              {t.footer.linksHeading}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#5C4D70] dark:text-[#B5A8C9]">
              <li>
                <Link to="/" className="hover:text-[#6D28D9] dark:hover:text-[#C084FC] transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#6D28D9] dark:hover:text-[#C084FC] transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-[#6D28D9] dark:hover:text-[#C084FC] transition-colors">
                  {t.nav.programs}
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-[#6D28D9] dark:hover:text-[#C084FC] transition-colors">
                  {t.nav.pricing}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-[#1E1030] dark:text-[#F8F5FC]">
              {t.footer.pathsHeading}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#5C4D70] dark:text-[#B5A8C9]">
              <li>
                <a
                  href={applicationLinks.exploreAI}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#6D28D9] dark:hover:text-[#C084FC] transition-colors"
                >
                  <span>{t.footer.exploreToolsLink}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <Link
                  to="/specific-jobs"
                  className="hover:text-[#6D28D9] dark:hover:text-[#C084FC] transition-colors"
                >
                  {t.footer.specificJobsLink}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-[#E7DFF2] pt-6 text-xs text-[#6B5B80] dark:border-[#2C2238] dark:text-[#9E8FB5]">
          <p>© {new Date().getFullYear()} {t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
