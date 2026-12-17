"use client";

import { memo, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ImHome } from "react-icons/im";
import { BsFillPersonVcardFill } from "react-icons/bs";
import { RiUserSettingsFill } from "react-icons/ri";
import { BsPersonWorkspace } from "react-icons/bs";
import { IoIosContacts } from "react-icons/io";

const menu = [
  { id: "about",     title: "About",     icon: BsFillPersonVcardFill, url: "" },
  { id: "services",  title: "Services",  icon: RiUserSettingsFill,    url: "" },
  { id: "home",      title: "Home",      icon: ImHome,                url: "/" },
  { id: "portfolio", title: "Portfolio", icon: BsPersonWorkspace,     url: "/projects" },
  { id: "contact",   title: "Contact",   icon: IoIosContacts,         url: "" },
];

const MobileNav = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [active, setActive] = useState(2);

  useEffect(() => {
    const currentIndex = menu.findIndex(
      (item) =>
        item.url === pathname ||
        (pathname.startsWith("/case-study") && item.url === "/projects")
    );
    if (currentIndex !== -1) setActive(currentIndex);
  }, [pathname]);

  const handleClick = (item, i) => {
    setActive(i);
    if (!item.url || item.url === "/") {
      if (typeof window !== "undefined" && window.location.pathname === "/") {
        document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(`/?scrollTo=${item.id}`);
      }
    } else {
      router.push(item.url);
    }
  };

  return (
    <div className="bg-[#0b132b] w-full max-h-[4.4rem] px-6 rounded-t-2xl fixed bottom-0 lg:hidden border-0 border-t border-[#FC0000]">
      <ul className="grid grid-cols-5 items-center relative">
        <span
          className="bg-black border border-[#FC0000] h-14 w-14 absolute xs:-top-5 sm:-top-4 rounded-full transition-all duration-500"
          style={{ left: `calc(${active} * 20% + 10%)`, transform: "translateX(-50%)" }}
        />
        {menu.map((item, i) => (
          <li
            key={i}
            className="flex flex-col items-center pt-4 cursor-pointer"
            onClick={() => handleClick(item, i)}
          >
            <div className={`xs:text-2xl sm:text-3xl duration-500 ${i === active ? "xs:-mt-10 z-10 text-[#d68c45]" : "text-white"}`}>
              <item.icon />
            </div>
            <h1 className={`text-sm transition-all ${
              active === i ? "translate-y-4 opacity-100 text-[#d68c45] font-semibold" : "translate-y-10 opacity-0 text-white"
            }`}>
              {item.title}
            </h1>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default memo(MobileNav);
