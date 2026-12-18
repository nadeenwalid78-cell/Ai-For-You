import { applicationLinks, isConfiguredExternalUrl } from "../config/links";

export type SpecializationIconKey =
  | "users"
  | "globe"
  | "palette"
  | "megaphone"
  | "briefcase"
  | "zap"
  | "pen"
  | "graduation";

export interface SpecializationSession {
  id: string;
  index: string;
  icon: SpecializationIconKey;
  formUrl: string;
  en: {
    title: string;
    subtitle?: string;
    focusArea: string;
    description: string;
    cta: string;
  };
  ar: {
    title: string;
    subtitle?: string;
    focusArea: string;
    description: string;
    cta: string;
  };
}

/**
 * Active specialization sessions displayed on /specific-jobs.
 * Add new specialization tracks here once their Google Form URL and content are ready.
 * Only entries with a valid configured external URL are displayed as active sessions.
 */
export const specializationSessions: SpecializationSession[] = [
  {
    id: "hr",
    index: "01",
    icon: "users",
    formUrl: applicationLinks.specificJobs.hr,
    en: {
      title: "AI for HR",
      focusArea: "People & Talent Operations",
      description:
        "Discover how AI can simplify HR tasks, support recruitment, improve candidate screening, and make everyday HR work more efficient.",
      cta: "Apply for AI for HR",
    },
    ar: {
      title: "الذكاء الاصطناعي للموارد البشرية (HR)",
      focusArea: "إدارة الأفراد والتوظيف",
      description:
        "اكتشف إزاي الذكاء الاصطناعي يقدر يبسط مهام الـ HR، ويساعد في التوظيف، ويحسن فرز المرشحين، ويخلي شغلك اليومي أكثر كفاءة.",
      cta: "قدّم على AI for HR",
    },
  },
  {
    id: "website-creation",
    index: "02",
    icon: "globe",
    formUrl: applicationLinks.specificJobs.websiteCreation,
    en: {
      title: "AI for Website Creation",
      focusArea: "Digital Presence & Web Design",
      description:
        "Learn how to use AI tools to plan, design, and create websites through practical applications.",
      cta: "Apply for Website Creation Session",
    },
    ar: {
      title: "الذكاء الاصطناعي لبناء المواقع",
      focusArea: "تخطيط وتصميم المواقع",
      description:
        "اتعلم إزاي تستخدم أدوات الذكاء الاصطناعي في تخطيط وتصميم وإنشاء المواقع الإلكترونية من خلال تطبيقات عملية.",
      cta: "قدّم على سيشن بناء المواقع",
    },
  },
  {
    id: "creative-think",
    index: "03",
    icon: "palette",
    formUrl: applicationLinks.specificJobs.creativeThink,
    en: {
      title: "CREATIVE Think",
      subtitle: "AI for Presentations & Canva",
      focusArea: "Visual Storytelling & Decks",
      description:
        "Explore how AI tools and Canva can help you create engaging presentations, visual content, and creative designs.",
      cta: "Apply for CREATIVE Think",
    },
    ar: {
      title: "CREATIVE Think",
      subtitle: "الذكاء الاصطناعي للعروض التقديمية و Canva",
      focusArea: "المحتوى البصري والتصميم الإبداعي",
      description:
        "اكتشف إزاي أدوات الذكاء الاصطناعي و Canva يقدروا يساعدوك تعمل عروض تقديمية جذابة ومحتوى بصري وتصميمات إبداعية.",
      cta: "قدّم على CREATIVE Think",
    },
  },
];

export const activeSpecializationSessions = specializationSessions.filter((session) =>
  isConfiguredExternalUrl(session.formUrl)
);

export const upcomingSpecializationTracks = {
  en: [
    "AI for Marketing",
    "AI for Business Owners",
    "AI for Productivity",
    "AI for Content Creation",
    "AI for Education",
  ],
  ar: [
    "الذكاء الاصطناعي للتسويق",
    "الذكاء الاصطناعي لأصحاب الأعمال",
    "الذكاء الاصطناعي للإنتاجية",
    "الذكاء الاصطناعي لصناعة المحتوى",
    "الذكاء الاصطناعي للتعليم",
  ],
};
