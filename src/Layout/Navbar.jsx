"use client";

import { styles } from "../Styles.js";
import { useState, useEffect, useRef, memo } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Logo from "../assets/as-logo.webp";
import menu from "../assets/menu.svg";
import Side_bar from "./Side_Bar.jsx";
import { navLinks } from "../Data/data.js";
import { motion } from "framer-motion";

const logoVariant = {
  hidden: { x: -300, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.8, delay: 0.3 } },
};

const logoTextVariant = {
  hidden: { y: -50, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.8, delay: 0.3 } },
};

const menuVariant = {
  hidden: { y: -100, x: 200, opacity: 0 },
  visible: (i) => ({
    y: 0, x: 0, opacity: 1,
    transition: { duration: 0.5, delay: 0.3 + i * 0.2 },
  }),
};

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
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
      (item) =>
        item.url === pathname ||
        (pathname.startsWith("/case-study") && item.url === "/projects")
    );
    if (currentIndex !== -1) setActive(currentIndex);
  }, [pathname]);

  const handleNavClick = (items, index) => {
    setActive(index);
    if (!items.url || items.url === "/") {
      if (pathname === "/") {
        document.getElementById(items.id)?.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(`/?scrollTo=${items.id}`);
      }
    } else {
      router.push(items.url);
    }
  };

  return (
    <nav
      aria-label="Main navigation"
      className={`${styles.paddingX} w-full flex items-center py-3 lg:fixed lg:top-0 z-[1]
      ${scroll ? "bg-[#0b132b] z-30 transition-all duration-[2.5]" : "xs:bg-[#0b132b] lg:bg-transparent"}`}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2 focus:outline-none focus:ring-0 focus:scale-110">
          <motion.div variants={logoVariant} initial="hidden" animate="visible">
            <Image
              src={Logo}
              alt="Adeel Suleman logo"
              width={50}
              height={50}
              className="w-[50px] h-[50px] object-contain bg-[#d68c45] rounded-full"
              priority
            />
          </motion.div>
          <motion.p
            className={`${scroll ? "text-[#d68c45]" : "text-white"} text-[18px] font-bold cursor-pointer flex`}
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
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") handleNavClick(items, index); }}
              className={`text-[18px] hover:text-[#d68c45] font-semibold cursor-pointer ${
                active === index
                  ? "text-[#d68c45] border-0 border-b-2 border-[#d68c45] pb-1"
                  : "text-white"
              }`}
              onClick={() => handleNavClick(items, index)}
            >
              <span className="focus:outline-none focus:ring-0 focus:text-[#d68c45]">
                {items.title}
              </span>
            </motion.li>
          ))}
        </ul>

        <div className="lg:hidden flex flex-1 justify-end items-center">
          <button
            aria-label="Open navigation menu"
            aria-expanded={showMyModal}
            className="focus:outline-none focus:ring-2 focus:ring-[#d68c45] rounded"
            onClick={() => setShowMyModal(true)}
          >
            <Image
              src={menu}
              alt=""
              aria-hidden="true"
              width={28}
              height={28}
              className="w-[28px] h-[28px] object-contain"
            />
          </button>
        </div>
      </div>

      <Side_bar onClose={() => setShowMyModal(false)} visible={showMyModal} />
    </nav>
  );
};

export default memo(Navbar);
