"use client";

import { PauseIcon, PlayIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface HeroVideoSource {
  src: string;
  type: string;
  media?: string;
}

interface HeroVideoProps {
  poster: string;
  sources: HeroVideoSource[];
  className?: string;
}

/** Renders the poster on the server; sources are only attached once the
 *  client confirms motion is allowed, so reduced-motion visitors never
 *  download the video. */
export function HeroVideo({ poster, sources, className }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionAllowed(!query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    const observer = new IntersectionObserver(([entry]) =>
      setInView(entry?.isIntersecting ?? true)
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (motionAllowed) {
      videoRef.current?.load();
    }
  }, [motionAllowed]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    if (!motionAllowed || paused || !inView) {
      video.pause();
      return;
    }
    video.play().catch(() => {
      // Autoplay blocked (e.g. Low Power Mode): the poster stays visible.
    });
  }, [motionAllowed, paused, inView]);

  return (
    <>
      <video
        aria-hidden="true"
        className={cn("absolute inset-0 size-full object-cover", className)}
        disablePictureInPicture
        loop
        muted
        playsInline
        poster={poster}
        preload="auto"
        ref={videoRef}
        tabIndex={-1}
      >
        {motionAllowed
          ? sources.map((source) => (
              <source
                key={source.src}
                media={source.media}
                src={source.src}
                type={source.type}
              />
            ))
          : null}
      </video>
      {motionAllowed ? (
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
    </>
  );
}
