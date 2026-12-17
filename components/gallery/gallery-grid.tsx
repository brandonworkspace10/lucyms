"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "lucide-react";
import Image from "next/image";
import { useCallback, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  type GalleryCategory,
  type GalleryPhoto,
  galleryCategories,
} from "@/content/gallery";
import { cn } from "@/lib/utils";

type Filter = "All" | GalleryCategory;
const filters: Filter[] = ["All", ...galleryCategories];

export function GalleryGrid({ photos }: { photos: GalleryPhoto[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const visible = useMemo(
    () =>
      filter === "All"
        ? photos
        : photos.filter((photo) => photo.category === filter),
    [filter, photos]
  );

  const current = openIndex === null ? null : visible[openIndex];

  const step = useCallback(
    (delta: number) => {
      setOpenIndex((index) =>
        index === null
          ? null
          : (index + delta + visible.length) % visible.length
      );
    },
    [visible.length]
  );

  return (
    <div>
      <fieldset className="mb-8 flex flex-wrap gap-2">
        <legend className="sr-only">Filter photos</legend>
        {filters.map((option) => (
          <button
            aria-pressed={filter === option}
            className={cn(
              "inline-flex h-11 cursor-pointer items-center rounded-full border px-5 font-semibold text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2",
              filter === option
                ? "border-control-selected bg-control-selected text-control-selected-foreground"
                : "border-input bg-card hover:bg-accent"
            )}
            key={option}
            onClick={() => setFilter(option)}
            type="button"
          >
            {option}
          </button>
        ))}
      </fieldset>

      <p aria-live="polite" className="sr-only">
        Showing {visible.length} photos
      </p>

      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {visible.map((photo, index) => (
          <li className="mb-4 break-inside-avoid" key={photo.id}>
            <button
              className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl bg-muted focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-3"
              onClick={() => setOpenIndex(index)}
              type="button"
            >
              <Image
                alt={photo.alt}
                className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                height={photo.height}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                src={photo.src}
                width={photo.width}
              />
              <span className="absolute top-3 left-3 rounded-full bg-status-info px-3 py-1 font-bold text-status-info-foreground text-xs uppercase tracking-wider">
                {photo.category}
              </span>
              <span className="sr-only">Open larger view</span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog
        onOpenChange={(open) => {
          if (!open) {
            setOpenIndex(null);
          }
        }}
        open={current !== null}
      >
        <DialogPortal>
          <DialogOverlay className="bg-scrim/90 supports-backdrop-filter:backdrop-blur-sm" />
          <DialogPrimitive.Popup
            className="data-closed:fade-out-0 data-open:fade-in-0 fixed inset-0 z-50 flex flex-col items-center justify-center overscroll-contain p-4 outline-none data-closed:animate-out data-open:animate-in sm:p-10"
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                step(1);
              } else if (event.key === "ArrowLeft") {
                step(-1);
              }
            }}
            onTouchEnd={(event) => {
              const start = touchStartX.current;
              const startY = touchStartY.current;
              const end = event.changedTouches[0]?.clientX;
              const endY = event.changedTouches[0]?.clientY;
              if (
                start !== null &&
                startY !== null &&
                end !== undefined &&
                endY !== undefined &&
                Math.abs(end - start) > 50 &&
                Math.abs(end - start) > Math.abs(endY - startY)
              ) {
                step(end < start ? 1 : -1);
              }
              touchStartX.current = null;
              touchStartY.current = null;
            }}
            onTouchStart={(event) => {
              touchStartX.current = event.touches[0]?.clientX ?? null;
              touchStartY.current = event.touches[0]?.clientY ?? null;
            }}
          >
            {current ? (
              <>
                <DialogTitle className="sr-only">{current.alt}</DialogTitle>
                <figure className="flex max-h-full w-full max-w-5xl flex-col items-center gap-4">
                  <div className="relative flex max-h-[75svh] w-full justify-center">
                    <Image
                      alt={current.alt}
                      className="h-auto max-h-[75svh] w-auto rounded-xl object-contain"
                      height={current.height}
                      key={current.id}
                      priority
                      sizes="100vw"
                      src={current.src}
                      width={current.width}
                    />
                  </div>
                  <figcaption className="text-center text-deep-foreground">
                    {current.caption ? (
                      <DialogDescription className="text-base text-deep-foreground">
                        {current.caption}
                      </DialogDescription>
                    ) : null}
                    <span className="text-deep-muted-foreground text-sm tabular-nums">
                      {(openIndex ?? 0) + 1} / {visible.length}
                    </span>
                  </figcaption>
                </figure>

                <div className="absolute inset-x-4 top-1/2 flex -translate-y-1/2 justify-between sm:inset-x-6">
                  <Button
                    aria-label="Previous photo"
                    className="bg-overlay-control text-overlay-control-foreground"
                    onClick={() => step(-1)}
                    size="icon-xl"
                    variant="onDeep"
                  >
                    <ChevronLeftIcon className="size-6" />
                  </Button>
                  <Button
                    aria-label="Next photo"
                    className="bg-overlay-control text-overlay-control-foreground"
                    onClick={() => step(1)}
                    size="icon-xl"
                    variant="onDeep"
                  >
                    <ChevronRightIcon className="size-6" />
                  </Button>
                </div>
                <DialogClose
                  render={
                    <Button
                      aria-label="Close"
                      className="absolute top-4 right-4 bg-overlay-control text-overlay-control-foreground"
                      size="icon-xl"
                      variant="onDeep"
                    />
                  }
                >
                  <XIcon className="size-6" />
                </DialogClose>
              </>
            ) : null}
          </DialogPrimitive.Popup>
        </DialogPortal>
      </Dialog>
    </div>
  );
}
