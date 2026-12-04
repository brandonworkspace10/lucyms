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

interface Wave {
  y: number;
  amplitude: number;
  strokeWidth: number;
  duration: number;
  delay: number;
}

const waves: Wave[] = [
  { y: 30, amplitude: 4, strokeWidth: 1.5, duration: 15, delay: -4 },
  { y: 85, amplitude: 5, strokeWidth: 2, duration: 19, delay: -11 },
  { y: 145, amplitude: 7, strokeWidth: 2.25, duration: 17, delay: -2 },
  { y: 210, amplitude: 8, strokeWidth: 2.5, duration: 21, delay: -15 },
  { y: 280, amplitude: 10, strokeWidth: 3, duration: 16, delay: -8 },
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
      {waves.map((wave) => {
        const d = wavePath(wave.y, wave.amplitude);
        const timing = {
          animationDuration: `${wave.duration}s`,
          animationDelay: `${wave.delay}s`,
        };
        return (
          <g
            className="stroke-wave motion-safe:animate-wave-drift"
            key={wave.y}
            strokeWidth={wave.strokeWidth}
            style={timing}
          >
            {/* Base 0.08 + crest 0.35 composite to 0.4, the opacity the hero text contrast was measured at. */}
            <path d={d} opacity={0.08} />
            <path
              className="animate-wave-crest motion-reduce:hidden"
              d={d}
              opacity={0.35}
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
