"use client";

import { memo, useState, useCallback } from "react";
import { SectionWrapper } from "../hoc";
import { motion, AnimatePresence } from "framer-motion";
import { textVariant } from "../Utils/motion";
import { styles } from "../Styles";
import { projectsData } from "../Data/projects.js";
import { Button } from "./Button";
import { FaArrowLeft, FaArrowRight, FaArrowUp } from "react-icons/fa";

// Only featured projects
const featured = projectsData.filter(
  (p) => p.featured === true && p.P_Banner && p.P_Name?.trim()
);

// ── Single card ──────────────────────────────────────────────────────────────
const ProjectCard = memo(({ project }) => (
  <div className="relative w-full rounded-2xl overflow-hidden bg-[#0d1526] group cursor-pointer h-[340px] sm:h-[400px]">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      src={project.P_Banner?.src || project.P_Banner}
      alt={project.P_Name}
      loading="lazy"
      decoding="async"
      className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
    />
    {/* Gradient */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

    {/* Category badge top-left */}
    {project.P_Category && (
      <span className="absolute top-4 left-4 text-[10px] font-bold px-3 py-1.5 rounded-full bg-black/60 text-white backdrop-blur-sm border border-white/10 uppercase tracking-wider">
        {project.P_Category}
      </span>
    )}

    {/* Live demo arrow top-right */}
    {project.P_LiveDemo_URL && (
      <a
        href={project.P_LiveDemo_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#d68c45] flex items-center justify-center hover:bg-[#b8732e] transition-colors shadow-lg z-10"
      >
        <FaArrowUp className="text-white text-[11px] rotate-45" />
      </a>
    )}



    {/* Bottom info */}
    <div className="absolute bottom-0 left-0 right-0 px-5 py-4 flex items-center justify-between">
      <span className="text-white font-bold text-[18px] sm:text-[20px] drop-shadow-lg">
        {project.P_Name}
      </span>
      <span className="text-[11px] font-bold uppercase tracking-widest text-[#d68c45]">
        {project.P_Category}
      </span>
    </div>
  </div>
));
ProjectCard.displayName = "ProjectCard";

// Smooth easing
const ease = [0.22, 1, 0.36, 1];

const slideVariants = {
  enter:  (dir) => ({ x: dir > 0 ? "100%" : "-100%", opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.55, ease } },
  exit:   (dir) => ({ x: dir > 0 ? "-20%" : "20%", opacity: 0, transition: { duration: 0.35, ease: [0.55, 0, 1, 0.45] } }),
};

const leftVariants = {
  enter:  { opacity: 0, scale: 0.96 },
  center: { opacity: 1, scale: 1,   transition: { duration: 0.5, ease } },
  exit:   { opacity: 0, scale: 0.96, transition: { duration: 0.3 } },
};

// ── Main ─────────────────────────────────────────────────────────────────────
const FeaturedProjects = () => {
  const total = featured.length;
  const [rightIdx, setRightIdx] = useState(1);
  const [direction, setDirection] = useState(1);
  const [sliding, setSliding] = useState(false);

  const leftIdx = (rightIdx - 1 + total) % total;

  const go = useCallback((dir) => {
    if (sliding) return;
    setSliding(true);
    setDirection(dir);
    setRightIdx((i) => (i + dir + total) % total);
    setTimeout(() => setSliding(false), 580);
  }, [sliding, total]);

  if (featured.length === 0) return null;

  return (
    <section>
      {/* Top bar */}
      <motion.div variants={textVariant()} viewport={{ once: true }}
        className="flex items-end justify-between mb-10 flex-wrap gap-4"
      >
        <div>
          <p className={styles.sectionSubText}>Hand-picked work</p>
          <h2 className={`${styles.sectionHeadText} uppercase`}>Best Projects.</h2>
        </div>
        <div className="mb-1">
          <Button text="View All Projects" link="/projects" color1="#D68C45" color2="#4c2e12" />
        </div>
      </motion.div>

      {/* 2-column slider */}
      <div className="grid xs:grid-cols-1 md:grid-cols-2 gap-5">

        {/* Left — crossfades, has center arrow */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`left-${leftIdx}`}
            variants={leftVariants}
            initial="enter"
            animate="center"
            exit="exit"
          >
            <ProjectCard project={featured[leftIdx]} />
          </motion.div>
        </AnimatePresence>

        {/* Right — slides horizontally */}
        <div className="relative overflow-hidden rounded-2xl">
          <AnimatePresence custom={direction} mode="popLayout">
            <motion.div
              key={`right-${rightIdx}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <ProjectCard project={featured[rightIdx]} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* PREV · dots · NEXT */}
      <div className="mt-8 flex items-center justify-center gap-8">
        <button
          onClick={() => go(-1)}
          disabled={sliding}
          className="flex items-center gap-2 text-[13px] font-semibold text-white/60 hover:text-[#d68c45] transition-colors uppercase tracking-wider disabled:opacity-40"
        >
          <FaArrowLeft className="text-[11px]" /> Prev
        </button>

        <div className="flex gap-2 items-center">
          {featured.map((_, i) => (
            <button
              key={i}
              disabled={sliding}
              onClick={() => { if (i !== rightIdx) go(i > rightIdx ? 1 : -1); }}
              className={`rounded-full transition-all duration-300 ${
                i === rightIdx
                  ? "w-5 h-2 bg-[#d68c45]"
                  : "w-2 h-2 bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => go(1)}
          disabled={sliding}
          className="flex items-center gap-2 text-[13px] font-semibold text-white/60 hover:text-[#d68c45] transition-colors uppercase tracking-wider disabled:opacity-40"
        >
          Next <FaArrowRight className="text-[11px]" />
        </button>
      </div>
    </section>
  );
};

export default SectionWrapper(memo(FeaturedProjects), "featured-projects");
