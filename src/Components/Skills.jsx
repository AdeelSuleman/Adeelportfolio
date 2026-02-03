import { memo, useRef, useState, useCallback } from "react";
import { SectionWrapper } from "../hoc";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { fadeIn } from "../Utils/motion";

const skillsData = [
  { name: "Ms Office", icon: "https://i.ibb.co/xKS1VMZR/office.webp" },
  { name: "Html", icon: "https://i.ibb.co/j9DRgTdt/html.webp" },
  { name: "CSS", icon: "https://i.ibb.co/r22PXNhh/c-Ss.webp" },
  { name: "Tailwind CSS", icon: "https://i.ibb.co/rRVwHFhy/tailwind.webp" },
  { name: "BootStrap", icon: "https://i.ibb.co/rRVwHFhy/tailwind.webp" },
  { name: "React BootStrap", icon: "https://i.ibb.co/gMNhmFhK/react-Bootstrap.webp" },
  { name: "Material UI", icon: "https://i.ibb.co/ccBVq0Jm/material.webp" },
  { name: "Go High Level", icon: "https://i.ibb.co/8ktHVWx/GHL.webp" },
  { name: "JavaScript", icon: "https://i.ibb.co/Fqhg7jVq/javascript.webp" },
  { name: "JQuery", icon: "https://i.ibb.co/F4TGR7Gg/jquery.webp" },
  { name: "React Js", icon: "https://i.ibb.co/KprCp1j6/react.webp" },
  { name: "Three Js", icon: "https://i.ibb.co/Tq0Gj5WK/threejs.webp" },
  { name: "Redux Tool Kit", icon: "https://i.ibb.co/LdK1NV4y/redux.webp" },
  { name: "Express Js", icon: "https://i.ibb.co/8nRQc8S9/express.webp" },
  { name: "PHP", icon: "https://i.ibb.co/p68r6RFY/php.webp" },
  { name: "Mongo DB", icon: "https://i.ibb.co/PG48KLjV/mongodb.webp" },
  { name: "My SQL", icon: "https://i.ibb.co/TD2bTqBj/mysql.webp" },
  { name: "SQL Server", icon: "https://i.ibb.co/GQ8M7gSS/sql.webp" },
  { name: "Git", icon: "https://i.ibb.co/vC2qLpPX/git.webp" },
  { name: "Pabbly", icon: "https://i.ibb.co/tPv0mcN7/pabbly.webp" },
  { name: "Zapier", icon: "https://i.ibb.co/QjKTwXS7/zapier.webp" },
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