"use client";

import { memo, useRef, useCallback, useState, useEffect } from "react";
import { SectionWrapper } from "../hoc";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { textVariant } from "../Utils/motion";
import { styles } from "../Styles";
import Image from "next/image";

import html       from "../assets/Technology/html.webp";
import css        from "../assets/Technology/c-Ss.webp";
import tailwind   from "../assets/Technology/tailwind.webp";
import bootstrap  from "../assets/Technology/react-Bootstrap.webp";
import material   from "../assets/Technology/material.webp";
import javascript from "../assets/Technology/javascript.webp";
import jquery     from "../assets/Technology/jquery.webp";
import react      from "../assets/Technology/react.webp";
import redux      from "../assets/Technology/redux.webp";
import threejs    from "../assets/Technology/threejs.webp";
import nextjs     from "../assets/Technology/next.png";
import express    from "../assets/Technology/express.webp";
import mongodb    from "../assets/Technology/mongodb.webp";
import mysql      from "../assets/Technology/mysql.webp";
import sql        from "../assets/Technology/sql.webp";
import git        from "../assets/Technology/git.webp";
import ghl        from "../assets/Technology/GHL.webp";
import pabbly     from "../assets/Technology/pabbly.webp";
import zapier     from "../assets/Technology/zapier.webp";
import office     from "../assets/Technology/office.webp";

const categories = [
  {
    label: "Frontend",
    color: "#38bdf8",
    skills: [
      { name: "HTML5",        icon: html },
      { name: "CSS3",         icon: css },
      { name: "Tailwind CSS", icon: tailwind },
      { name: "Bootstrap",    icon: bootstrap },
      { name: "Material UI",  icon: material },
      { name: "JavaScript",   icon: javascript },
      { name: "jQuery",       icon: jquery,    lightBg: true },
    ],
  },
  {
    label: "Frameworks",
    color: "#a78bfa",
    skills: [
      { name: "React JS",   icon: react },
      { name: "Next JS",    icon: nextjs,  lightBg: true },
      { name: "Redux",      icon: redux },
      { name: "Three JS",   icon: threejs, lightBg: true },
      { name: "Express JS", icon: express, lightBg: true },
    ],
  },
  {
    label: "Database & Tools",
    color: "#34d399",
    skills: [
      { name: "MongoDB",    icon: mongodb },
      { name: "MySQL",      icon: mysql,   lightBg: true },
      { name: "SQL Server", icon: sql,     lightBg: true },
      { name: "Git",        icon: git },
      { name: "MS Office",  icon: office },
    ],
  },
  {
    label: "Automation & CRM",
    color: "#fb923c",
    skills: [
      { name: "Go High Level", icon: ghl },
      { name: "Pabbly",        icon: pabbly, lightBg: true },
      { name: "Zapier",        icon: zapier, lightBg: true },
    ],
  },
];

const SkillPill = memo(({ skill, accentColor }) => {
  const ref = useRef(null);
  const [mounted, setMounted] = useState(false);
  const RANGE = 18;
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const xSpring = useSpring(x, { stiffness: 180, damping: 18 });
  const ySpring = useSpring(y, { stiffness: 180, damping: 18 });
  const transform = useMotionTemplate`perspective(500px) rotateX(${xSpring}deg) rotateY(${ySpring}deg)`;

  // Only enable tilt after hydration — prevents server/client mismatch
  useEffect(() => { setMounted(true); }, []);

  const handleMouseMove = useCallback((e) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const mx = (e.clientX - left) / width - 0.5;
    const my = (e.clientY - top) / height - 0.5;
    x.set(my * -RANGE);
    y.set(mx * RANGE);
  }, [x, y]);

  const handleMouseLeave = useCallback(() => { x.set(0); y.set(0); }, [x, y]);

  return (
    <motion.div
      ref={ref}
      onMouseMove={mounted ? handleMouseMove : undefined}
      onMouseLeave={mounted ? handleMouseLeave : undefined}
      style={mounted ? { transform, transformStyle: "preserve-3d" } : { transformStyle: "preserve-3d" }}
      whileHover={{ scale: 1.08 }}
      className="group relative flex flex-col items-center gap-2 cursor-pointer"
    >
      <div
        className={[
          "relative w-[80px] h-[80px] rounded-2xl flex items-center justify-center",
          "border border-white/5 shadow-lg group-hover:border-white/20 transition-all duration-300",
          skill.lightBg ? "bg-white" : "bg-[#0d1526]",
        ].join(" ")}
      >
        {/* Hover glow — only on dark boxes */}
        {!skill.lightBg && (
          <div
            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            style={{ background: "radial-gradient(circle at 50% 50%, " + accentColor + "22 0%, transparent 70%)" }}
          />
        )}
        {/* Accent top line */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: accentColor }}
        />
        <Image
          src={skill.icon}
          alt={skill.name}
          width={44}
          height={44}
          loading="lazy"
          className="w-11 h-11 object-contain drop-shadow-md relative z-10"
        />
      </div>
      <span className="text-[11px] font-medium text-white/60 group-hover:text-white/90 transition-colors duration-200 text-center leading-tight max-w-[80px]">
        {skill.name}
      </span>
    </motion.div>
  );
});
SkillPill.displayName = "SkillPill";

const CategoryBlock = memo(({ category, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="relative rounded-2xl p-6 bg-[#0b132b]/60 border border-white/5 backdrop-blur-sm"
  >
    <div className="flex items-center gap-2 mb-6">
      <span
        className="w-2 h-2 rounded-full"
        style={{ background: category.color, boxShadow: "0 0 8px " + category.color }}
      />
      <span
        className="text-xs font-semibold tracking-widest uppercase"
        style={{ color: category.color }}
      >
        {category.label}
      </span>
    </div>
    <div className="flex flex-wrap gap-5">
      {category.skills.map((skill) => (
        <SkillPill key={skill.name} skill={skill} accentColor={category.color} />
      ))}
    </div>
  </motion.div>
));
CategoryBlock.displayName = "CategoryBlock";

const Skills = () => (
  <section>
    <motion.div variants={textVariant()} viewport={{ once: true }}>
      <p className={styles.sectionSubText}>What I work with</p>
      <h2 className={styles.sectionHeadText}>Skills &amp; Technologies.</h2>
    </motion.div>
    <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
      {categories.map((cat, i) => (
        <CategoryBlock key={cat.label} category={cat} index={i} />
      ))}
    </div>
  </section>
);

export default SectionWrapper(memo(Skills), "skills");
