"use client";

import { useMemo, useState, memo } from "react";
import { motion } from "framer-motion";
import { styles } from "../../Styles";
import { SectionWrapper } from "../../hoc";
import { ProjectsCategory } from "../../Data/data";
import Cart from "../../Components/Cart";
import { projectsData } from "../../Data/projects.js";

const MemoCart = memo(Cart);

const Work = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projectsData;
    return projectsData.filter((p) => p.P_Category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="project" className="p-0 xs:-mt-28 xl:-mt-24">

      {/* ── Heading ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <p className={styles.sectionSubText}>My Work</p>
        <h2 className={styles.sectionHeadText}>Projects.</h2>
        <p className="mt-4 text-secondary text-[16px] max-w-2xl mx-auto leading-[30px]">
          Real-world projects that showcase my skills each one briefly described with links
          to the live demo and source code.
        </p>
      </motion.div>

      {/* ── Category filter pills ── */}
      <div className="mt-10 flex flex-wrap items-center gap-3 justify-center">
        {ProjectsCategory.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={[
                "px-4 py-2 rounded-full text-[13px] font-semibold tracking-wide transition-all duration-300 border",
                active
                  ? "bg-[#d68c45] border-[#d68c45] text-black shadow-lg shadow-[#d68c45]/20"
                  : "bg-white/5 border-white/10 text-white/60 hover:border-[#d68c45]/50 hover:text-white",
              ].join(" ")}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* ── Count ── */}
      <p className="mt-6 text-center text-white/30 text-[13px]">
        <span className="text-white/60 font-semibold">{filteredProjects.length}</span>
        {" "}Live Project{filteredProjects.length !== 1 ? "s" : ""}
        {selectedCategory !== "All" && (
          <span className="text-[#d68c45]"> in {selectedCategory}</span>
        )}
      </p>

      {/* ── Projects grid — render all but images lazy load ── */}
      <div className="mt-10 grid xs:grid-cols-1 xs:w-[90%] xs:mx-auto xs:gap-5 md:grid-cols-2 md:w-full lg:grid-cols-3 lg:gap-6 xl:gap-8">
        {filteredProjects.map((project, index) => (
          <MemoCart key={project.P_ID ?? index} index={index} project={project} />
        ))}
      </div>

      {/* ── Empty state ── */}
      {filteredProjects.length === 0 && (
        <div className="mt-20 text-center text-white/30 text-[15px]">
          No projects in this category yet.
        </div>
      )}
    </section>
  );
};

export default SectionWrapper(memo(Work), "");