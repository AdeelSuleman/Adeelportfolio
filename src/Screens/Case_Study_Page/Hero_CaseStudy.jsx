"use client";

import { memo, useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowUpRightFromSquare, FaGithub, FaCircleCheck, FaXmark, FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { FaArrowLeft } from "react-icons/fa";
import Link from "next/link";
import { styles } from "../../Styles.js";

const fade = (delay = 0) => ({
  initial:    { opacity: 0, y: 24 },
  animate:    { opacity: 1, y: 0  },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
});

const achievements = [
  "High performance score",
  "Fully responsive design",
  "User-friendly interface",
  "SEO optimized",
  "Cross-browser compatibility",
];

const statusStyle = (s) => {
  if (s === "Completed")   return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
  if (s === "On Progress") return "bg-amber-500/15   text-amber-400   border-amber-500/30";
  return "bg-white/10 text-white/50 border-white/10";
};

// ── Lightbox ──────────────────────────────────────────────────────────────────
const ZOOM_STEP = 0.4;
const ZOOM_MIN  = 1;
const ZOOM_MAX  = 8;

const Lightbox = memo(({ images, startIndex, onClose }) => {
  const [current, setCurrent]   = useState(startIndex);
  const [zoom, setZoom]         = useState(1);
  const [pan, setPan]           = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStart               = useRef(null);
  const panAtDragStart          = useRef({ x: 0, y: 0 });

  // Reset zoom/pan when image changes
  useEffect(() => { setZoom(1); setPan({ x: 0, y: 0 }); }, [current]);

  const prev = useCallback(() =>
    setCurrent((i) => (i - 1 + images.length) % images.length), [images.length]);
  const next = useCallback(() =>
    setCurrent((i) => (i + 1) % images.length), [images.length]);

  const zoomIn  = useCallback(() => setZoom((z) => Math.min(+(z + ZOOM_STEP).toFixed(1), ZOOM_MAX)), []);
  const zoomOut = useCallback(() => {
    setZoom((z) => {
      const next = Math.max(+(z - ZOOM_STEP).toFixed(1), ZOOM_MIN);
      if (next === ZOOM_MIN) setPan({ x: 0, y: 0 });
      return next;
    });
  }, []);
  const zoomReset = useCallback(() => { setZoom(1); setPan({ x: 0, y: 0 }); }, []);

  // Scroll wheel zoom
  const handleWheel = useCallback((e) => {
    e.stopPropagation();
    if (e.deltaY < 0) zoomIn(); else zoomOut();
  }, [zoomIn, zoomOut]);

  // Drag to pan (only when zoomed in)
  const onMouseDown = useCallback((e) => {
    if (zoom <= 1) return;
    e.preventDefault();
    setDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
    panAtDragStart.current = { ...pan };
  }, [zoom, pan]);

  const onMouseMove = useCallback((e) => {
    if (!dragging || !dragStart.current) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    setPan({ x: panAtDragStart.current.x + dx, y: panAtDragStart.current.y + dy });
  }, [dragging]);

  const onMouseUp = useCallback(() => {
    setDragging(false);
    dragStart.current = null;
  }, []);

  // Keyboard
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape")      { if (zoom > 1) zoomReset(); else onClose(); }
      if (e.key === "ArrowLeft"  && zoom === 1) prev();
      if (e.key === "ArrowRight" && zoom === 1) next();
      if (e.key === "+"  || e.key === "=") zoomIn();
      if (e.key === "-")                   zoomOut();
      if (e.key === "0")                   zoomReset();
    };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", handler); document.body.style.overflow = ""; };
  }, [onClose, prev, next, zoom, zoomIn, zoomOut, zoomReset]);

  const isZoomed = zoom > 1;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-sm flex items-center justify-center"
        onClick={() => { if (!isZoomed) onClose(); }}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
      >
        {/* ── Top bar ── */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-5 py-4 z-20 pointer-events-none">
          {/* Counter */}
          <span className="text-white/50 text-[13px] font-medium pointer-events-none">
            {current + 1} / {images.length}
          </span>

          {/* Zoom controls */}
          <div className="flex items-center gap-2 pointer-events-auto" onClick={(e) => e.stopPropagation()}>
            {/* Zoom out */}
            <button
              onClick={zoomOut}
              disabled={zoom <= ZOOM_MIN}
              className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center hover:bg-white/20 transition-colors disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold text-lg"
              title="Zoom out (−)"
            >
              −
            </button>

            {/* Zoom level — click to reset */}
            <button
              onClick={zoomReset}
              className="min-w-[52px] h-9 px-2 rounded-full bg-white/10 border border-white/15 text-white text-[12px] font-semibold hover:bg-[#d68c45]/30 hover:border-[#d68c45]/50 transition-colors"
              title="Reset zoom (0)"
            >
              {Math.round(zoom * 100)}%
            </button>

            {/* Zoom in */}
            <button
              onClick={zoomIn}
              disabled={zoom >= ZOOM_MAX}
              className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center hover:bg-white/20 transition-colors disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold text-lg"
              title="Zoom in (+)"
            >
              +
            </button>

            {/* Close */}
            <button
              onClick={onClose}
              className="ml-2 w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-red-500/30 hover:border-red-500/40 transition-colors"
              title="Close (Esc)"
            >
              <FaXmark className="text-white text-[14px]" />
            </button>
          </div>
        </div>

        {/* ── Prev ── */}
        {images.length > 1 && !isZoomed && (
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-white/10 border border-white/15 flex items-center justify-center hover:bg-[#d68c45]/30 hover:border-[#d68c45]/50 transition-all z-10"
          >
            <FaChevronLeft className="text-white text-[14px]" />
          </button>
        )}

        {/* ── Image ── */}
        <div
          className="relative flex items-center justify-center"
          style={{
            width: "92vw",
            maxWidth: "1100px",
            height: "80vh",
            overflow: "hidden",
            cursor: isZoomed ? (dragging ? "grabbing" : "grab") : "default",
          }}
          onClick={(e) => e.stopPropagation()}
          onWheel={handleWheel}
          onMouseDown={onMouseDown}
        >
          <motion.img
            key={current}
            src={images[current]}
            alt={`Gallery ${current + 1}`}
            draggable={false}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: zoom }}
            transition={dragging ? { duration: 0 } : { duration: 0.2, ease: "easeOut" }}
            style={{
              x: pan.x,
              y: pan.y,
              maxWidth: "100%",
              maxHeight: "76vh",
              objectFit: "contain",
              boxShadow: "0 25px 60px rgba(0,0,0,0.8)",
              userSelect: "none",
              transformOrigin: "center center",
            }}
          />

          {/* Zoom hint */}
          {!isZoomed && (
            <div className="absolute bottom-3 right-3 text-white/30 text-[11px] pointer-events-none select-none">
              Scroll or + / − to zoom
            </div>
          )}
        </div>

        {/* ── Next ── */}
        {images.length > 1 && !isZoomed && (
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-white/10 border border-white/15 flex items-center justify-center hover:bg-[#d68c45]/30 hover:border-[#d68c45]/50 transition-all z-10"
          >
            <FaChevronRight className="text-white text-[14px]" />
          </button>
        )}

        {/* ── Thumbnail strip ── */}
        {images.length > 1 && !isZoomed && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10" onClick={(e) => e.stopPropagation()}>
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-12 h-8 rounded-md overflow-hidden border-2 transition-all ${
                  i === current ? "border-[#d68c45] scale-110" : "border-white/20 opacity-50 hover:opacity-80"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img} alt="" className="w-full h-full object-cover" draggable={false} />
              </button>
            ))}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
});
Lightbox.displayName = "Lightbox";

