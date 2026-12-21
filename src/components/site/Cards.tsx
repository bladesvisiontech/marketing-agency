// Tarjetas de proyecto, industria y testimonio (se usan en carruseles y rejillas).

import Link from "next/link";
import { T } from "@/components/site/Text";
import Visual, { type VisualKind } from "@/components/site/Visual";
import { ArrowUpRight } from "@/components/site/Icons";

/** Videos de los proyectos (public/work) */
export const PROJECT_MEDIA: Record<string, string> = {
  "blades-vision": "/work/bladesvision.mp4",
  "kkd-avenue": "/work/kkdavenue.mp4",
};

export function ProjectCard({
  nombre,
  linea,
  etiquetas,
  href,
  slug,
  visual = "web",
  className = "",
  cta,
}: {
  nombre: string;
  linea: string;
  etiquetas: string[];
  href?: string;
  slug?: string;
  visual?: VisualKind;
  className?: string;
  cta?: string;
}) {
  const media = slug ? PROJECT_MEDIA[slug] : undefined;
  const body = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--r-md)] bg-surface">
        {media ? (
          <video
            src={media}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease)] group-hover:scale-[1.04]"
            aria-hidden="true"
          />
        ) : (
          <Visual kind={visual} tone="dark" className="h-full w-full" />
        )}
        <ul className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {etiquetas.map((e) => (
            <li key={e} className="t-micro rounded-full bg-bg/70 px-3 py-1 text-fg backdrop-blur">
              {e}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex items-start justify-between gap-4 px-1 pt-4">
        <div>
          <h3 className="t-title text-fg"><T>{nombre}</T></h3>
          <p className="t-small mt-1 text-muted"><T>{linea}</T></p>
        </div>
        {href && (
          <span className="icon-btn shrink-0 transition-transform duration-500 ease-[var(--ease)] group-hover:rotate-45" aria-hidden="true">
            <ArrowUpRight />
          </span>
        )}
      </div>
      {cta && href && <span className="sr-only">{cta}</span>}
    </>
  );
  return href ? (
    <Link href={href} className={`group block ${className}`}>
      {body}
    </Link>
  ) : (
    // TODO: dato real — proyecto sin página todavía
    <div className={`group block ${className}`}>{body}</div>
  );
}

export function IndustryCard({ nombre, href, image, visual, tone }: { nombre: string; href: string; image?: string; visual: VisualKind; tone: "violet" | "blue" | "green" | "dark" }) {
  return (
    <Link href={href} className="group relative block aspect-[3/4] w-[72vw] shrink-0 overflow-hidden rounded-[var(--r-md)] sm:w-[300px] lg:w-[23vw]">
      <Visual kind={visual} tone={tone} src={image} alt="" className="h-full w-full transition-transform duration-[1.2s] ease-[var(--ease)] group-hover:scale-[1.04]" />
      <span className="t-small absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-bg/70 px-3 py-1.5 text-fg backdrop-blur">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        {nombre}
      </span>
    </Link>
  );
}

export function TestimonialCard({ cita, nombre, cargo, empresa }: { cita: string; nombre: string; cargo: string; empresa: string }) {
  return (
    <figure className="flex w-[80vw] shrink-0 flex-col justify-between rounded-[var(--r-md)] border border-line p-6 sm:w-[360px]">
      <blockquote className="t-body text-fg">
        <T>{cita}</T>
      </blockquote>
      <figcaption className="mt-10">
        <span className="t-small block text-fg"><T>{nombre}</T></span>
        <span className="t-micro text-muted">
          <T>{cargo}</T> · <T>{empresa}</T>
        </span>
      </figcaption>
    </figure>
  );
}
