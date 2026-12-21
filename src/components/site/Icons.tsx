// Íconos de línea finos (1.3px), en currentColor.
type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const ArrowDown = ({ className }: P) => (
  <svg viewBox="0 0 16 16" width="14" height="14" className={className} aria-hidden="true" {...base}><path d="M8 2v12M3 9l5 5 5-5" /></svg>
);
export const ArrowUp = ({ className }: P) => (
  <svg viewBox="0 0 16 16" width="14" height="14" className={className} aria-hidden="true" {...base}><path d="M8 14V2M3 7l5-5 5 5" /></svg>
);
export const ArrowRight = ({ className }: P) => (
  <svg viewBox="0 0 16 16" width="14" height="14" className={className} aria-hidden="true" {...base}><path d="M2 8h12M9 3l5 5-5 5" /></svg>
);
export const ArrowUpRight = ({ className }: P) => (
  <svg viewBox="0 0 16 16" width="14" height="14" className={className} aria-hidden="true" {...base}><path d="M4 12L12 4M5 4h7v7" /></svg>
);
export const QrIcon = ({ className }: P) => (
  <svg viewBox="0 0 16 16" width="14" height="14" className={className} aria-hidden="true" {...base}>
    <rect x="2" y="2" width="4.5" height="4.5" rx="1" /><rect x="9.5" y="2" width="4.5" height="4.5" rx="1" /><rect x="2" y="9.5" width="4.5" height="4.5" rx="1" />
    <path d="M9.5 9.5h1.5v1.5M14 9.5v1.5M9.5 14h1.5M12.5 12.5H14V14" />
  </svg>
);
export const Plus = ({ className }: P) => (
  <svg viewBox="0 0 16 16" width="14" height="14" className={className} aria-hidden="true" {...base}><path d="M8 2v12M2 8h12" /></svg>
);
export const Close = ({ className }: P) => (
  <svg viewBox="0 0 16 16" width="14" height="14" className={className} aria-hidden="true" {...base}><path d="M3 3l10 10M13 3L3 13" /></svg>
);
export const Play = ({ className }: P) => (
  <svg viewBox="0 0 16 16" width="14" height="14" className={className} aria-hidden="true"><path d="M4.5 2.8v10.4L13 8z" fill="currentColor" /></svg>
);
export const Pause = ({ className }: P) => (
  <svg viewBox="0 0 16 16" width="14" height="14" className={className} aria-hidden="true"><path d="M4 2.5h2.6v11H4zM9.4 2.5H12v11H9.4z" fill="currentColor" /></svg>
);
export const Asterisk = ({ className }: P) => (
  <svg viewBox="0 0 100 100" className={className} aria-hidden="true" fill="currentColor">
    <path d="M45 6h10l-1.6 33.4L82 21.3l5 8.7-30 15.6L87 61.2l-5 8.7-28.6-18.1L55 94H45l1.6-42.2L18 69.9l-5-8.7 30-15.6L13 30l5-8.7 28.6 18.1z" />
  </svg>
);
export const WhatsApp = ({ className }: P) => (
  <svg viewBox="0 0 24 24" width="14" height="14" className={className} aria-hidden="true" fill="currentColor">
    <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.2-.4.2-.4.7-1.3a.5.5 0 000-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 001.8-1.3 2.2 2.2 0 00.1-1.3c0-.1-.2-.2-.4-.3z" />
  </svg>
);
