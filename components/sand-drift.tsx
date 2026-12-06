"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const SOURCES = [
  {
    src: "/videos/sand-drift-1080.webm",
    type: "video/webm",
    media: "(min-width: 768px)",
  },
  {
    src: "/videos/sand-drift-1080.mp4",
    type: "video/mp4",
    media: "(min-width: 768px)",
  },
  { src: "/videos/sand-drift-720.mp4", type: "video/mp4" },
] as const;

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

/**
 * Thin looping sand grain band that bridges the palm hero into the warm
 * Listen surface — keeps the palms, adds living beach texture underneath.
 */
export function SandDrift({ className }: { className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)", true);
  const wide = useMediaQuery("(min-width: 768px)");
  const activeSources = useMemo(() => {
    if (reduceMotion) {
      return [];
    }
    return SOURCES.filter((source) => {
      if (!("media" in source && source.media)) {
        return true;
      }
      return source.media.includes("min-width: 768px") ? wide : false;
    });
  }, [reduceMotion, wide]);

  useEffect(() => {
    const video = videoRef.current;
    const root = rootRef.current;
    if (!(video && root) || activeSources.length === 0) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          video.play().catch(() => {
            // Poster stays visible if autoplay is blocked.
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, [activeSources]);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative -mt-16 h-40 overflow-hidden sm:-mt-20 sm:h-52 lg:-mt-24 lg:h-60",
        className
      )}
      ref={rootRef}
    >
      <Image
        alt=""
        className="object-cover"
        fill
        sizes="100vw"
        src="/videos/sand-drift-poster.jpg"
      />
      {activeSources.length > 0 ? (
        <video
          autoPlay
          className="absolute inset-0 size-full object-cover"
          disablePictureInPicture
          key={activeSources.map((source) => source.src).join("|")}
          loop
          muted
          playsInline
          poster="/videos/sand-drift-poster.jpg"
          preload="metadata"
          ref={videoRef}
          tabIndex={-1}
        >
          {activeSources.map((source) => (
            <source key={source.src} src={source.src} type={source.type} />
          ))}
        </video>
      ) : null}
      {/* Soft edges so palms above and sun sand below stay continuous. */}
      <div className="absolute inset-0 bg-gradient-to-b from-deep/50 via-transparent to-sun" />
      <div className="absolute inset-0 bg-gradient-to-t from-sun via-sun/50 to-transparent" />
    </div>
  );
}
