export type Language = "en" | "ar";

export const translations = {
  en: {
    brandName: "AI For You",
    brandFull: "AI For You Academy",
    nav: {
      home: "Home",
      about: "About",
      programs: "Programs",
      specificJobs: "Specific Jobs",
      pricing: "Pricing",
      startLearning: "Start Learning",
    },
    controls: {
      switchToArabic: "العربية",
      switchToEnglish: "EN",
      lightMode: "Switch to light mode",
      darkMode: "Switch to dark mode",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },
    hero: {
      kicker: "AI For You Academy · Practical AI Education",
      headline: "Learn to use AI with clarity, confidence, and real purpose.",
      subheadline:
        "Whether you want to discover helpful AI tools for everyday life or apply AI directly inside your career specialization, start from the path that fits you.",
      primaryCta: "Explore Programs",
      secondaryCta: "About the Academy",
    },
    pathsSection: {
      kicker: "01 · Two Dedicated Starting Points",
      headline: "How Would You Like to Learn AI?",
      intro:
        "Select one of our two core learning paths below—explore general AI tools for daily goals, or step into career-focused sessions.",
      card1: {
        label: "Path A · General Discovery",
        title: "Explore AI Tools",
        description:
          "Not sure which AI tools are right for you? Explore different AI tools and discover how they can help you in your daily life, work, and personal goals.",
        cta: "Explore Now",
        destinationHint: "Opens the Explore AI Tools application form",
      },
      card2: {
        label: "Path B · Career Specializations",
        title: "AI for Specific Jobs",
        description:
          "Discover how AI can be used in specific professional fields and practical tasks. Choose the specialization that matches your interests.",
        cta: "Explore Specializations",
        destinationHint: "Opens our dedicated specializations directory",
      },
    },
    aboutPage: {
      backToHome: "Back to Home",
      kicker: "About Us · AI For You Academy",
      title: "Practical AI literacy built for real people and real work.",
      subtitle:
        "AI For You Academy bridges the gap between fast-moving artificial intelligence tools and the everyday workflows of professionals, creators, and learners.",
      storyTitle: "Why We Built AI For You",
      storyParagraph1:
        "Most AI resources either overwhelm beginners with technical jargon or showcase flashy demos that rarely translate into daily work. AI For You Academy takes a calmer, practical approach.",
      storyParagraph2:
        "Every session is taught in clear, accessible language—available in both Arabic and English—focusing on how you can immediately apply AI tools to save time, organize projects, and elevate the quality of your output.",
      pillarsTitle: "How Sessions Are Built",
      pillarsSubtitle: "Three guiding principles behind every curriculum we teach.",
      pillars: [
        {
          number: "01",
          title: "Guided Tool Clarity",
          body: "Stop guessing between dozens of platforms. Focus on the few workflows that genuinely save time in writing, planning, and research.",
        },
        {
          number: "02",
          title: "Role-Specific Workflows",
          body: "Training tailored to real professions—from HR screening and recruitment to website creation and visual presentations.",
        },
        {
          number: "03",
          title: "Hands-On Practice",
          body: "Every session walks through concrete prompts, templates, and live examples you can adapt to your own projects the same day.",
        },
      ],
      ctaTitle: "Ready to pick your starting point?",
      ctaBody: "Explore our structured learning programs or browse specialized career tracks.",
      ctaPrimary: "View Programs & Services",
      ctaSecondary: "Browse Pricing & Access",
    },
    programsPage: {
      backToHome: "Back to Home",
      kicker: "Programs & Services · Structured Learning",
      title: "Programs & Services",
      subtitle:
        "Choose between guided tool discovery, role-specific applied sessions, foundational courses, and tailored training built around your goals.",
      tracks: [
        {
          number: "01",
          category: "General Discovery",
          title: "Explore AI Tools",
          description:
            "Not sure which AI tools are right for you? Explore different AI tools and discover how they can help you in your daily life, work, and personal goals.",
          highlights: [
            "Curated overview of practical everyday AI tools",
            "Prompting habits for clearer, faster results",
            "Personalized guidance based on your goals",
          ],
          cta: "Apply for Explore AI Tools",
          type: "external-explore" as const,
        },
        {
          number: "02",
          category: "Career Tracks",
          title: "AI for Specific Jobs",
          description:
            "Discover how AI can be used in specific professional fields and practical tasks. Choose the specialization that matches your interests.",
          highlights: [
            "Dedicated sessions for HR, Website Creation, and Canva/Presentations",
            "Workflows built around actual job deliverables",
            "Direct application per specialization track",
          ],
          cta: "Explore Specializations",
          type: "internal-jobs" as const,
        },
        {
          number: "03",
          category: "Team & Custom Training",
          title: "Custom Workshops for Organizations",
          description:
            "Tailored practical sessions for teams and companies looking to adopt AI workflows responsibly across operations, HR, or creative departments.",
          highlights: [
            "Agenda customized to your team's daily tools",
            "Bilingual delivery in Arabic or English",
            "Hands-on exercises using real team scenarios",
          ],
          cta: "Inquire via Application Form",
          type: "external-explore" as const,
        },
      ],
      freeCourse: {
        kicker: "Foundation Track · Free Intro Course",
        headline: "Start with our Free Intro Course",
        description:
          "New to artificial intelligence? Build a clear, jargon-free foundation before specializing in a career track.",
        ctaOpen: "Apply for Free Course",
        ctaSoon: "Registration Opening Soon",
        soonNote:
          "The next cohort form link is being finalized. In the meantime, apply via Explore AI Tools or browse Specific Jobs.",
      },
    },
    pricingPage: {
      backToHome: "Back to Home",
      kicker: "Pricing & Access · Transparent Pathways",
      title: "Simple, Flexible Access to Every Path",
      subtitle:
        "Each AI For You program is designed around clear registration—apply to explore AI tools or join a role-specific session.",
      plans: [
        {
          number: "01",
          name: "Explore AI Tools",
          tag: "General Discovery",
          accessLabel: "Cohort Application",
          description:
            "Guided hands-on discovery for individuals who want to identify the right AI tools for personal goals, study, and daily work.",
          includes: [
            "Practical walkthroughs across leading AI assistants",
            "Reusable prompt frameworks for daily tasks",
            "Direct guidance matched to your interests",
          ],
          cta: "Apply Now",
          actionType: "explore-ai" as const,
        },
        {
          number: "02",
          name: "AI for Specific Jobs",
          tag: "Career Specializations",
          accessLabel: "Per-Session Enrollment",
          description:
            "Focused, practical training sessions tailored to individual professions—currently active for HR, Website Creation, and CREATIVE Think.",
          includes: [
            "Role-specific AI workflows and real examples",
            "Focused session format without fluff",
            "Separate enrollment per specialization",
          ],
          cta: "Choose a Specialization",
          actionType: "specific-jobs" as const,
        },
      ],
      noteTitle: "How Registration Works",
      noteBody:
        "Tuition and cohort schedules are shared directly inside each program's official Google Form once you select your track, ensuring accurate timing and seat availability.",
    },
    specificJobsPage: {
      backToHome: "Back to Home",
      kicker: "Career Tracks · Applied Training Sessions",
      title: "AI for Specific Jobs",
      subtitle:
        "Explore the possibilities of AI across different professional fields. Choose a session and discover how AI can support your work.",
      activeCountLabel: "Active Sessions",
      opensExternalForm: "Application opens in a new tab",
      upcomingTitle: "Future Specializations in Preparation",
      upcomingDescription:
        "We regularly add new role-specific tracks once their curriculum and application form are ready:",
    },
    footer: {
      tagline: "Practical AI literacy and career-focused training in Arabic and English.",
      linksHeading: "Pages",
      pathsHeading: "Applications",
      exploreToolsLink: "Explore AI Tools Form",
      specificJobsLink: "Specific Jobs Sessions",
      copyright: "AI For You Academy. All rights reserved.",
    },
  },
  ar: {
    brandName: "AI For You",
    brandFull: "أكاديمية AI For You",
    nav: {
      home: "الرئيسية",
      about: "عن الأكاديمية",
      programs: "البرامج والخدمات",
      specificJobs: "تخصصات مهنية",
      pricing: "الأسعار والاشتراك",
      startLearning: "ابدأ التعلم",
    },
    controls: {
      switchToArabic: "العربية",
      switchToEnglish: "EN",
      lightMode: "التبديل للوضع الفاتح",
      darkMode: "التبديل للوضع الداكن",
      openMenu: "فتح القائمة",
      closeMenu: "إغلاق القائمة",
    },
    hero: {
      kicker: "أكاديمية AI For You · تعليم عملي للذكاء الاصطناعي",
      headline: "اتعلم تستخدم الذكاء الاصطناعي بوضوح وثقة في حياتك وشغلك.",
      subheadline:
        "سواء حابب تكتشف أدوات الذكاء الاصطناعي لحياتك اليومية أو تتعلم إزاي تطبقها في مجال شغلك المحدد، ابدأ من المسار المناسب ليك.",
      primaryCta: "استكشف البرامج",
      secondaryCta: "عن الأكاديمية",
    },
    pathsSection: {
      kicker: "01 · مسارين رئيسيين للبداية",
      headline: "حابب تبدأ رحلتك مع الذكاء الاصطناعي إزاي؟",
      intro:
        "اختار مسار من المسارين الأساسيين: استكشاف أدوات الذكاء الاصطناعي بشكل عام، أو التخصص في تطبيقات الذكاء الاصطناعي لمجالات مهنية محددة.",
      card1: {
        label: "المسار الأول · استكشاف عام",
        title: "استكشف أدوات الذكاء الاصطناعي",
        description:
          "مش عارف أنهي أدوات ذكاء اصطناعي مناسبة ليك؟ اكتشف الأدوات اللي ممكن تساعدك في شغلك وحياتك اليومية وتحقق أهدافك.",
        cta: "استكشف دلوقتي",
        destinationHint: "يفتح استمارة التقديم مباشرة في تبويب جديد",
      },
      card2: {
        label: "المسار الثاني · تخصصات مهنية",
        title: "الذكاء الاصطناعي لتخصصات محددة",
        description:
          "اكتشف إزاي تقدر تستخدم الذكاء الاصطناعي في مجالات وتخصصات مختلفة. اختار المجال اللي يناسب اهتماماتك.",
        cta: "استكشف التخصصات",
        destinationHint: "ينقلك إلى صفحة التخصصات المهنية",
      },
    },
    aboutPage: {
      backToHome: "العودة للرئيسية",
      kicker: "عن الأكاديمية · AI For You",
      title: "تعليم عملي للذكاء الاصطناعي مصمم للناس والشغل الحقيقي.",
      subtitle:
        "أكاديمية AI For You بتسد الفجوة بين سرعة تطور أدوات الذكاء الاصطناعي وبين احتياجات الشغل اليومي للمحترفين والمبدعين والمتعلمين.",
      storyTitle: "ليه بدأنا AI For You",
      storyParagraph1:
        "معظم المصادر اللي بتشرح الذكاء الاصطناعي إما بتغرق المبتدئين في مصطلحات معقدة أو بتعرض أمثلة سطحية صعب تتطبق في الشغل الفعلي. في AI For You بنقدم أسلوب أهدى وأقرب للتطبيق العملي.",
      storyParagraph2:
        "كل سيشن متصممة بلغة واضحة وبسيطة—بالعربي والإنجليزي—وتركز على إزاي تطبق الأدوات فوراً عشان توفر وقتك وتنظم شغلك وترفع جودة إنتاجك.",
      pillarsTitle: "أسلوب التعلم في الأكاديمية",
      pillarsSubtitle: "ثلاثة مبادئ أساسية بنبني عليها كل البرامج والسيشنز.",
      pillars: [
        {
          number: "01",
          title: "وضوح في اختيار الأدوات",
          body: "بدل التشتت بين عشرات الأدوات، هتركز على الأدوات والأساليب اللي بتوفر وقتك فعلياً في الشغل والتخطيط.",
        },
        {
          number: "02",
          title: "تطبيقات لكل مجال مهني",
          body: "تدريبات مخصصة لطبيعة كل وظيفة، من الموارد البشرية والتوظيف إلى تصميم المواقع والعروض التقديمية.",
        },
        {
          number: "03",
          title: "خطوات عملية جاهزة",
          body: "بنشتغل على أمثلة حقيقية ونماذج تطبيقية تقدر تستخدمها في مشاريعك وشغلك فوراً.",
        },
      ],
      ctaTitle: "جاهز تختار نقطة البداية؟",
      ctaBody: "استكشف برامجنا المتكاملة أو تصفح تفاصيل الاشتراك والتقديم.",
      ctaPrimary: "عرض البرامج والخدمات",
      ctaSecondary: "الأسعار وطرق الاشتراك",
    },
    programsPage: {
      backToHome: "العودة للرئيسية",
      kicker: "البرامج والخدمات · مسارات منظمة",
      title: "البرامج والخدمات",
      subtitle:
        "اختار بين استكشاف الأدوات بشكل عام، أو السيشنز التطبيقية للتخصصات المهنية، أو الكورس التأسيسي، أو تدريبات الفرق.",
      tracks: [
        {
          number: "01",
          category: "استكشاف عام",
          title: "استكشف أدوات الذكاء الاصطناعي",
          description:
            "مش عارف أنهي أدوات ذكاء اصطناعي مناسبة ليك؟ اكتشف الأدوات اللي ممكن تساعدك في شغلك وحياتك اليومية وتحقق أهدافك.",
          highlights: [
            "جولة عملية لأهم أدوات الذكاء الاصطناعي اليومية",
            "طرق كتابة الأوامر (Prompts) للحصول على نتائج أدق",
            "توجيه يناسب أهدافك الشخصية والعملية",
          ],
          cta: "قدّم على استكشاف أدوات AI",
          type: "external-explore" as const,
        },
        {
          number: "02",
          category: "مسارات مهنية",
          title: "الذكاء الاصطناعي لتخصصات محددة",
          description:
            "اكتشف إزاي تقدر تستخدم الذكاء الاصطناعي في مجالات وتخصصات مختلفة. اختار المجال اللي يناسب اهتماماتك.",
          highlights: [
            "سيشنز متخصصة في الموارد البشرية وبناء المواقع والعروض التقديمية",
            "تطبيقات مبنية على مهام الشغل الفعلية",
            "استمارة تقديم مستقلة لكل تخصص",
          ],
          cta: "استكشف التخصصات",
          type: "internal-jobs" as const,
        },
        {
          number: "03",
          category: "تدريب الشركات والفرق",
          title: "ورش عمل مخصصة للمؤسسات والفرق",
          description:
            "تدريبات عملية مخصصة للفرق والشركات الراغبة في دمج أدوات الذكاء الاصطناعي في الموارد البشرية أو المحتوى أو العمليات اليومية.",
          highlights: [
            "محتوى متصمم حسب أدوات وطبيعة شغل فريقك",
            "تقديم ثنائي اللغة بالعربية أو الإنجليزية",
            "تطبيقات تفاعلية على سيناريوهات واقعية",
          ],
          cta: "تواصل عبر استمارة التقديم",
          type: "external-explore" as const,
        },
      ],
      freeCourse: {
        kicker: "المسار التأسيسي · كورس مجاني",
        headline: "ابدأ بالكورس التأسيسي المجاني",
        description:
          "لسه جديد في عالم الذكاء الاصطناعي؟ ابدأ بفهم واضح وبسيط للأساسيات قبل ما تختار تخصص معين.",
        ctaOpen: "قدّم على الكورس المجاني",
        ctaSoon: "التسجيل هيفتح قريباً",
        soonNote:
          "جاري تجهيز رابط الدفعة القادمة. حالياً تقدر تبدأ من مسار استكشاف الأدوات أو التخصصات المهنية.",
      },
    },
    pricingPage: {
      backToHome: "العودة للرئيسية",
      kicker: "الأسعار والاشتراك · مسارات واضحة",
      title: "طرق اشتراك مرنة لكل مسار تعليمي",
      subtitle:
        "كل برنامج في AI For You ليه نظام تقديم واضح—قدّم لاستكشاف الأدوات، أو انضم لسيشن تخصصك المهني.",
      plans: [
        {
          number: "01",
          name: "استكشف أدوات الذكاء الاصطناعي",
          tag: "استكشاف عام",
          accessLabel: "تقديم بالدفعات",
          description:
            "تجربة عملية موجهة للأفراد لاختيار أدوات الذكاء الاصطناعي المناسبة لأهدافهم اليومية ومهام عملهم.",
          includes: [
            "تطبيقات مباشرة على أشهر الأدوات المساعدة",
            "قوالب جاهزة لصياغة الأوامر بفعالية",
            "متابعة وتوجيه حسب اهتماماتك",
          ],
          cta: "قدّم دلوقتي",
          actionType: "explore-ai" as const,
        },
        {
          number: "02",
          name: "الذكاء الاصطناعي لتخصصات محددة",
          tag: "مسارات مهنية",
          accessLabel: "اشتراك لكل سيشن",
          description:
            "سيشنز مركزة وعملية لمجالات مهنية محددة—متاحة حالياً لتخصصات HR، وبناء المواقع، و CREATIVE Think.",
          includes: [
            "تطبيقات وأمثلة متخصصة في مجال وظيفتك",
            "محتوى مكثف وعملي بدون حشو نظري",
            "تقديم مستقل لكل سيشن حسب اختيارك",
          ],
          cta: "اختار تخصصك",
          actionType: "specific-jobs" as const,
        },
      ],
      noteTitle: "إزاي بيتم التسجيل ومعرفة الرسوم",
      noteBody:
        "تفاصيل الرسوم ومواعيد الدفعات بتظهر بشكل مباشر ومحدث داخل استمارة Google Form الخاصة بكل مسار أو سيشن عشان نضمن دقة المواعيد وتوفر الأماكن.",
    },
    specificJobsPage: {
      backToHome: "العودة للرئيسية",
      kicker: "مسارات مهنية · سيشنز تطبيقية",
      title: "الذكاء الاصطناعي لتخصصات محددة",
      subtitle:
        "اكتشف إمكانيات الذكاء الاصطناعي في مختلف المجالات المهنية. اختار السيشن المناسبة ليك واتعلم إزاي تستخدم AI في مجالك.",
      activeCountLabel: "السيشنز المتاحة حالياً",
      opensExternalForm: "يفتح استمارة التقديم في تبويب جديد",
      upcomingTitle: "تخصصات جديدة جاري تجهيزها",
      upcomingDescription:
        "بنضيف تخصصات مهنية جديدة باستمرار فور جاهزية المحتوى واستمارة التقديم الخاصة بكل تخصص:",
    },
    footer: {
      tagline: "تعليم عملي للذكاء الاصطناعي وتطبيقاته المهنية باللغتين العربية والإنجليزية.",
      linksHeading: "الصفحات",
      pathsHeading: "التقديم",
      exploreToolsLink: "استمارة استكشاف أدوات AI",
      specificJobsLink: "سيشنز التخصصات المهنية",
      copyright: "أكاديمية AI For You. جميع الحقوق محفوظة.",
    },
  },
} as const;
