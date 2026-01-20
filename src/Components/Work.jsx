import { Tilt } from "react-tilt";
import { motion } from "framer-motion";
import { styles } from "../Styles";
import { SectionWrapper } from "../hoc";
// import { projects } from "../constants";
import { fadeIn, textVariant } from "../Utils/motion";
import "../index.css";
import { useEffect, useState } from "react";
import {
    carrent,
    jobit,
    tripguide,
    doctorConsultation,
    eventSolution,
    hotel,
    mobileWholesalE_Com,
    naheedClone,
    lady,
    etimad,
    lyfe,
    e2winc,
    quantum,
    melanie,
    leadcare
  } from "../assets";

// const ProjectCard = ({ index, id, name, description, tags, image, source_code_link, icon }) => {
//   return (
//     <motion.div key={id} variants={fadeIn("up", "spring", index * 0.5, 0.75)}>
//       <Tilt
//         options={{ max: 45, scale: 1, speed: 450 }}
//         className="bg-[#0b132b] p-5 rounded-2xl sm:w-[360px] w-full card-shadow"
//       >
//         <div className="relative w-full h-[230px]">
//           <img
//             src={image}
//             alt={name}
//             className="w-full h-full object-cover bg-center rounded-2xl"
//           />
//           <div className="absolute inset-0 flex justify-end m-3 card-img_hover w-10 h-10 ml-auto">
//             <div
//               onClick={() => window.open(source_code_link, "_blank")}
//               className="bg-gradient-to-r from-gray-700 to-black w-10 h-10 rounded-full flex justify-center items-center cursor-pointer"
//             >
//               <img src={icon} alt="github" className="w-1/2 h-1/2 object-contain" />
//             </div>
//           </div>
//         </div>
//         <div className="mt-5">
//           <h3 className="text-[#d68c45] font-bold text-[24px]">{name}</h3>
//           <p className="mt-2 text-secondary text-[14px]">{description}</p>
//         </div>

//         <div className="mt-4 flex flex-wrap gap-2">
//           {tags.map((tag) => (
//             <p key={tag.name} className={`text-[14px] ${tag.color}`}>
//               #{tag.name}
//             </p>
//           ))}
//         </div>
//       </Tilt>
//     </motion.div>
//   );
// };

