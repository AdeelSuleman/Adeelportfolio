"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../Utils/motion";
import { SectionWrapper } from "../hoc";
import Image from "next/image";
import Link from "next/link";
import porfile from "../assets/adeel.webp";
import "../index.css";
import mobile from "../assets/mobile.webp";
import backend from "../assets/backend.webp";
import creator from "../assets/creator.webp";
import web from "../assets/web.webp";
import { Button } from "./Button";

const ServiceCard = ({ index, title, icon }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;   // -0.5 to 0.5
    const y = (e.clientY - top) / height - 0.5;    // -0.5 to 0.5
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
      className="xs:w-[80%] md:w-[280px] lg:w-[250px]"
      style={{ transition: "transform 0.15s ease", transformStyle: "preserve-3d", willChange: "transform" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        variants={fadeIn("right", "spring", 0.5 * index, 0.75)}
        viewport={{ once: true, margin: "-100px" }}
        className="w-full backgrund p-[1px] rounded-[20px]"
      >
        <div className="bg-[#0b132b] text-white rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col">
          <Image
            src={icon}
            alt={title}
            loading="lazy"
            width={64}
            height={64}
            className="w-16 h-16 object-contain"
          />
          <h1 className="text-[20px] font-bold text-center text-white">{title}</h1>
        </div>
      </motion.div>
    </div>
  );
};

const About = () => {
  const services = [
    { title: "Web Developer",        icon: web },
    { title: "Frontend Developer",   icon: mobile },
    { title: "Backend Developer",    icon: backend },
    { title: "Go High Level (CRM)",  icon: creator },
  ];

  return (
    <>
      <section aria-labelledby="about" className="bg-transparent grid xs:grid-cols-1 md:grid-cols-2 items-start">
        {/* Left Side */}
        <div className="xs:order-2 md:order-1">
          <div className="xs:hidden md:inline">
            <p className="bg-[#0B0D19] text-[#dfd9ff] px-4 py-2 mb-2 rounded-full inline-block w-fit border border-[#D68C45]">
              About Me
            </p>
            <h2 id="about-heading" className="font-black xs:text-[30px] lg:text-[40px]">
              Bridging Creativity with Code & Automation
            </h2>
          </div>

          <motion.div
            variants={fadeIn("", "", 0.1, 1)}
            viewport={{ once: false }}
            className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]"
          >
            <p>
              I'm Adeel Suleman Front-End Developer specializing in React.js, Tailwind CSS, and Go High Level.
              I create responsive, user-focused web interfaces and build smart automation workflows that help businesses grow efficiently.
            </p>
          </motion.div>
        </div>

        {/* Right Side */}
        <div className="xs:order-1 md:order-2 relative">
          <div className="md:hidden">
            <p className="bg-[#0B0D19] text-[#dfd9ff] px-4 py-2 mb-2 rounded-full inline-block w-fit border border-[#D68C45]">
              About Me
            </p>
            <h2 className="font-black xs:text-[30px] lg:text-[40px]">
              Bridging Creativity with Code & Automation
            </h2>
          </div>

          <div className="relative flex justify-center items-center">
            {["w-[220px] h-[220px] lg:w-[280px] lg:h-[280px] border-[1px]",
              "w-[280px] h-[280px] lg:w-[360px] lg:h-[360px] border-[1.5px]",
              "w-[340px] h-[340px] lg:w-[440px] lg:h-[440px] border-[1.8px]",
            ].map((cls, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className={`absolute rounded-full border-[#D68C45]/60 ${cls}`}
              />
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              <Image
                src={porfile}
                alt="Adeel Suleman - Front-End Developer"
                loading="eager"
                width={384}
                height={384}
                className="relative w-96 object-contain"
                priority
              />
            </motion.div>
            <div className="absolute inset-0" />
          </div>
        </div>
      </section>

      {/* Info Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 xs:w-full lg:w-[580px] xs:mt-6 xl:-mt-48 p-3 bg-secondary bg-opacity-10 gap-2 rounded-lg">
        {[
          ["Name",   "Adeel Suleman",             ""],
          ["Phone",  "+92 313-2445-695",           "tel:+923132445695"],
          ["Email",  "adeelsuleman29@gmail.com",   "mailto:adeelsuleman29@gmail.com"],
          ["Github", "Adeel Suleman",              "https://github.com/AdeelSuleman"],
        ].map(([label, value, url]) => (
          <Link href={url || "#"} key={label} className="py-2 pl-3 border-gray-600 text-[14px] flex items-center gap-1">
            <h1 className="font-semibold text-[#d68c45]">{label} :</h1>
            <p className="text-secondary">{value}</p>
          </Link>
        ))}
      </section>

      <br />

      <Button text="Contact me" ids="contact" aria-label="Contact Adeel Suleman" color1="#bf2929" color2="#4d0909" />

      {/* Services */}
      <div className="mt-28 flex flex-wrap gap-10 justify-center">
        {services.map((ser, i) => (
          <ServiceCard key={ser.title} index={i} {...ser} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
