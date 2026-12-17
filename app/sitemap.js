import { projectsData } from "../src/Data/projects.js";

export default function sitemap() {
  const base = "https://adeelsuleman.vercel.app";
  const staticRoutes = [
    { url: base, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${base}/projects`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
  ];
  const caseStudyRoutes = projectsData
    .filter((p) => p.P_ID)
    .map((p) => ({
      url: `${base}/case-study/${p.P_ID}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    }));
  return [...staticRoutes, ...caseStudyRoutes];
}
