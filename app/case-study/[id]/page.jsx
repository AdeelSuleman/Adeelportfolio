import CaseStudyClient from "../../../src/Screens/Case_Study_Page/CaseStudyClient";
import { projectsData } from "../../../src/Data/projects.js";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = projectsData.find((p) => p.P_ID?.toLowerCase() === id?.toLowerCase());
  if (!project) return { title: "Case Study Not Found" };
  return {
    title: project.P_Name,
    description: project.P_Description?.slice(0, 160) || "Case study for " + project.P_Name,
    openGraph: {
      title: project.P_Name + " | Case Study",
      description: project.P_Description?.slice(0, 160),
      images: project.P_Banner ? [{ url: project.P_Banner?.src || project.P_Banner }] : [],
    },
  };
}

export default async function CaseStudyPage({ params }) {
  const resolvedParams = await params;
  return <CaseStudyClient params={resolvedParams} />;
}
