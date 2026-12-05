import { ExternalLinkIcon } from "lucide-react";
import { spotifyArtistId } from "@/content/site";
import { cn } from "@/lib/utils";

interface SpotifyEmbedProps {
  artistId?: string;
  className?: string;
}

export function SpotifyEmbed({
  artistId = spotifyArtistId,
  className,
}: SpotifyEmbedProps) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <iframe
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        className="h-[352px] w-full rounded-2xl border-0 bg-deep-raised"
        loading="lazy"
        src={`https://open.spotify.com/embed/artist/${artistId}?utm_source=generator&theme=0`}
        title="Lucy Morningstar on Spotify — top tracks"
      />
      <a
        className="inline-flex min-h-11 items-center gap-2 self-end rounded-full px-4 font-semibold text-deep-foreground text-sm hover:bg-deep-raised focus-visible:outline-2 focus-visible:outline-deep-accent focus-visible:outline-offset-2"
        href={`https://open.spotify.com/artist/${artistId}`}
        rel="noopener noreferrer"
        target="_blank"
      >
        Open in Spotify
        <span className="sr-only"> (opens in a new tab)</span>
        <ExternalLinkIcon aria-hidden="true" className="size-4" />
      </a>
    </div>
  );
}
