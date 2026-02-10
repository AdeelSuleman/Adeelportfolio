import React, { memo } from "react";
import { SectionWrapper } from "../hoc";
import { motion } from "framer-motion";
import { textVariant } from "../Utils/motion";
import PortfolioBanner from "../assets/Portfolio/PortfolioBanner.webp";
import { styles } from "../Styles";
import "../index.css";
import { Button } from "./Button";

const MyPortfolio = () => {
  return (
    <section
      aria-labelledby="portfolio-heading"
      className="lg:flex justify-center items-center relative"
    >
      {/* Right Side (Image) */}
      <div
        className="w-full z-0 relative rounded-xl overflow-hidden
          xs:order-1
          lg:w-[90%] lg:order-2"
      >
        <picture className="">
          <source srcSet={`${PortfolioBanner}?w=562&h=790&q=80 1x, ${PortfolioBanner}?w=1124&h=1580&q=85 2x`} type="image/webp" />
          <img
          src={PortfolioBanner}
          alt="Adeel Suleman working on portfolio projects"
          loading="eager"
          fetchpriority="high"
          decoding="async"
          width="562"
          height="790"
          className="w-full h-full rounded-xl"
          />
        </picture>
        <div className="absolute inset-0 " />
      </div>

      {/* Left Side (Content) */}
      <div
        className="bg-[#0b132b] p-5 -mt-0 z-50 relative mx-auto rounded-xl
          xs:w-[95%] xs:-mt-20 xs:order-2
          lg:order-1 lg:-mr-10 lg:p-10"
      >
        <motion.div
          variants={textVariant()}
          viewport={{ once: true }}   // ✅ animate once
        >
          <p className={styles.sectionSubText}>My Work</p>
          <h2
            id="portfolio-heading"
            className={styles.sectionHeadText}
          >
            Projects.
          </h2>
        </motion.div>

        <p className="text-secondary text-[17px] leading-[30px] pb-8 xs:mt-3">
          Following projects showcase my skills and experience through
          real-world examples of my work. Each project is briefly described
          with links to code repositories and live demos. It reflects my
          ability to solve complex problems, work with different technologies,
          and manage projects effectively.
        </p>

        <Button
          text="Explore Our Projects"
          link="/projects"
          aria-label="Explore Adeel Suleman portfolio projects"
          hoverText="#292929" 
          color1="#D68C45" 
          color2="#4c2e12"
        />
      </div>
    </section>
  );
};

export default SectionWrapper(memo(MyPortfolio), "");