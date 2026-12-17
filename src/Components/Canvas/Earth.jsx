"use client";

import React, { Suspense, useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF, useProgress } from "@react-three/drei";

const Earth = () => {
  const earth = useGLTF("./planet/scene.gltf");
  return (
    <primitive object={earth.scene} scale={2.5} position-y={0} rotation-y={0} />
  );
};

// Plain DOM overlay — no drei Html, no secondary React root, no race condition
const LoaderOverlay = () => {
  const { progress, active } = useProgress();
  if (!active) return null;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 10,
      }}
    >
      <span className="canvas-loader" />
      <p style={{ fontSize: 14, color: "#F1F1F1", fontWeight: 800, marginTop: 40 }}>
        {progress.toFixed(2)}%
      </p>
    </div>
  );
};

const EarthCanvas = () => {
  const containerRef = useRef(null);
  const [shouldRender, setShouldRender] = React.useState(false);
  const isMounted = useRef(false);

  useEffect(() => {
    isMounted.current = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && isMounted.current) {
          setShouldRender(true);
          useGLTF.preload("./planet/scene.gltf");
        }
      },
      { threshold: 0.1 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => {
      isMounted.current = false;
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} style={{ position: "relative", width: "100%", height: "100%" }}>
      {shouldRender && (
        <>
          <LoaderOverlay />
          <Canvas
            shadows
            frameloop="demand"
            dpr={[1, 2]}
            gl={{ preserveDrawingBuffer: true }}
            camera={{ fov: 50, near: 0.1, far: 200, position: [-4, 3, 6] }}
          >
            {/* No fallback — loader overlay is plain DOM above the Canvas */}
            <Suspense fallback={null}>
              <OrbitControls
                autoRotate
                enableZoom={false}
                maxPolarAngle={Math.PI / 2}
                minPolarAngle={Math.PI / 2}
              />
              <Earth />
              <Preload all />
            </Suspense>
          </Canvas>
        </>
      )}
    </div>
  );
};

export default EarthCanvas;
