import site from "../content/site.json";

export type Language = "es" | "en";

export type SiteData = typeof site;

export const getSite = () => site.site;
export const getPerson = () => site.person;
export const getEducation = () => site.education;
export const getResearch = () => site.research;
export const getProjects = () => site.projects;
export const getAwards = () => site.awards;
export const getCertifications = () => site.certifications;
export const getLanguages = () => site.languages;
export const getSkills = () => site.skills;
export const getInsights = () => site.insights_for_copy;

export const getRoutes = (lang: Language) =>
  site.site.routes.map((route) => ({
    path: route.path,
    label: lang === "es" ? route.label_es : route.label_en,
  }));

export const getExperienceSorted = () => {
  const copy = [...site.experience];
  return copy.sort((a, b) => {
    const aEnd = a.end ?? "9999-12";
    const bEnd = b.end ?? "9999-12";
    if (aEnd !== bEnd) return bEnd.localeCompare(aEnd);
    return b.start.localeCompare(a.start);
  });
};

export const getFeaturedProjects = () =>
  site.projects.filter((project) => project.featured);

export const getFeaturedResearch = () =>
  site.research.projects.slice(0, 2);

export const getPrimaryEmail = () =>
  site.person.emails.find((email) => email.primary)?.value ??
  site.person.emails[0]?.value ??
  "hello@example.com";

export const getLocalized = <T extends { _es?: string; _en?: string }>(
  base: T,
  lang: Language,
  key: keyof T
) => {
  const value = base[key];
  return typeof value === "string" ? value : "";
};

export const getText = (valueEs: string, valueEn: string, lang: Language) =>
  lang === "es" ? valueEs : valueEn;

export const formatDateRange = (
  start: string,
  end: string | null,
  lang: Language
) => {
  const endLabel = lang === "es" ? "Actualidad" : "Present";
  return `${start} — ${end ?? endLabel}`;
};

export const buildCanonical = (path: string) => {
  const domain = site.site.domain.replace(/\/$/, "");
  return `https://${domain}${path}`;
};

export const getSeoDescription = (lang: Language) =>
  lang === "es" ? site.site.seo.description_es : site.site.seo.description_en;
