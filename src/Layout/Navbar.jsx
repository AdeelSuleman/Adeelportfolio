import { styles } from "../Styles.js";
import { useState, useEffect, useRef, memo } from "react";
import Logo from "../assets/as-logo.webp";
import menu from "../assets/menu.svg";
import Side_bar from "./Side_Bar.jsx";
import { Link, useLocation, useNavigate } from "react-router-dom";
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
  const location = useLocation();
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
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

  useEffect(() => {
    const currentIndex = navLinks.findIndex(
      (item) => item.url === location.pathname || 
      (location.pathname.startsWith("/case-study") && item.url === "/projects")
    );
    if (currentIndex !== -1) {
      setActive(currentIndex);
    }
  }, [location.pathname]);

  return (
    <nav
      className={`${styles.paddingX} w-full flex items-center py-3 lg:fixed lg:top-0 z-[1]
      ${scroll ? "bg-[#0b132b] z-30 transition-all duration-[2.5]" : "xs:bg-[#0b132b] lg:bg-transparent"}`}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <Link to="/" className="flex items-center gap-2 focus:outline-none focus:ring-0 focus:scale-110 ">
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
              className={`text-[18px] hover:text-[#d68c45] font-semibold cursor-pointer ${
                active === index
                  ? "text-[#d68c45] border-0 border-b-2 border-[#d68c45] pb-1"
                  : scroll
                  ? "text-white"
                  : "text-white"
              }`}
              onClick={() => {
                setActive(index);

                // Same page scroll
                if (!items.url || items.url === "/") {
                  const section = document.getElementById(items.id);
                  if (section) {
                    section.scrollIntoView({ behavior: "smooth" });
                  } else {
                    navigate("/", {
                      state: { scrollTo: items.id },
                    });
                  }
                }
                // Other route
                else {
                  navigate(items.url);
                }
              }}
            >
              <Link to={items.url} className="focus:outline-none focus:ring-0 focus:text-[#d68c45]">{items.title}</Link>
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
