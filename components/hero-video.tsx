"use client";

import Image from "next/image";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { playMuted } from "@/lib/autoplay";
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
  const activeSources = useMemo(() => {
    if (reduceMotion) {
      return [];
    }
    // Prefer sources without a media gate so the high-res loop stays selected
    // for the full playthrough; media-gated entries remain as optional fallbacks.
    const ungated = sources.filter((source) => !source.media);
    return ungated.length > 0 ? ungated : sources;
  }, [reduceMotion, sources]);
  const [inView, setInView] = useState(true);
  const [playing, setPlaying] = useState(false);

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

    const startFromBeginning = () => {
      if (video.currentTime > 0.05) {
        video.currentTime = 0;
      }
    };

    // Always begin (and re-begin after a hard reload) on the first frame.
    video.addEventListener("loadeddata", startFromBeginning);
    if (video.readyState >= 2) {
      startFromBeginning();
    }

    if (!inView) {
      video.pause();
      return () => video.removeEventListener("loadeddata", startFromBeginning);
    }

    // If the phone blocks autoplay, the poster stays and playback starts on
    // the first touch or scroll.
    playMuted(video);

    return () => video.removeEventListener("loadeddata", startFromBeginning);
  }, [activeSources, inView]);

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
          className={cn(
            "absolute inset-0 size-full object-cover transition-opacity duration-500",
            playing ? "opacity-100" : "opacity-0",
            className
          )}
          disablePictureInPicture
          key={activeSources.map((source) => source.src).join("|")}
          loop
          muted
          onPlaying={() => setPlaying(true)}
          playsInline
          preload="auto"
          ref={videoRef}
          tabIndex={-1}
        >
          {activeSources.map((source) => (
            <source key={source.src} src={source.src} type={source.type} />
          ))}
        </video>
      ) : null}
    </div>
  );
}
