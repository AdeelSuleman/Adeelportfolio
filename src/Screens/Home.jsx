"use client";

import { lazy, Suspense, memo, useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import dynamic from "next/dynamic";
import Hero from "../Components/Hero";
import Contact from "../Components/Contact";

// Three.js canvases — deferred, SSR disabled
const StarsCanvas = dynamic(() => import("../Components/Canvas/Stars"), {
  ssr: false,
  loading: () => null,
});

// Below-fold sections — lazy loaded
const About            = lazy(() => import("../Components/About"));
const Experience       = lazy(() => import("../Components/Experience"));
const Skills           = lazy(() => import("../Components/Skills"));
const FeaturedProjects = lazy(() => import("../Components/FeaturedProjects"));
const WhyChooseUs      = lazy(() => import("../Components/WhyChooseUs"));

// Scroll handler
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

// Renders children only after sentinel div enters viewport
const LazySection = ({ children }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { rootMargin: "400px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return <div ref={ref}>{visible ? children : null}</div>;
};

const Home = () => {
  return (
    <main id="main-content" className="overflow-x-hidden">
      <div className="relative z-0 bg-[#0B0D19]">

        <Suspense fallback={null}>
          <ScrollHandler />
        </Suspense>

        {/* Above fold — loads immediately */}
        <Hero />

        {/* Below fold — loads when user scrolls near */}
        <LazySection>
          <Suspense fallback={null}>
            <About />
            <Experience />
            <FeaturedProjects />
            <Skills />
            <WhyChooseUs />
          </Suspense>
        </LazySection>

        <div className="relative z-0">
          <Contact />
          <StarsCanvas />
        </div>
      </div>
    </main>
  );
};

export default memo(Home);
