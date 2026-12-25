"use client";

import { lazy, Suspense, memo } from "react";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import dynamic from "next/dynamic";
import Hero from "../Components/Hero";
import Contact from "../Components/Contact";

// SSR disabled for Stars canvas (WebGL) — deferred load
const StarsCanvas = dynamic(() => import("../Components/Canvas/Stars"), {
  ssr: false,
  loading: () => null,
});

// Lazy load below-fold sections
const About            = lazy(() => import("../Components/About"));
const Experience       = lazy(() => import("../Components/Experience"));
const Skills           = lazy(() => import("../Components/Skills"));
const MyPortfolio      = lazy(() => import("../Components/MyPortfolio"));
const FeaturedProjects = lazy(() => import("../Components/FeaturedProjects"));
const WhyChooseUs      = lazy(() => import("../Components/WhyChooseUs"));

// Scroll handler uses useSearchParams — must be inside Suspense
const ScrollHandler = () => {
  const searchParams = useSearchParams();
  useEffect(() => {
    const scrollTo = searchParams.get("scrollTo");
    if (scrollTo) {
      setTimeout(() => {
        requestAnimationFrame(() => {
          document.getElementById(scrollTo)?.scrollIntoView({ behavior: "smooth" });
        });
      }, 100);
    }
  }, [searchParams]);
  return null;
};

const Home = () => {
  return (
    <main id="main-content" className="overflow-x-hidden">
      <div className="relative z-0 bg-[#0B0D19]">

        {/* Scroll handler */}
        <Suspense fallback={null}>
          <ScrollHandler />
        </Suspense>

        {/* Hero — loaded immediately (above fold) */}
        <Hero />

        {/* Below-fold sections — lazy loaded as user scrolls */}
        <Suspense fallback={null}>
          <About />
          <Experience />
          <FeaturedProjects />
          <Skills />
          {/* <MyPortfolio /> */}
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