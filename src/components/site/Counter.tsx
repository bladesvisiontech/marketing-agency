"use client";

// Cifra que "rueda": cada dígito es una columna 0–9 que se desplaza hasta su valor
// cuando la cifra entra en pantalla. Lo que no es dígito (%, +, /) queda fijo.
// Los datos pendientes ([X]) se muestran tal cual.

import { useEffect, useRef, useState } from "react";
import { T } from "@/components/site/Text";

export default function Counter({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (value.includes("[")) return <span className={className}><T>{value}</T></span>;

  let d = 0;
  return (
    <span ref={ref} className={`inline-flex ${className}`} aria-label={value}>
      {value.split("").map((ch, i) => {
        if (!/\d/.test(ch)) return <span key={i} aria-hidden="true">{ch}</span>;
        const n = Number(ch);
        const delay = d++ * 90;
        return (
          <span key={i} aria-hidden="true" className="relative inline-block h-[1em] overflow-hidden leading-none" style={{ width: "0.58em" }}>
            <span
              className="absolute left-0 top-0 flex flex-col transition-transform duration-[1600ms] ease-[var(--ease)]"
              style={{ transform: `translateY(${on ? -(n + 10) : 0}em)`, transitionDelay: `${delay}ms` }}
            >
              {Array.from({ length: 20 }, (_, k) => (
                <span key={k} className="block h-[1em] text-center">{k % 10}</span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
