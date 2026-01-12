import { styles } from "../Styles.js";
import { useRef, useState } from "react";
import Logo from "../assets/as-logo.png";
import { close, menu } from "../assets/index.js";
import Side_bar from "./Side_Bar.jsx";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Link } from "react-router-dom";

const Navbar = () => {

  const [active, setActive] = useState("");
  const [scroll, setScroll] = useState(false);
  const [showMyModal, setShowMyModal] = useState(false);
  const handleOnclose = () => setShowMyModal(false);

  const changecolor = () => {
    if (window.scrollY >= 50) {
      setScroll(true);
    } else {
      setScroll(false);
    }
  };
  window.addEventListener("scroll", changecolor);

  let logoRef = useRef();
  let logoText = useRef();
  let menuRef = useRef([]);

  useGSAP(() => {
    let Tl = gsap.timeline();

    gsap.from(logoRef.current, {
      x: -300,
      opacity: 0,
      duration: 0.8,
      delay: 0.3,
      stagger: 0.2,
    });

    gsap.from(logoText.current, {
      y: -50,
      opacity: 0,
      duration: 0.8,
      delay: 0.3,
    });

    Tl.from(menuRef.current, {
      y: -100,
      x: 200,
      opacity: 0,
      duration: 0.5,
      delay: 0.3,
      stagger: 0.5,
    });
  }, []);

  return (
    <>
      <nav
        className={`${
          styles.paddingX
        } w-full flex items-center py-3 fixed top-0 z-[1] ${
          scroll
            ? "bg-[#0b132b] -z-10 transition-all duration-[2.5]"
            : "bg-transparent"
        }`}
      >
        <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
          <a
            href="/"
            className="flex items-center gap-2"
            onClick={() => {
              setActive("");
              window.scrollTo(0, 0);
            }}
          >
            <img
              ref={logoRef}
              src={Logo}
              alt="logo"
              className="w-[50px] -z-10 h-[50px] object-contain bg-[#d68c45] rounded-full p-0"
            />
            <p
              ref={logoText}
              className={`${
                scroll ? "text-[#d68c45]" : "text-white"
              } text-[18px] font-bold cursor-pointer flex`}
            >
              Adeel &nbsp;
              <span className="">Suleman</span>
            </p>
          </a>
          <ul className="list-none hidden sm:flex flex-row gap-10">
            {navLinks.map((items, index) => {
              return (
                <li
                  key={items.id}
                  ref={(el) => (menuRef.current[index] = el)}
                  className={`${
                    active === items.title ? "text-[#0b132b]" : "text-[18px]"
                  } ${scroll ? "text-[#d68c45]" : "text-white"}
                                         text-[18px] hover:text-[#d68c45] font-semibold cursor-pointer`}
                  onClick={() => setActive(items.title)}
                >
                  <Link to={items.url}>
                    {items.title}
                  </Link> 
                </li>
              );
            })}
          </ul>
          <div className="sm:hidden flex flex-1 justify-end items-center">
            <img
              src={menu}
              alt="menu"
              className="w-[28px] h-[28px] object-contain cursor-pointer"
              onClick={() => setShowMyModal(true)}
            />
          </div>
        </div>
        <Side_bar onClose={handleOnclose} visible={showMyModal} />
      </nav>
    </>
  );
};

export default Navbar;


export const navLinks = [
    {
      id: "home",
      title: "Home",
      url: "/",
    },
    {
      id: "about",
      title: "About",
      url: "",
    },
    {
      id: "work",
      title: "Work",
      url: "",
    },
    {
      id: "contact",
      title: "Contact",
      url: "",
    },
  ];