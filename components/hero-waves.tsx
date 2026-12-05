import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

const VIEW_WIDTH = 1200;
const HALF_WAVELENGTH = 75;
const WAVELENGTH = HALF_WAVELENGTH * 2;
/* Must match the translateX distance in the wave-drift keyframes. */
const DRIFT_WAVELENGTHS = 6;
const CREST_LENGTH = 450;

const PATH_START = -(DRIFT_WAVELENGTHS + 1) * WAVELENGTH;
const SEGMENTS = Math.ceil(
  (VIEW_WIDTH + WAVELENGTH - PATH_START) / HALF_WAVELENGTH
);
const PATH_SPAN = SEGMENTS * HALF_WAVELENGTH;
const CREST_DASH = (CREST_LENGTH / PATH_SPAN) * 100;

const SWELL_DURATION = 16;
const SWELL_START = -8;
const CASCADE = 0.7;

interface Wave {
  y: number;
  amplitude: number;
  strokeWidth: number;
  opacity: number;
}

/* Back to front. The front wave's 0.4 is the opacity the hero text contrast was measured at. */
const waves: Wave[] = [
  { y: 30, amplitude: 4, strokeWidth: 1.5, opacity: 0.2 },
  { y: 85, amplitude: 5, strokeWidth: 2, opacity: 0.25 },
  { y: 145, amplitude: 7, strokeWidth: 2.25, opacity: 0.3 },
  { y: 210, amplitude: 8, strokeWidth: 2.5, opacity: 0.35 },
  { y: 280, amplitude: 10, strokeWidth: 3, opacity: 0.4 },
];

function wavePath(y: number, amplitude: number) {
  const tail = ` t${HALF_WAVELENGTH} 0`.repeat(SEGMENTS - 1);
  return `M${PATH_START} ${y} q${HALF_WAVELENGTH / 2} ${-amplitude * 2} ${HALF_WAVELENGTH} 0${tail}`;
}

export function HeroWaves({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
      fill="none"
      preserveAspectRatio="xMidYMax slice"
      strokeLinecap="round"
      viewBox={`0 0 ${VIEW_WIDTH} 300`}
    >
      {waves.map((wave, index) => {
        const d = wavePath(wave.y, wave.amplitude);
        const delay = SWELL_START + (waves.length - 1 - index) * CASCADE;
        const timing = {
          animationDuration: `${SWELL_DURATION}s`,
          animationDelay: `${delay}s`,
        };
        return (
          <g
            className="stroke-wave motion-safe:animate-wave-drift"
            key={wave.y}
            strokeWidth={wave.strokeWidth}
            style={timing}
          >
            <path
              className="animate-wave-crest motion-reduce:hidden"
              d={d}
              opacity={wave.opacity}
              pathLength={100}
              strokeDasharray={`${CREST_DASH} 100`}
              strokeDashoffset={CREST_DASH}
              style={
                { ...timing, "--dash": `${CREST_DASH}px` } as CSSProperties
              }
            />
          </g>
        );
      })}
    </svg>
  );
}
