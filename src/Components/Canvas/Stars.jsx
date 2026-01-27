import { useRef, useMemo, Suspense, memo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";

const Stars = memo((props) => {
  const ref = useRef();

  // ✅ geometry sirf ek dafa generate hogi
  const sphere = useMemo(() => {
    const positions = new Float32Array(5000);
    // ✅ Validate and ensure all values are numbers
    const generated = random.inSphere(positions, { radius: 1.2 });
    
    // ✅ Check for NaN values and replace with valid numbers
    for (let i = 0; i < generated.length; i++) {
      if (!isFinite(generated[i])) {
        generated[i] = 0;
      }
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
      <Points
        ref={ref}
        positions={sphere}
        stride={3}
        frustumCulled
        {...props}
      >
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

export default StarsCanvas;