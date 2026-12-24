"use client";

import { memo, useEffect, useState } from "react";
import { styles } from "../Styles";
import { MdEmail } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Logo from "../assets/as-logo.webp";
import { navLinks, SocialMediaLinks } from "../Data/data";

const Footer = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const currentIndex = navLinks.findIndex(
      (item) =>
        item.url === pathname ||
        (pathname.startsWith("/case-study") && item.url === "/projects")
    );
    if (currentIndex !== -1) setActive(currentIndex);
  }, [pathname]);

  const handleNavClick = (link, i) => {
    setActive(i);
    if (!link.url || link.url === "/") {
      if (pathname === "/") {
        document.getElementById(link.id)?.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(`/?scrollTo=${link.id}`);
      }
    } else {
      router.push(link.url);
    }
  };

  return (
    <footer className={`${styles.paddingX} bg-gray-950 py-5`}>
      <section className="grid xs:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xs:gap-8 md:gap-10 xl:w-[1280px] mx-auto">
        {/* Box 1 */}
        <div>
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
            <Image
              src={Logo}
              alt="logo"
              width={50}
              height={50}
              className="w-[50px] h-[50px] object-contain bg-[#d68c45] rounded-full"
            />
            <p className="text-white text-[22px] font-bold flex">
              Adeel&nbsp;<span>Suleman</span>
            </p>
          </div>
          <p className="mt-5 text-[13px] leading-[24px] text-white xs:text-left xl:text-justify">
            Adeel Suleman Front-End Developer specializing in React.js, Tailwind CSS, and Go High Level.
            I create responsive, user-focused web interfaces and build smart automation workflows.
          </p>
        </div>

        {/* Box 2 */}
        <div>
          <h1 className="font-semibold text-[22px] text-center text-[#d68c45]">Navigation</h1>
          <ul className="mt-5 flex flex-col gap-2">
            {navLinks.map((link, i) => (
              <li
                key={i}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") handleNavClick(link, i); }}
                className={`list-none mt-2 text-center text-[13px] flex justify-center items-center gap-2
                  hover:scale-105 hover:font-semibold hover:text-[#d68c45] cursor-pointer transition-all duration-300
                  ${i === active ? "text-[#d68c45] scale-105" : "text-white"}`}
                onClick={() => handleNavClick(link, i)}
              >
                <div className="text-[#d68c45]">
                  <link.icon className="text-[18px]" />
                </div>
                <h1 className={i === active ? "text-[#d68c45] font-bold" : "text-white"}>{link.title}</h1>
              </li>
            ))}
          </ul>
        </div>

        {/* Box 3 */}
        <div>
          <h1 className="font-semibold text-[22px] xs:text-center md:text-left text-[#d68c45]">Contact</h1>
          <ul className="mt-5 flex flex-col gap-2">
            <li className="list-none mt-2 flex items-center xs:justify-center md:justify-start gap-2 group cursor-pointer">
              <MdEmail className="text-[16px] group-hover:text-[#d68c45]" />
              <a href="mailto:adeelsuleman29@gmail.com" className="text-[13px] group-hover:text-[#d68c45]">
                adeelsuleman29@gmail.com
              </a>
            </li>
            <li className="list-none mt-2 flex items-center xs:justify-center md:justify-start gap-2 group cursor-pointer">
              <FaPhone className="text-[16px] group-hover:text-[#d68c45] transition-colors duration-300" />
              <a href="tel:+923132445695" className="text-[13px] group-hover:text-[#d68c45] transition-colors duration-300">
                +92 313 2445 695
              </a>
            </li>
          </ul>
        </div>

        {/* Box 4 */}
        <div>
          <h1 className="font-semibold text-[22px] text-center text-[#d68c45] lg:text-left">Social Media</h1>
          <ul className="mt-5 grid items-center xs:grid-cols-6 md:grid-cols-6 lg:grid-cols-2 gap-2">
            {SocialMediaLinks.map((socialmedia, i) => (
              <a href={socialmedia.url} key={i} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${socialmedia.title} profile`}>
                <li
                  className="flex justify-center lg:justify-start items-center gap-2 relative overflow-hidden cursor-pointer group"
                  onMouseEnter={(e) => { e.currentTarget.style.color = socialmedia.iconColor; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = ""; }}
                >
                  <span
                    className="xs:text-[22px] xs:p-1 xs:bg-gray-200 xs:rounded-lg md:text-[16px] md:p-0 md:bg-transparent md:rounded-none
                      transition-all duration-500 inline-block
                      lg:transform lg:-translate-x-6 lg:opacity-0
                      lg:group-hover:translate-x-0 lg:group-hover:opacity-100 lg:group-hover:scale-110"
                    style={{ color: socialmedia.iconColor }}
                  >
                    <socialmedia.icon />
                  </span>
                  <h3 className="text-[13px] transition-all duration-500 hidden lg:block lg:group-hover:translate-x-1 lg:group-hover:scale-110 lg:group-hover:font-semibold">
                    {socialmedia.title}
                  </h3>
                </li>
              </a>
            ))}
          </ul>
        </div>
      </section>

      <div className="xl:w-[1280px] flex justify-center items-center gap-5 mx-auto border-0 border-t border-secondary pt-5 xs:mb-16 lg:mb-0 xs:mt-8">
        <p className="text-center text-gray-200 text-[12px]">
          Copyright © {new Date().getFullYear()}{" "}
          <Link href="https://github.com/AdeelSuleman" target="_blank" rel="noopener noreferrer">
            Adeel Suleman
          </Link>
          . All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default memo(Footer);
