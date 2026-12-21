"use client";

// Scroll suave (Lenis) sincronizado con GSAP ScrollTrigger, y las animaciones de entrada
// declarativas del sitio: [data-reveal], [data-split] y .rule. Ver DESIGN.md → Movimiento.

import { lenis as getLenis, setLenis } from "@/lib/lenis";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const EASE = "power4.out";

function animateIn(root: ParentNode) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  root.querySelectorAll<HTMLElement>("[data-split]:not([data-done])").forEach((el) => {
    el.dataset.done = "1";
    const words = el.querySelectorAll<HTMLElement>(".split-word > span");
    if (reduce) return;
    gsap.fromTo(
      words,
      { yPercent: 110 },
      {
        yPercent: 0,
        duration: 1.1,
        ease: EASE,
        stagger: 0.035,
        delay: Number(el.dataset.delay ?? 0),
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      },
    );
  });

  root.querySelectorAll<HTMLElement>("[data-reveal]:not([data-done])").forEach((el) => {
    el.dataset.done = "1";
    if (reduce) {
      el.style.opacity = "1";
      return;
    }
    gsap.fromTo(
      el,
      { opacity: 0, y: Number(el.dataset.reveal || 24) },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: EASE,
        delay: Number(el.dataset.delay ?? 0),
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
      },
    );
  });

  // Medios grandes que se acercan mientras cruzan la pantalla
  root.querySelectorAll<HTMLElement>("[data-zoom]:not([data-done])").forEach((el) => {
    el.dataset.done = "1";
    if (reduce) return;
    gsap.fromTo(el, { scale: 0.86, borderRadius: 44 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "center center", scrub: true } });
  });

  root.querySelectorAll<HTMLElement>(".rule:not([data-done])").forEach((el) => {
    el.dataset.done = "1";
    ScrollTrigger.create({ trigger: el, start: "top 95%", once: true, onEnter: () => el.classList.add("in") });
  });
}

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add("js");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: !reduce, easing: (t) => 1 - Math.pow(1 - t, 4) });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Enlaces a anclas de la misma página: scroll suave con Lenis
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href*='#']");
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href);
      if (url.pathname !== window.location.pathname || !url.hash) return;
      const target = document.querySelector(url.hash);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -24 });
      history.replaceState(null, "", url.hash);
    };
    document.addEventListener("click", onClick);
    // Las fuentes cambian las alturas: recalcular los disparadores cuando terminen de cargar
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // Cada página nueva: arriba (o al ancla) y animaciones de entrada
  useEffect(() => {
    const hash = window.location.hash;
    const target = hash ? document.querySelector(hash) : null;
    if (target) getLenis()?.scrollTo(target as HTMLElement, { immediate: true, offset: -24 });
    else getLenis()?.scrollTo(0, { immediate: true });
    const id = requestAnimationFrame(() => {
      animateIn(document);
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
