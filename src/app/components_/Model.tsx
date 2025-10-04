"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment } from "@react-three/drei";
import { Suspense } from "react";
import * as THREE from "three";

// Монгол гэрийн 3D model
function GerModel() {
  const { scene } = useGLTF("/mumei.glb"); // public-д байрлуулна
  return <primitive object={scene} scale={1} position={[0, 0, 0]} />;
}

// Дотор байрлах дэлхий
function Earth() {
  const texture = new THREE.TextureLoader().load("/earth.jpg");
  return (
    <mesh position={[0, 0.5, 0]} scale={0.5}>
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial map={texture} bumpMap={texture} bumpScale={0.05} />
    </mesh>
  );
}

export default function MongolGerScene() {
  return (
    <div className="w-full h-[90vh] sm:h-[70vh] md:h-[90vh] bg-gray-900">
      <Canvas camera={{ position: [0, 1.2, 3], fov: 50 }}>
        {/* Дотор гэрэл */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1} />

        <Suspense fallback={null}>
          {/* Environment lighting */}
          <Environment preset="sunset" />
          {/* Монгол гэр */}
          <GerModel />
      
        </Suspense>

        {/* Mouse болон mobile touch drag */}
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
}
