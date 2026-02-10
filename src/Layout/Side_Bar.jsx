import { useEffect, useRef, memo } from "react";
import PropTypes from "prop-types";
import gsap from "gsap";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { IoClose } from "react-icons/io5";
import Logo from "../assets/as-logo.webp";
import { navLinks } from "../Data/data";
import "./nav.css";

const Side_bar = ({ onClose, visible }) => {
  const navRef = useRef(null);
  const ulRef = useRef(null);
  const navigate = useNavigate();

  const closeSidebar = () => {
    gsap.to(navRef.current, {
      y: "100%",
      opacity: 0,
      duration: 0.45,
      ease: "power3.inOut",
      onComplete: onClose,
    });
  };

  const handleNavClick = (navMenu) => {
    closeSidebar();
  
    // Section based
    if (!navMenu.url || navMenu.url === "/") {
      navigate("/", {
        state: { scrollTo: navMenu.id }
      });
      return;
    }
  
    // Page based
    navigate(navMenu.url);
  };

  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = "auto";
      return;
    }

    document.body.style.overflow = "hidden";

    const tl = gsap.timeline();

    // Sidebar open
    tl.fromTo(
      navRef.current,
      { y: "100%", opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" }
    );

    // Menu items animation
    if (ulRef.current?.children?.length) {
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
  }, [visible]);

  if (!visible) return null;

  return (
    <nav
      ref={navRef}
      className="fixed inset-0 ml-auto py-6 px-5 h-[100vh] z-10
      lg:hidden text-black bg-[#0b132b] overflow-hidden"
      aria-label="Sidebar Navigation"
    >
    <div className="z-50 relative">
      {/* Header */}
      <div className="w-full h-20 relative flex justify-between items-center">
        <Link
          to="/"
          onClick={() => handleNavClick({ id: "home", url: "/" })}
          className="flex items-center gap-2"
        >
          <img
            src={Logo}
            alt="Adeel Suleman Logo"
            width="50"
            height="50"
            loading="lazy"
            decoding="async"
            className="w-[50px] h-[50px] object-contain bg-[#d68c45] rounded-full p-0"
          />

          <p className="text-white text-[18px] font-bold cursor-pointer flex">
            Adeel&nbsp;<span>Suleman</span>
          </p>
        </Link>

        <button
          onClick={closeSidebar}
          className="p-1 absolute right-0 top-0 z-50 bg-[#D68C45] mt-6"
          aria-label="Close sidebar"
        >
          <IoClose
            className="text-[1.5rem] text-white"
          />
        </button>
      </div>

      {/* Menu */}
      <ul ref={ulRef} className="bg-[#0b132b] relative z-20">
        {navLinks.map((navMenu) => (
          <li key={navMenu.id} className="my-5">
            <NavLink
              to={navMenu.url || "/"}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(navMenu);
                }}
              className="pl-3 font-outfit text-white flex items-center gap-2.5
              text-[1.7rem] xs:text-[1rem]"
            >
              {/* icon – UI SAME */}
              <navMenu.icon
                className="text-[20px] text-[#D68C45]"
                aria-hidden="true"
              />
              <h1>{navMenu.title}</h1>
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
    </nav>
  );
};

Side_bar.propTypes = {
  onClose: PropTypes.func.isRequired,
  visible: PropTypes.bool.isRequired,
};

export default memo(Side_bar);