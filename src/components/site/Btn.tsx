// Botón píldora con la etiqueta que rueda hacia arriba al pasar el mouse.
import Link from "next/link";
import type { ReactNode } from "react";
import { T } from "@/components/site/Text";

type Variant = "primary" | "light" | "dark" | "ghost";

export default function Btn({
  href,
  children,
  variant = "primary",
  className = "",
  icon,
  external,
}: {
  href: string;
  children: string;
  variant?: Variant;
  className?: string;
  icon?: ReactNode;
  external?: boolean;
}) {
  const label = (
    <>
      <span className="btn-label">
        <span>
          <T>{children}</T>
        </span>
        <span aria-hidden="true">
          <T>{children}</T>
        </span>
      </span>
      {icon}
    </>
  );
  const cls = `btn btn-${variant} ${className}`;
  const isExternal = external ?? /^(https?:|tel:|mailto:|\[)/.test(href);
  if (isExternal) {
    const blank = href.startsWith("http");
    return (
      <a href={href} className={cls} {...(blank ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {label}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {label}
    </Link>
  );
}
