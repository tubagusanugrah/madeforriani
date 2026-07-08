"use client";

import { useRef, useState } from "react";
import { config } from "@/config/config";
import { Volume2, VolumeX, Play } from "lucide-react";

type State = "idle" | "playing" | "muted";

export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [state, setState] = useState<State>("idle");

  const handleClick = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (state === "idle") {
      // First click: start music
      audio.muted = false;
      audio.play().then(() => {
        setState("playing");
      }).catch(() => {
        setState("playing"); // optimistic
      });
    } else if (state === "playing") {
      audio.muted = true;
      setState("muted");
    } else {
      audio.muted = false;
      setState("playing");
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={config.musicFile}
        loop
        preload="auto"
        muted
        style={{ display: "none" }}
      />
      <button
        onClick={handleClick}
        className="fixed bottom-6 right-6 z-50 p-3 rounded-full glass-pink text-white hover:scale-110 transition-transform"
        aria-label={state === "idle" ? "Play Music" : state === "playing" ? "Mute" : "Unmute"}
        title={state === "idle" ? "Tap to play music" : state === "playing" ? "Mute" : "Unmute"}
      >
        {state === "idle" && <Play size={20} />}
        {state === "playing" && <Volume2 size={20} />}
        {state === "muted" && <VolumeX size={20} />}
      </button>
    </>
  );
}
