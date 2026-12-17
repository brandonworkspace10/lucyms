"use client";

import { ClapperboardIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { YouTubeEmbed } from "@/components/embeds/youtube-embed";
import { cn } from "@/lib/utils";

type Motif =
  | "sun"
  | "waves"
  | "vinyl"
  | "mic"
  | "star"
  | "signal"
  | "leaf"
  | "ring";

const MOTIFS: Motif[] = [
  "sun",
  "waves",
  "vinyl",
  "mic",
  "star",
  "signal",
  "leaf",
  "ring",
];

const ACCENTS = [
  { ink: "#e07a30", wash: "rgba(224, 122, 48, 0.16)" },
  { ink: "#4f888e", wash: "rgba(79, 136, 142, 0.16)" },
  { ink: "#e07a30", wash: "rgba(255, 201, 204, 0.55)" },
  { ink: "#4f888e", wash: "rgba(184, 224, 200, 0.45)" },
  { ink: "#c45d2c", wash: "rgba(224, 122, 48, 0.14)" },
  { ink: "#3f7278", wash: "rgba(79, 136, 142, 0.14)" },
  { ink: "#e07a30", wash: "rgba(255, 201, 204, 0.4)" },
  { ink: "#4f888e", wash: "rgba(184, 224, 200, 0.35)" },
] as const;

function MotifMark({ motif, color }: { motif: Motif; color: string }) {
  const common = {
    fill: "none",
    stroke: color,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.6,
  };

  switch (motif) {
    case "sun":
      return (
        <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24">
          <circle cx="12" cy="12" fill={color} r="3.2" stroke="none" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              {...common}
              transform={`rotate(${deg} 12 12)`}
              x1="12"
              x2="12"
              y1="2.5"
              y2="5.5"
            />
          ))}
        </svg>
      );
    case "waves":
      return (
        <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24">
          <path {...common} d="M3 9c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2" />
          <path {...common} d="M3 14c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2" />
          <path {...common} d="M3 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2" />
        </svg>
      );
    case "vinyl":
      return (
        <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24">
          <circle {...common} cx="12" cy="12" r="8.5" />
          <circle {...common} cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" fill={color} r="1.4" stroke="none" />
        </svg>
      );
    case "mic":
      return (
        <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24">
          <rect {...common} height="9" rx="3.5" width="7" x="8.5" y="3" />
          <path {...common} d="M7 11a5 5 0 0 0 10 0" />
          <path {...common} d="M12 16v4M9 20h6" />
        </svg>
      );
    case "star":
      return (
        <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24">
          <path
            d="M12 2.8 L12.9 9.4 L19.8 7.2 L14.6 12 L19.8 16.8 L12.9 14.6 L12 21.2 L11.1 14.6 L4.2 16.8 L9.4 12 L4.2 7.2 L11.1 9.4 Z"
            fill={color}
            fillOpacity="0.9"
          />
        </svg>
      );
    case "signal":
      return (
        <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24">
          <path {...common} d="M5 16a9 9 0 0 1 14 0" />
          <path {...common} d="M8 13a5 5 0 0 1 8 0" />
          <circle cx="12" cy="18" fill={color} r="1.4" stroke="none" />
        </svg>
      );
    case "leaf":
      return (
        <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24">
          <path
            {...common}
            d="M12 20c6-2 8-8 7-14-6 1-11 5-13 11 2 2 4 3 6 3Z"
          />
          <path {...common} d="M12 20C10 14 10 9 12 5" />
        </svg>
      );
    case "ring":
      return (
        <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24">
          <circle {...common} cx="12" cy="12" r="7.5" />
          <circle {...common} cx="12" cy="12" r="3.5" strokeDasharray="2 3" />
        </svg>
      );
    default:
      return null;
  }
}

function NoVideoPanel({ title, color }: { title: string; color: string }) {
  return (
    <div className="relative flex aspect-video flex-col items-center justify-center gap-3 rounded-3xl bg-deep px-6 text-center text-deep-foreground">
      <ClapperboardIcon
        aria-hidden="true"
        className="size-10"
        style={{ color }}
      />
      <p className="font-display text-2xl">{title}</p>
      <p className="text-deep-muted-foreground text-sm uppercase tracking-wider">
        Video not available online
      </p>
    </div>
  );
}

function CardMedia({ item, color }: { item: VideoCardItem; color: string }) {
  if (!item.videoId) {
    return <NoVideoPanel color={color} title={item.title} />;
  }
  return (
    <YouTubeEmbed
      className="rounded-3xl"
      title={`${item.title} — ${item.outlet}`}
      videoId={item.videoId}
    />
  );
}

/** Anything with a title, a subtitle line and an optional YouTube video. */
export interface VideoCardItem {
  title: string;
  outlet: string;
  videoId: string | null;
}

export function InterviewCard({
  interview,
  index,
}: {
  interview: VideoCardItem;
  index: number;
}) {
  const reduceMotion = useReducedMotion();
  const motif = MOTIFS[index % MOTIFS.length];
  const accent = ACCENTS[index % ACCENTS.length];
  const delay = Math.min(index * 0.08, 0.4);

  return (
    <motion.li
      className="group flex flex-col gap-4"
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      viewport={{ once: true, amount: 0.2 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
    >
      <motion.div
        className="overflow-hidden rounded-3xl"
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        whileHover={reduceMotion ? undefined : { y: -4 }}
      >
        <CardMedia color={accent.ink} item={interview} />
      </motion.div>

      <div className="flex items-start gap-3 px-1">
        <motion.span
          aria-hidden="true"
          className={cn(
            "mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full"
          )}
          style={{ backgroundColor: accent.wash, color: accent.ink }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          whileHover={
            reduceMotion
              ? undefined
              : {
                  rotate: motif === "vinyl" || motif === "ring" ? 180 : 12,
                  scale: 1.08,
                }
          }
        >
          <motion.span
            animate={
              reduceMotion
                ? undefined
                : motif === "vinyl" || motif === "ring"
                  ? { rotate: 360 }
                  : motif === "waves" || motif === "signal"
                    ? { y: [0, -2, 0] }
                    : { scale: [1, 1.06, 1] }
            }
            transition={
              reduceMotion
                ? undefined
                : motif === "vinyl" || motif === "ring"
                  ? {
                      duration: 14,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "linear",
                    }
                  : {
                      duration: 3.2,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                    }
            }
          >
            <MotifMark color={accent.ink} motif={motif} />
          </motion.span>
        </motion.span>

        <div className="min-w-0 pt-0.5">
          <h2 className="font-display text-xl leading-tight tracking-tight sm:text-2xl">
            <span className="relative inline-block">
              {interview.title}
              <motion.span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-1 h-[2px] origin-left rounded-full"
                initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                style={{ backgroundColor: accent.ink, opacity: 0.55 }}
                transition={{
                  duration: 0.7,
                  delay: delay + 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
                viewport={{ once: true }}
                whileInView={{ scaleX: 1 }}
              />
            </span>
          </h2>
          <p className="mt-2 text-muted-foreground text-sm sm:text-base">
            {interview.outlet}
          </p>
        </div>
      </div>
    </motion.li>
  );
}
