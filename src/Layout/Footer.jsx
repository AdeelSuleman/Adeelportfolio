import { memo } from "react";
import { styles } from "../Styles";
import { MdEmail } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";
import Logo from "../assets/as-logo.webp";
import { navLinks, SocialMediaLinks } from "../Data/data";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
      <footer className={`${styles.paddingX} bg-gray-950 py-5`}>
        <section className="grid xs:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xs:gap-8 md:gap-10 w-[1280px] mx-auto">
          {/* Box 1 */}
          <div className="">
            <div
              className="flex items-center gap-2"
              onClick={() => {
                setActive("");
                window.scrollTo(0, 0);
              }}
            >
              <img
                src={Logo}
                alt="logo"
                className="w-[50px] h-[50px] object-contain bg-[#d68c45] rounded-full p-0"
              />
              <p
                className={`${
                  scroll ? "text-[#d68c45]" : "text-white"
                } text-[22px] font-bold cursor-pointer flex`}
              >
                Adeel &nbsp;
                <span className="">Suleman</span>
              </p>
            </div>

            <p className="mt-5 text-[13px] leading-[24px] text-white xs:text-left xl:text-justify">
              Adeel Suleman Front-End Developer specializing in React.js,
              Tailwind CSS, and Go High Level. I create responsive, user-focused
              web interfaces and build smart automation workflows that help
              businesses grow efficiently.
            </p>
          </div>

          {/* Box 2 */}
          <div className="">
            <h1 className="font-semibold text-[22px] text-center text-[#d68c45]">
              Navigation
            </h1>

            <ul className="mt-5 flex flex-col gap-2">
              {navLinks.map((link) => (
                <li className="list-none mt-2 text-center" key={link.id}>
                  <Link
                    to={link.url}
                    className="text-[13px] text-white text-center flex justify-center items-center gap-2 hover:scale-105 hover:font-semibold hover:text-[#d68c45] cursor-pointer transition-all duration-300"
                  >
                    <div className="">
                      <link.icon className="text-[18px] text-[#d68c45]" />
                    </div>

                    <h1 className="">{link.title}</h1>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Box 3 */}
          <div className="">
            <h1 className="font-semibold text-[22px] xs:text-center md:text-left text-[#d68c45]">
              Contact
            </h1>

            <ul className="mt-5 flex flex-col gap-2">
              <Link to="mailto:adeelsuleman29@gmail.com">
                <li className="list-none mt-2 flex items-center xs:justify-center md:justify-start gap-2 group cursor-pointer">
                  <MdEmail className="text-[16px] group-hover:text-[#d68c45]" />
                  <p className="text-[13px] group-hover:text-[#d68c45]">
                    adeelsuleman29@gmail.com
                  </p>
                </li>
              </Link>

              <Link to="tel:+923132445695">
                <li className="list-none mt-2 flex items-center xs:justify-center md:justify-start gap-2 group cursor-pointer">
                  <FaPhone className="text-[16px] group-hover:text-[#d68c45] transition-all transition-color duration-300" />
                  <p className="text-[13px] group-hover:text-[#d68c45] transition-all transition-color duration-300">
                    +92 313 2445 695
                  </p>
                </li>
              </Link>
            </ul>
          </div>

          {/* Box 4 */}
          <div className="">
            <h1 className="font-semibold text-[22px] text-center text-[#d68c45] lg:text-left">
              Social Media
            </h1>

            <ul className="mt-5 grid items-center xs:grid-cols-6 xs:justify-center md:grid-cols-6 lg:grid-cols-2 gap-2">
              {/* Social Media Links */}
              {SocialMediaLinks.map((socialmedia, i) => (
                <Link to={socialmedia.url} key={i}>
                  <li
                    className="group flex justify-center lg:justify-start items-center gap-2 relative overflow-hidden cursor-pointer"
                    style={{
                      /* hover color via CSS variable */
                      "--hover-color": socialmedia.iconColor,
                    }}
                  >
                    {/* Icon */}
                    <span
                      className="
                          text-color
                          lg:text-colortext
                          xs:text-[22px] xs:p-1 xs:bg-gray-200 xs:rounded-lg md:text-[16px] md:p-0 md:bg-transparent md:rounded-none
                          transition-all duration-500
                          
                          /* Mobile: always visible */
                          inline-block
                          
                          /* Large screen: slide in on hover */
                          lg:transform lg:-translate-x-6 lg:opacity-0
                          lg:group-hover:translate-x-0
                          lg:group-hover:opacity-100
                          /* lg:group-hover:text-button */
                          lg:group-hover:scale-110
                        "
                      style={{
                        /* hover color via CSS variable */
                        "--my-color": socialmedia.iconColor,
                      }}
                    >
                      <socialmedia.icon />
                    </span>

                    {/* Text */}
                    <h3
                      className="
                        text-colortext text-[13px]
                        transition-all duration-500
                        
                        /* Mobile: hide text */
                        hidden
                        
                        /* Large screen: show text */
                        lg:block
                        lg:group-hover:translate-x-1
                        /* lg:group-hover:text-button */
                        lg:group-hover:scale-110
                        lg:group-hover:font-semibold
                      "
                    >
                      {socialmedia.title}
                    </h3>
                    {/* Inline hover style */}
                    <style jsx>{`
                      .group:hover {
                        color: var(--hover-color);
                      }
                      .text-color {
                        color: var(--my-color);
                      }
                    `}</style>
                  </li>
                </Link>
              ))}
            </ul>
          </div>
        </section>

        <div className="w-[1280px] flex justify-center items-center gap-5 mx-auto border-0 border-t border-secondary pt-5 xs:mb-16 lg:mb-0 xs:mt-8">
          <p className="text-center text-gray-200 text-[12px]">
            Copyright © {new Date().getFullYear()} 
            <Link to="https://github.com/AdeelSuleman"> Adeel Suleman</Link>. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
};

export default memo(Footer);
