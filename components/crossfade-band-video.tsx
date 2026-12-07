"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

export interface BandVideoSource {
  src: string;
  type: string;
}

export interface BandClip {
  poster: string;
  sources: readonly BandVideoSource[];
}

const FADE_MS = 1400;

function subscribeReducedMotion(onChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/**
 * Multi-clip band: plays clip 0, smoothly crossfades to the next near the end,
 * cycling through the list forever.
 */
export function CrossfadeBandVideo({
  clips,
  className,
  objectPosition = "center center",
  fadeMs = FADE_MS,
}: {
  clips: readonly BandClip[];
  className?: string;
  objectPosition?: string;
  fadeMs?: number;
}) {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const activeRef = useRef(0);
  const fadingRef = useRef(false);
  const [active, setActive] = useState(0);
  const [mounted, setMounted] = useState(0);
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  useEffect(() => {
    if (reduceMotion || clips.length === 0) {
      return;
    }

    const videos = clips
      .map((_, index) => videoRefs.current[index])
      .filter((video): video is HTMLVideoElement => Boolean(video));

    // Refs can miss the first paint — remount tick retries until all are ready.
    if (videos.length !== clips.length) {
      const id = window.requestAnimationFrame(() => setMounted((n) => n + 1));
      return () => window.cancelAnimationFrame(id);
    }

    const playSafe = (video: HTMLVideoElement) => {
      video.muted = true;
      const play = () => {
        video.play().catch(() => {
          // Poster stays if autoplay is blocked.
        });
      };
      play();
      if (video.readyState < 2) {
        video.addEventListener("canplay", play, { once: true });
      }
    };

    for (const [index, video] of videos.entries()) {
      video.muted = true;
      if (index === 0) {
        continue;
      }
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        // Ignore seek before metadata.
      }
    }

    activeRef.current = 0;
    fadingRef.current = false;
    setActive(0);
    playSafe(videos[0]);

    let fadeTimer: number | undefined;

    const crossfadeTo = (next: number) => {
      if (fadingRef.current || activeRef.current === next) {
        return;
      }
      fadingRef.current = true;
      const incoming = videos[next];
      const outgoing = videos[activeRef.current];
      try {
        incoming.currentTime = 0;
      } catch {
        // Ignore seek before metadata.
      }
      playSafe(incoming);
      activeRef.current = next;
      setActive(next);
      window.clearTimeout(fadeTimer);
      fadeTimer = window.setTimeout(() => {
        outgoing.pause();
        fadingRef.current = false;
      }, fadeMs + 100);
    };

    const onTimeUpdate = (index: number) => {
      const video = videos[index];
      if (
        activeRef.current !== index ||
        fadingRef.current ||
        !Number.isFinite(video.duration) ||
        video.duration === 0
      ) {
        return;
      }
      const remaining = video.duration - video.currentTime;
      if (remaining <= fadeMs / 1000) {
        crossfadeTo((index + 1) % videos.length);
      }
    };

    const listeners = videos.map((video, index) => {
      const handler = () => onTimeUpdate(index);
      video.addEventListener("timeupdate", handler);
      // Keep first clip moving after refresh / bfcache restore.
      const onCanPlay = () => {
        if (activeRef.current === index && video.paused) {
          playSafe(video);
        }
      };
      video.addEventListener("canplay", onCanPlay);
      return { video, handler, onCanPlay };
    });

    const onVisibility = () => {
      if (document.visibilityState !== "visible") {
        return;
      }
      const current = videos[activeRef.current];
      if (current?.paused) {
        playSafe(current);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      for (const { video, handler, onCanPlay } of listeners) {
        video.removeEventListener("timeupdate", handler);
        video.removeEventListener("canplay", onCanPlay);
      }
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearTimeout(fadeTimer);
    };
  }, [reduceMotion, fadeMs, clips, mounted]);

  const mediaClass = cn("object-cover", className);
  const fadeStyle = {
    objectPosition,
    transition: `opacity ${fadeMs}ms ease-in-out`,
  } as const;

  return (
    <div className="absolute inset-0 -z-30">
      <Image
        alt=""
        aria-hidden="true"
        className={mediaClass}
        fill
        priority
        sizes="100vw"
        src={clips[0].poster}
        style={{ objectPosition }}
      />
      {reduceMotion
        ? null
        : clips.map((clip, index) => (
            <video
              aria-hidden="true"
              autoPlay={index === 0}
              className={cn("absolute inset-0 size-full", mediaClass)}
              disablePictureInPicture
              key={clip.sources.map((source) => source.src).join("|")}
              muted
              playsInline
              poster={index === 0 ? clip.poster : undefined}
              preload="auto"
              ref={(node) => {
                videoRefs.current[index] = node;
              }}
              style={{
                ...fadeStyle,
                opacity: active === index ? 1 : 0,
              }}
              tabIndex={-1}
            >
              {clip.sources.map((source) => (
                <source key={source.src} src={source.src} type={source.type} />
              ))}
            </video>
          ))}
    </div>
  );
}
