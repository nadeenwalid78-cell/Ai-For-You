export const applicationLinks = {
  exploreAI: "https://forms.gle/p3tuvT7hAHhbMbAw8",

  specificJobs: {
    hr: "https://forms.gle/CzRFEn1FUA2xP9jE7",
    websiteCreation: "https://forms.gle/GnijXeFx3JM2ghkf8",
    creativeThink: "https://forms.gle/cDtsb4fL7HvpCipe6",
  },

  freeCourse: "ADD_FREE_COURSE_FORM_URL",
} as const;

export const brandAssets = {
  logoLight: "/assets/aistudio/Gemini_Generated_Image_1cd79de0d7a46262_a7c3715f.jpeg",
  logoDark: "/assets/aistudio/Gemini_Generated_Image_e72565565052af5d_18bfd89d.jpeg",
} as const;

export function isConfiguredExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}
