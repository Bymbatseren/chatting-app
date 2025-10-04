"use client";

import Hero from "./components_/Hero";
import FeatureSection from "./components_/FeatureSection";
import Parallax3D from "./components_/Parallax3D";
import DarkModeToggle from "./components_/DarkModeToggle";
import Globe3D from "./components_/Globe3D";
import MongolGerScene from "./components_/Model";

export default function Home() {
  return (
    <main className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white min-h-screen transition-colors duration-300">
      <DarkModeToggle />
      <Hero />
      {/* <Parallax3D /> */}
      <Globe3D />
      {/* <MongolGerScene/> */}
      <FeatureSection />
    </main>
  );
}
