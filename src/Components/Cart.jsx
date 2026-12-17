"use client";

import { memo, useState, useRef, useCallback } from "react";
import { FaGithub } from "react-icons/fa";
import { FaArrowUpRightFromSquare, FaArrowRightFromBracket } from "react-icons/fa6";
import { motion, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";
import Link from "next/link";
import "../index.css";

const ROTATION_RANGE = 18;
const HALF = ROTATION_RANGE / 2;

// Status badge color
const statusColor = (status) => {
  if (!status) return { bg: "bg-white/10", text: "text-white/50" };
  if (status === "Completed")   return { bg: "bg-emerald-500/15", text: "text-emerald-400" };
  if (status === "On Progress") return { bg: "bg-amber-500/15",   text: "text-amber-400"   };
  return { bg: "bg-white/10", text: "text-white/60" };
};

const Cart = ({ index, project }) => {
  const ref    = useRef(null);
  const bounds = useRef(null);
  const [mounted, setMounted] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const xSpring = useSpring(x, { stiffness: 140, damping: 14 });
  const ySpring = useSpring(y, { stiffness: 140, damping: 14 });
  const transform = useMotionTemplate`perspective(700px) rotateX(${xSpring}deg) rotateY(${ySpring}deg)`;

  const onEnter = useCallback(() => {
    setMounted(true);
    if (ref.current) bounds.current = ref.current.getBoundingClientRect();
  }, []);

  const onMove = useCallback((e) => {
    if (!bounds.current) return;
    const { left, top, width, height } = bounds.current;
    x.set(((e.clientY - top)  * ROTATION_RANGE / height - HALF) * -1);
    y.set( (e.clientX - left) * ROTATION_RANGE / width  - HALF);
  }, [x, y]);

  const onLeave = useCallback(() => { x.set(0); y.set(0); }, [x, y]);

  if (!(project?.P_Name?.trim() || project?.P_Banner || project?.P_Description?.trim())) {
    return null;
  }

  const sc = statusColor(project.projectStatus);

  return (
    <motion.div
      ref={ref}
      onMouseEnter={onEnter}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={mounted ? { transform, transformStyle: "preserve-3d" } : { transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      className="group relative rounded-2xl cursor-pointer"
    >
      {/* Glow border on hover */}
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-[#d68c45]/60 to-[#f60100]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-400 blur-[1px]" />

      <div
        style={{ transform: "translateZ(30px)" }}
        className="relative rounded-2xl overflow-hidden bg-[#0b132b] border border-white/5 group-hover:border-transparent transition-colors duration-300 flex flex-col"
      >
        {/* ── Banner ── */}
        <div className="relative overflow-hidden">
          {project.P_Banner ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.P_Banner?.src || project.P_Banner}
                alt={project.P_Name}
                loading="lazy"
                decoding="async"
                className="w-full h-[190px] object-cover object-top transition-transform duration-600 group-hover:scale-105"
              />
              {/* Gradient overlay — subtle, no color bleed */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            </>
          ) : (
            <div className="w-full h-[190px] bg-gradient-to-br from-[#111827] to-[#0b132b] flex items-center justify-center">
              <span className="text-white/10 text-5xl font-black">{project.P_Name?.[0]}</span>
            </div>
          )}

          {/* GitHub top-right */}
          {project.P_SourceCode_URL && (
            <div
              onClick={(e) => { e.stopPropagation(); window.open(project.P_SourceCode_URL, "_blank"); }}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:bg-black/80 transition-colors z-10"
            >
              <FaGithub className="text-white text-[13px]" />
            </div>
          )}

          {/* Status badge top-left */}
          {project.projectStatus && (
            <span className={`absolute top-3 left-3 text-[10px] font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm ${sc.bg} ${sc.text}`}>
              {project.projectStatus}
            </span>
          )}
        </div>

        {/* ── Content ── */}
        <div className="p-4 flex flex-col gap-2.5">

          {/* Title row */}
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-white font-bold text-[17px] leading-snug group-hover:text-[#d68c45] transition-colors duration-300 line-clamp-1">
              {project.P_Name}
            </h3>
            {project.projectDuration && (
              <span className="text-[10px] text-white/40 whitespace-nowrap mt-0.5 shrink-0">
                {project.projectDuration}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-secondary text-[12.5px] leading-relaxed line-clamp-2">
            {project.P_Description}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.P_Technologies?.filter((t) => t.P_Tech_Label?.trim()).map((tech, i) => (
              <span
                key={i}
                className="text-[10px] px-2 py-0.5 rounded-md bg-white/5"
                style={{ color: tech.P_Tech_Color || "#aaa6c3" }}
              >
                #{tech.P_Tech_Label}
              </span>
            ))}
          </div>

          {/* Divider */}
          <div className="h-px bg-white/5 mt-1" />

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            {project.P_LiveDemo_URL && (
              <a href={project.P_LiveDemo_URL} target="_blank" rel="noopener noreferrer">
                <button className="px-3 py-1.5 flex items-center gap-1.5 text-[11px] font-medium text-white bg-gradient-to-tr from-[#D68C45] to-[#4c2e12] rounded-lg hover:opacity-90 transition-opacity">
                  Live Preview <FaArrowUpRightFromSquare className="text-[9px]" />
                </button>
              </a>
            )}
            {project.P_ID && (
              <Link href={`/case-study/${project.P_ID}`}>
                <button className="px-3 py-1.5 flex items-center gap-1.5 text-[11px] font-medium text-white bg-gradient-to-tr from-[#bf2929] to-[#4d0909] rounded-lg hover:opacity-90 transition-opacity">
                  Case Study <FaArrowRightFromBracket className="text-[9px]" />
                </button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default memo(Cart);
