"use client";
import { lenis } from "@/lib/lenis";
import { ArrowUp } from "@/components/site/Icons";

export default function BackToTop({ label }: { label: string }) {
  return (
    <button type="button" className="icon-btn" aria-label={label} onClick={() => lenis()?.scrollTo(0, { duration: 1.6 })}>
      <ArrowUp />
    </button>
  );
}
