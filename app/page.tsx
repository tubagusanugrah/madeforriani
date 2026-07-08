"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import AudioPlayer from "@/components/AudioPlayer";
import Scene2 from "@/components/Scene2";
import Scene3 from "@/components/Scene3";
import Scene5 from "@/components/Scene5";
import Scene7 from "@/components/Scene7";
import StarsBackground from "@/components/StarsBackground";

export default function Home() {
  const [scene, setScene] = useState(2);

  const nextScene = useCallback(() => {
    setScene((prev) => prev + 1);
  }, []);

  return (
    <main className="relative w-full h-screen overflow-hidden bg-black flex flex-col items-center justify-center">
      <StarsBackground />
      <AudioPlayer />

      <AnimatePresence mode="wait">
        {scene === 2 && <Scene2 key="scene2" onComplete={nextScene} />}
        {scene === 3 && <Scene3 key="scene3" onComplete={nextScene} />}
        {scene === 4 && <Scene5 key="scene5" onComplete={nextScene} />}
        {scene === 5 && <Scene7 key="scene7" />}
      </AnimatePresence>
    </main>
  );
}
