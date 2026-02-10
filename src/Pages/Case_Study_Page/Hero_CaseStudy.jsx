import React from "react";
import { SectionWrapper } from "../../hoc";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";
import { styles } from "../../Styles";

const Hero_CaseStudy = ({ project }) => {
  if (!project) return null;

  const features = [
    "High performance score",
    "Responsive design",
    "User-friendly interface",
    "SEO optimized",
    "Cross-browser compatibility",
  ];
  return (
    <section className="">
      {project.P_Name && (
        <h1 className={`${styles.heroHeadText} text-[#b17339]`}>
          {project.P_Name}
        </h1>
      )}

      {project.P_Banner && (
        <div className="relative mt-5">
          <picture className="">
            <source srcSet={project.P_Banner} type="image/webp" />
            <img
              src={project.P_Banner}
              alt={project.P_Name}
              className="w-full h-full rounded-lg"
            />
          </picture>
          <div className="absolute bg-black/20 inset-0"></div>
        </div>
      )}

      <div className="grid xs:grid-cols-1 md:grid-cols-2 xs:mt-5 md:mt-10 gap-10">
        {/* Left Side Box */}
        <div className="">
          {project.P_Description && (
            <p className=" text-gray-200 mt-2 leading-[24px] text-justify">
              {project.P_Description}
            </p>
          )}

          <ul className="list-none mt-4 flex flex-wrap items-center  gap-2">
            {project.P_Technologies &&
              project.P_Technologies.map((tech, i) =>
                tech.P_Tech_Label?.trim() ? (
                  <li
                    key={i}
                    className=" bg-gray-800 px-2 py-1 rounded-md"
                    style={{ color: tech.P_Tech_Color }}
                  >
                    #{tech.P_Tech_Label}
                  </li>
                ) : null,
              )}
          </ul>

          <ul className="flex flex-wrap gap-4 mt-6">
            {/* Project Type */}
            {project.projectType && (
              <li className="flex items-center justify-start gap-2">
                <h1 className="text-[16px] text-white">
                  <strong className="">Project Type:</strong>
                </h1>
                <p className="text-gray-400">{project.projectType}</p>
              </li>
            )}

            {/* Project Status  */}
            {project.projectStatus && (
              <li className="flex items-center justify-start gap-2 ">
                <h1 className="text-[16px] text-gray-300">
                  <strong className="text-white">Status:</strong>
                </h1>
                <p className="text-green-500">{project.projectStatus}</p>
              </li>
            )}

            {/* Project Duration */}
            {project.projectDuration && (
              <li className="flex items-center justify-start gap-2">
                <h1 className="text-[16px] text-gray-300">
                  <strong className="text-white">Duration:</strong>
                </h1>
                <p className="text-gray-400">{project.projectDuration}</p>
              </li>
            )}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            {/* Button 1  */}
            {project.P_LiveDemo_URL && (
              <a
                href={project.P_LiveDemo_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="focus:outline-none focus:ring focus:ring-red-600 rounded-xl"
              >
                <button
                  className="px-6 py-2 flex justify-between items-center gap-2 
                        text-md text-white bg-[#b17339] rounded-xl transition 
                        hover:bg-[#a66830] focus:outline-none focus:ring-0"
                >
                  <span className="">Live Preview</span>
                  <FaArrowUpRightFromSquare />
                </button>
              </a>
            )}

            {/* Button 2  */}
            {project.P_ID && (
              <a
                href={`/case-study/${project.P_ID}`}
                className="focus:outline-none focus:ring focus:ring-red-600 rounded-xl"
              >
                <button
                  className="px-6 py-2 flex justify-between items-center gap-2 
                        text-md text-white bg-gray-700 rounded-xl transition 
                        hover:bg-gray-600 focus:outline-none focus:ring-0"
                >
                  <FaGithub />
                  <span className="">Source Code</span>
                </button>
              </a>
            )}
          </div>
        </div>

        {/* Right Side Box */}
        <div className="bg-[#0b132b] border border-gray-800 shadow-md shadow-gray-800 rounded-lg p-5 h-fit">
          <h1 className="text-2xl font-medium font">Key Achievement</h1>
          <ul className="list-disc list-inside mt-4 space-y-2">
            {features.map((feature, index) => (
              <li key={index} className="text-gray-300 flex items-center gap-2">
                <IoMdCheckmarkCircleOutline />
                <h1>{feature}</h1>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default SectionWrapper(Hero_CaseStudy, "Hero_CaseStudy");
