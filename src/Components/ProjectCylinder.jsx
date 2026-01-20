import { OrbitControls, useTexture } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer, ToneMapping } from "@react-three/postprocessing";
import { useRef, useMemo, memo } from "react";
import * as THREE from "three";

const Cylinder = memo(() => {
  const tex = useTexture("./ShowCase3.png");
  const cyl = useRef();
  const targetRotation = useRef(0);
  const { viewport } = useThree();

  const scale = useMemo(() => {
    const s = viewport.width / 2.3;
    return [s, s, s];
  }, [viewport.width]);

  useFrame((_, delta) => {
    if (!cyl.current) return;

    targetRotation.current += delta * 0.15;

    cyl.current.rotation.y = THREE.MathUtils.lerp(
      cyl.current.rotation.y,
      targetRotation.current,
      0.05
    );
  });

  return (
    <group>
      <mesh ref={cyl} scale={scale}>
        <cylinderGeometry args={[1, 1, 1, 80, 80, true]} />
        <meshStandardMaterial
          map={tex}
          transparent
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
});

const ProjectCylinder = () => {
  return (
    <Canvas flat camera={{ fov: 15 }}>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 2}
        maxPolarAngle={Math.PI / 2}
      />

      <ambientLight />
      <Cylinder />

      <EffectComposer>
        <Bloom 
          mipmapBlur
          intensity={7.0} 
          luminanceThreshold={1} 
          luminanceSmoothing={2} 

          />
        <ToneMapping adaptive />
      </EffectComposer>
    </Canvas>
  );
};

export default ProjectCylinder;