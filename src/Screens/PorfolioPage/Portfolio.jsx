"use client";

import { memo, lazy, Suspense } from "react";
import Hero from "./Hero";

const Work = lazy(() => import("./Work"));

const Portfolio = () => {
  return (
    <main className="overflow-x-hidden bg-[#0B0D19] w-full">
      <Hero />
      <Suspense fallback={null}>
        <Work />
      </Suspense>
    </main>
  );
};

export default memo(Portfolio);
