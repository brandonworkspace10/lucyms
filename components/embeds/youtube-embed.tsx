"use client";

import { PlayIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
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

  return (
    <div
      className={cn(
        "relative aspect-video overflow-hidden rounded-2xl bg-deep-raised",
        className
      )}
    >
      {playing ? (
        <iframe
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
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
          <span className="absolute inset-0 bg-gradient-to-t from-scrim/80 via-scrim/20 to-transparent" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex size-18 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-200 group-hover:scale-110 motion-reduce:group-hover:scale-100">
              <PlayIcon
                aria-hidden="true"
                className="ml-1 size-8 fill-current"
              />
            </span>
          </span>
          <span className="absolute inset-x-0 bottom-0 line-clamp-1 p-4 text-left font-semibold text-deep-foreground text-sm sm:line-clamp-2 sm:p-5 sm:text-base">
            <span className="sr-only">Play video: </span>
            {title}
          </span>
        </button>
      )}
    </div>
  );
}
