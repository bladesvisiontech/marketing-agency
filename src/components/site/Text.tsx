// Texto del documento de copy. Los datos pendientes entre [corchetes] quedan visibles
// y marcados con .todo (TODO: dato real) para que nadie los publique sin darse cuenta.

import type { ElementType, ReactNode } from "react";

const PLACEHOLDER = /(\[[^\]]+\])/;
const IS_PLACEHOLDER = /^\[[^\]]+\]$/;

export function T({ children }: { children: string }) {
  const parts = children.split(PLACEHOLDER);
  if (parts.length === 1) return <>{children}</>;
  return (
    <>
      {parts.map((part, i) =>
        IS_PLACEHOLDER.test(part) ? (
          // TODO: dato real
          <span key={i} className="todo" title="TODO: dato real">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** Interpola {clave} en un texto de los mensajes */
export function fill(text: string, vars: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
}

/**
 * Titular que entra palabra por palabra (SmoothScroll anima .split-word > span).
 * Las palabras en `muted` (índices) se pintan en gris, como los titulares de dos tonos.
 */
export function Split({
  as: Tag = "h2",
  text,
  className,
  delay,
  mutedFrom,
  mutedUntil,
  insert,
  children,
}: {
  as?: ElementType;
  text: string;
  className?: string;
  delay?: number;
  /** Desde qué palabra el resto se pinta en gris (titulares de dos tonos) */
  mutedFrom?: number;
  /** Hasta qué palabra (sin incluirla) se pinta en gris */
  mutedUntil?: number;
  /** Elemento en línea (ej. un glifo) que se inserta después de la palabra `after` */
  insert?: { after: number; node: ReactNode };
  children?: ReactNode;
}) {
  const words = text.split(" ");
  return (
    <Tag className={className} data-split data-delay={delay} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="split-word inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-top">
            <span className={`inline-block ${(mutedFrom !== undefined && i >= mutedFrom) || (mutedUntil !== undefined && i < mutedUntil) ? "text-muted" : ""}`}>
              <T>{w}</T>
            </span>
          </span>
          {insert?.after === i && <> {insert.node}</>}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
      {children}
    </Tag>
  );
}
