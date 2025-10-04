"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Stage } from "@react-three/drei";
import { Suspense, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// 🔹 GLB загварыг load хийх компонент
function MumeiModel() {
  const gltf = useGLTF("/mumei.glb");
  const ref = useRef<any>(null);

  // Scroll-д суурилсан parallax rotation
  const { scrollYProgress } = useScroll();
  const rotationZ = useTransform(scrollYProgress, [0, 1], [0, Math.PI * 2]);

  return (
    <primitive
      ref={ref}
      object={gltf.scene}
      scale={1.2}
      position={[0, -0.5, 0]}
      rotation={[0, 0, 0]} // auto rotation байхгүй
    />
  );
}

// 🔹 Landing page component
export default function HololiveLanding() {
  // Scroll-д суурилсан background transition
  const { scrollYProgress } = useScroll();
  const bgColor = useTransform(scrollYProgress, [0, 1], ["#0f172a", "#fef3c7"]);

  return (
    <motion.div style={{ background: bgColor }} className="w-full h-screen overflow-x-hidden">
      <Canvas camera={{ position: [0, 1.5, 4] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <Suspense fallback={null}>
          <Stage environment="city" intensity={0.6}>
            <MumeiModel />
          </Stage>
        </Suspense>
        <OrbitControls enableZoom={true} /> {/* Mouse-аар эргүүлэх */}
      </Canvas>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white font-bold text-lg"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        Scroll down
      </motion.div>

      {/* Dummy sections for scroll effect */}
      <div className="h-[200vh]"></div>
    </motion.div>
  );
}