// ── Main component ────────────────────────────────────────────────────────────
const Hero_CaseStudy = ({ project }) => {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  if (!project) return null;

  const gallery   = (project.P_Gallery || []).map((img) => img?.src || img);
  const hasTech   = project.P_Technologies?.some((t) => t.P_Tech_Label?.trim());
  const hasMeta   = project.projectType || project.projectStatus || project.projectDuration;
  const hasLinks  = project.P_LiveDemo_URL || project.P_SourceCode_URL;

  return (
    <article className={`${styles.paddingX} min-h-screen bg-[#0B0D19] text-white`}>

      {/* Top accent bar */}
      {/* <div className="h-1 w-full bg-gradient-to-r from-[#d68c45] via-[#f60100] to-transparent" /> */}

      <div className="max-w-7xl mx-auto py-10 lg:py-0 lg:pt-24 lg:pb-14 ">

        {/* Back link */}
        <motion.div {...fade(0)}>
          <Link href="/projects"
            className="inline-flex items-center gap-2 text-[13px] text-white/40 hover:text-[#d68c45] transition-colors mb-10 group"
          >
            <FaArrowLeft className="text-[11px] group-hover:-translate-x-1 transition-transform" />
            Back to Projects
          </Link>
        </motion.div>

        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 my-5 md:mb-10">
          <motion.div {...fade(0.05)}>
            {project.P_Category && (
              <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#d68c45] mb-3">
                {project.P_Category}
              </span>
            )}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight">
              {project.P_Name}
            </h1>
          </motion.div>

          {hasMeta && (
            <motion.div {...fade(0.1)} className="flex flex-wrap gap-2 mb-1 shrink-0">
              {project.projectType && (
                <span className="px-3 py-1.5 rounded-full text-[11px] font-semibold bg-white/5 border border-white/10 text-white/60">
                  {project.projectType}
                </span>
              )}
              {project.projectStatus && (
                <span className={`px-3 py-1.5 rounded-full text-[11px] font-semibold border ${statusStyle(project.projectStatus)}`}>
                  {project.projectStatus}
                </span>
              )}
              {project.projectDuration && (
                <span className="px-3 py-1.5 rounded-full text-[11px] font-semibold bg-white/5 border border-white/10 text-white/60">
                  ⏱ {project.projectDuration}
                </span>
              )}
            </motion.div>
          )}
        </div>

        {/* Banner */}
        {project.P_Banner && (
          <motion.div {...fade(0.12)}
            className="relative w-full rounded-2xl overflow-hidden my-5 md:mb-10 group cursor-zoom-in"
            onClick={() => setLightboxIndex(0)}
          >
            <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-[#d68c45]/30 to-[#f60100]/20 -z-10" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.P_Banner?.src || project.P_Banner}
              alt={project.P_Name}
              className="w-full max-h-[600px] object-cover rounded-2xl transition-transform duration-700 group-hover:scale-[1.01]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D19]/40 via-transparent to-transparent rounded-2xl" />
            {/* Click hint */}
            <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-sm text-[11px] text-white/60 border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
              Click to zoom
            </div>
          </motion.div>
        )}

        {/* Gallery grid */}
        {gallery.length > 1 && (
          <motion.div {...fade(0.15)} className="my-5 md:mb-12">
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#d68c45] mb-4">
              Project Gallery
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {gallery.map((img, i) => (
                <div
                  key={i}
                  onClick={() => setLightboxIndex(i)}
                  className="relative aspect-video rounded-xl overflow-hidden cursor-pointer group border border-white/5 hover:border-[#d68c45]/40 transition-all duration-300"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img}
                    alt={`${project.P_Name} screenshot ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
                      <FaArrowUpRightFromSquare className="text-white text-[11px]" />
                    </span>
                  </div>
                  {/* Index number */}
                  <span className="absolute top-2 left-2 w-5 h-5 rounded-full bg-black/60 text-white text-[9px] font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">

          {/* Left */}
          <div className="flex flex-col gap-8">
            <motion.div {...fade(0.18)} className="rounded-2xl bg-[#0d1526] border border-white/5 p-4">
              <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#d68c45] mb-4">
                About the Project
              </h2>
              <p className="text-white/70 text-[14px] md:text-[16px] leading-[1.85] text-justify">
                {project.P_Description}
              </p>
            </motion.div>

            {hasTech && (
              <motion.div {...fade(0.22)} className="rounded-2xl bg-[#0d1526] border border-white/5 p-4">
                <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#d68c45] mb-5">
                  Tech Stack
                </h2>
                <div className="flex flex-wrap gap-2.5">
                  {project.P_Technologies.filter((t) => t.P_Tech_Label?.trim()).map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-lg text-[12px] font-semibold bg-white/5"
                      style={{ color: tech.P_Tech_Color || "#aaa6c3" }}
                    >
                      #{tech.P_Tech_Label}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}

            {hasLinks && (
              <motion.div {...fade(0.26)} className="flex flex-wrap gap-4">
                {project.P_LiveDemo_URL && (
                  <a href={project.P_LiveDemo_URL} target="_blank" rel="noopener noreferrer">
                    <button className="px-6 py-3 flex items-center gap-2.5 text-[13px] font-semibold text-white bg-gradient-to-r from-[#d68c45] to-[#4c2e12] rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-[#d68c45]/20">
                      Live Preview <FaArrowUpRightFromSquare className="text-[11px]" />
                    </button>
                  </a>
                )}
                {project.P_SourceCode_URL && (
                  <a href={project.P_SourceCode_URL} target="_blank" rel="noopener noreferrer">
                    <button className="px-6 py-3 flex items-center gap-2.5 text-[13px] font-semibold text-white bg-white/8 border border-white/10 rounded-xl hover:bg-white/12 hover:border-white/20 transition-all">
                      <FaGithub className="text-[15px]" /> Source Code
                    </button>
                  </a>
                )}
              </motion.div>
            )}
          </div>

          {/* Right */}
          <motion.div {...fade(0.2)} className="flex flex-col gap-6">
            <div className="rounded-2xl bg-[#0d1526] border border-white/5 p-4">
              <div className="h-0.5 w-10 bg-gradient-to-r from-[#d68c45] to-[#f60100] rounded-full mb-5" />
              <h2 className="text-[18px] font-bold mb-5">Key Achievements</h2>
              <ul className="space-y-3.5">
                {project.P_Keys.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.08, duration: 0.4 }}
                    className="flex items-start gap-3 text-[14px] text-white/70"
                  >
                    <FaCircleCheck className="text-[#d68c45] shrink-0 text-[15px]" />
                    <p className="-mt-1">{item}</p>
                  </motion.li>
                ))}
              </ul>
            </div>

            {hasMeta && (
              <div className="rounded-2xl bg-[#0d1526] border border-white/5 p-4">
                <div className="h-0.5 w-10 bg-gradient-to-r from-[#d68c45] to-[#f60100] rounded-full mb-5" />
                <h2 className="text-[18px] font-bold mb-5">Project Info</h2>
                <dl className="space-y-4">
                  {project.projectType && (
                    <div>
                      <dt className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-1">Type</dt>
                      <dd className="text-[14px] text-white/80">{project.projectType}</dd>
                    </div>
                  )}
                  {project.projectStatus && (
                    <div>
                      <dt className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-1">Status</dt>
                      <dd>
                        <span className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold border ${statusStyle(project.projectStatus)}`}>
                          {project.projectStatus}
                        </span>
                      </dd>
                    </div>
                  )}
                  {project.projectDuration && (
                    <div>
                      <dt className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-1">Duration</dt>
                      <dd className="text-[14px] text-white/80">{project.projectDuration}</dd>
                    </div>
                  )}
                </dl>
              </div>
            )}
          </motion.div>
        </div>

        {/* Bottom back link */}
        <motion.div {...fade(0.3)} className="mt-16 pt-8 border-t border-white/5">
          <Link href="/projects"
            className="inline-flex items-center gap-2 text-[13px] text-white/40 hover:text-[#d68c45] transition-colors group"
          >
            <FaArrowLeft className="text-[11px] group-hover:-translate-x-1 transition-transform" />
            View all projects
          </Link>
        </motion.div>
      </div>

      {/* Lightbox portal */}
      {lightboxIndex !== null && (
        <Lightbox
          images={gallery.length > 0 ? gallery : [project.P_Banner?.src || project.P_Banner]}
          startIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </article>
  );
};

export default memo(Hero_CaseStudy);
