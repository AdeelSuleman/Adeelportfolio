import { styles } from "../Styles.js";
import { useState, useEffect, useRef, memo } from "react";
import Logo from "../assets/as-logo.webp";
import menu from "../assets/menu.svg";
import Side_bar from "./Side_Bar.jsx";
import { Link } from "react-router-dom";
import { navLinks } from "../Data/data.js";
import { motion } from "framer-motion";

const logoVariant = {
  hidden: { x: -300, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.8, delay: 0.3 },
  },
};

const logoTextVariant = {
  hidden: { y: -50, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, delay: 0.3 },
  },
};

const menuVariant = {
  hidden: { y: -100, x: 200, opacity: 0 },
  visible: (i) => ({
    y: 0,
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      delay: 0.3 + i * 0.2,
    },
  }),
};

const Navbar = () => {
  const [active, setActive] = useState("");
  const [scroll, setScroll] = useState(false);
  const [showMyModal, setShowMyModal] = useState(false);
  const scrollTimeoutRef = useRef(null);

  useEffect(() => {
    let lastScroll = false;
    const changecolor = () => {
      const isScrolled = window.scrollY >= 50;
      if (lastScroll !== isScrolled) {
        lastScroll = isScrolled;
        setScroll(isScrolled);
      }
    };

    // Throttle scroll events to improve performance
    const handleScroll = () => {
      if (scrollTimeoutRef.current) return;
      changecolor();
      scrollTimeoutRef.current = setTimeout(() => {
        scrollTimeoutRef.current = null;
      }, 100);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  return (
    <nav
      className={`${styles.paddingX} w-full flex items-center py-3 fixed top-0 z-[1]
      ${scroll ? "bg-[#0b132b] z-40 transition-all duration-[2.5]" : "bg-transparent"}`}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <Link to="/" className="flex items-center gap-2">
          <motion.img
            src={Logo}
            srcSet={`${Logo}?w=50&h=50&q=75 1x, ${Logo}?w=100&h=100&q=80 2x`}
            alt="Adeel Suleman logo"
            className="w-[50px] h-[50px] object-contain bg-[#d68c45] rounded-full"
            width="50"
            height="50"
            variants={logoVariant}
            initial="hidden"
            animate="visible"
          />

          <motion.p
            className={`${scroll ? "text-[#d68c45]" : "text-white"}
            text-[18px] font-bold cursor-pointer flex`}
            variants={logoTextVariant}
            initial="hidden"
            animate="visible"
          >
            Adeel&nbsp;<span>Suleman</span>
          </motion.p>
        </Link>

        <ul className="list-none hidden lg:flex flex-row gap-10">
          {navLinks.map((items, index) => (
            <motion.li
              key={items.id}
              custom={index}
              variants={menuVariant}
              initial="hidden"
              animate="visible"
              className={`${scroll ? "text-[#d68c45]" : "text-white"}
              text-[18px] hover:text-[#d68c45] font-semibold cursor-pointer`}
              onClick={() => {
                setActive(items.title);
                const section = document.getElementById(items.id);
                if (section) {
                  section.scrollIntoView({ behavior: "smooth" });
                }
              }}
            >
              <Link to={items.url}>{items.title}</Link>
            </motion.li>
          ))}
        </ul>

        <div className="lg:hidden flex flex-1 justify-end items-center">
          <img
            src={menu}
            alt="Open navigation menu"
            aria-label="Open menu"
            className="w-[28px] h-[28px] object-contain cursor-pointer"
            onClick={() => setShowMyModal(true)}
          />
        </div>
      </div>

      <Side_bar onClose={() => setShowMyModal(false)} visible={showMyModal} />
    </nav>
  );
};

export default memo(Navbar);
