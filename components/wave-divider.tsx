import { cn } from "@/lib/utils";

const VIEW_WIDTH = 1200;
const VIEW_HEIGHT = 64;
/* Must match the translateX distance in the divider-drift keyframes. */
const WAVELENGTH = 300;

function waveFill(y: number, amplitude: number) {
  const half = WAVELENGTH / 2;
  const start = -WAVELENGTH * 2;
  const segments = Math.ceil((VIEW_WIDTH + WAVELENGTH - start) / half);
  const tail = ` t${half} 0`.repeat(segments - 1);
  return `M${start} ${y} q${half / 2} ${-amplitude * 2} ${half} 0${tail} V${VIEW_HEIGHT + 1} H${start} Z`;
}

const backWave = waveFill(26, 9);
const frontWave = waveFill(38, 8);

/**
 * Animated wave edge between two sections. Set the section above with a `bg-*`
 * class and the section below with a `text-*` class.
 */
export function WaveDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("relative h-10 overflow-hidden lg:h-16", className)}
    >
      <svg
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-[calc(100%+1px)] w-full"
        fill="currentColor"
        preserveAspectRatio="none"
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
      >
        <path
          className="motion-safe:animate-divider-drift"
          d={backWave}
          opacity={0.5}
        />
        <path
          className="motion-safe:animate-divider-drift"
          d={frontWave}
          style={{ animationDelay: "-5s" }}
        />
      </svg>
    </div>
  );
}
