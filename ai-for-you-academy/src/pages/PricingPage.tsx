import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { applicationLinks } from "../config/links";
import { useApp } from "../context/AppContext";

export function PricingPage() {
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
            <span>{t.pricingPage.backToHome}</span>
          </Link>

          <div className="mt-8 max-w-3xl space-y-4">
            <p className="text-sm font-medium text-[#6D28D9] dark:text-[#C084FC]">
              {t.pricingPage.kicker}
            </p>
            <h1 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.14] tracking-tight text-[#1E1030] dark:text-[#F8F5FC]">
              {t.pricingPage.title}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#524368] sm:text-lg dark:text-[#C4B7D6]">
              {t.pricingPage.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Plans & Pathways Grid */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {t.pricingPage.plans.map((plan) => (
              <article
                key={plan.number}
                className="flex flex-col justify-between rounded-2xl border border-[#E7DFF2] bg-white p-8 dark:border-[#342940] dark:bg-[#211A28]"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-display text-xs font-semibold text-[#6D28D9] tabular-nums dark:text-[#C084FC]">
                      {plan.number} · {plan.tag}
                    </span>
                    <span className="font-display text-sm font-bold text-[#1E1030] dark:text-[#F8F5FC]">
                      {plan.accessLabel}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#1E1030] dark:text-[#F8F5FC]">
                    {plan.name}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[#524368] sm:text-[15px] dark:text-[#C4B7D6]">
                    {plan.description}
                  </p>

                  <div
                    aria-hidden="true"
                    className="my-6 h-px w-full bg-[#ECE4F5] dark:bg-[#32263F]"
                  />

                  <ul className="space-y-3 text-sm text-[#3D2E54] dark:text-[#D5CBE6]">
                    {plan.includes.map((item) => (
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
                  {plan.actionType === "specific-jobs" && (
                    <Link
                      to="/specific-jobs"
                      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#6D28D9] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#5B21B6] dark:bg-[#9333EA] dark:hover:bg-[#A855F7]"
                    >
                      <span>{plan.cta}</span>
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                  )}

                  {plan.actionType === "explore-ai" && (
                    <a
                      href={applicationLinks.exploreAI}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#6D28D9] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#5B21B6] dark:bg-[#9333EA] dark:hover:bg-[#A855F7]"
                    >
                      <span>{plan.cta}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Transparent Registration Note */}
          <div className="mt-14 border-t border-[#E7DFF2] pt-8 dark:border-[#2E233A]">
            <div className="max-w-3xl space-y-2">
              <h2 className="font-display text-lg font-semibold text-[#1E1030] dark:text-[#F8F5FC]">
                {t.pricingPage.noteTitle}
              </h2>
              <p className="text-sm leading-relaxed text-[#524368] dark:text-[#C4B7D6]">
                {t.pricingPage.noteBody}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
