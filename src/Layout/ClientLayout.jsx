"use client";

import { memo, useEffect, useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import MobileNav from "./MobileNav";
import { ScrollButton } from "./ScrollButton";
import AppLoader from "../Loader/AppLoader";
import ScrollToTopOnNav from "./ScrollToTopOnNav";
import CookieConsent from "../Components/CookieConsent";

const ClientLayout = ({ children }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => {
      setLoading(false);
      document.body.style.overflow = "auto";
    }, 600);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <>
      {loading && (
        <div className="fixed inset-0 z-[9999] bg-[#0B0D19]">
          <AppLoader />
        </div>
      )}
      <CookieConsent />
      <ScrollToTopOnNav />
      <main className={`overflow-x-hidden transition-opacity duration-300 ${loading ? "opacity-0" : "opacity-100"}`}>
        <Navbar />
        {children}
        <Footer />
        <MobileNav />
        <ScrollButton />
      </main>
    </>
  );
};

export default memo(ClientLayout);
