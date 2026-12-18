import { ArrowRight, ArrowUpRight, Briefcase, Compass } from "lucide-react";
import { Link } from "react-router-dom";
import { BrandLogo } from "../components/BrandLogo";
import { applicationLinks } from "../config/links";
import { useApp } from "../context/AppContext";

export function HomePage() {
  const { t } = useApp();

  return (
    <main>
      {/* Hero Section */}
      <section className="border-b border-[#E7DFF2] dark:border-[#2E233A]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-sm font-medium text-[#6D28D9] dark:text-[#C084FC]">
                {t.hero.kicker}
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.65rem)] font-bold leading-[1.12] tracking-tight text-[#1E1030] dark:text-[#F8F5FC]">
                {t.hero.headline}
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[#524368] sm:text-lg dark:text-[#C4B7D6]">
                {t.hero.subheadline}
              </p>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <Link
                  to="/programs"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#6D28D9] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#5B21B6] dark:bg-[#9333EA] dark:hover:bg-[#A855F7] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED]"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Link>

                <Link
                  to="/about"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#4D3E63] underline decoration-[#C4B5FD] underline-offset-4 transition-colors hover:text-[#6D28D9] dark:text-[#D5CBE6] dark:decoration-[#6D28D9] dark:hover:text-[#C084FC] whitespace-nowrap"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Editorial Brand Emblem Showcase */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="flex w-full max-w-md flex-col items-center justify-center rounded-2xl border border-[#E7DFF2] bg-[#F6F2FA] px-8 py-12 text-center dark:border-[#32263F] dark:bg-[#201927]">
                <BrandLogo size="hero" />
                <div className="mt-6 h-px w-16 bg-[#D8C8EE] dark:bg-[#413254]" aria-hidden="true" />
                <p className="mt-4 text-xs font-medium tracking-wide text-[#5C4D70] dark:text-[#B5A8C9]">
                  {t.brandFull}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prominent Section: Two Main Learning Paths */}
      <section
        aria-labelledby="learning-paths-heading"
        className="py-16 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-[#6D28D9] tabular-nums dark:text-[#C084FC]">
              {t.pathsSection.kicker}
            </p>
            <h2
              id="learning-paths-heading"
              className="font-display text-3xl font-bold tracking-tight text-[#1E1030] sm:text-4xl dark:text-[#F8F5FC]"
            >
              {t.pathsSection.headline}
            </h2>
            <p className="text-base leading-relaxed text-[#524368] dark:text-[#C4B7D6]">
              {t.pathsSection.intro}
            </p>
          </div>

          {/* ONLY TWO Balanced, Equally Important Path Cards */}
          <div className="mt-12 grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
            {/* CARD 1: Explore AI Tools -> Direct Google Form */}
            <a
              href={applicationLinks.exploreAI}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col justify-between rounded-2xl border border-[#E7DFF2] bg-white p-8 sm:p-10 transition-all duration-200 hover:-translate-y-1 hover:border-[#8B5CF6] hover:shadow-[0_16px_40px_-18px_rgba(109,40,217,0.22)] dark:border-[#342940] dark:bg-[#211A28] dark:hover:border-[#A855F7] dark:hover:shadow-[0_16px_40px_-18px_rgba(168,85,247,0.25)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C3AED]"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#6D28D9] dark:text-[#C084FC]">
                      {t.pathsSection.card1.label}
                    </p>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#1E1030] sm:text-[1.75rem] dark:text-[#F8F5FC]">
                      {t.pathsSection.card1.title}
                    </h3>
                  </div>

                  <div
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E7DFF2] bg-[#F8F4FC] text-[#6D28D9] transition-colors duration-200 group-hover:border-[#C4B5FD] group-hover:bg-[#F3EBFF] dark:border-[#382C46] dark:bg-[#2A2133] dark:text-[#C084FC] dark:group-hover:border-[#7C3AED]"
                  >
                    <Compass className="h-5 w-5" />
                  </div>
                </div>

                <div aria-hidden="true" className="my-7 flex items-center gap-3">
                  <div className="h-px flex-1 bg-[#EAE2F3] transition-colors duration-200 group-hover:bg-[#C4B5FD] dark:bg-[#342940] dark:group-hover:bg-[#6D28D9]" />
                  <svg
                    width="36"
                    height="12"
                    viewBox="0 0 36 12"
                    fill="none"
                    className="text-[#C4B5FD] dark:text-[#6D28D9]"
                  >
                    <circle cx="6" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                    <circle cx="18" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                    <circle cx="30" cy="6" r="2.5" fill="currentColor" />
                  </svg>
                </div>

                <p className="text-base leading-relaxed text-[#524368] dark:text-[#C4B7D6]">
                  {t.pathsSection.card1.description}
                </p>
              </div>

              <div className="mt-9 pt-2">
                <div className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#6D28D9] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 group-hover:bg-[#5B21B6] dark:bg-[#9333EA] dark:group-hover:bg-[#A855F7] whitespace-nowrap">
                  <span>{t.pathsSection.card1.cta}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </div>
                <p className="mt-3 text-xs text-[#6B5B80] dark:text-[#9E8FB5]">
                  {t.pathsSection.card1.destinationHint}
                </p>
              </div>
            </a>

            {/* CARD 2: AI for Specific Jobs -> Navigates to /specific-jobs */}
            <Link
              to="/specific-jobs"
              className="group relative flex flex-col justify-between rounded-2xl border border-[#E7DFF2] bg-white p-8 sm:p-10 transition-all duration-200 hover:-translate-y-1 hover:border-[#8B5CF6] hover:shadow-[0_16px_40px_-18px_rgba(109,40,217,0.22)] dark:border-[#342940] dark:bg-[#211A28] dark:hover:border-[#A855F7] dark:hover:shadow-[0_16px_40px_-18px_rgba(168,85,247,0.25)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C3AED]"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#6D28D9] dark:text-[#C084FC]">
                      {t.pathsSection.card2.label}
                    </p>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#1E1030] sm:text-[1.75rem] dark:text-[#F8F5FC]">
                      {t.pathsSection.card2.title}
                    </h3>
                  </div>

                  <div
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E7DFF2] bg-[#F8F4FC] text-[#6D28D9] transition-colors duration-200 group-hover:border-[#C4B5FD] group-hover:bg-[#F3EBFF] dark:border-[#382C46] dark:bg-[#2A2133] dark:text-[#C084FC] dark:group-hover:border-[#7C3AED]"
                  >
                    <Briefcase className="h-5 w-5" />
                  </div>
                </div>

                <div aria-hidden="true" className="my-7 flex items-center gap-3">
                  <div className="h-px flex-1 bg-[#EAE2F3] transition-colors duration-200 group-hover:bg-[#C4B5FD] dark:bg-[#342940] dark:group-hover:bg-[#6D28D9]" />
                  <svg
                    width="36"
                    height="12"
                    viewBox="0 0 36 12"
                    fill="none"
                    className="text-[#C4B5FD] dark:text-[#6D28D9]"
                  >
                    <rect x="2" y="3.5" width="7" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
                    <rect x="14.5" y="3.5" width="7" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
                    <rect x="27" y="3.5" width="7" height="5" rx="1" fill="currentColor" />
                  </svg>
                </div>

                <p className="text-base leading-relaxed text-[#524368] dark:text-[#C4B7D6]">
                  {t.pathsSection.card2.description}
                </p>
              </div>

              <div className="mt-9 pt-2">
                <div className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#6D28D9] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 group-hover:bg-[#5B21B6] dark:bg-[#9333EA] dark:group-hover:bg-[#A855F7] whitespace-nowrap">
                  <span>{t.pathsSection.card2.cta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
                </div>
                <p className="mt-3 text-xs text-[#6B5B80] dark:text-[#9E8FB5]">
                  {t.pathsSection.card2.destinationHint}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
