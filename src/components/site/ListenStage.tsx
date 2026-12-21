"use client";

// Miniatura de la sección "Escúchalo": el orbe de voz en movimiento vive dentro del rectángulo
// del titular y crece con el scroll (usa --p de ExpandMedia) hasta abrir el reproductor.

import { SimulatedVoiceOrb } from "@/components/ui/voice-orb-demo";

export function ListenThumb() {
  return (
    <div
      className="relative h-full w-full overflow-hidden [container-type:size]"
      style={{ background: "radial-gradient(circle at 50% 50%, #3a2a7a 0%, #1b1450 45%, #0a0a14 100%)" }}
    >
      {/* Centrado con left/top + margen negativo (sin transform, que se usa para escalar) */}
      <div
        className="absolute left-1/2 top-1/2 aspect-square w-[min(92cqw,92cqh)] -ml-[min(46cqw,46cqh)] -mt-[min(46cqw,46cqh)]"
        style={{ transform: "scale(calc(1 - var(--p, 0) * 0.35))" }}
      >
        <span className="listen-ring absolute inset-[14%] rounded-full border border-white/25" />
        <span className="listen-ring absolute inset-[14%] rounded-full border border-white/15 [animation-delay:1s]" />
        <span className="listen-ring absolute inset-[14%] rounded-full border border-white/10 [animation-delay:2s]" />
        <SimulatedVoiceOrb className="absolute inset-0" />
      </div>
    </div>
  );
}
