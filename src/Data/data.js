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

// Projects data is now in src/Data/projects.json