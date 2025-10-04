"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  { title: "Smooth Scroll", desc: "Sections fade in as you scroll ✨" },
  { title: "Dark Mode", desc: "Toggle between light & dark 🌗" },
  { title: "3D Parallax", desc: "Move your mouse to see 3D magic 🌈" },
];

export default function FeatureSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="features" className="py-24 ">
      <div ref={ref} className="max-w-5xl mx-auto px-4 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-4xl font-bold mb-12"
        >
          ✨ Awesome Features
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.2 }}
              className="bg-gray-900 p-8 rounded-2xl shadow-lg hover:scale-105 transition-transform"
            >
              <h3 className="text-2xl font-semibold mb-3">{f.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
