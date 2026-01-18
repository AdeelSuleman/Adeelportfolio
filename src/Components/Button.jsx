import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { Link } from "react-router-dom";

export const Button = ({ text , link, icon, ids}) => {
  const xTo = useRef(null);
  const yTo = useRef(null);
  const buttonRef = useRef(null);
  const divRef = useRef(null);

  const { contextSafe } = useGSAP(() => {
    xTo.current = gsap.quickTo(divRef.current, "x", {
      duration: 0.8,
      ease: "power3",
    });
    yTo.current = gsap.quickTo(divRef.current, "y", {
      duration: 0.8,
      ease: "power3",
    });

    gsap.to(divRef.current, {
      scale: 0,
      xPercent: -50,
      yPercent: -50,
      zIndex: -10,
    });
  }, { scope: buttonRef });

  const handleMouseEnter = contextSafe(() => {
    gsap.to(divRef.current, {
      scale: 1,
      duration: 0.3,
    });
  });

  const handleMouseLeave = contextSafe(() => {
    gsap.to(divRef.current, {
      scale: 0,
      duration: 0.3,
    });
  });

  const handleMouseMove = contextSafe((e) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const { left, top } = rect;
    xTo.current(e.clientX - left);
    yTo.current(e.clientY - top);
  });

  return (
      <div className="w-fit cursor-pointer">
    <Link to={link} className="cursor-pointer">
      <button
      ref={buttonRef}
      className="relative md:border-2 md:border-solid cursor-pointer md:border-[#D68C45] px-5 py-2 rounded-3xl md:text-[#D68C45] overflow-hidden z-0
      md:dark:border-white md:dark:text-white
      xs:hover:text-white xs:hover:border-transparent
      xs:bg-gradient-to-r xs:from-[#D68C45] xs:to-[#D68C45]/40 xs:text-white xs:border-0
      md:bg-gradient-to-r md:from-transparent md:to-transparent 
      md:dark:bg-gradient-to-r md:dark:from-transparent md:dark:to-transparent"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      onClick={() => {
    const section = document.getElementById(ids);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }}
    >
      <div
        ref={divRef}
        className="absolute w-[200px] h-[150px] left-0 top-0 -z-10 pointer-events-none rounded-full
        bg-gradient-to-r from-[#D68C45] to-[#D68C45]/40"
      ></div>
      <span className="z-10 flex justify-center items-center gap-1">
        {text}
        {icon}
      </span>
    </button>
    </Link>
    </div>
  );
};