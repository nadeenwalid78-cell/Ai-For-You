import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  Globe,
  GraduationCap,
  Megaphone,
  Palette,
  PenTool,
  Users,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  activeSpecializationSessions,
  SpecializationIconKey,
  upcomingSpecializationTracks,
} from "../data/specializations";
import { useApp } from "../context/AppContext";

function renderSessionIcon(iconKey: SpecializationIconKey) {
  const props = { className: "h-5 w-5", "aria-hidden": true as const };
  switch (iconKey) {
    case "users":
      return <Users {...props} />;
    case "globe":
      return <Globe {...props} />;
    case "palette":
      return <Palette {...props} />;
    case "megaphone":
      return <Megaphone {...props} />;
    case "briefcase":
      return <Briefcase {...props} />;
    case "zap":
      return <Zap {...props} />;
    case "pen":
      return <PenTool {...props} />;
    case "graduation":
      return <GraduationCap {...props} />;
  }
}

export function SpecificJobsPage() {
  const { language, t } = useApp();
  const upcomingList = upcomingSpecializationTracks[language];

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
            <span>{t.specificJobsPage.backToHome}</span>
          </Link>

          <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <p className="text-sm font-medium text-[#6D28D9] dark:text-[#C084FC]">
                {t.specificJobsPage.kicker}
              </p>
              <h1 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.14] tracking-tight text-[#1E1030] dark:text-[#F8F5FC]">
                {t.specificJobsPage.title}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-[#524368] sm:text-lg dark:text-[#C4B7D6]">
                {t.specificJobsPage.subtitle}
              </p>
            </div>

            <div className="shrink-0 border-t border-[#DFD2EE] pt-4 lg:border-t-0 lg:pt-0 lg:text-end dark:border-[#342940]">
              <span className="font-display text-2xl font-bold text-[#6D28D9] tabular-nums dark:text-[#C084FC]">
                {String(activeSpecializationSessions.length).padStart(2, "0")}
              </span>
              <p className="text-xs font-medium text-[#6B5B80] dark:text-[#9E8FB5]">
                {t.specificJobsPage.activeCountLabel}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Specialization Sessions Grid */}
      <section aria-label={t.specificJobsPage.title} className="py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {activeSpecializationSessions.map((session) => {
              const copy = session[language];
              return (
                <article
                  key={session.id}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E7DFF2] bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#8B5CF6] hover:shadow-[0_14px_34px_-16px_rgba(109,40,217,0.22)] dark:border-[#342940] dark:bg-[#211A28] dark:hover:border-[#A855F7] dark:hover:shadow-[0_14px_34px_-16px_rgba(168,85,247,0.24)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E7DFF2] bg-[#F8F4FC] text-[#6D28D9] transition-colors duration-200 group-hover:border-[#C4B5FD] group-hover:bg-[#F3EBFF] dark:border-[#382C46] dark:bg-[#2A2133] dark:text-[#C084FC] dark:group-hover:border-[#7C3AED]">
                        {renderSessionIcon(session.icon)}
                      </div>
                      <span className="font-display text-xs font-semibold text-[#6B5B80] tabular-nums dark:text-[#9E8FB5]">
                        {session.index} · {copy.focusArea}
                      </span>
                    </div>

                    <div className="mt-6 space-y-1.5">
                      <h2 className="font-display text-xl font-bold tracking-tight text-[#1E1030] dark:text-[#F8F5FC]">
                        {copy.title}
                      </h2>
                      {copy.subtitle && (
                        <p className="text-sm font-medium text-[#6D28D9] dark:text-[#C084FC]">
                          {copy.subtitle}
                        </p>
                      )}
                    </div>

                    <div
                      aria-hidden="true"
                      className="my-5 h-px w-full bg-[#ECE4F5] dark:bg-[#32263F]"
                    />

                    <p className="text-sm leading-relaxed text-[#524368] sm:text-[15px] dark:text-[#C4B7D6]">
                      {copy.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-2">
                    <a
                      href={session.formUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#6D28D9] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#5B21B6] dark:bg-[#9333EA] dark:hover:bg-[#A855F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED]"
                    >
                      <span className="truncate">{copy.cta}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                    <p className="mt-2.5 text-center text-xs text-[#6B5B80] dark:text-[#9E8FB5]">
                      {t.specificJobsPage.opensExternalForm}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Upcoming Specializations Note */}
          <div className="mt-16 border-t border-[#E7DFF2] pt-10 dark:border-[#2E233A]">
            <div className="max-w-3xl space-y-2.5">
              <h2 className="font-display text-lg font-semibold text-[#1E1030] dark:text-[#F8F5FC]">
                {t.specificJobsPage.upcomingTitle}
              </h2>
              <p className="text-sm leading-relaxed text-[#524368] dark:text-[#C4B7D6]">
                {t.specificJobsPage.upcomingDescription}
              </p>
              <p className="pt-1 text-sm font-medium text-[#6D28D9] dark:text-[#C084FC]">
                {upcomingList.join(" · ")}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
