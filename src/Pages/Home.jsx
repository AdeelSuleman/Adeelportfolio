import React, { lazy, Suspense, memo } from "react";
import Navbar from "../Layout/Navbar";
import Hero from "../Components/Hero";
import Footer from "../Layout/Footer";
import MobileNav from "../Layout/MobileNav";

// 🔥 Lazy load heavy sections (NO UI CHANGE)
const About = lazy(() => import("../Components/About"));
const Experience = lazy(() => import("../Components/Experience"));
const Skills = lazy(() => import("../Components/Skills"));
const MyPortfolio = lazy(() => import("../Components/MyPortfolio"));
const WhyChooseUs = lazy(() => import("../Components/WhyChooseUs"));
const Contact = lazy(() => import("../Components/Contact"));
const StarsCanvas = lazy(() => import("../Components/Canvas/Stars"));

const Home = () => {
  return (
    <section className="overflow-x-hidden">
      <Navbar />

      <div className="relative z-0 bg-[#0B0D19]">
        {/* 🔥 HERO (LCP priority) */}
        <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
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

          <Footer />
          <MobileNav />
        </Suspense>
      </div>
    </section>
  );
};

export default memo(Home);