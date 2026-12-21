// Logo de Inmotion como SVG en línea (desde public/inmotion-logo.svg) para poder animarlo y teñirlo.
import { useId } from "react";

/** Símbolo: tres barras con degradado de marca + flecha verde */
export function LogoMark({ className, mono = false }: { className?: string; mono?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="3 3 40 42" className={className} aria-hidden="true">
      {!mono && (
        <defs>
        <linearGradient id={`${id}-31`} x1="3980.6" y1="5595.6" x2="3972.4" y2="5612.8" gradientTransform="translate(-6076.4528 3186.7201) rotate(27.1616) scale(1 -1)" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#1b4fd8"/><stop offset="1" stopColor="#9b27f9"/></linearGradient>
        <linearGradient id={`${id}-32`} x1="3983.2" y1="5594.8" x2="3999.5" y2="5586.6" gradientTransform="translate(-6757.0727 -1006.9851) rotate(63.1613) scale(1 -1)" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#1b4fd8"/><stop offset="1" stopColor="#9b27f9"/></linearGradient>
        <linearGradient id={`${id}-33`} x1="3979.9" y1="5595.8" x2="3994.1" y2="5609.5" gradientTransform="translate(-6753.5491 1139.9684) rotate(45.1609) scale(1 -1)" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#9b27f9"/><stop offset="1" stopColor="#1b4fd8"/></linearGradient>
        </defs>
      )}
      <rect fill={mono ? "currentColor" : `url(#${id}-31)`} x="16.2" y="4.8" width="7.5" height="20" transform="translate(-4.6 10.7) rotate(-27.2)" />
      <rect fill={mono ? "currentColor" : `url(#${id}-32)`} x="29.7" y="18.4" width="7.5" height="20" transform="translate(-7 45.4) rotate(-63.2)" />
      <rect fill={mono ? "currentColor" : `url(#${id}-33)`} x="21.5" y="12.8" width="20" height="7.5" transform="translate(-2.5 27.2) rotate(-45.2)" />
      <polygon fill={mono ? "currentColor" : "#97c121"} points="23.8 20.1 4.1 23.3 5.3 30.7 19.9 28.3 17.6 43 25 44.2 28.1 24.4 29 19.4 23.8 20.1" />
    </svg>
  );
}

/** Palabra "inmotion" en currentColor */
export function LogoWord({ className }: { className?: string }) {
  return (
    <svg viewBox="54 10 125 24.5" className={className} fill="currentColor" aria-hidden="true">
      <path d="M55.2,13.4c0-1.3,1.1-2.5,2.5-2.5s2.5,1.2,2.5,2.5-1.1,2.4-2.5,2.4-2.5-1.1-2.5-2.4ZM55.7,33.3v-15.5h4v15.5h-4Z" />
      <path d="M76.2,19c1.1,1.2,1.7,2.7,1.7,4.7v9.5h-4v-9c0-2.1-1.2-3.2-3.1-3.2s-3.4,1.3-3.4,3.8v8.4h-4v-15.5h4v1.7c1-1.5,2.5-2.2,4.6-2.2s3.1.6,4.2,1.7h0Z" />
      <path d="M104.3,23.7v9.6h-4v-9.3c0-1.9-1-2.9-2.6-2.9s-2.9,1.2-2.9,3.5v8.7h-4v-9.3c0-1.9-1-2.9-2.6-2.9s-2.9,1.2-2.9,3.5v8.7h-4v-15.5h4v1.7c.9-1.4,2.4-2.1,4.3-2.1s3.3.8,4.2,2.2c1-1.5,2.6-2.2,4.6-2.2,3.6,0,5.9,2.5,5.9,6.4h0Z" />
      <path d="M115.1,33.7c-2.3,0-4.2-.8-5.8-2.4-1.6-1.6-2.4-3.5-2.4-5.8s.8-4.2,2.4-5.8c1.6-1.6,3.5-2.4,5.8-2.4s4.2.8,5.8,2.4c1.6,1.6,2.4,3.5,2.4,5.8s-.8,4.2-2.4,5.8-3.5,2.4-5.8,2.4ZM115.1,29.8c1.2,0,2.2-.4,3-1.2.8-.8,1.2-1.8,1.2-3.1s-.4-2.3-1.2-3.1-1.8-1.2-3-1.2-2.2.4-3,1.2c-.8.8-1.2,1.8-1.2,3.1s.4,2.3,1.2,3.1c.8.8,1.8,1.2,3,1.2Z" />
      <path d="M134.7,21.6h-3.5v6.5c0,1.7,1.2,1.7,3.5,1.6v3.6c-5.5.6-7.5-1-7.5-5.2v-6.5h-2.7v-3.8h2.7v-3.1l4-1.2v4.3h3.5v3.8h0Z" />
      <path d="M137.1,13.4c0-1.3,1.1-2.5,2.5-2.5s2.5,1.2,2.5,2.5-1.1,2.4-2.5,2.4-2.5-1.1-2.5-2.4ZM137.6,33.3v-15.5h4v15.5h-4Z" />
      <path d="M152.6,33.7c-2.3,0-4.2-.8-5.8-2.4-1.6-1.6-2.4-3.5-2.4-5.8s.8-4.2,2.4-5.8c1.6-1.6,3.5-2.4,5.8-2.4s4.2.8,5.8,2.4c1.6,1.6,2.4,3.5,2.4,5.8s-.8,4.2-2.4,5.8-3.5,2.4-5.8,2.4ZM152.6,29.8c1.2,0,2.2-.4,3-1.2.8-.8,1.2-1.8,1.2-3.1s-.4-2.3-1.2-3.1-1.8-1.2-3-1.2-2.2.4-3,1.2c-.8.8-1.2,1.8-1.2,3.1s.4,2.3,1.2,3.1c.8.8,1.8,1.2,3,1.2Z" />
      <path d="M176.5,19c1.1,1.2,1.7,2.7,1.7,4.7v9.5h-4v-9c0-2.1-1.2-3.2-3.1-3.2s-3.4,1.3-3.4,3.8v8.4h-4v-15.5h4v1.7c1-1.5,2.5-2.2,4.6-2.2s3.1.6,4.2,1.7h0Z" />
    </svg>
  );
}

export default function Logo({ className, label = "Inmotion" }: { className?: string; label?: string }) {
  return (
    <span className={`inline-flex items-center gap-[0.35em] ${className ?? ""}`} role="img" aria-label={label}>
      <LogoMark className="h-[1.25em] w-auto" />
      <LogoWord className="h-[0.78em] w-auto" />
    </span>
  );
}
