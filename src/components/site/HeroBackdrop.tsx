// Fondo del hero: "horizonte de voz". Un planeta oscuro con el borde iluminado en los
// colores de la marca (el borde gira despacio), una atmósfera que respira, un ecualizador
// de voz que sale del horizonte un haz de luz sobre la tarjeta y grano fino. Solo CSS.

const BARS = 56;
const bar = (i: number) => {
  const x = (i - (BARS - 1) / 2) / (BARS / 2); // -1..1
  const bell = Math.exp(-x * x * 2.2);
  const jitter = 0.55 + 0.45 * Math.abs(Math.sin(i * 12.9898) * 43758.5453 % 1);
  return { h: Math.round(18 + 150 * bell * jitter), dur: (0.9 + ((i * 37) % 9) / 10).toFixed(2), delay: (-((i * 53) % 17) / 10).toFixed(2) };
};

export default function HeroBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Cielo */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_100%,#141033_0%,#0a0a0b_60%)]" />

      {/* Atmósfera sobre el horizonte */}
      <div className="hz-atmo absolute left-1/2 top-[30%] h-[20%] w-[160%] -translate-x-1/2 md:left-[36%] md:top-[60%] md:h-[30%] md:w-[90%]" />

      {/* Ecualizador de voz que nace del horizonte */}
      <div className="absolute bottom-[14%] left-[40%] hidden h-[150px] w-[400px] -translate-x-1/2 items-end justify-center gap-[5px] [mask-image:linear-gradient(90deg,transparent,#000_30%,#000_70%,transparent)] md:flex">
        {Array.from({ length: BARS }, (_, i) => {
          const b = bar(i);
          return (
            <span
              key={i}
              className="hz-bar w-[3px] shrink-0 rounded-full md:w-[4px]"
              style={{ height: b.h, animationDuration: `${b.dur}s`, animationDelay: `${b.delay}s` }}
            />
          );
        })}
      </div>

      {/* Planeta: borde de luz que gira + disco oscuro */}
      <div className="absolute left-1/2 top-[48%] aspect-square w-[300vw] -translate-x-1/2 md:left-[36%] md:top-[86%] md:w-[150vw]">
        <div className="hz-glow absolute inset-0 rounded-full" />
        <div className="hz-rim absolute inset-0 rounded-full" />
        <div className="absolute inset-[2px] rounded-full bg-[radial-gradient(60%_40%_at_50%_0%,#151230_0%,#0a0a0b_70%)]" />
      </div>

      {/* Grano */}
      <div className="hz-grain absolute inset-0" />
    </div>
  );
}
