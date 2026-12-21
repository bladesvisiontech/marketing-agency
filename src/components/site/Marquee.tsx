// Texto gigante que corre en bucle, separado por el ícono de Inmotion.
import { LogoMark } from "@/components/site/Logo";

export default function Marquee({ text, className = "", duration = 28 }: { text: string; className?: string; duration?: number }) {
  const items = Array.from({ length: 4 });
  return (
    <div className={`overflow-hidden ${className}`} aria-label={text} role="img">
      <div className="marquee-track" style={{ ["--marquee-dur" as string]: `${duration}s` }} aria-hidden="true">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center">
            {items.map((_, i) => (
              <span key={i} className="flex items-center whitespace-nowrap">
                <span className="px-[0.18em]">{text}</span>
                <LogoMark className="h-[0.66em] w-[0.66em]" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
