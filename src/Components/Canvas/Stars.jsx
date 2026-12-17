"use client";

import { useRef, useMemo, Suspense, memo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";

const Stars = memo((props) => {
  const ref = useRef();

  const sphere = useMemo(() => {
    // Array size must be divisible by 3 (x, y, z per point)
    const positions = new Float32Array(5001);
    const generated = random.inSphere(positions, { radius: 1.2 });
    // Replace any NaN or Infinity values to prevent Three.js bounding sphere NaN error
    for (let i = 0; i < generated.length; i++) {
      if (!isFinite(generated[i]) || isNaN(generated[i])) generated[i] = 0;
    }
    return generated;
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
        <PointMaterial
          transparent
          color="#f272c8"
          size={0.002}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  );
});

Stars.displayName = "Stars";

const StarsCanvas = memo(() => {
  return (
    <div className="w-full h-auto absolute inset-0 z-[-1]">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Suspense fallback={null}>
          <Stars />
        </Suspense>
        <Preload all />
      </Canvas>
    </div>
  );
});

StarsCanvas.displayName = "StarsCanvas";

export default StarsCanvas;
