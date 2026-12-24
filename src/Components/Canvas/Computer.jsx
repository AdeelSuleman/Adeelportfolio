"use client";

import { Suspense, useEffect, useState, memo, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Preload, useProgress } from "@react-three/drei";

// Kick off GLTF preload the moment this module is imported —
// by this time the browser has already started fetching the files
// via the <link rel="preload"> tags in layout.jsx, so drei's cache
// will resolve almost instantly.
useGLTF.preload("/desktop_pc/scene.gltf");

const Computer = memo(({ isMobile }) => {
  const computer = useGLTF("/desktop_pc/scene.gltf");

  return (
    <mesh>
      <hemisphereLight intensity={1.5} groundColor="black" />
      <pointLight intensity={0.8} />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={1}
        castShadow={false}
      />
      <primitive
        object={computer.scene}
        scale={isMobile ? 0.65 : 0.75}
        position={isMobile ? [0, -3.2, -2.2] : [0, -3.65, -1.5]}
        rotation={[-0.01, -0.2, -0.1]}
      />
    </mesh>
  );
});

Computer.displayName = "Computer";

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

export const ComputerCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);
  const mountedRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;
    const mediaQuery = window.matchMedia("(max-width: 500px)");
    setIsMobile(mediaQuery.matches);
    const handleChange = (e) => {
      if (mountedRef.current) setIsMobile(e.matches);
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => {
      mountedRef.current = false;
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <LoaderOverlay />
      <Canvas
        frameloop="always"
        dpr={isMobile ? [0.5, 1] : [1, 1.5]}
        camera={{ position: [20, 3, 5], fov: 25 }}
        gl={{
          preserveDrawingBuffer: false,
          powerPreference: "high-performance",
          antialias: true,
        }}
      >
        <Suspense fallback={null}>
          <OrbitControls
            enableZoom={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
          <Computer isMobile={isMobile} />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default memo(ComputerCanvas);
