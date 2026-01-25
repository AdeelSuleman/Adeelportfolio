import { memo, useRef, useCallback } from "react";
import { FaGithub } from "react-icons/fa";
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from "framer-motion";
import "../index.css";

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
      <motion.div
        ref={ref}
        key={index}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transformStyle: "preserve-3d", transform }}
        className="relative bg-gray-500 shadow-xl rounded-2xl w-full
          xs:h-[460px] sm:h-[490px] md:h-[480px] lg:h-[525px] xl:h-[485px] 2xl:h-[495px]"
      >
        <div
          style={{
            transform: "translateZ(75px)",
            transformStyle: "preserve-3d",
          }}
          className="absolute top-0 inset-0 rounded-2xl overflow-hidden bg-[#0b132b] p-3"
        >
          <div className="relative w-full h-auto">
            <img
              src={project.P_Banner}
              alt={project.P_Name}
              loading="lazy"
              decoding="async"
              className="w-full h-full rounded-t-xl object-cover"
            />

            {/* Github Link */}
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
          </div>

          <div className="p-5">
            <h3 className="text-[#d68c45] font-bold text-[24px]">
              {project.P_Name}
            </h3>
            <p className="mt-2 text-secondary text-[14px] line-clamp-2">
              {project.P_Description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 px-5">
            {project.P_Technologies.map((tech, i) => (
              <p
                key={i}
                className="text-[12px] bg-gray-800 px-2 py-1 rounded-md"
                style={{ color: tech.P_Tech_Color }}
              >
                #{tech.P_Tech_Label}
              </p>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default memo(Cart);