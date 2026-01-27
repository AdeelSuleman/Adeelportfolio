import { memo, useRef, useState, useCallback } from "react";
import { SectionWrapper } from "../hoc";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { fadeIn } from "../Utils/motion";

// Images
import MsOffice from "../assets/tech/office.webp";
import html from "../assets/tech/html.webp";
import css from "../assets/tech/cSs.webp";
import tailwind from "../assets/tech/tailwind.webp";
import bootstrap from "../assets/tech/bootStrap.webp";
import reactBootstrap from "../assets/tech/reactBootstrap.webp";
import material from "../assets/tech/material.webp";
import highLevel from "../assets/tech/GHL.webp";
import javascript from "../assets/tech/javascript.webp";
import jquery from "../assets/tech/jquery.webp";
import react from "../assets/tech/react.webp";
import three from "../assets/tech/threejs.webp";
import redux from "../assets/tech/redux.webp";
import express from "../assets/tech/express.webp";
import php from "../assets/tech/php.webp";
import mongo from "../assets/tech/mongodb.webp";
import mysql from "../assets/tech/mysql.webp";
import sql from "../assets/tech/sql.webp";
import git from "../assets/tech/git.webp";
import pabbly from "../assets/tech/pabbly.webp";
import zapier from "../assets/tech/zapier.webp";

const skillsData = [
  { name: "Ms Office", icon: MsOffice },
  { name: "Html", icon: html },
  { name: "CSS", icon: css },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "BootStrap", icon: bootstrap },
  { name: "React BootStrap", icon: reactBootstrap },
  { name: "Material UI", icon: material },
  { name: "Go High Level", icon: highLevel },
  { name: "JavaScript", icon: javascript },
  { name: "JQuery", icon: jquery },
  { name: "React Js", icon: react },
  { name: "Three Js", icon: three },
  { name: "Redux Tool Kit", icon: redux },
  { name: "Express Js", icon: express },
  { name: "PHP", icon: php },
  { name: "Mongo DB", icon: mongo },
  { name: "My SQL", icon: mysql },
  { name: "SQL Server", icon: sql },
  { name: "Git", icon: git },
  { name: "Pabbly", icon: pabbly },
  { name: "Zapier", icon: zapier },
];

// ✅ Single Skill Card (memoized)
const SkillCard = memo(({ skill, index }) => {
  const ref = useRef(null);
  const [isEnabled, setIsEnabled] = useState(false);
  let throttleTimer = useRef(null);

  const ROTATION_RANGE = 32.5;

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const xSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const ySpring = useSpring(y, { stiffness: 150, damping: 20 });

  const transform = useMotionTemplate`
    rotateX(${xSpring}deg) rotateY(${ySpring}deg)
  `;

  const handleMouseMove = useCallback((e) => {
    // Throttle: only update every 16ms (60fps)
    if (throttleTimer.current) return;
    
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const mouseX = (e.clientX - rect.left) / rect.width;
    const mouseY = (e.clientY - rect.top) / rect.height;

    x.set((mouseY - 0.5) * -ROTATION_RANGE);
    y.set((mouseX - 0.5) * ROTATION_RANGE);

    throttleTimer.current = true;
    setTimeout(() => { throttleTimer.current = null; }, 16);
  }, [x, y]);

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <section className="flex flex-col items-center">
      <motion.div
        ref={ref}
        onMouseEnter={() => setIsEnabled(true)}
        onMouseMove={isEnabled ? handleMouseMove : undefined}
        onMouseLeave={() => {
          setIsEnabled(false);
          handleMouseLeave();
        }}
        style={{
          transformStyle: "preserve-3d",
          transform,
        }}
        variants={fadeIn("right", "spring", index * 0.15, 0.6)}
        viewport={{ once: true }}
        className="p-1 rounded-full relative bg-gradient-to-tr from-white to-[#0B0D19] shadow-xl flex justify-center items-center
          xs:w-[80px] xs:h-[80px]
          lg:w-[101px] lg:h-[101px]"
      >
        <div
          style={{
            transform: "translateZ(75px)",
            transformStyle: "preserve-3d",
          }}
          className="bg-gradient-to-tr from-white to-[#0B0D19] p-2 rounded-full absolute inset-0 flex justify-center items-center overflow-hidden
            xs:w-[78px] xs:h-[78px]
            lg:w-[100px] lg:h-[100px]"
        >
          <picture>
            <source srcSet={`${skill.icon}?w=64&h=64&q=75 1x, ${skill.icon}?w=128&h=128&q=80 2x`} type="image/webp" />
            <img
              src={skill.icon}
              alt={skill.name}
              loading="lazy"
              decoding="async"
              width="64"
              height="64"
              className="xs:w-12 xs:h-12 lg:w-16 lg:h-16 object-contain"
            />
          </picture>
        </div>
      </motion.div>
    </section>
  );
});

const Skills = () => {
  return (
    <section id="services" className="flex flex-wrap justify-evenly xs:gap-5 sm:p-5 sm:gap-6 md:gap-10 xl:p-10">
      {skillsData.map((skill, index) => (
        <SkillCard key={skill.name} skill={skill} index={index} />
      ))}
    </section>
  );
};

export default SectionWrapper(memo(Skills), "");
