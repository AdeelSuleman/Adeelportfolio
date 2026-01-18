import React, { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";

export const ScrollButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  // const [scrollProgress, setScrollProgress] = useState(0);

  // Scroll Event: Button visibility + progress bar update
  useEffect(() => {
    const handleScroll = () => {
      // const totalHeight =
      //   document.documentElement.scrollHeight -
      //   document.documentElement.clientHeight;
      const scrollTop = window.scrollY;
      // const progress = (scrollTop / totalHeight) * 100;

      // setScrollProgress(progress);

      if (scrollTop > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to Top Function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* Progress Bar */}
      {/* <div
      className="bg-gradient-to-r from-[#77171B] to-[#D52027]"
        style={{
          // position: "fixed",
          // top: 0,
          // left: 0,
          // height: "4px",
          // // backgroundColor: "#D52027",
          // width: `${scrollProgress}%`,
          // zIndex: 9999,
          // transition: "width 0.25s ease-out",
        }}
      /> */}

      {/* Scroll to Top Button */}
      {isVisible && (
        <button
          className=" xs:bottom-20 lg:bottom-10 xs:right-4 lg:right-8"
          onClick={scrollToTop}
          style={{
            position: "fixed",
            background: "#D68C45",
            color: "white",
            border: "none",
            borderRadius: "50%",
            width: "50px",
            height: "50px",
            fontSize: "20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
            zIndex: 9999,
          }}
        >
          <FaArrowUp />
        </button>
      )}
    </>
  );
};