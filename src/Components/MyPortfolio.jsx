import React from "react";
import { SectionWrapper } from "../hoc";
import { motion } from "framer-motion";
import { textVariant } from "../Utils/motion";
import PortfolioBanner from "../assets/Portfolio/PortfolioBanner.png";
import { styles } from "../Styles";
import "../index.css";
import { Button } from "./Button";

const MyPortfolio = () => {
  return (
      <section className="lg:flex justify-center items-center relative">
        {/* Left Side */}
        <div
          className="w-full z-0 relative rounded-xl overflow-hidden
                    xs:order-1
                    lg:w-[90%] lg:order-2"
        >
          <img
            src={PortfolioBanner}
            alt="Adeel Working"
            className="w-full h-full rounded-xl"
          />
        </div>
        {/* Right Side */}
        <div
          className="bg-[#0b132b] p-5 -mt-0 z-50 relative mx-auto rounded-xl
                xs:w-[95%] xs:-mt-20 xs:order-2
                lg:order-1 lg:-mr-10 lg:p-10"
        >
          <motion.div variants={textVariant()}>
            <p className={styles.sectionSubText}>My Work</p>
            <h2 className={styles.sectionHeadText}>Projects.</h2>
          </motion.div>
          <p className="text-secondary text-[17px] leading-[30px] pb-8 xs:mt-3">
            Following projects showcase my skills and experience through
            real-world examples of my work. Each Project is briefly described
            with links to code repositories and live demos in it. It reflects my
            ability to solve complex problems, work with different technologies,
            and manage projects effectively.
          </p>
          <div className="">
            <Button text={"Explore Our Projects"} link={"/portfolio"} />
          </div>
        </div>
      </section>
  );
};

export default SectionWrapper(MyPortfolio, "");
