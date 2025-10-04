"use client";

import { useRef } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

export default function Parallax3D() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-150, 150], [15, -15]);
  const rotateY = useTransform(x, [-150, 150], [-15, 15]);

  function handleMouse(e: React.MouseEvent) {
    const rect = ref.current!.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    x.set(offsetX);
    y.set(offsetY);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <div className="h-[60vh] flex items-center justify-center bg-gradient-to-r from-purple-500 to-indigo-600 dark:from-indigo-800 dark:to-purple-800">
      <div
        className="relative"
        style={{
          perspective: "1000px", // 👈 3D гүн нэмнэ
        }}
      >
        <motion.div
          ref={ref}
          onMouseMove={handleMouse}
          onMouseLeave={handleLeave}
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d", // 👈 Заавал хэрэгтэй
          }}
          className="w-72 h-72 bg-white dark:bg-gray-900 rounded-3xl shadow-2xl flex items-center justify-center text-4xl font-bold select-none cursor-move transition-transform duration-300"
        >
          🌐 3D Magic
          {/* Гүн мэдрэмжийг нэмэхэд дотор нь жижиг div-үүд оруулж болно */}
          <div
            style={{
              transform: "translateZ(50px)",
            }}
            className="absolute top-6 left-6 bg-indigo-500 text-white px-3 py-1 rounded-full shadow-lg text-sm"
          >
            Hover me 😎
          </div>
        </motion.div>
      </div>
    </div>
  );
}

