"use client";

import { memo, useRef } from "react";
import { SectionWrapper } from "../hoc";
import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../Utils/motion";
import { styles } from "../Styles";
import Image from "next/image";

import lowPrice    from "../assets/WhyChooseUs/lowPrice.webp";
import empowerment from "../assets/WhyChooseUs/empowerment.webp";
import design      from "../assets/WhyChooseUs/design.webp";
import award       from "../assets/WhyChooseUs/award.webp";

const chooseUs = [
  {
    id: "01", Icon: award,
    Heading: "High-Quality Development",
    Description: "I build fast, responsive, and highly interactive interfaces using React.js, Tailwind CSS, and modern JavaScript frameworks ensuring every project meets industry leading performance and UI/UX standards.",
  },
  {
    id: "02", Icon: design,
    Heading: "Tailored Designs That Reflect Your Brand",
    Description: "Every website I create is completely custom-designed. From layout to typography to animations, I craft digital experiences that elevate brand identity and leave a lasting impact on users.",
  },
  {
    id: "03", Icon: empowerment,
    Heading: "Reliable & Client-Focused",
    Description: "Main har project ko responsibility ke saath deliver karta hoon. Requirement gathering se le kar final deployment tak — transparency, communication aur best possible output mera priority hoti hai.",
  },
  {
    id: "04", Icon: lowPrice,
    Heading: "Cost-Effective Yet Premium Solutions",
    Description: "I provide high-quality development and automation services at competitive prices. You get agency-level results without the unnecessary overhead, ensuring maximum value for your investment.",
  },
];

// Reusable tilt wrapper — tracks mouse position and applies 3D perspective tilt
const TiltCard = ({ children, className = "" }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    card.style.transform = `perspective(600px) rotateY(${x * 20}deg) rotateX(${-y * 20}deg) scale3d(1.05,1.05,1.05)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(600px) rotateY(0deg) rotateX(0deg) scale3d(1,1,1)";
  };

  return (
    <div
      ref={cardRef}
      className={className}
      style={{ transition: "transform 0.15s ease", transformStyle: "preserve-3d", willChange: "transform" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
};

const WhyChooseUs = () => {
  return (
    <section aria-labelledby="why-choose-heading">
      <motion.div variants={textVariant()} viewport={{ once: true }}>
        <h2 id="why-choose-heading" className={`${styles.sectionHeadText} text-center`}>
          Why Choose Me
        </h2>
        <p className="text-center text-[16px] xs:w-[300px] lg:w-[600px] mx-auto mt-3">
          I deliver modern, high-performance websites with clean code, smooth UI/UX, and brand-focused design.
          With a detail-driven approach, I ensure every project is reliable, scalable, and built to stand out.
        </p>

        <section className="mt-20 gap-10 grid xs:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 justify-center items-center">
          {chooseUs.map((item, index) => (
            <TiltCard key={item.id} className="xs:w-[85%] xs:mx-auto md:w-full">
              <motion.div
                variants={fadeIn("right", "spring", 0.5 * index, 0.75)}
                viewport={{ once: true }}
                className="backgrund p-[1px] rounded-[20px] w-full"
              >
                <div className="bg-[#0b132b] rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col">
                  <Image
                    src={item.Icon}
                    alt={item.Heading}
                    loading="lazy"
                    width={64}
                    height={64}
                    className="w-16 mx-auto"
                  />
                  <h3 className={`${styles.sectionSubText} text-center text-white mt-5`}>
                    {item.Heading}
                  </h3>
                  <p className="text-[12px] mt-5 text-center">{item.Description}</p>
                </div>
              </motion.div>
            </TiltCard>
          ))}
        </section>
      </motion.div>
    </section>
  );
};

export default SectionWrapper(memo(WhyChooseUs), "");
