import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { applicationLinks, isConfiguredExternalUrl } from "../config/links";
import { useApp } from "../context/AppContext";

export function ProgramsPage() {
  const { t } = useApp();
  const freeCourseConfigured = isConfiguredExternalUrl(applicationLinks.freeCourse);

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
            <span>{t.programsPage.backToHome}</span>
          </Link>

          <div className="mt-8 max-w-3xl space-y-4">
            <p className="text-sm font-medium text-[#6D28D9] dark:text-[#C084FC]">
              {t.programsPage.kicker}
            </p>
            <h1 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.14] tracking-tight text-[#1E1030] dark:text-[#F8F5FC]">
              {t.programsPage.title}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#524368] sm:text-lg dark:text-[#C4B7D6]">
              {t.programsPage.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Core Programs & Services List */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {t.programsPage.tracks.map((track) => (
              <article
                key={track.number}
                className="flex flex-col justify-between rounded-2xl border border-[#E7DFF2] bg-white p-8 dark:border-[#342940] dark:bg-[#211A28]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-xs font-semibold text-[#6D28D9] tabular-nums dark:text-[#C084FC]">
                      {track.number} · {track.category}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#1E1030] dark:text-[#F8F5FC]">
                    {track.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[#524368] sm:text-[15px] dark:text-[#C4B7D6]">
                    {track.description}
                  </p>

                  <div
                    aria-hidden="true"
                    className="my-6 h-px w-full bg-[#ECE4F5] dark:bg-[#32263F]"
                  />

                  <ul className="space-y-3 text-sm text-[#3D2E54] dark:text-[#D5CBE6]">
                    {track.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#6D28D9] dark:text-[#C084FC]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  {track.type === "internal-jobs" ? (
                    <Link
                      to="/specific-jobs"
                      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#6D28D9] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#5B21B6] dark:bg-[#9333EA] dark:hover:bg-[#A855F7]"
                    >
                      <span>{track.cta}</span>
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                  ) : (
                    <a
                      href={applicationLinks.exploreAI}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#6D28D9] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#5B21B6] dark:bg-[#9333EA] dark:hover:bg-[#A855F7]"
                    >
                      <span>{track.cta}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Free Intro Course Foundation Band */}
          <div className="mt-12 rounded-2xl border border-[#E7DFF2] bg-[#F6F2FA] p-8 sm:p-10 dark:border-[#342940] dark:bg-[#201927]">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-2.5">
                <p className="text-sm font-medium text-[#6D28D9] dark:text-[#C084FC]">
                  {t.programsPage.freeCourse.kicker}
                </p>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#1E1030] dark:text-[#F8F5FC]">
                  {t.programsPage.freeCourse.headline}
                </h2>
                <p className="text-sm leading-relaxed text-[#524368] sm:text-base dark:text-[#C4B7D6]">
                  {t.programsPage.freeCourse.description}
                </p>
                {!freeCourseConfigured && (
                  <p className="pt-1 text-xs text-[#6B5B80] dark:text-[#9E8FB5]">
                    {t.programsPage.freeCourse.soonNote}
                  </p>
                )}
              </div>

              <div className="shrink-0">
                {freeCourseConfigured ? (
                  <a
                    href={applicationLinks.freeCourse}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#6D28D9] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#5B21B6] dark:bg-[#9333EA] dark:hover:bg-[#A855F7] whitespace-nowrap"
                  >
                    <span>{t.programsPage.freeCourse.ctaOpen}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    to="/specific-jobs"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#D8C8EE] bg-white px-5 py-3 text-sm font-semibold text-[#4D3E63] transition-colors duration-150 hover:border-[#8B5CF6] hover:text-[#6D28D9] dark:border-[#3E314D] dark:bg-[#2A2133] dark:text-[#D5CBE6] dark:hover:border-[#A855F7] whitespace-nowrap"
                  >
                    <span>{t.programsPage.freeCourse.ctaSoon}</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
