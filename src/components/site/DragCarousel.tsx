"use client";

// Carrusel horizontal que se arrastra con el mouse (con inercia) y con el dedo en móvil.
// El cursor muestra "Arrastra" encima.

import { useEffect, useRef, type ReactNode } from "react";

export default function DragCarousel({ children, label, className = "" }: { children: ReactNode; label: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let down = false;
    let startX = 0;
    let startScroll = 0;
    let lastX = 0;
    let velocity = 0;
    let raf = 0;
    let moved = false;

    const glide = () => {
      velocity *= 0.94;
      el.scrollLeft -= velocity;
      if (Math.abs(velocity) > 0.3) raf = requestAnimationFrame(glide);
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      down = true;
      moved = false;
      startX = lastX = e.clientX;
      startScroll = el.scrollLeft;
      velocity = 0;
      cancelAnimationFrame(raf);
      el.style.scrollSnapType = "none";
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      el.scrollLeft = startScroll - dx;
      velocity = e.clientX - lastX;
      lastX = e.clientX;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      raf = requestAnimationFrame(glide);
    };
    // Si se arrastró, el clic no debe abrir el enlace de la tarjeta
    const onClick = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    el.addEventListener("click", onClick, true);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      el.removeEventListener("click", onClick, true);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-cursor={label}
      data-lenis-prevent-wheel=""
      role="region"
      aria-label={label}
      tabIndex={0}
      className={`no-scrollbar flex select-none gap-[10px] overflow-x-auto overscroll-x-contain px-[var(--gutter)] [&_img]:pointer-events-none ${className}`}
    >
      {children}
    </div>
  );
}
