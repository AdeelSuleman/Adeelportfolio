"use client";

import dynamic from "next/dynamic";

// ✅ ProjectCylinder uses Three.js — SSR disabled
const ProjectCylinder = dynamic(() => import("../../Components/ProjectCylinder"), { ssr: false });

const Hero = () => {
  return (
    <section className="xs:h-[350px] md:h-[550px] lg:h-[100vh] my-10 relative w-full">
      <ProjectCylinder />
    </section>
  );
};

export default Hero;
