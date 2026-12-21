// Maquetas de interfaz hechas en código: ocupan el lugar de las capturas de producto de la
// referencia. Son decorativas (aria-hidden) y casi sin texto: barras, cifras y formas.
// Cuando haya fotos generadas, <Visual src="..."> muestra la imagen en su lugar.

import Image from "next/image";
import { LogoMark } from "@/components/site/Logo";

export type VisualKind = "call" | "crm" | "dashboard" | "flow" | "app" | "web" | "roadmap" | "chat" | "calendar" | "code";

const Bar = ({ w, className = "" }: { w: string; className?: string }) => (
  <span className={`block h-[6px] rounded-full bg-fg/15 ${className}`} style={{ width: w }} />
);

function Glass({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-[18px] border border-white/[0.06] bg-[#121418]/80 p-3 backdrop-blur ${className}`}>{children}</div>;
}

function Wave({ bars = 28, className = "" }: { bars?: number; className?: string }) {
  return (
    <div className={`flex h-10 items-center gap-[3px] ${className}`}>
      {Array.from({ length: bars }, (_, i) => {
        // Redondeado: los decimales de Math.sin difieren entre servidor y navegador
        const h = Math.round(20 + Math.abs(Math.sin(i * 1.7) * 70) + (i % 3) * 6);
        return <span key={i} className="w-[3px] rounded-full bg-accent/80" style={{ height: `${Math.min(h, 100)}%`, opacity: Math.round((0.35 + (Math.min(h, 100) / 100) * 0.65) * 100) / 100 }} />;
      })}
    </div>
  );
}

function Mock({ kind }: { kind: VisualKind }) {
  switch (kind) {
    case "call":
      return (
        <div className="flex h-full flex-col justify-between gap-3">
          <Glass className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-bg"><LogoMark className="h-5 w-5" /></span>
            <div className="flex-1 space-y-2"><Bar w="55%" /><Bar w="30%" className="bg-fg/10" /></div>
            <span className="t-micro rounded-full bg-accent/15 px-2 py-0.5 text-accent">● 01:24</span>
          </Glass>
          <Glass><Wave bars={40} /></Glass>
          <div className="space-y-2">
            <Glass className="mr-10 space-y-2"><Bar w="90%" /><Bar w="60%" /></Glass>
            <Glass className="ml-10 space-y-2 bg-light/90"><Bar w="80%" className="bg-ink/25" /><Bar w="45%" className="bg-ink/20" /></Glass>
            <Glass className="mr-16 space-y-2"><Bar w="70%" /></Glass>
          </div>
        </div>
      );
    case "crm":
      return (
        <div className="flex h-full flex-col gap-2">
          <div className="flex gap-2">{["40%", "30%", "30%"].map((w, i) => <Glass key={i} className="flex-1 space-y-2" ><Bar w="50%" className="bg-fg/10" /><span className="t-title block text-fg">{[128, 46, 92][i]}</span></Glass>)}</div>
          {Array.from({ length: 5 }, (_, i) => (
            <Glass key={i} className="flex items-center gap-3 py-2.5">
              <span className="h-7 w-7 rounded-full" style={{ background: ["#1b4fd8", "#97c121", "#5b4a8c", "#ceced7", "#1b4fd8"][i] }} />
              <div className="flex-1 space-y-1.5"><Bar w={`${60 - i * 6}%`} /><Bar w="35%" className="bg-fg/10" /></div>
              <span className={`h-2 w-2 rounded-full ${i % 2 ? "bg-accent" : "bg-fg/30"}`} />
            </Glass>
          ))}
        </div>
      );
    case "dashboard":
      return (
        <div className="grid h-full grid-cols-2 gap-2">
          <Glass className="col-span-2 flex items-end justify-between">
            <div><span className="t-h3 block leading-none text-fg">7<span className="t-title align-top text-muted">35</span></span><Bar w="60px" className="mt-2 bg-fg/10" /></div>
            <span className="t-small rounded-full bg-accent px-2 py-0.5 text-accent-ink">+15%</span>
          </Glass>
          <Glass className="col-span-2 flex h-28 items-end gap-1.5">
            {[40, 65, 50, 80, 55, 90, 70, 100, 75, 85].map((h, i) => <span key={i} className={`flex-1 rounded-t-md ${i === 7 ? "bg-accent" : "bg-fg/20"}`} style={{ height: `${h}%` }} />)}
          </Glass>
          {[0, 1].map((i) => <Glass key={i} className="space-y-2"><Bar w="50%" className="bg-fg/10" /><span className="t-title block text-fg">{["24/7", "62%"][i]}</span></Glass>)}
        </div>
      );
    case "flow":
      return (
        <div className="relative h-full">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 300 300" preserveAspectRatio="none" aria-hidden="true">
            <path d="M75 60 C 150 60, 150 150, 225 150 M75 240 C 150 240, 150 150, 225 150 M75 150 L225 150" stroke="rgba(151,193,33,0.6)" strokeWidth="1.2" fill="none" strokeDasharray="4 4" />
          </svg>
          {["10%", "40%", "70%"].map((top, i) => (
            <Glass key={i} className="absolute left-[6%] w-[38%] space-y-2" >
              <span className="block h-6 w-6 rounded-lg" style={{ background: ["#1b4fd8", "#5b4a8c", "#ceced7"][i] }} />
              <Bar w="70%" />
            </Glass>
          )).map((el, i) => <div key={i} className="absolute inset-x-0" style={{ top: ["10%", "40%", "70%"][i] }}>{el}</div>)}
          <Glass className="absolute right-[6%] top-[40%] w-[38%] space-y-2 border-accent/40"><span className="grid h-6 w-6 place-items-center rounded-lg bg-accent"><LogoMark mono className="h-3.5 w-3.5 text-ink" /></span><Bar w="80%" /><Bar w="50%" className="bg-fg/10" /></Glass>
        </div>
      );
    case "app":
      return (
        <div className="mx-auto flex h-full w-[62%] flex-col rounded-[34px] border border-white/10 bg-[#0d0f12] p-3 shadow-2xl">
          <span className="mx-auto mb-3 h-5 w-20 rounded-full bg-black" />
          <span className="t-h3 px-2 leading-none text-fg">59<span className="t-title align-top text-muted">52</span></span>
          <div className="mt-4 flex-1 space-y-2">
            {[0, 1, 2].map((i) => <Glass key={i} className="space-y-2"><Bar w={`${70 - i * 12}%`} /><div className="flex gap-1.5"><span className="h-4 w-10 rounded-full bg-fg/10" /><span className={`h-4 w-12 rounded-full ${i === 0 ? "bg-accent/70" : "bg-fg/10"}`} /></div></Glass>)}
          </div>
          <span className="mx-auto mt-3 h-1 w-24 rounded-full bg-fg/30" />
        </div>
      );
    case "web":
      return (
        <div className="flex h-full flex-col overflow-hidden rounded-[18px] border border-white/10 bg-[#0d0f12]">
          <div className="flex items-center gap-1.5 border-b border-white/5 px-3 py-2.5">{[0, 1, 2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full bg-fg/20" />)}<span className="ml-3 h-4 flex-1 rounded-full bg-fg/10" /></div>
          <div className="flex-1 space-y-3 p-4">
            <span className="block h-7 w-3/4 rounded-md bg-fg/25" /><span className="block h-7 w-1/2 rounded-md bg-fg/25" />
            <div className="flex gap-2 pt-1"><span className="h-6 w-20 rounded-full bg-accent" /><span className="h-6 w-16 rounded-full bg-fg/15" /></div>
            <div className="grid grid-cols-3 gap-2 pt-3">{[0, 1, 2].map((i) => <span key={i} className="aspect-[4/5] rounded-xl" style={{ background: ["linear-gradient(160deg,#1b4fd8,#5b4a8c)", "#17191d", "linear-gradient(160deg,#5b4a8c,#0a0a0b)"][i] }} />)}</div>
          </div>
        </div>
      );
    case "roadmap":
      return (
        <div className="flex h-full flex-col justify-center gap-3">
          {[[0, 45], [20, 40], [45, 35], [65, 30], [80, 20]].map(([l, w], i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="t-micro w-5 text-muted">0{i + 1}</span>
              <div className="relative h-9 flex-1 rounded-full bg-fg/[0.06]"><span className={`absolute top-0 h-full rounded-full ${i === 2 ? "bg-accent" : "bg-fg/25"}`} style={{ left: `${l}%`, width: `${w}%` }} /></div>
            </div>
          ))}
        </div>
      );
    case "chat":
      return (
        <div className="flex h-full flex-col justify-end gap-2">
          <Glass className="mr-12 space-y-2"><Bar w="85%" /><Bar w="50%" /></Glass>
          <Glass className="ml-12 space-y-2 bg-accent/90"><Bar w="70%" className="bg-ink/30" /></Glass>
          <Glass className="mr-12 space-y-2"><Bar w="90%" /><Bar w="65%" /><Bar w="40%" /></Glass>
          <Glass className="flex items-center gap-2"><span className="h-7 flex-1 rounded-full bg-fg/10" /><span className="h-7 w-7 rounded-full bg-light" /></Glass>
        </div>
      );
    case "calendar":
      return (
        <Glass className="grid h-full grid-cols-7 gap-1.5 p-4">
          {Array.from({ length: 35 }, (_, i) => (
            <span key={i} className={`aspect-square rounded-lg ${[9, 10, 16, 17, 18, 24].includes(i) ? "bg-accent/80" : [3, 12, 22, 29].includes(i) ? "bg-[#5b4a8c]" : "bg-fg/[0.06]"}`} />
          ))}
        </Glass>
      );
    case "code":
      return (
        <Glass className="h-full space-y-2.5 p-5 font-mono">
          {[[10, 40], [18, 55], [18, 30], [26, 45], [18, 60], [10, 20], [10, 50], [18, 35]].map(([ml, w], i) => (
            <span key={i} className="flex gap-2" style={{ marginLeft: ml }}><span className={`h-[7px] rounded-full ${i % 3 === 0 ? "bg-accent/70" : i % 3 === 1 ? "bg-[#5b4a8c]" : "bg-fg/20"}`} style={{ width: `${w}%` }} /></span>
          ))}
        </Glass>
      );
  }
}

export default function Visual({
  kind = "dashboard",
  src,
  alt = "",
  className = "",
  tone = "violet",
  priority,
}: {
  kind?: VisualKind;
  src?: string;
  alt?: string;
  className?: string;
  /** Color de fondo de la tarjeta (las de la referencia son violeta saturado) */
  tone?: "violet" | "blue" | "green" | "dark";
  priority?: boolean;
}) {
  const bg = {
    violet: "linear-gradient(140deg,#3a2a7a 0%,#7c4ddb 55%,#9b7bf0 100%)",
    blue: "linear-gradient(140deg,#0e1f4f 0%,#1b4fd8 60%,#4c7cf0 100%)",
    green: "linear-gradient(140deg,#1a2a08 0%,#4b6a12 55%,#97c121 100%)",
    dark: "linear-gradient(160deg,#17191d 0%,#0a0a0b 100%)",
  }[tone];

  return (
    <div className={`relative overflow-hidden rounded-[var(--r-lg)] ${className}`} style={{ background: bg }}>
      {src ? (
        <Image src={src} alt={alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" priority={priority} />
      ) : (
        <div className="absolute inset-0 p-[7%]" aria-hidden="true">
          <Mock kind={kind} />
        </div>
      )}
    </div>
  );
}
