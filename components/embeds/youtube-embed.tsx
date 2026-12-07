"use client";

import { ExternalLinkIcon, PlayIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface YouTubeEmbedProps {
  videoId: string;
  title: string;
  className?: string;
}

/** Loads only a thumbnail until the visitor presses play. */
export function YouTubeEmbed({ videoId, title, className }: YouTubeEmbedProps) {
  const [playing, setPlaying] = useState(false);
  const [thumb, setThumb] = useState<"maxres" | "hq">("maxres");
  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (playing) {
      frameRef.current?.focus();
    }
  }, [playing]);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl bg-deep-raised",
        // Default 16:9; callers can pass aspect-auto + fixed height to match Spotify.
        !className?.includes("aspect-") && "aspect-video",
        className
      )}
    >
      {playing ? (
        <iframe
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
          ref={frameRef}
          referrerPolicy="strict-origin-when-cross-origin"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
        />
      ) : (
        <button
          className="group absolute inset-0 size-full cursor-pointer focus-visible:outline-4 focus-visible:outline-deep-accent focus-visible:-outline-offset-4"
          onClick={() => setPlaying(true)}
          type="button"
        >
          <Image
            alt=""
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:group-hover:scale-100"
            fill
            onError={() => {
              if (thumb === "maxres") {
                setThumb("hq");
              }
            }}
            priority
            sizes="(min-width: 1280px) 1200px, 100vw"
            src={`https://i.ytimg.com/vi/${videoId}/${thumb === "maxres" ? "maxresdefault" : "hqdefault"}.jpg`}
          />
          <span className="absolute inset-0 bg-gradient-to-t from-overlay-caption via-overlay-caption/30 to-transparent" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex size-18 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-200 group-hover:scale-110 motion-reduce:group-hover:scale-100">
              <PlayIcon
                aria-hidden="true"
                className="ml-1 size-8 fill-current"
              />
            </span>
          </span>
          <span className="absolute inset-x-0 bottom-0 line-clamp-1 p-4 text-left font-semibold text-overlay-caption-foreground text-sm sm:line-clamp-2 sm:p-5 sm:text-base">
            <span className="sr-only">Play video: </span>
            {title}
          </span>
        </button>
      )}
      <a
        className="absolute top-3 right-3 z-10 inline-flex min-h-11 items-center gap-2 rounded-full bg-overlay-control px-4 font-semibold text-overlay-control-foreground text-sm shadow-lg hover:bg-deep-raised focus-visible:outline-2 focus-visible:outline-deep-accent focus-visible:outline-offset-2"
        href={`https://www.youtube.com/watch?v=${videoId}`}
        rel="noopener noreferrer"
        target="_blank"
      >
        YouTube
        <span className="sr-only"> (opens in a new tab)</span>
        <ExternalLinkIcon aria-hidden="true" className="size-4" />
      </a>
    </div>
  );
}
