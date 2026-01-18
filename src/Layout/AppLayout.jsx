import React, { memo } from "react";
import { useLocation } from "react-router-dom";
import Home from "../Pages/Home";
import { ScrollToTop } from "./ScrollToTop";
import { ScrollButton } from "./ScrollButton";

const AppLayout = () => {
  const { pathname } = useLocation();

  return (
    <section>
      <ScrollToTop />

      {/* ✅ UI same, no conditional delay */}
      {pathname === "/" && <Home />}

      <ScrollButton />
    </section>
  );
};

export default memo(AppLayout);