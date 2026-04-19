"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, useGLTF } from "@react-three/drei";
import { Suspense } from "react";

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
}

export default function ModelPreview({ modelUrl }: { modelUrl: string }) {
  return (
    <Canvas shadows camera={{ position: [0, 0, 4], fov: 45 }}>
      <Suspense fallback={null}>
        <Stage environment="city" intensity={0.5}>
          <Model url={modelUrl} />
        </Stage>
      </Suspense>
      <OrbitControls autoRotate autoRotateSpeed={2} makeDefault />
    </Canvas>
  );
}