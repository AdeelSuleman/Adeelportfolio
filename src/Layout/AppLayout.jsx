import React, { memo } from "react";
import { useLocation } from "react-router-dom";
import Home from "../Pages/Home";
import { ScrollToTop } from "./ScrollToTop";
import { ScrollButton } from "./ScrollButton";
import Navbar from "./Navbar";
import Footer from "./Footer";
import MobileNav from "./MobileNav";
import Portfolio from "../Pages/PorfolioPage/Portfolio";

const AppLayout = () => {
  const { pathname } = useLocation();

  return (
    <main className="overflow-x-hidden">
      <ScrollToTop />
      <Navbar />
      {/* ✅ UI same, no conditional delay */}
      {pathname === "/" && <Home />}
      {pathname === "/projects" && <Portfolio/> }
      <Footer/>
      <MobileNav />
      <ScrollButton />
    </main>
  );
};

export default memo(AppLayout);