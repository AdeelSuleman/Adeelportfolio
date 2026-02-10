import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { Link } from "react-router-dom";
import { useLocation, useNavigate } from "react-router-dom";

export const Button = ({ text, link, icon, ids, color1, color2 }) => {


  const location = useLocation();
  const navigate = useNavigate();

  const xTo = useRef(null);
  const yTo = useRef(null);
  const buttonRef = useRef(null);
  const divRef = useRef(null);

  const { contextSafe } = useGSAP(
    () => {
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
    },
    { scope: buttonRef },
  );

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

  // CLICK HANDLER (CORE LOGIC)
  const handleClick = () => {
  // ✅ Case 1: agar link diya hua hai (Explore Projects)
  if (link) {
    navigate(link);
    return;
  }

  // ✅ Case 2: agar ids diya hua hai (Contact)
  if (ids) {
    // agar already home page par hai
    if (location.pathname === "/") {
      const section = document.getElementById(ids);
      section?.scrollIntoView({ behavior: "smooth" });
    } else {
      // agar kisi aur page par hai (e.g /projects)
      navigate("/", { state: { scrollTo: ids } });
    }
  }
};

  return (
    <div className="w-fit cursor-pointer">
      {/* <Link to={link} className="cursor-pointer"> */}
      <button
        ref={buttonRef}
        style={{
          "--c1": color1,
          "--c2": color2,
        }}
        className="
    relative overflow-hidden rounded-3xl px-5 py-2 z-0
    cursor-pointer transition-all duration-300

    /* xs → md : gradient background */
    bg-gradient-to-r from-[var(--c1)] to-[var(--c2)] text-white border-0

    /* lg+ : transparent background */
    lg:bg-gradient-to-r lg:from-transparent lg:to-transparent lg:text-white lg:border-2 lg:border-[var(--c1)]

    /* lg hover */
    lg:hover:text-white lg:hover:border-transparent
  "
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        onClick={handleClick}>
        <div
          ref={divRef}
          className="
    absolute w-[200px] h-[150px] left-0 top-0
    rounded-full pointer-events-none -z-10
    bg-gradient-to-r from-[var(--c1)] to-[var(--c2)]
  "
        ></div>
        <span className="z-10 flex justify-center items-center gap-1">
          {text}
          {icon}
        </span>
      </button>
      {/* </Link> */}
    </div>
  );
};
