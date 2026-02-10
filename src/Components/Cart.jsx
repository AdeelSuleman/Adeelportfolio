import { memo, useRef, useCallback, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { FaArrowRightFromBracket } from "react-icons/fa6";
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from "framer-motion";
import "../index.css";
import { Link } from "react-router-dom";

const ROTATION_RANGE = 32.5;
const HALF = ROTATION_RANGE / 2;

const Cart = ({ index, project }) => {
  const ref = useRef(null);
  const bounds = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const xSpring = useSpring(x, { stiffness: 150, damping: 12 });
  const ySpring = useSpring(y, { stiffness: 150, damping: 12 });

  const transform = useMotionTemplate`
    rotateX(${xSpring}deg) rotateY(${ySpring}deg)
  `;

  // 🟢 cache bounding box
  const handleMouseEnter = useCallback(() => {
    if (ref.current) {
      bounds.current = ref.current.getBoundingClientRect();
    }
  }, []);

  const handleMouseMove = useCallback(
    (e) => {
      if (!bounds.current) return;

      const { left, top, width, height } = bounds.current;

      const mouseX = (e.clientX - left) * ROTATION_RANGE;
      const mouseY = (e.clientY - top) * ROTATION_RANGE;

      const rX = (mouseY / height - HALF) * -1;
      const rY = mouseX / width - HALF;

      x.set(rX);
      y.set(rY);
    },
    [x, y]
  );

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <section>
      {/* Show card ONLY if project has at least a name or banner OR description (prevent empty card) */}
      {(project?.P_Name?.trim() || project?.P_Banner?.trim() || project?.P_Description?.trim()) ? (
        <motion.div
          ref={ref}
          key={index}
          onMouseEnter={handleMouseEnter}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ transformStyle: "preserve-3d", transform }}
          className={`relative bg-gray-500 shadow-xl rounded-2xl w-full`}
        >
          <div
  style={{ transform: "translateZ(75px)" }}
  className="relative rounded-2xl overflow-hidden bg-[#0b132b] p-3 flex flex-col"
>
            <div className="relative w-full h-auto outline-none border-none">
              {project.P_Banner ? (
                <div className="w-full relative outline-none border-none focus:outline-none focus:ring-0">
                  <img
                    src={project.P_Banner}
                    alt={project.P_Name}
                    loading="lazy"
                    decoding="async"
                    className="w-full rounded-t-xl object-cover object-center outline-none border-none
                    md:h-[140px]
                    lg:h-[120px] 
                    xl:h-[180px]"
                  />

                  <div className="absolute inset-0 w-full h-full bg-black/10"></div>
                </div>
              ) : null}

              {/* Github Link */}
              {project.P_SourceCode_URL && (
                <div className="absolute inset-0 flex justify-end m-3 w-10 h-10 ml-auto">
                  <div
                    onClick={() =>
                      window.open(project.P_SourceCode_URL, "_blank")
                    }
                    className="bg-gradient-to-r from-gray-700 to-black w-10 h-10 rounded-full flex justify-center items-center cursor-pointer"
                    aria-label="Open source code on GitHub"
                  >
                    <FaGithub className="text-white text-[20px]" />
                  </div>
                </div>
              )}
            </div>

            <div className="pt-2">
              <h3 className="text-[#d68c45] font-bold text-[24px]">
                {project.P_Name}
              </h3>
              <p className="mt-2 text-secondary text-[14px] line-clamp-2">
                {project.P_Description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 py-2">
              {project.P_Technologies &&
                project.P_Technologies.map((tech, i) =>
                  tech.P_Tech_Label?.trim() ? (
                    <p
                      key={i}
                      className="text-[12px] bg-gray-800 px-2 py-1 rounded-md"
                      style={{ color: tech.P_Tech_Color }}
                    >
                      #{tech.P_Tech_Label}
                    </p>
                  ) : null
                )}
            </div>

            <div className="flex flex-wrap items-center justify-start py-2 gap-3">
              {/* Button 1  */}
              {project.P_LiveDemo_URL && (
                <a href={project.P_LiveDemo_URL} target="_blank" rel="noopener noreferrer">
                  <button 
                    className="px-3 py-2 flex justify-between items-center gap-2 
                        xs:text-[10px] md:text-[10px] xl:text-[12px] text-white bg-gradient-to-tr from-[#D68C45] to-[#4c2e12] rounded-xl transition 
                        hover:bg-[#a45f23] focus:outline-none focus:ring-0">
                    <span className="">Live Preview</span>
                    <FaArrowUpRightFromSquare />
                  </button>
                </a>
              )}

              {/* Button 2  */}
              {project.P_ID && (
                <Link to={`/case-study/${project.P_ID}`}>
                  <button
                    className="px-3 py-2 flex justify-between items-center gap-2 
                        xs:text-[10px] md:text-[10px] xl:text-[12px] text-white bg-gradient-to-tr from-[#bf2929] to-[#4d0909] rounded-xl 
                        focus:outline-none focus:ring-0"
                    type="button"
                  >
                    <span className="">Read Case Study</span>
                    <FaArrowRightFromBracket />
                  </button>
                </Link>
              )}
            </div>
          </div>
        </motion.div>
      ) : null}
    </section>
  );
};

export default memo(Cart);