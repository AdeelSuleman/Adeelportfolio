import { memo, lazy, Suspense } from "react";

const Hero = lazy(() => import("./Hero"));
const Work = lazy(() => import("./Work"));

const Portfolio = () => {
  return (
    <main className="overflow-x-hidden bg-[#0B0D19]">
      <Suspense fallback={null}>
        <Hero />
        <Work />
      </Suspense>
    </main>
  );
};

export default memo(Portfolio);