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
    <iframe
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      className={cn(
        "h-[352px] w-full rounded-2xl border-0 bg-deep-raised",
        className
      )}
      loading="lazy"
      src={`https://open.spotify.com/embed/artist/${artistId}?utm_source=generator&theme=0`}
      title="Lucy Morningstar on Spotify — top tracks"
    />
  );
}
