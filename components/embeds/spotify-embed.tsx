import Image from "next/image";
import { listenPhoto, spotifyArtistId } from "@/content/site";
import { cn } from "@/lib/utils";

interface SpotifyEmbedProps {
  artistId?: string;
  className?: string;
}

/** Spotify's own artist thumbnail is tiny, so we draw a clear photo in the
 *  player header and crop the embed down to the track list underneath. */
export function SpotifyEmbed({
  artistId = spotifyArtistId,
  className,
}: SpotifyEmbedProps) {
  const artistUrl = `https://open.spotify.com/artist/${artistId}`;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl bg-[#121212] ring-1 ring-deep-border",
        className
      )}
    >
      <div className="flex items-center gap-3 p-3 sm:gap-4 sm:p-4">
        <Image
          alt={listenPhoto.alt}
          className="size-20 shrink-0 rounded-md object-cover sm:size-24"
          height={96}
          priority
          quality={95}
          sizes="96px"
          src={listenPhoto.src}
          width={96}
        />
        <div className="min-w-0 flex-1">
          <p className="truncate font-bold text-base text-white sm:text-lg">
            Lucy Morningstar
          </p>
          <p className="mt-0.5 text-sm text-white/60">Top tracks</p>
          <a
            className="mt-2.5 inline-flex h-8 items-center rounded-full border border-white/50 px-4 font-bold text-white text-xs transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
            href={artistUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            Follow
            <span className="sr-only"> on Spotify (opens in a new tab)</span>
          </a>
        </div>
      </div>

      {/* Crop Spotify's blurry header; keep the song list. */}
      <div className="h-[200px] overflow-hidden">
        <iframe
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          className="h-[380px] w-full -translate-y-[180px] border-0"
          loading="lazy"
          src={`${artistUrl.replace("open.spotify.com/artist", "open.spotify.com/embed/artist")}?utm_source=generator&theme=0`}
          title="Lucy Morningstar on Spotify — top tracks"
        />
      </div>
    </div>
  );
}
