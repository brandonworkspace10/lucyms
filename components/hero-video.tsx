"use client";

import { PauseIcon, PlayIcon } from "lucide-react";
import Image from "next/image";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { cn } from "@/lib/utils";

export interface HeroVideoSource {
  src: string;
  type: string;
  /** Optional CSS media query. When set, this source is only used if it matches. */
  media?: string;
}

interface HeroVideoProps {
  poster: string;
  sources: HeroVideoSource[];
  className?: string;
}

function subscribeMedia(query: string, onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function useMediaQuery(query: string, serverMatches = false) {
  return useSyncExternalStore(
    (onChange) => subscribeMedia(query, onChange),
    () => window.matchMedia(query).matches,
    () => serverMatches
  );
}

/** Poster is always painted underneath. The video only mounts once the client
 *  confirms motion is allowed, so reduced-motion visitors never download it. */
export function HeroVideo({ poster, sources, className }: HeroVideoProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  // Server assumes reduced motion so the video never hydrates-mismatches.
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)", true);
  const wide = useMediaQuery("(min-width: 768px)");
  const activeSources = useMemo(() => {
    if (reduceMotion) {
      return [];
    }
    return sources.filter((source) => {
      if (!source.media) {
        return true;
      }
      return source.media.includes("min-width: 768px") ? wide : false;
    });
  }, [reduceMotion, sources, wide]);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry?.isIntersecting ?? true),
      { threshold: 0.01 }
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!(video && activeSources.length > 0)) {
      return;
    }
    if (paused || !inView) {
      video.pause();
      return;
    }
    video.play().catch(() => {
      // Autoplay blocked (e.g. Low Power Mode): the poster stays visible.
    });
  }, [activeSources, paused, inView]);

  return (
    <div className="absolute inset-0 -z-30" ref={rootRef}>
      {/* Always-visible fallback so a load glitch never blanks the hero. */}
      <Image
        alt=""
        aria-hidden="true"
        className={cn("object-cover", className)}
        fill
        priority
        sizes="100vw"
        src={poster}
      />
      {activeSources.length > 0 ? (
        <video
          aria-hidden="true"
          autoPlay
          className={cn("absolute inset-0 size-full object-cover", className)}
          disablePictureInPicture
          key={activeSources.map((source) => source.src).join("|")}
          loop
          muted
          playsInline
          poster={poster}
          preload="auto"
          ref={videoRef}
          tabIndex={-1}
        >
          {activeSources.map((source) => (
            <source key={source.src} src={source.src} type={source.type} />
          ))}
        </video>
      ) : null}
      {activeSources.length > 0 ? (
        <button
          aria-pressed={paused}
          className="absolute right-4 bottom-4 z-10 inline-flex size-11 items-center justify-center rounded-full bg-overlay-control/70 text-overlay-control-foreground backdrop-blur-sm transition-colors hover:bg-overlay-control focus-visible:outline-2 focus-visible:outline-deep-accent focus-visible:outline-offset-2 sm:right-6 sm:bottom-6"
          onClick={() => setPaused((value) => !value)}
          type="button"
        >
          {paused ? (
            <PlayIcon aria-hidden="true" className="size-5 fill-current" />
          ) : (
            <PauseIcon aria-hidden="true" className="size-5 fill-current" />
          )}
          <span className="sr-only">
            {paused ? "Play background video" : "Pause background video"}
          </span>
        </button>
      ) : null}
    </div>
  );
}