const Work = () => {

  // const [projectList, setProjectList] = useState([]);

  // useEffect(() => {
  //   const savedProject = localStorage.getItem("projects");
  //   if (savedProject) {
  //     setProjectList(JSON.parse(savedProject));
  //   } else {
  //     localStorage.setItem("projects",JSON.stringify(projects));
  //   }
  // },[]);

  const projects = [
    {
      id: "project4",
      name: "Etimad Online Groceries",
      description: "Etimad Online Groceries is an innovative e-commerce platform designed to revolutionize the grocery shopping experience in Karachi. Built using cutting-edge technologies like React.js, Redux, and React Router Dom, this platform ensures a seamless and intuitive user experience.",
      tags: [
        {
          name: "React",
          color: "blue-text-gradient",
        },
        {
          name: "Tailwind",
          color: "green-text-gradient",
        },
      ],
      image: etimad,
      icon: leadcare,
      source_code_link: "https://etimadonline.com.pk/"
    },
    {
      id: "project5",
      name: "Lyfe Pharmacy",
      description: "Lyfe Pharmacy is a state-of-the-art e-commerce platform designed to transform the way people in Karachi access healthcare and wellness products. Built using modern web technologies like React.js, Redux, and React Router Dom, the platform delivers a fast, reliable, and user-friendly shopping experience.",
      tags: [
        {
          name: "React",
          color: "blue-text-gradient",
        },
        {
          name: "Tailwind",
          color: "green-text-gradient",
        },
      ],
      image: lyfe,
      // icon: eye,
      source_code_link: "https://www.lyfe.com.pk/"
    },
    {
      id: "project6",
      name: "Lady Law Sheild",
      description: "Lady Law Shield supports law enforcement and first responders by easing legal concerns, using Go High Level CRM for streamlined, accessible, and efficient legal assistance.",
      tags: [
        {
          name: "Go High Level",
          color: "blue-text-gradient",
        },
        {
          name: "CSS",
          color: "green-text-gradient",
        },
        {
          name: "Zappier",
          color: "pink-text-gradient",
        },
        {
          name: "GHL Automation",
          color: "blue-text-gradient",
        },
      ],
      image: lady,
      // icon: eye,
      source_code_link: "https://ladylawshield.com/"
    },
    {
      id: "project7",
      name: "E2Winc",
      description: "Founded in 2021 by Larry Tucker, E2W Inc. empowers small businesses by transforming corporate expertise into scalable solutions for process automation and outsourcing in a post-pandemic world.",
      tags: [
        {
          name: "Go High Level",
          color: "blue-text-gradient",
        },
        {
          name: "CSS",
          color: "green-text-gradient",
        },
        {
          name: "Zappier",
          color: "pink-text-gradient",
        },
        {
          name: "GHL Automation",
          color: "blue-text-gradient",
        },
      ],
      image: e2winc,
      // icon: eye,
      source_code_link: "https://e2winc.com/"
    },
    {
      id: "project8",
      name: "Quantum Leap ",
      description: "Quantum Leap empowers realtors to attract prospects and secure listings using Go High Level CRM, offering advanced solutions for streamlined lead generation and efficient client management.",
      tags: [
        {
          name: "Go High Level",
          color: "blue-text-gradient",
        },
        {
          name: "CSS",
          color: "green-text-gradient",
        },
        {
          name: "Zappier",
          color: "pink-text-gradient",
        },
        {
          name: "GHL Automation",
          color: "blue-text-gradient",
        },
      ],
      image: quantum,
      // icon: eye,
      source_code_link: "https://apply.quantumleapai.net/"
    },
    {
      id: "project9",
      name: "Melanie Trupp Wellness ",
      description: "Melanie Trupp Wellness supports self-discovery and transformation, using Go High Level CRM to create an empowering space for personal growth and authentic living.",
      tags: [
        {
          name: "Go High Level",
          color: "blue-text-gradient",
        },
        {
          name: "CSS",
          color: "green-text-gradient",
        },
        {
          name: "Zappier",
          color: "pink-text-gradient",
        },
        {
          name: "GHL Automation",
          color: "blue-text-gradient",
        },
      ],
      image: melanie,
      // icon: eye,
      source_code_link: "https://melanietruppwellness.com/"
    },
    {
      id: "project10",
      name: "Leadcare AI",
      description: "Leadcare AI transforms client acquisition for law firms using Go High Level CRM, offering an automated system for consistent legal consultations and increased revenue.",
      tags: [
        {
          name: "Go High Level",
          color: "blue-text-gradient",
        },
        {
          name: "CSS",
          color: "green-text-gradient",
        },
        {
          name: "Zappier",
          color: "pink-text-gradient",
        },
        {
          name: "GHL Automation",
          color: "blue-text-gradient",
        },
      ],
      image: leadcare,
      // icon: eye,
      source_code_link: "https://www.leadcare.ai/opt-in-page"
    },
    {
      id: "project11",
      name: "Doctor Consultation",
      description: "Doctor Consultation is a modern web app enabling instant access to healthcare professionals. Built with React.js and Tailwind CSS, it ensures a seamless, user-friendly experience, connecting users with specialists anytime, anywhere.",
      tags: [
        {
          name: "React",
          color: "blue-text-gradient",
        },
        {
          name: "Tailwind",
          color: "green-text-gradient",
        },
      ],
      image: doctorConsultation,
      // icon: github,
      source_code_link: ""
    },
    {
      id: "project12",
      name: "Event Solution",
      description: "Our Event Management System streamlines campus events using MERN stack and Scrum, with my role focused on UI design and user experience.",
      tags: [
        {
          name: "React",
          color: "blue-text-gradient",
        },
        {
          name: "Tailwind",
          color: "green-text-gradient",
        },
        {
          name: "NodeJS",
          color: "pink-text-gradient",
        },
        {
          name: "ExpressJS",
          color: "pink-text-gradient",
        },
        {
          name: "MongoDB",
          color: "pink-text-gradient",
        },
      ],
      image: eventSolution,
      // icon: github,
      source_code_link: ""
    },
    {
      id: "project13",
      name: "Hotel Mangement System",
      description: "The Hotel Management System simplifies hotel operations and enhances guest experience using React.js, Tailwind CSS, and Redux Toolkit, ensuring a modern, responsive, and efficient management solution.",
      tags: [
        {
          name: "React",
          color: "blue-text-gradient",
        },
        {
          name: "Tailwind",
          color: "green-text-gradient",
        },
        {
          name: "Redux",
          color: "pink-text-gradient",
        },
      ],
      image: hotel,
      // icon: github,
      source_code_link: ""
    },
    {
      id: "project14",
      name: "Mobile Wholesale E-Commerce",
      description: "Mobile Wholesale E-Commerce connects businesses with top wholesalers of mobile phones, laptops, and tablets, offering a seamless, responsive user experience for browsing and purchasing.",
      tags: [
        {
          name: "React",
          color: "blue-text-gradient",
        },
        {
          name: "Tailwind",
          color: "green-text-gradient",
        },
        {
          name: "CSS 3",
          color: "pink-text-gradient",
        },
      ],
      image: mobileWholesalE_Com,
      // icon: github,
      source_code_link: "https://github.com/AdeelSuleman/ecommerce-task-react"
    },
    {
      id: "project15",
      name: "Naheed Clone",
      description: "This E-Commerce Platform for Naheed.pk enhances online shopping with a seamless loyalty program, built using React.js, Tailwind CSS, and Redux Toolkit for an intuitive user experience.",
      tags: [
        {
          name: "React",
          color: "blue-text-gradient",
        },
        {
          name: "Tailwind",
          color: "green-text-gradient",
        },
        {
          name: "Redux",
          color: "pink-text-gradient",
        },
      ],
      image: naheedClone,
      // icon: github,
      source_code_link: ""
    }
  ];

  return (
    <section id="project" className=''>
      <div 
      // variants={textVariant()}
      >
        <p className={`${styles.sectionSubText} text-center`}>My Work</p>
        <h2 className={`${styles.sectionHeadText} text-center`}>Projects.</h2>
      </div>

      <div className="w-full flex">
        <p
          // variants={fadeIn("", "", 0.1, 1)}
          className="mt-3 text-secondary text-[17px] max-w-3xl mx-auto leading-[30px] text-center"
        >
          Following projects showcase my skills and experience through real-world examples of my
          work. Each Project is briefly described with links to code repositories and live demos
          in it. It reflects my ability to solve complex problems, work with different
          technologies, and manage projects effectively.
        </p>
      </div>

      <div className="mt-20 flex flex-wrap gap-8">
        {projects.map((project, index) => {
          {/* <ProjectCard key={project.id} {...project} index={index} /> */}
          return(
            <motion.div key={project.id}>
      <Tilt
        options={{ max: 45, scale: 1, speed: 450 }}
        className="bg-[#0b132b] p-5 rounded-2xl sm:w-[360px] w-full card-shadow"
      >
        <div className="relative w-full h-[230px]">
          <img
            src={project.image}
            alt={project.name}
            className="w-full h-full rounded-2xl"
          />
          <div className="absolute inset-0 flex justify-end m-3 card-img_hover w-10 h-10 ml-auto">
            <div
              onClick={() => window.open(project.source_code_link, "_blank")}
              className="bg-gradient-to-r from-gray-700 to-black w-10 h-10 rounded-full flex justify-center items-center cursor-pointer"
            >
              <img src={project.icon} alt={project.icon} className="w-1/2 h-1/2 object-contain" />
            </div>
          </div>
        </div>
        <div className="mt-5">
          <h3 className="text-[#d68c45] font-bold text-[24px]">{project.name}</h3>
          <p className="mt-2 text-secondary text-[12px]">{project.description}</p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <p key={tag.name} className={`text-[14px] ${tag.color}`}>
              #{tag.name}
            </p>
          ))}
        </div>
      </Tilt>
            </motion.div>            
          )
        })}
      </div>
    </section>
  );
};

export default SectionWrapper(Work, "");