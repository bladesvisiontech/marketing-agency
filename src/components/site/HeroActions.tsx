// Fila de acciones del hero: agrupa los botones principales.
import type { ReactNode } from "react";

export default function HeroActions({ children }: { children?: ReactNode; qrLabel?: string; downLabel?: string }) {
  return <div className="flex flex-wrap items-center gap-[6px]">{children}</div>;
}
