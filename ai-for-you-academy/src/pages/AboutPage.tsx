import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { BrandLogo } from "../components/BrandLogo";
import { useApp } from "../context/AppContext";

export function AboutPage() {
  const { t } = useApp();

  return (
    <main className="min-h-[calc(100vh-14rem)]">
      {/* Page Header Band */}
      <section className="border-b border-[#E7DFF2] bg-[#F6F2FA] dark:border-[#2E233A] dark:bg-[#1D1724]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Link
            to="/"
            className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#5C4D70] transition-colors hover:text-[#6D28D9] dark:text-[#C4B7D6] dark:hover:text-[#C084FC]"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            <span>{t.aboutPage.backToHome}</span>
          </Link>

          <div className="mt-8 max-w-3xl space-y-4">
            <p className="text-sm font-medium text-[#6D28D9] dark:text-[#C084FC]">
              {t.aboutPage.kicker}
            </p>
            <h1 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.14] tracking-tight text-[#1E1030] dark:text-[#F8F5FC]">
              {t.aboutPage.title}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#524368] sm:text-lg dark:text-[#C4B7D6]">
              {t.aboutPage.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Story & Brand Presence */}
      <section className="border-b border-[#E7DFF2] py-16 lg:py-20 dark:border-[#2E233A]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#1E1030] sm:text-3xl dark:text-[#F8F5FC]">
                {t.aboutPage.storyTitle}
              </h2>
              <p className="text-base leading-relaxed text-[#524368] dark:text-[#C4B7D6]">
                {t.aboutPage.storyParagraph1}
              </p>
              <p className="text-base leading-relaxed text-[#524368] dark:text-[#C4B7D6]">
                {t.aboutPage.storyParagraph2}
              </p>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="flex w-full max-w-sm flex-col items-center justify-center rounded-2xl border border-[#E7DFF2] bg-white px-8 py-10 text-center dark:border-[#342940] dark:bg-[#211A28]">
                <BrandLogo size="hero" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academy Approach Pillars */}
      <section className="border-b border-[#E7DFF2] bg-[#F6F2FA] py-16 lg:py-20 dark:border-[#2E233A] dark:bg-[#1D1724]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#1E1030] sm:text-3xl dark:text-[#F8F5FC]">
              {t.aboutPage.pillarsTitle}
            </h2>
            <p className="text-base text-[#524368] dark:text-[#C4B7D6]">
              {t.aboutPage.pillarsSubtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {t.aboutPage.pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="border-t border-[#D8C8EE] pt-6 dark:border-[#392B4A]"
              >
                <span className="font-display text-sm font-bold text-[#6D28D9] tabular-nums dark:text-[#C084FC]">
                  {pillar.number}.
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#1E1030] dark:text-[#F8F5FC]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#524368] dark:text-[#C4B7D6]">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Next-Step Conversion Band */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#E7DFF2] bg-white p-8 sm:p-10 lg:flex-row lg:items-center dark:border-[#342940] dark:bg-[#211A28]">
            <div className="max-w-xl space-y-2">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#1E1030] dark:text-[#F8F5FC]">
                {t.aboutPage.ctaTitle}
              </h2>
              <p className="text-sm leading-relaxed text-[#524368] sm:text-base dark:text-[#C4B7D6]">
                {t.aboutPage.ctaBody}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to="/programs"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#6D28D9] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#5B21B6] dark:bg-[#9333EA] dark:hover:bg-[#A855F7] whitespace-nowrap"
              >
                <span>{t.aboutPage.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <Link
                to="/pricing"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-[#E7DFF2] bg-[#F8F4FC] px-5 py-2.5 text-sm font-semibold text-[#4D3E63] transition-colors hover:border-[#8B5CF6] hover:text-[#6D28D9] dark:border-[#3E314D] dark:bg-[#2A2133] dark:text-[#D5CBE6] dark:hover:border-[#A855F7] whitespace-nowrap"
              >
                <span>{t.aboutPage.ctaSecondary}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
