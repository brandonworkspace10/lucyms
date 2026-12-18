import { ExternalLinkIcon } from "lucide-react";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button-variants";
import type { Album } from "@/content/albums";

export function AlbumCard({
  album,
  priority = false,
}: {
  album: Album;
  priority?: boolean;
}) {
  return (
    <article
      aria-labelledby={`album-${album.id}`}
      className="flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-card ring-1 ring-border"
    >
      <div className="relative aspect-square bg-muted">
        <Image
          alt={`${album.title} album cover`}
          className="object-cover"
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          src={album.cover}
        />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div>
          <h2
            className="font-display text-2xl leading-tight"
            id={`album-${album.id}`}
          >
            {album.title}
          </h2>
          <p className="mt-1 text-muted-foreground text-sm">
            {album.year}
            {album.credit ? ` · as ${album.credit}` : ""} ·{" "}
            {album.tracks.length} {album.tracks.length === 1 ? "song" : "songs"}
          </p>
        </div>
        <ol className="flex flex-col gap-1.5 text-sm">
          {album.tracks.map((track, index) => (
            <li className="flex gap-3" key={`${index}-${track}`}>
              <span className="w-5 shrink-0 text-right text-muted-foreground tabular-nums">
                {index + 1}
              </span>
              <span>{track}</span>
            </li>
          ))}
        </ol>
        <a
          className={`${buttonVariants({ size: "lg" })} mt-auto w-full`}
          href={album.link}
          rel="noopener noreferrer"
          target="_blank"
        >
          {album.linkLabel}
          <ExternalLinkIcon aria-hidden="true" data-icon="inline-end" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </article>
  );
}
