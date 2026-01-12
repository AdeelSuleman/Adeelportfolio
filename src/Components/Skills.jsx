import React, { useEffect, useRef, useState } from "react";
import { SectionWrapper } from "../hoc";
import { Tilt } from "react-tilt";
import { fadeIn } from "../Utils/motion";
import { styles } from "../Styles";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";

// Import images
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

const skillsData = [
  { name: "Ms Office", icon: MsOffice, percentage: 95 },
  { name: "Html", icon: html, percentage: 95 },
  { name: "CSS", icon: css, percentage: 90 },
  { name: "Tailwind CSS", icon: tailwind, percentage: 90 },
  { name: "BootStrap", icon: bootstrap, percentage: 90 },
  { name: "React BootStrap", icon: reactBootstrap, percentage: 90 },
  { name: "Material UI", icon: material, percentage: 90 },
  { name: "Go High Level", icon: highLevel, percentage: 90 },
  { name: "JavaScript", icon: javascript, percentage: 90 },
  { name: "JQuery", icon: jquery, percentage: 90 },
  { name: "React Js", icon: react, percentage: 90 },
  { name: "Three Js", icon: three, percentage: 90 },
  { name: "Redux Tool Kit", icon: redux, percentage: 90 },
  { name: "Express Js", icon: express, percentage: 90 },
  { name: "PHP", icon: php, percentage: 90 },
  { name: "Mongo DB", icon: mongo, percentage: 90 },
  { name: "My SQL", icon: mysql, percentage: 90 },
  { name: "SQL Server", icon: sql, percentage: 90 },
  { name: "Git", icon: git, percentage: 90 },
];

const Skills = () => {
  const [progress, setProgress] = useState(skillsData.map(() => 0));
  const ROTATION_RANGE = 32.5;
  const HALF_ROTATION_RANGE = ROTATION_RANGE / 2;

  useEffect(() => {
    skillsData.forEach((skill, index) => {
      let current = 0;
      const step = 1; // har bar +1 karega
      const interval = setInterval(() => {
        current += step;
        setProgress((prev) => {
          const newProgress = [...prev];
          newProgress[index] = current;
          return newProgress;
        });

        if (current >= skill.percentage) {
          clearInterval(interval);
        }
      }, skill.rating); // yahan speed set karo (30ms = thoda slow, 15ms = fast)
    });
  }, []);
  return (
    <section className="p-10 grid gap-10 xs:grid-cols-2 lg:grid-cols-7">
      {skillsData.map((skill, index) => {
        // 👇 yeh sab ek-ek card ke andar unique honge
        const ref = useRef(null);
        const x = useMotionValue(0);
        const y = useMotionValue(0);

        const xSpring = useSpring(x);
        const ySpring = useSpring(y);

        const transform = useMotionTemplate`rotateX(${xSpring}deg) rotateY(${ySpring}deg)`;

        const handleMouseMove = (e) => {
          if (!ref.current) return;

          const rect = ref.current.getBoundingClientRect();
          const width = rect.width;
          const height = rect.height;

          const mouseX = (e.clientX - rect.left) * ROTATION_RANGE;
          const mouseY = (e.clientY - rect.top) * ROTATION_RANGE;

          const rX = (mouseY / height - HALF_ROTATION_RANGE) * -1;
          const rY = mouseX / width - HALF_ROTATION_RANGE;

          x.set(rX);
          y.set(rY);
        };

        const handleMouseLeave = () => {
          x.set(0);
          y.set(0);
        };
        return (
          <div key={skill.name} className="flex flex-col items-center">
            {/* Tilt only for icon */}
            {/* <Tilt> */}
              <motion.div
                ref={ref}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transformStyle: "preserve-3d",
                transform,
              }}
                variants={fadeIn("right", "spring", index * 0.2, 0.75)}
                className="p-1 rounded-full relative bg-gradient-to-tr from-white to-[#0B0D19] shadow-xl flex justify-center items-center
                    xs:w-[80px] xs:h-[80px]
                    lg:w-[101px] lg:h-[101px]"
              >
                <div 
                    style={{
                  transform: "translateZ(75px)",
                  transformStyle: "preserve-3d",
                }}
                    className="bg-gradient-to-tr from-white to-[#0B0D19] p-2 rounded-full absolute top-0 inset-0 flex justify-center items-center overflow-hidden 
                      xs:w-[78px] xs:h-[78px]
                      lg:w-[100px] lg:h-[100px]">
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className="xs:w-12 xs:h-12 lg:w-16 lg:h-16 object-contain"
                  />
                </div>
              </motion.div>
            {/* </Tilt> */}

            {/* Text outside Tilt */}
            {/* <div className="text-center mt-5 w-full">
              <p className="text-white font-semibold xs:text-[12px] lg:text-[14px]">{skill.name}</p>
              <div className="w-full bg-[#0B132B] rounded-full h-6 mt-5 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-[#d68c45] to-[#f60100] h-6 flex items-center justify-center text-white text-sm font-bold rounded-full transition-all duration-300"
                  style={{ width: `${progress[index]}%` }}
                >
                  {progress[index]}%
                </div>
              </div>
            </div> */}
          </div>
        );
      })}
    </section>
  );
};

export default SectionWrapper(Skills, "");
