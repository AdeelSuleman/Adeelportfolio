import { Suspense, useEffect, useState, memo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import CanvasLoader from "../Loader";

const Earth = memo(() => {
  const earth = useGLTF("./planet/scene.gltf");
  return (
    <primitive
      object={earth.scene}
      scale={2.5}
      position-y={0}
      rotation-y={0}
    />
  );
});

const EarthCanvas = () => {
  const [canRender, setCanRender] = useState(false);

  // ✅ Delay canvas until browser idle (BIG win)
  useEffect(() => {
    const id = window.requestIdleCallback
      ? requestIdleCallback(() => setCanRender(true))
      : setTimeout(() => setCanRender(true), 800);

    return () =>
      window.cancelIdleCallback
        ? cancelIdleCallback(id)
        : clearTimeout(id);
  }, []);

  if (!canRender) return null; // ❌ No UI change

  return (
    <Canvas
      frameloop="demand"
      shadows
      dpr={[1, 1.5]}             // ✅ mobile friendly
      gl={{ preserveDrawingBuffer: true, powerPreference: "high-performance" }}
      camera={{
        fov: 50,
        near: 0.1,
        far: 200,
        position: [-4, 3, 6],
      }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          autoRotate
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Earth />
      </Suspense>
    </Canvas>
  );
};

export default memo(EarthCanvas);