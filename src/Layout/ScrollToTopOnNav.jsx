"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const ScrollToTopOnNav = () => {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTopOnNav;
