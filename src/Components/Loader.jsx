"use client";

import { useProgress } from "@react-three/drei";

/**
 * CanvasLoader — renders a simple centered loader inside the Canvas viewport.
 *
 * We deliberately avoid @react-three/drei's <Html> component because it creates
 * a secondary React root inside the Three.js render loop. When <Suspense> swaps
 * the fallback out, React tries to synchronously unmount that root while the
 * fiber renderer is still running, triggering the
 * "Attempted to synchronously unmount a root while React was already rendering"
 * race-condition warning.
 *
 * Instead we render nothing into the R3F scene graph and let the sibling
 * <div> overlay (rendered outside the Canvas by the parent) show the spinner.
 * The progress value is exposed via the useProgress store so the outer overlay
 * can read it if needed — but for simplicity we just show a CSS spinner.
 */
const CanvasLoader = () => {
  // Keep subscribing so drei's progress store stays active during load
  useProgress();
  return null;
};

export default CanvasLoader;
