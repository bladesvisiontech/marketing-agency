// Fondo fijo: haz diagonal desenfocado (azul → violeta de la marca, con un toque de verde).
// Es la "luz" que atraviesa todo el sitio; las secciones claras lo tapan.
export default function Beam() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute left-1/2 top-1/2 h-[42vmax] w-[180vmax] -translate-x-1/2 -translate-y-1/2 -rotate-[38deg] blur-[90px] opacity-70"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(27,79,216,0.55) 28%, rgba(91,74,140,0.75) 50%, rgba(91,74,140,0.35) 66%, rgba(151,193,33,0.10) 80%, transparent 100%)",
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(10,10,11,0.85)_100%)]" />
    </div>
  );
}
