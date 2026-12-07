import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  tone?: "light" | "deep";
  className?: string;
  wordmarkClassName?: string;
}

/** Bump when brand mark assets change so Next/Image + browsers drop stale caches. */
const LOGO_VERSION = "teal-4f888e-2";

export function Logo({
  tone = "light",
  className,
  wordmarkClassName,
}: LogoProps) {
  const mark =
    tone === "deep"
      ? `/brand/lm-logo.png?v=${LOGO_VERSION}`
      : `/brand/lm-logo-dark.png?v=${LOGO_VERSION}`;

  return (
    <Link
      aria-label="Lucy Morningstar home"
      className={cn(
        "inline-flex min-h-11 items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4",
        tone === "deep"
          ? "focus-visible:outline-deep-accent"
          : "focus-visible:outline-ring",
        className
      )}
      href="/"
    >
      <Image
        alt=""
        className="size-11 shrink-0"
        height={44}
        priority
        src={mark}
        unoptimized
        width={44}
      />
      <span
        className={cn(
          "whitespace-nowrap font-display text-xl leading-none",
          tone === "deep" ? "text-deep-foreground" : "text-foreground",
          wordmarkClassName
        )}
      >
        Lucy Morningstar
        <span className="sr-only"> — home</span>
      </span>
    </Link>
  );
}
