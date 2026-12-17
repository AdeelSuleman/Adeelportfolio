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

    // Preload the 3D model files during the loader screen so they are
    // already cached by the time the Canvas mounts — eliminates the
    // "blank canvas waiting for GLTF" delay the user sees after the loader.
    const preloadGltf = () => {
      const urls = ["/desktop_pc/scene.gltf", "/desktop_pc/scene.bin"];
      urls.forEach((url) => {
        const link = document.createElement("link");
        link.rel = "preload";
        link.as = "fetch";
        link.href = url;
        link.crossOrigin = "anonymous";
        document.head.appendChild(link);
      });
    };

    preloadGltf();

    // Keep loader visible for 1200ms so the GLTF fetch has time to warm up,
    // then reveal the page. Canvas will appear almost immediately after.
    const timer = setTimeout(() => {
      setLoading(false);
      document.body.style.overflow = "auto";
    }, 1200);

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
