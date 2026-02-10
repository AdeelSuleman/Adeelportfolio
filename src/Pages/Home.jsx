import React, { lazy, Suspense, memo, useEffect } from "react";
import Hero from "../Components/Hero";
import { useLocation } from "react-router-dom";
import Contact from "../Components/Contact";
import StarsCanvas from "../Components/Canvas/Stars";

// 🔥 Lazy load heavy sections (NO UI CHANGE)
const About = lazy(() => import("../Components/About"));
const Experience = lazy(() => import("../Components/Experience"));
const Skills = lazy(() => import("../Components/Skills"));
const MyPortfolio = lazy(() => import("../Components/MyPortfolio"));
const WhyChooseUs = lazy(() => import("../Components/WhyChooseUs"));
// const Contact = lazy(() => import("../Components/Contact"));
// const StarsCanvas = lazy(() => import("../Components/Canvas/Stars"));

const Home = () => {

  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollTo) {
      const id = location.state.scrollTo;

      // ⏳ wait until DOM is fully painted
      setTimeout(() => {
        requestAnimationFrame(() => {
          const section = document.getElementById(id);
          section?.scrollIntoView({ behavior: "smooth" });
        });
      }, 100);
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


        </Suspense>
          <div className="relative z-0">
            <Contact />
            <StarsCanvas />
          </div>
      </div>
    </main>
  );
};

export default memo(Home);