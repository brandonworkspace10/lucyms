import { ExternalLinkIcon } from "lucide-react";
import Image from "next/image";
import { spotifyArtistId, spotifyArtistPhoto } from "@/content/site";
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
      <div className="@container relative">
        <iframe
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          className="block h-[352px] w-full rounded-2xl border-0 bg-card shadow-card ring-1 ring-border"
          loading="lazy"
          src={`https://open.spotify.com/embed/artist/${artistId}?utm_source=generator&theme=0`}
          title="Lucy Morningstar on Spotify — top tracks"
        />
        {/* Spotify only serves a 133px artist thumbnail. This sharp copy must
            match the embed's artwork box: 112px at 16px, or 152px at 24px
            once the player is wider than 509px. */}
        <Image
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute @min-[509.1px]:top-6 top-4 @min-[509.1px]:left-6 left-4 @min-[509.1px]:size-38 size-28 rounded-lg object-cover"
          height={152}
          quality={95}
          sizes="(min-width: 560px) 152px, 112px"
          src={spotifyArtistPhoto}
          width={152}
        />
      </div>
      <a
        className="inline-flex min-h-11 items-center gap-2 self-end rounded-full px-4 font-semibold text-foreground text-sm hover:bg-accent hover:text-brand focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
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
