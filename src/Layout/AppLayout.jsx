import React, { memo, lazy, Suspense } from "react";
import { useLocation } from "react-router-dom";
import { ScrollToTop } from "./ScrollToTop";
import { ScrollButton } from "./ScrollButton";
import Navbar from "./Navbar";
import Footer from "./Footer";
import MobileNav from "./MobileNav";

// ✅ Lazy load pages - only loaded when needed
const Home = lazy(() => import("../Pages/Home"));
const Portfolio = lazy(() => import("../Pages/PorfolioPage/Portfolio"));
const CaseStudy = lazy(() => import("../Pages/Case_Study_Page/CaseStudy"));

const AppLayout = () => {
  const { pathname } = useLocation();
  const location = useLocation();

  return (
    <main className="overflow-x-hidden">
      <ScrollToTop />
      <Navbar />
      
      {/* ✅ Lazy load pages with Suspense - no UI change */}
      <Suspense fallback={<div className="text-center text-white py-20">Loading...</div>}>
        {location.pathname === "/" && <Home />}
        {location.pathname === "/projects" && <Portfolio /> }
        {location.pathname.startsWith("/case-study") && <CaseStudy/>}
      </Suspense>
      
      <Footer/>
      <MobileNav />
      <ScrollButton />
    </main>
  );
};
export default memo(AppLayout);