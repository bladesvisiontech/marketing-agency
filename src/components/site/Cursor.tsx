"use client";

// Cursor que sigue al puntero con inercia. Sobre elementos con data-cursor="Texto"
// crece y muestra el texto (ej. "Arrastra"); sobre enlaces y botones se encoge.
// Solo con mouse: en pantallas táctiles no existe.

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap } from "gsap";

export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const enabled = useSyncExternalStore(
    () => () => {},
    () => window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
    let visible = false;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!visible) {
        gsap.set(el, { x: e.clientX, y: e.clientY });
        gsap.to(el, { autoAlpha: 1, duration: 0.3 });
        visible = true;
      }
      xTo(e.clientX);
      yTo(e.clientY);
      const target = e.target as HTMLElement;
      const labelled = target.closest<HTMLElement>("[data-cursor]");
      const interactive = target.closest("a, button, [role='button'], input, textarea, select, label");
      setLabel(labelled?.dataset.cursor ?? "");
      el.dataset.state = labelled ? "label" : interactive ? "hidden" : "dot";
    };
    const leave = () => {
      gsap.to(el, { autoAlpha: 0, duration: 0.3 });
      visible = false;
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div
      ref={ref}
      data-state="dot"
      aria-hidden="true"
      className="group pointer-events-none fixed left-0 top-0 z-[90] opacity-0 invisible"
    >
      <div className="-translate-x-1/2 -translate-y-1/2 grid place-items-center rounded-full bg-light text-ink transition-[width,height,opacity] duration-500 ease-[var(--ease)] h-3 w-3 group-data-[state=label]:h-20 group-data-[state=label]:w-20 group-data-[state=hidden]:h-0 group-data-[state=hidden]:w-0 mix-blend-difference group-data-[state=label]:mix-blend-normal group-data-[state=label]:bg-light/90 group-data-[state=label]:backdrop-blur">
        <span className="t-micro opacity-0 transition-opacity duration-300 group-data-[state=label]:opacity-100">{label}</span>
      </div>
    </div>
  );
}
