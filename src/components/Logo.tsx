import { createContext, useContext, useState } from "react";

export const SiteLogoContext = createContext<string | null>(null);

export function Logo({ className = "" }: { className?: string }) {
  const url = useContext(SiteLogoContext);
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  if (url && failedUrl !== url) {
    return <span className={`inline-flex items-center ${className}`}><img src={url} alt="Sorte Online" width={200} height={48} className="h-12 w-48 object-contain" onError={() => setFailedUrl(url)} /></span>;
  }
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 64 64" className="size-9 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="16" className="fill-gold" />
        <circle cx="32" cy="32" r="19" className="fill-primary" />
        <circle cx="25.5" cy="24.5" r="6" fill="white" opacity="0.28" />
        <text
          x="32"
          y="39.5"
          textAnchor="middle"
          fontWeight="800"
          fontSize="21"
          className="fill-gold"
          style={{ fontFamily: "var(--font-display)" }}
        >
          7
        </text>
      </svg>
      <span className="font-display text-xl font-extrabold leading-none tracking-tight">
        Sorte<span className="text-gold"> Online</span>
      </span>
    </span>
  );
}
