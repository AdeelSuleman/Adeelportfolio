import React, { lazy, Suspense, memo, useEffect } from "react";
import Navbar from "../Layout/Navbar";
import Hero from "../Components/Hero";
import Footer from "../Layout/Footer";
import MobileNav from "../Layout/MobileNav";
import { useLocation } from "react-router-dom";

// 🔥 Lazy load heavy sections (NO UI CHANGE)
const About = lazy(() => import("../Components/About"));
const Experience = lazy(() => import("../Components/Experience"));
const Skills = lazy(() => import("../Components/Skills"));
const MyPortfolio = lazy(() => import("../Components/MyPortfolio"));
const WhyChooseUs = lazy(() => import("../Components/WhyChooseUs"));
const Contact = lazy(() => import("../Components/Contact"));
const StarsCanvas = lazy(() => import("../Components/Canvas/Stars"));

const Home = () => {

  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollTo) {
      const section = document.getElementById(location.state.scrollTo);

      if (section) {
        setTimeout(() => {
          section.scrollIntoView({ behavior: "smooth" });
        }, 200);
      }
    }
  }, [location]);

  return (
    <main className="overflow-x-hidden">

      <div className="relative z-0 bg-[#0B0D19]">
        {/* 🔥 HERO (LCP priority) */}
        <div>
          <Hero />
        </div>

        {/* 🔥 Everything else lazy (same UI, later render) */}
        <Suspense fallback={null}>
          <About />
          <Experience />
          <Skills />
          <MyPortfolio />
          <WhyChooseUs />

          <div className="relative z-0">
            <Contact />
            <StarsCanvas />
          </div>

        </Suspense>
      </div>
    </main>
  );
};

export default memo(Home);