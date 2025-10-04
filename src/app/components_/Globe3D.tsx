"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { Suspense } from "react";
import * as THREE from "three";

function Earth() {
  return (
    <mesh>
      <sphereGeometry args={[2, 64, 64]} />
      <meshStandardMaterial
        map={new THREE.TextureLoader().load("/earth.jpg")}
        bumpMap={new THREE.TextureLoader().load("/earth.jpg")}
        bumpScale={0.05}
      />
    </mesh>
  );
}

export default function Globe3D() {
  return (
    <div className="w-full h-[80vh] bg-gradient-to-b from-gray-900 to-black">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 3, 5]} intensity={1} />
        <Stars radius={100} depth={50} count={5000} factor={4} fade />
        <Suspense fallback={null}>
         <Earth/>
        </Suspense>
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}
