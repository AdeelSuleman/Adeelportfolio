// import React from 'react'
import { styles } from "../Styles";
import { FaLinkedinIn } from "react-icons/fa";
import { FaUpwork } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";
import { SiIndeed } from "react-icons/si";
import { FaInstagram } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import Logo from "../assets/as-logo.png";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Footer = () => {
  let logoRef = useRef();
  let logoText = useRef();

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
  }, []);

  return (
    <>
      <footer className={`${styles.paddingX} bg-[#0b132b] py-5 `}>
        {/* <div className='w-full flex  justify-center items-center gap-5 max-w-7xl mx-auto p-1'>
                <a href='https://www.linkedin.com/in/adeel-suleman-948657276/' className='text-xl text-white border border-gray-400 bg-[#0073B1] xl:hover:text-white xl:hover:border-transparent xl:hover:shadow-md xl:hover:bg-[#0073B1] p-1 rounded-lg'>
                  <FaLinkedinIn />
                </a>
                <a href='https://www.upwork.com/freelancers/~01a97507db814be382?mp_source=share' className='text-xl text-white border border-gray-400 bg-[#00A600] xl:hover:text-white xl:hover:border-transparent xl:hover:shadow-md xl:hover:bg-[#00A600] p-1 rounded-lg'>
                  <FaUpwork />
                </a>
                <a href='https://github.com/AdeelSuleman' className='text-xl text-[#000000] border border-gray-400 bg-white xl:hover:text-[#000000] xl:hover:border-transparent xl:hover:shadow-md xl:hover:bg-white p-1 rounded-lg'>
                  <FaGithub />
                </a>
                <a href='https://profile.indeed.com/?adeel-suleman' className='text-xl text-[#001E5D] border border-gray-400 bg-white xl:hover:text-[#001E5D] xl:hover:border-transparent xl:hover:shadow-md xl:hover:bg-white p-1 rounded-lg'>
                  <SiIndeed />
                </a>
                <a href='https://www.instagram.com/adeelsuleman4/?igsh=c2JpYXNvZGlsazRv#' className='text-xl text-white border border-gray-400 bg-gradient-to-br  xl:hover:bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600 xl:hover:text-white xl:hover:border-transparent xl:hover:shadow-md xl:hover:bg- p-1 rounded-lg'>
                  <FaInstagram />
                </a>
                <a href='https://www.facebook.com/share/15o94uVFhy/' className='text-xl text-white border border-gray-400 bg-[#316FF6] xl:hover:text-white xl:hover:border-transparent xl:hover:shadow-md xl:hover:bg-[#316FF6] p-1 rounded-lg'>
                  <FaFacebookF />
                </a>
            </div> */}
        <section className=" grid xs:grid-cols-1 xl:grid-cols-4 gap-5">
          {/* Box 1 */}
          <div className="border p-1">
            <div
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
                className="w-[50px] h-[50px] object-contain bg-[#d68c45] rounded-full p-0"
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
            </div>
          </div>

          {/* Box 2 */}
          <div className="border p-1"></div>

          {/* Box 3 */}
          <div className="border p-1"></div>

          {/* Box 4 */}
          <div className="border p-1"></div>
        </section>
      </footer>
    </>
  );
};

export default Footer;
