import { OrbitControls, useTexture } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { memo, useMemo, useRef } from "react";
import * as THREE from "three";

const Cylinder = memo(function Cylinder() {
  const texture = useTexture("./ShowCase3.png");
  const meshRef = useRef();
  const targetRotation = useRef(0);
  const { viewport } = useThree();

  // 🔥 stable scale (no recalculation every frame)
  const scale = useMemo(() => {
    const s = viewport.width / 2.3;
    return [s, s, s];
  }, [viewport.width]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    targetRotation.current += delta * 0.15;

    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      targetRotation.current,
      0.05
    );
  });

  return (
    <mesh ref={meshRef} scale={scale}>
      <cylinderGeometry args={[1, 1, 1, 80, 1, true]} />
      <meshStandardMaterial
        map={texture}
        transparent
        side={THREE.DoubleSide}
      />
    </mesh>
  );
});

const ProjectCylinder = () => {
  return (
    <Canvas
      flat
      camera={{ fov: 15 }}
      dpr={[1, 1.5]}     // 🔥 mobile GPU friendly
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 2}
        maxPolarAngle={Math.PI / 2}
      />

      <ambientLight intensity={1} />
      <Cylinder />

      <EffectComposer>
        <Bloom
          mipmapBlur
          intensity={7}
          luminanceThreshold={1}
          luminanceSmoothing={2}
        />
      </EffectComposer>
    </Canvas>
  );
};

export default memo(ProjectCylinder);