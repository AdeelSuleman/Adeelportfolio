"use client";

import { Suspense, useEffect, useState, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { styles } from "../Styles";
import { Button } from "./Button";
import Banner from "../assets/HeroBanner.webp";

// Load 3D canvas only when needed — huge perf gain
const ComputerCanvas = dynamic(() => import("./Canvas/Computer"), {
  ssr: false,
  loading: () => null,
});

const heroVariants = {
  hidden: { y: 0, opacity: 1 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.8, delay: 0 } },
};

const subTextVariants = {
  hidden: { y: 40, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.8, delay: 0.15 } },
};

const lineVariants = {
  hidden: { x: -100, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.6, delay: 0.1, ease: "easeOut" } },
};

const Hero = () => {
  const [showCanvas, setShowCanvas] = useState(false);
  const [isDesktop, setIsDesktop]   = useState(false);
  const heroRef = useRef(null);
  const timerRef = useRef(null);

  const loadCanvas = useCallback(() => {
    if (!showCanvas && isDesktop) setShowCanvas(true);
  }, [showCanvas, isDesktop]);

  useEffect(() => {
    // Only load on desktop with decent screen
    const desktop = window.innerWidth >= 1024 &&
      !(/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent));
    setIsDesktop(desktop);
    if (!desktop) return;

    // Load canvas after 3 seconds OR on first user interaction — whichever comes first
    // This ensures LCP element (hero text) paints without 3D blocking
    timerRef.current = setTimeout(() => setShowCanvas(true), 3000);

    const onInteract = () => {
      clearTimeout(timerRef.current);
      setShowCanvas(true);
    };

    window.addEventListener("mousemove", onInteract, { once: true, passive: true });
    window.addEventListener("scroll",    onInteract, { once: true, passive: true });
    window.addEventListener("keydown",   onInteract, { once: true, passive: true });

    return () => {
      clearTimeout(timerRef.current);
      window.removeEventListener("mousemove", onInteract);
      window.removeEventListener("scroll",    onInteract);
      window.removeEventListener("keydown",   onInteract);
    };
  }, [isDesktop]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative w-full lg:h-[105vh] md:h-[95vh] h-[100vh] mx-auto"
      aria-label="Hero Section"
    >
      {/* LCP element — background image, highest priority */}
      <picture className="absolute inset-0 -z-10">
        <source
          media="(max-width: 768px)"
          srcSet={Banner.src || Banner}
          type="image/webp"
        />
        <source srcSet={Banner.src || Banner} type="image/webp" />
        <img
          src={Banner.src || Banner}
          alt="Adeel Suleman portfolio hero background"
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover"
        />
      </picture>

      <div
        className={`absolute inset-0 top-[120px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5`}
      >
        {/* Decorative line */}
        <motion.div
          variants={lineVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col justify-center items-center mt-5"
          aria-hidden="true"
        >
          <div className="w-5 h-5 rounded-full bg-[#d68c45]" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </motion.div>

        <div className="mb-[50px] z-10 relative">
          <motion.h1
            variants={heroVariants}
            initial="hidden"
            animate="visible"
            className={`${styles.heroHeadText} text-white`}
          >
            I&apos;m <span className="text-[#d68c45]">Adeel Suleman</span>
          </motion.h1>

          <motion.h2
            variants={subTextVariants}
            initial="hidden"
            animate="visible"
            className="text-gray-200 font-bold text-3xl"
          >
            Frontend Developer | GoHighLevel Specialist
          </motion.h2>

          <motion.p
            variants={subTextVariants}
            initial="hidden"
            animate="visible"
            className={`${styles.heroSubText} mt-2 text-white-100 pb-5 w-1/2`}
          >
            I build modern web applications, responsive user interfaces, and smart business automation solutions using React.js, Next.js, and GoHighLevel.
          </motion.p>

          <Button
            text="Explore Our Projects"
            link="/projects"
            hoverText="#292929"
            color1="#D68C45"
            color2="#4c2e12"
          />
          <br />
          <Button text="Contact" ids="contact" color1="#bf2929" color2="#4d0909" />
        </div>
      </div>

      {/* 3D Canvas — loads after interaction or 3s delay, desktop only */}
      {showCanvas && (
        <Suspense fallback={null}>
          <ComputerCanvas />
        </Suspense>
      )}

      {/* Scroll indicator */}
      <div className="absolute xs:bottom-10 bottom-10 w-full flex justify-center items-center">
        <button
          aria-label="Scroll down to about section"
          className="w-[30px] h-[54px] rounded-3xl border-2 border-secondary flex justify-center items-start p-1 cursor-pointer"
          onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        >
          <motion.div
            animate={{ y: [0, 24, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, repeatType: "loop" }}
            className="w-3 h-3 rounded-full bg-secondary mb-1"
            aria-hidden="true"
          />
        </button>
      </div>
    </section>
  );
};

export default Hero;
