"use client";

// Botón que baja hasta la demo de llamadas (#demo) y empieza a reproducirla. El clic del
// visitante es el que permite al navegador sonar el audio.
import { lenis } from "@/lib/lenis";
import { T } from "@/components/site/Text";

export default function PlayDemoButton({ children, variant = "light", target = "demo" }: { children: string; variant?: "primary" | "light" | "dark"; target?: string }) {
  function go(e: React.MouseEvent<HTMLAnchorElement>) {
    const el = document.getElementById(target);
    if (!el) return;
    e.preventDefault();
    // En una sección que se expande, el contenido queda abierto tras recorrer data-expand pantallas
    const extra = Number(el.dataset.expand ?? 0) * window.innerHeight + (el.dataset.expand ? 4 : 0);
    const smooth = lenis();
    if (smooth) smooth.scrollTo(el, { offset: extra });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + extra, behavior: "smooth" });
    window.dispatchEvent(new Event("play-demo"));
  }
  return (
    <a href={`#${target}`} onClick={go} className={`btn btn-${variant}`}>
      <span className="btn-label">
        <span><T>{children}</T></span>
        <span aria-hidden="true"><T>{children}</T></span>
      </span>
    </a>
  );
}
