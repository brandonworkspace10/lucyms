import { cn } from "@/lib/utils";

/** Same complementary orange as SectionGlow / Listen — sitewide accent. */
const ORANGE_WASH = [
  "radial-gradient(90% 70% at 20% 15%, oklch(0.88 0.12 42 / 0.28), transparent 60%)",
  "radial-gradient(80% 65% at 85% 80%, oklch(0.82 0.14 40 / 0.18), transparent 55%)",
].join(", ");

/**
 * Soft orange wave texture for the Calendar band.
 * CSS/SVG only (no WebGL) so browser zoom doesn’t resize a canvas and glitch.
 */
export function SectionWaveGlow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      <div className="absolute inset-0" style={{ background: ORANGE_WASH }} />
      <div
        className="section-wave-texture absolute inset-0 opacity-[0.28] mix-blend-soft-light"
        style={{
          backgroundImage: `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(WAVE_SVG)}")`,
          backgroundPosition: "center top",
          backgroundRepeat: "repeat",
          backgroundSize: "320px 160px",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.18] mix-blend-soft-light"
        style={{
          backgroundImage: `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(DOT_SVG)}")`,
          backgroundRepeat: "repeat",
          backgroundSize: "6px 6px",
        }}
      />
    </div>
  );
}

const WAVE_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="320" height="160" viewBox="0 0 320 160">
  <path d="M0 40 Q40 10 80 40 T160 40 T240 40 T320 40" fill="none" stroke="#f0a060" stroke-width="22" stroke-linecap="round" opacity="0.55"/>
  <path d="M0 80 Q40 50 80 80 T160 80 T240 80 T320 80" fill="none" stroke="#ed9a5a" stroke-width="18" stroke-linecap="round" opacity="0.4"/>
  <path d="M0 120 Q40 90 80 120 T160 120 T240 120 T320 120" fill="none" stroke="#f0a060" stroke-width="20" stroke-linecap="round" opacity="0.35"/>
  <path d="M0 28 Q40 -2 80 28 T160 28 T240 28 T320 28" fill="none" stroke="#f4b078" stroke-width="10" stroke-linecap="round" opacity="0.25"/>
  <path d="M0 100 Q40 70 80 100 T160 100 T240 100 T320 100" fill="none" stroke="#e89050" stroke-width="12" stroke-linecap="round" opacity="0.3"/>
</svg>
`.trim();

const DOT_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6">
  <circle cx="1.5" cy="1.5" r="0.9" fill="#f0a060" opacity="0.7"/>
</svg>
`.trim();
