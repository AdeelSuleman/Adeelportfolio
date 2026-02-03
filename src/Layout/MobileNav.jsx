import React, { memo, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ImHome } from "react-icons/im";
import { BsFillPersonVcardFill } from "react-icons/bs";
import { RiUserSettingsFill } from "react-icons/ri";
import { BsPersonWorkspace } from "react-icons/bs";
import { IoIosContacts } from "react-icons/io";

const MobileNav = () => {
  const location = useLocation();
  const [active, setActive] = useState(0);
  const navigate = useNavigate();

  // ✅ URL based active logic
  useEffect(() => {
    const currentIndex = menu.findIndex(
      (item) => item.url === location.pathname ||
      (location.pathname.startsWith("/case-study") && item.url === "/projects")
    );
    if (currentIndex !== -1) {
      setActive(currentIndex);
    }
  }, [location.pathname]);

  const menu = [
    {
      id: "about",
      title: "About",
      icon: BsFillPersonVcardFill,
      url: "",
    },
    {
      id: "services",
      title: "Services",
      icon: RiUserSettingsFill,
      url: "",
    },
    {
      id: "home",
      title: "Home",
      icon: ImHome,
      url: "/",
    },
    {
      id: "portfolio",
      title: "Portfolio",
      icon: BsPersonWorkspace,
      url: "/projects",
    },
    {
      id: "contact",
      title: "Contact",
      icon: IoIosContacts,
      url: "",
    },
  ];

  return (
    <div className="bg-[#0b132b] w-full max-h-[4.4rem] px-6 rounded-t-2xl fixed bottom-0 lg:hidden border-0 border-t border-[#FC0000]">
      <ul className="grid grid-cols-5 items-center relative">
        {/* 🟢 Active Indicator */}
        <span
          className="
            bg-black
            border border-[#FC0000]
            h-14 w-14
            absolute
            xs:-top-5 sm:-top-4
            rounded-full
            transition-all duration-500
          "
          style={{
            left: `calc(${active} * 20% + 10%)`,
            transform: "translateX(-50%)",
          }}
        />

        {menu.map((menu, i) => (
          <li
            key={i}
            className="flex flex-col items-center pt-4 cursor-pointer"
            onClick={() => {
              setActive(i);

              if (!menu.url || menu.url === "/") {
                navigate("/", {
                  state: { scrollTo: menu.id },
                });
              } else {
                navigate(menu.url);
              }
            }}
          >
            <div
              className={`xs:text-2xl sm:text-3xl duration-500 ${
                i === active ? "xs:-mt-10 z-10 text-[#d68c45]" : "text-white"
              }`}
            >
              <menu.icon />
            </div>

            <h1
              className={`text-sm transition-all ${
                active === i
                  ? "translate-y-4 opacity-100 text-[#d68c45] font-semibold"
                  : "translate-y-10 opacity-0 text-white"
              }`}
            >
              {menu.title}
            </h1>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default memo(MobileNav);
