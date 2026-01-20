import { SectionWrapper } from "../hoc";
// import { technologies } from '../constants';
import BallCanvas from "./Canvas/Ball";
import { useEffect, useState } from "react";
// import {
//   javascript,
//   html,
//   css,
//   reactjs,
//   redux,
//   tailwind,
//   mongodb,
//   php,
//   mysql,
//   sql,
//   bootstrap,
//   ghl,
//   material,
//   office,
//   git,
//   threejs,
// } from "../assets";

const Tech = () => {
  // const [TechList, setTechList] = useState([]);

  // useEffect(() => {
  //   const savedTech = localStorage.getItem("technologies");
  //   if (savedTech) {
  //     setTechList(JSON.parse(savedTech));
  //   } else {
  //     localStorage.setItem("technologies", JSON.stringify(technologies));
  //   }
  // }, []);

  // const technologies = [
  //   // {
  //   //   id: 1001,
  //   //   name: "HTML",
  //   //   icon: html,
  //   // },
  //   // {
  //   //   id: 1002,
  //   //   name: "CSS",
  //   //   icon: css,
  //   // },
  //   // {
  //   //   id: 1003,
  //   //   name: "Bootstrap",
  //   //   icon: bootstrap,
  //   // },
  //   {
  //     id: 1004,
  //     name: "Tailwind-CSS",
  //     icon: tailwind,
  //   },
  //   {
  //     id: 1005,
  //     name: "JavaScript",
  //     icon: javascript,
  //   },
  //   {
  //     id: 1007,
  //     name: "React-JS",
  //     icon: reactjs,
  //   },
  //   {
  //     id: 1008,
  //     name: "Three-JS",
  //     icon: threejs,
  //   },
  //   {
  //     id: 1009,
  //     name: "Redux-Toolkit",
  //     icon: redux,
  //   },
  //   {
  //     id: 1010,
  //     name: "Material",
  //     icon: material,
  //   },
  //   {
  //     id: 1012,
  //     name: "PHP",
  //     icon: php,
  //   },
  //   {
  //     id: 1013,
  //     name: "My-SQL",
  //     icon: mysql,
  //   },
  //   {
  //     id: 1014,
  //     name: "SQL-Server",
  //     icon: sql,
  //   },
  //   {
  //     id: 1015,
  //     name: "GHL",
  //     icon: ghl,
  //   },
  //   {
  //     id: 1016,
  //     name: "MS-Office",
  //     icon: office,
  //   },
  //   {
  //     id: 1017,
  //     name: "MongoDB",
  //     icon: mongodb,
  //   },
  //   {
  //     id: 1018,
  //     name: "git",
  //     icon: git,
  //   },
    
  // ];

  return (
    <div className="flex flex-row flex-wrap justify-center gap-10">
      {TechList.map((tech) => {
        return (
          <div className="w-28 h-28" key={tech.name}>
            <BallCanvas icon={tech.icon} />
          </div>
        );
      })}
    </div>
  );
};
export default SectionWrapper(Tech, "");
