import React, { useEffect, useState, useRef } from "react";
import { IoCloseOutline } from "react-icons/io5";
import PropTypes from "prop-types";
import gsap from "gsap";
import { Link, NavLink } from "react-router-dom";
import Logo from "../assets/as-logo.png";
// import { Navigation } from "../Data/data";
// import { IoMdClose } from "react-icons/io";
// import logo from "../images/joharlogo.png";
import "./nav.css";
import { navLinks } from "./Navbar";
// import { IoMdLogOut } from "react-icons/io";
// import { IoMdLogIn } from "react-icons/io";

export default function Side_bar({ onClose, visible }) {
  const navRef = useRef(null);
  const ulRef = useRef(null);

  const closeSidebar = () => {
    gsap.to(navRef.current, {
      y: "100%",
      opacity: 0,
      duration: 0.45,
      ease: "power3.inOut",
      onComplete: () => onClose(),
    });
  };

  useEffect(() => {
    if (visible) {
      document.body.style.overflow = "hidden";

      const tl = gsap.timeline();

      // Sidebar open animation
      tl.fromTo(
        navRef.current,
        { y: "100%", opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" }
      );

      // Nav items animation
      if (ulRef.current) {
        tl.fromTo(
          ulRef.current.children,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.08,
            ease: "power3.out",
          },
          "-=0.2"
        );
      }

      return () => {
        document.body.style.overflow = "auto";
        tl.kill();
      };

    } else {
      document.body.style.overflow = "auto";
    }
  }, [visible]);

  if (!visible) return null;


  return (
    <>
      {/* <nav className="absolute  inset-0  ml-auto  z-50 h-[100vh] p-3 transform lg:hidden yes  text-whiteColor w-80 bg-[#0b132b]">
        <div className="flex items-start justify-between pb-3 ">
          <button
            onClick={onClose}
            className={`p-2 focus:outline-none ml-auto focus:bg-[#d68c45] transform hover:bg-[#d68c45] bg-[#d68c45] h-fit`}
          >
            <IoMdClose className="text-2xl font-semibold" />
          </button>
        </div>
        <ul className="">
          <a href="/#">
            <li className="block px-4 py-2 rounded-md text-[#d68c45]">
              {" "}
              About{" "}
            </li>{" "}
          </a>
          <a href="/#services">
            {" "}
            <li className="block px-4 py-2 rounded-md text-[#d68c45]">
              {" "}
              Work{" "}
            </li>{" "}
          </a>
          <a href="/#contact-us">
            {" "}
            <li className="block px-4 py-2 rounded-md text-[#d68c45]">
              {" "}
              Contact{" "}
            </li>{" "}
          </a>
          <li className="block px-4 py-2 rounded-md text-[#d68c45]"> </li>
        </ul>
      </nav> */}
      <nav
      ref={navRef}
      className="fixed inset-0 ml-auto py-6 px-5 h-[100vh] z-50 
      lg:hidden text-black bg-[#0b132b] overflow-hidden"
    >
      {/* Header */}
      <div className="w-full h-20 relative flex justify-between items-center">
      <Link
                  to="/"
                  className="flex items-center gap-2"
                  onClick={() => {
                    setActive("");
                    window.scrollTo(0, 0);
                  }}
                >
                  <img
                    // ref={logoRef}
                    src={Logo}
                    alt="logo"
                    className="w-[50px] -z-10 h-[50px] object-contain bg-[#d68c45] rounded-full p-0"
                  />
                  <p
                    // ref={logoText}
                    className={`${
                      scroll ? "text-[#d68c45]" : "text-white"
                    } text-[18px] font-bold cursor-pointer flex`}
                  >
                    Adeel &nbsp;
                    <span className="">Suleman</span>
                  </p>
                </Link>

        <button
          onClick={closeSidebar}
          className="p-1 absolute right-0 top-0 z-50 bg-[#D68C45] mt-6"
        >
          <IoCloseOutline className="text-[1.5rem] text-white" />
        </button>
      </div>

      {/* Menu */}
      <ul ref={ulRef}>
        {navLinks.map((navMenu) => (
          <li key={navMenu.id} className="my-5">
            <NavLink
              to={navMenu.url}
              onClick={closeSidebar}
              className="pl-3 font-outfit text-white 
              text-[1.7rem] xs:text-[1rem]"
            >
              {navMenu.title}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
    </>
  );
};


Side_bar.propTypes = {
  onClose: PropTypes.func.isRequired,
  visible: PropTypes.bool.isRequired,
};