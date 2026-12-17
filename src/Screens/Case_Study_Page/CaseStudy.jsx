"use client";

import { memo } from "react";
import Hero_CaseStudy from "./Hero_CaseStudy";
import { projectsData } from "../../Data/projects.js";

const CaseStudy = ({ params }) => {
  const id = params?.id;
  const project = projectsData.find(
    (item) => item?.P_ID?.toLowerCase() === id?.toLowerCase()
  );

  if (!project) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#0B0D19]">
        <div className="text-center">
          <p className="text-6xl font-black text-[#d68c45]">404</p>
          <p className="text-white/60 mt-3 text-lg">Case study not found</p>
        </div>
      </main>
    );
  }

  return (
    <main className="overflow-x-hidden bg-[#0B0D19]">
      <Hero_CaseStudy project={project} />
    </main>
  );
};

export default memo(CaseStudy);
