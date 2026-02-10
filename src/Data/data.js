import { ImHome } from "react-icons/im";
import { BsFillPersonVcardFill } from "react-icons/bs";
import { RiUserSettingsFill } from "react-icons/ri";
import { BsPersonWorkspace } from "react-icons/bs";
import { IoIosContacts } from "react-icons/io";

export const navLinks = [
  {
    id: "home",
    title: "Home",
    icon: ImHome,
    url: "/",
  },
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

import { FaFacebookF } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { SiIndeed } from "react-icons/si";
import { FaGithub } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { FaUpwork } from "react-icons/fa6";

export const SocialMediaLinks = [
  {
    id: "facebook",
    title: "Facebook",
    icon: FaFacebookF,
    iconColor: "#1877F2",
    url: "https://www.facebook.com/share/1C2Xeq9rRB/",
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    icon: FaLinkedinIn,
    iconColor: "#0077B5",
    url: "www.linkedin.com/in/adeel-suleman-948657276",
  },
  {
    id: "indeed",
    title: "Indeed",
    icon: SiIndeed,
    iconColor: "#003A9B",
    url: "",
  },
  {
    id: "github",
    title: "Github",
    icon: FaGithub,
    iconColor: "#333333",
    url: "https://github.com/AdeelSuleman",
  },
  {
    id: "upwork",
    title: "Upwork",
    icon: FaUpwork,
    iconColor: "#108A00",
    url: "https://www.upwork.com/freelancers/~01a97507db814be382?mp_source=share",
  },
  {
    id: "whatsapp",
    title: "Whatsapp",
    icon: FaWhatsapp,
    iconColor: "#25D366",
    url: "https://wa.me/923132445695",
  },
];

// Project Categories

export const ProjectsCategory = [
  "All",
  "React Js",
  "Custom Code",
  "Go High Level",
  "Word Press",
  "Square Space",
];

// Projects
import "../index.css";
export const ProjectsData = [
  {
    P_ID: "techaventus",
    P_Name: "TechAventus",
    P_Banner: "https://i.ibb.co/8nCGm1rY/Tech-Aventus2.jpg",
    P_Description: "At Tech Aventus, we create intelligent CRM workflows, campaigns, and websites that automatically attract, engage, and convert clients.",
    P_Category: "React Js",
    P_Technologies: [
      {
        P_Tech_Label: "React Js",
        P_Tech_Color: "#61DBFB",
      },
      {
        P_Tech_Label: "Tailwind CSS",
        P_Tech_Color: "#36B6F2",
      },
      {
        P_Tech_Label: "GSAP",
        P_Tech_Color: "#86C03E",
      },
    ],
    P_SourceCode_URL: "",
    P_LiveDemo_URL: "https://tech-aventus-website.vercel.app/",
  },
  {
    P_ID: "annus portfolio",
    P_Name: "Annus Portfolio",
    P_Banner: "https://i.ibb.co/xtd92Pf5/Annus-Portfolio.jpg",
    P_Description: "I specialize in crafting cutting-edge, high-performance websites that combine modern design aesthetics with seamless functionality. Every project I deliver is optimized for speed, user experience, and conversion—helping your brand establish a powerful online presence that resonates with your target audience and drives meaningful engagement.",
    P_Category: "React Js",
    P_Technologies: [
      {
        P_Tech_Label: "",
        P_Tech_Color: "",
      },
    ],
    P_SourceCode_URL: "",
    P_LiveDemo_URL: "https://annusirfan.vercel.app/",
  },
  {
    P_ID: "kks ecommerce",
    P_Name: "KKS E-commerce",
    P_Banner: "",
    P_Description: "",
    P_Category: "React Js",
    P_Technologies: [
      {
        P_Tech_Label: "",
        P_Tech_Color: "",
      },
    ],
    P_SourceCode_URL: "",
    P_LiveDemo_URL: "",
  },
  {
    P_ID: "etimad online groceries",
    P_Name: "Etimad Online Groceries",
    P_Banner: "",
    P_Description:
      "Etimad Online Groceries is an innovative e-commerce platform designed to revolutionize the grocery shopping experience in Karachi. Built using cutting-edge technologies like React.js, Redux, and React Router Dom, this platform ensures a seamless and intuitive user experience.",
    P_Category: "React Js",
    P_Technologies: [
      {
        P_Tech_Label: "",
        P_Tech_Color: "",
      },
    ],
    P_SourceCode_URL: "",
    P_LiveDemo_URL: "",
  },
  {
    P_ID: "lyfe pharmacy",
    P_Name: "Lyfe Pharmacy",
    P_Banner: "https://i.ibb.co/d097M31m/Lyfe-Pharmacy-Mockup.png",
    P_Description:
      "Lyfe Pharmacy is a state-of-the-art e-commerce platform designed to transform the way people in Karachi access healthcare and wellness products. Built using modern web technologies like React.js, Redux, and React Router Dom, the platform delivers a fast, reliable, and user-friendly shopping experience.",
    P_Category: "React Js",
    P_Technologies: [
      {
        P_Tech_Label: "",
        P_Tech_Color: "",
      },
    ],
    P_SourceCode_URL: "",
    P_LiveDemo_URL: "https://lyfe.com.pk/",
  },
  {
    "P_ID": "",
    "P_Name": "",
    "P_Banner": "",
    "P_Description": "",
    "P_Category": "",
    "P_Technologies": [
      {
        "P_Tech_Label": "",
        "P_Tech_Color": ""
      }
    ],
    "P_SourceCode_URL": "",
    "P_LiveDemo_URL": ""
  },
];