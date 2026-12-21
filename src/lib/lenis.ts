// Instancia única de Lenis (scroll suave), para que cualquier componente pueda pararlo,
// reanudarlo o desplazar la página. La crea SmoothScroll.
import type Lenis from "lenis";

let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};
export const lenis = () => instance;
