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
  const [isImageOpen, setIsImageOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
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

  const handleOpenImage = useCallback(() => {
    if (!project?.P_Banner) return;
    setZoom(1);
    setIsImageOpen(true);
  }, [project?.P_Banner]);

  const handleCloseImage = useCallback(() => {
    setIsImageOpen(false);
  }, []);

  const handleZoomIn = useCallback(() => {
    setZoom((prev) => Math.min(prev + 0.25, 3));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoom((prev) => Math.max(prev - 0.25, 0.5));
  }, []);

  const handleWheelZoom = useCallback((e) => {
    e.preventDefault();
    setZoom((prev) => {
      const next = e.deltaY < 0 ? prev + 0.2 : prev - 0.2;
      return Math.min(Math.max(next, 0.5), 3);
    });
  }, []);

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
          className="relative bg-gray-500 shadow-xl rounded-2xl w-full
            xs:h-[350px] sm:h-[450px] md:h-[350px] lg:h-[320px] xl:h-[370px]"
        >
          <div
            style={{
              transform: "translateZ(75px)",
              transformStyle: "preserve-3d",
            }}
            className="absolute top-0 inset-0 rounded-2xl overflow-hidden bg-[#0b132b] p-3"
          >
            <div className="relative w-full h-auto outline-none border-none">
              {project.P_Banner ? (
                <button
                  type="button"
                  onClick={handleOpenImage}
                  className="w-full outline-none border-none focus:outline-none focus:ring-0"
                >
                  <img
                    src={project.P_Banner}
                    alt={project.P_Name}
                    loading="lazy"
                    decoding="async"
                    className="w-full rounded-t-xl object-cover outline-none border-none 
                    md:h-[140px]
                    lg:h-[120px] 
                    xl:h-[160px]"
                  />
                </button>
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
                  <button className="px-3 py-2 flex justify-between items-center gap-2 xs:text-[10px] md:text-[10px] xl:text-[12px] text-white bg-[#b17339] rounded-xl focus:outline-none focus:ring-0">
                    <span className="">Live Preview</span>
                    <FaArrowUpRightFromSquare />
                  </button>
                </a>
              )}

              {/* Button 2  */}
              {project.P_ID && (
                <Link to={`/case-study/${project.P_ID}`}>
                  <button
                    className="px-3 py-2 flex justify-between items-center gap-2 xs:text-[10px] md:text-[10px] xl:text-[12px] text-white bg-[#a72227] rounded-xl focus:outline-none focus:ring-0"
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

      {/* Image zoom modal */}
      {isImageOpen && project?.P_Banner && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
          onClick={handleCloseImage}
        >
          <div
            className="relative max-w-6xl w-full max-h-[80vh] mx-4 bg-[#0b132b] rounded-2xl border border-gray-700 shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-2 border-b border-gray-700 bg-gray-900/80">
              <span className="text-sm text-white line-clamp-1">
                {project.P_Name || "Project preview"}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  className="px-2 py-1 text-xs rounded-md bg-gray-800 text-white hover:bg-gray-700"
                >
                  −
                </button>
                <span className="text-xs text-gray-300 w-12 text-center">
                  {(zoom * 100).toFixed(0)}%
                </span>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  className="px-2 py-1 text-xs rounded-md bg-gray-800 text-white hover:bg-gray-700"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={handleCloseImage}
                  className="ml-2 px-2 py-1 text-xs rounded-md bg-red-600 text-white hover:bg-red-500"
                >
                  Close
                </button>
              </div>
            </div>

            <div
              className="flex-1 overflow-auto bg-black flex items-center justify-center"
              onWheel={handleWheelZoom}
            >
              <img
                src={project.P_Banner}
                alt={project.P_Name}
                className="max-w-none"
                style={{
                  transform: `scale(${zoom})`,
                  transformOrigin: "center center",
                  transition: "transform 0.15s ease-out",
                }}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default memo(Cart);