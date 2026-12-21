"use client";

// Pantalla de carga: contador que rueda de 0 a 100, tarjetas que se suceden al centro
// y la frase de carga. Solo en la primera visita de la sesión.

import { lenis } from "@/lib/lenis";
import { useEffect, useState } from "react";
import Logo, { LogoMark } from "@/components/site/Logo";

const DIGITS = "0123456789";

function Digit({ value }: { value: number }) {
  return (
    <span className="relative inline-block h-[1em] w-[0.6em] overflow-hidden align-top">
      <span
        className="absolute left-0 top-0 flex flex-col transition-transform duration-500 ease-[var(--ease)]"
        style={{ transform: `translateY(${-value}em)` }}
      >
        {DIGITS.split("").map((d) => (
          <span key={d} className="h-[1em] leading-none">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

export default function Loader({ text }: { text: string }) {
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("im-loaded") === "1";
      sessionStorage.setItem("im-loaded", "1");
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      const t = setTimeout(() => setShow(false), 0);
      return () => clearTimeout(t);
    }
    lenis()?.stop();
    const steps = [8, 19, 32, 45, 54, 67, 74, 86, 93, 100];
    const timers = steps.map((v, i) => setTimeout(() => setCount(v), 160 + i * 190));
    timers.push(setTimeout(() => setLeaving(true), 160 + steps.length * 190 + 250));
    timers.push(
      setTimeout(() => {
        setShow(false);
        lenis()?.start();
      }, 160 + steps.length * 190 + 1150),
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  if (!show) return null;
  const digits = String(count).padStart(2, "0").split("").map(Number);

  return (
    <div
      className={`loader fixed inset-0 z-[100] bg-bg transition-[clip-path] duration-[900ms] ease-[var(--ease)] ${leaving ? "[clip-path:inset(0_0_100%_0)]" : "[clip-path:inset(0_0_0_0)]"}`}
      aria-hidden="true"
    >
      <div className="absolute left-[var(--gutter)] top-[var(--gutter)] t-mega leading-none text-fg">
        {digits.map((d, i) => (
          <Digit key={i} value={d} />
        ))}
      </div>
      <Logo className="absolute right-[var(--gutter)] top-[calc(var(--gutter)+6px)] text-[20px] text-fg-strong" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative h-24 w-24 overflow-hidden rounded-[var(--r-md)] bg-surface">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="absolute inset-0 grid place-items-center transition-[transform,opacity] duration-700 ease-[var(--ease)]"
              style={{
                transform: `translateY(${(i - Math.min(2, Math.floor(count / 34))) * 100}%) rotate(${(i - 1) * 6}deg)`,
              }}
            >
              <LogoMark className="h-12 w-12" />
            </div>
          ))}
        </div>
      </div>
      <p className="absolute bottom-[var(--gutter)] left-[var(--gutter)] t-sub max-w-[14ch] text-fg">{text}</p>
    </div>
  );
}
