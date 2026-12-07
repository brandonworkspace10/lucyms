"use client";

import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

export interface BandVideoSource {
  src: string;
  type: string;
}

function subscribeReducedMotion(onChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/**
 * Short looping band video. Poster underneath; muted autoplay on top.
 * Unlike HeroVideo, motion is allowed by default so the clip isn’t stuck
 * as a still frame after hydration.
 */
export function BandVideo({
  poster,
  sources,
  className,
  /** CSS object-position — e.g. "center 70%" to bias the framing downward. */
  objectPosition = "center center",
}: {
  poster: string;
  sources: BandVideoSource[];
  className?: string;
  objectPosition?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    if (reduceMotion) {
      video.pause();
      return;
    }
    video.muted = true;
    const play = () => {
      video.play().catch(() => {
        // Poster stays visible if autoplay is blocked.
      });
    };
    play();
    video.addEventListener("canplay", play);
    return () => video.removeEventListener("canplay", play);
  }, [reduceMotion, sources]);

  const mediaClass = cn("object-cover", className);

  return (
    <div className="absolute inset-0 -z-30">
      <Image
        alt=""
        aria-hidden="true"
        className={mediaClass}
        fill
        priority
        sizes="100vw"
        src={poster}
        style={{ objectPosition }}
      />
      {reduceMotion ? null : (
        <video
          aria-hidden="true"
          autoPlay
          className={cn("absolute inset-0 size-full", mediaClass)}
          disablePictureInPicture
          key={sources.map((source) => source.src).join("|")}
          loop
          muted
          playsInline
          poster={poster}
          preload="auto"
          ref={videoRef}
          style={{ objectPosition }}
          tabIndex={-1}
        >
          {sources.map((source) => (
            <source key={source.src} src={source.src} type={source.type} />
          ))}
        </video>
      )}
    </div>
  );
}
