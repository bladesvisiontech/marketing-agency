"use client";

// Botón que reproduce los primeros 15 s de una llamada (tarjetas del índice de industrias).
// Solo suena uno a la vez en toda la página.

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "@/components/site/Icons";

const CLIP = 15;

export default function MiniPlayer({ src, label, pauseLabel }: { src: string; label: string; pauseLabel: string }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);

  useEffect(() => {
    const stopOthers = (e: Event) => {
      if ((e as CustomEvent).detail !== src) ref.current?.pause();
    };
    window.addEventListener("mini-player", stopOthers);
    return () => window.removeEventListener("mini-player", stopOthers);
  }, [src]);

  const toggle = () => {
    const a = ref.current;
    if (!a) return;
    if (a.paused) {
      if (a.currentTime >= CLIP) a.currentTime = 0;
      window.dispatchEvent(new CustomEvent("mini-player", { detail: src }));
      a.play();
    } else a.pause();
  };

  return (
    <div className="flex items-center gap-3">
      <button type="button" onClick={toggle} aria-label={playing ? pauseLabel : label} className="grid h-11 w-11 place-items-center rounded-full bg-accent text-accent-ink transition-transform duration-300 hover:scale-105">
        {playing ? <Pause /> : <Play className="translate-x-[1px]" />}
      </button>
      <span className="relative h-[3px] w-24 overflow-hidden rounded-full bg-bg" aria-hidden="true">
        <span className="absolute inset-y-0 left-0 bg-accent" style={{ width: `${Math.min(t / CLIP, 1) * 100}%` }} />
      </span>
      <audio
        ref={ref}
        src={src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => {
          const ct = e.currentTarget.currentTime;
          setT(ct);
          if (ct >= CLIP) e.currentTarget.pause();
        }}
      />
    </div>
  );
}
