import { memo, lazy, Suspense } from "react";
import Loader from "../../Loader/Loader";
import Hero from "./Hero";
import ContactBanner from "../ContactBanner";

// const Hero = lazy(() => import("./Hero"));
const Work = lazy(() => import("./Work"));

const Portfolio = () => {
  return (
    <main className="overflow-x-hidden bg-[#0B0D19] w-full">
      <Suspense fallback={<Loader />}>
        <Hero />
        <Work />
        {/* <ContactBanner /> */}
      </Suspense>
    </main>
  );
};

export default memo(Portfolio);