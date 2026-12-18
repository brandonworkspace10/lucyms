# lucymorningstar.com

The website for Lucy Morningstar, an independent artist blending island reggae, folk and ska. Built with Next.js (App Router), Tailwind CSS v4 and shadcn/ui (Base UI), and deployed on Vercel.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Add these in Vercel → Project → Settings → Environment Variables, or in a local `.env.local` file. Everything still renders without them; each feature shows a friendly message until it's configured.

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for SEO and Open Graph images (defaults to `https://lucymorningstar.com`) |
| `NEXT_PUBLIC_PRINTIFY_STORE_URL` | Lucy’s published Printify Pop-Up Store URL. Until set, merch displays an opening-soon state. |
| `RESEND_API_KEY` | Newsletter, film "Get notified" and booking form delivery |
| `RESEND_AUDIENCE_ID` | Resend audience for the road-crew newsletter |
| `RESEND_FILM_AUDIENCE_ID` | Separate Resend audience for film notifications |
| `BOOKING_INBOX` | Where booking/contact form messages are sent |
| `BLOB_READ_WRITE_TOKEN` | Private Vercel Blob store (`lucyms-calendar`) that holds the show calendar. Added automatically when the store is connected. |
| `ADMIN_PASSWORD_HASH` | Scrambled admin password for `/admin`. Set it with `npm run admin:password` (never paste the password itself anywhere). |
| `EMAIL_FROM` | Sender for booking notifications, e.g. `Website <hello@lucymorningstar.com>` (the domain must be verified in Resend) |

## Admin (show calendar)

Lucy manages tour dates at **/admin** with a single password (no email or account).

- **Set or change the password:** run `npm run admin:password` in a Terminal window from this folder. It asks for the password twice with hidden typing, saves only a scrambled hash to Vercel as `ADMIN_PASSWORD_HASH`, and redeploys the live site. Changing it signs everyone out.
- **Sessions** last 30 days in an HTTP-only signed cookie.
- **Storage:** shows live in one private JSON file (`calendar/shows.json`) in the `lucyms-calendar` Blob store. Locally without a Blob token they're saved to `.data/shows.json`.

## Editing content

Content lives in `content/`. You shouldn't need to touch components to make updates.

| What | File |
| --- | --- |
| Tagline, booking email, social links, Spotify/YouTube IDs | `content/site.ts` |
| Tour dates | Sign in at `/admin` and add, edit or delete shows. They're saved to Vercel Blob and appear on the site immediately. Past dates move to the archive automatically. |
| Merch | Create and publish a Printify Pop-Up Store, complete Printify’s Stripe verification, then set `NEXT_PUBLIC_PRINTIFY_STORE_URL`. |
| Gallery photos, band photo | `content/gallery.ts` (put images in `public/photos/`) |
| Hero background video | `heroMedia` in `content/gallery.ts` (files in `public/videos/`) |
| Films | `content/films.ts` |
| Logo | `public/brand/lm-logo-dark.png` (header) and `public/brand/lm-logo.png` (footer), plus `app/icon.png` |

The homepage shows the newest upload from the YouTube channel automatically. To feature a specific video instead, set `youtube.pinnedVideoId` in `content/site.ts`.

### Placeholders to replace

Everything that still needs real content is marked with `TODO`:

```bash
grep -rn "TODO" app components content lib
```

The images in `public/placeholders/` are labeled illustrations. Swap them for real photos and keep the `width`/`height` values in `content/gallery.ts` matched to each photo so the layout doesn't jump while it loads.

### Media sources

| File | Source | License |
| --- | --- | --- |
| `public/videos/hero-palms-*` | [Mixkit #44504 “Sunset on the beach through leaves of a palm tree”](https://mixkit.co/free-stock-video/sunset-on-the-beach-through-leaves-of-a-palm-tree-44504/) | [Mixkit Stock Video Free License](https://mixkit.co/license/#videoFree): commercial use, no attribution required |
To swap the hero video, start from the original download (never re-encode an encoded file), loop it with a crossfade, and export a 1080p WebM and MP4 for desktop plus a 720p MP4 for phones. The poster is the loop's first frame.

## Reusable components

- `SectionHeader`: eyebrow, display heading, tie-dye underline and optional action (light or deep tone)
- `ProductCard`: product photo, price, accessible size picker and "Add to bag"
- `EventCard`: date block, venue, city and ticket/RSVP button (`upcoming` or `past` variant)
- `SocialLinks`: icon links to every platform, optionally with labels
- Also: `SignupForm` (newsletter and film), `ContactForm`, `GalleryGrid` (masonry and lightbox), `YouTubeEmbed`, `SpotifyEmbed`, `Reveal`

## Design system

Colors are perceptual OKLCH ramps (sand, teal, coral, gold) defined in `app/globals.css`. Components use semantic tokens only (`bg-deep`, `text-brand`, `bg-highlight` and so on), never raw hues. Measured contrast for every text/background pair is listed in a comment above `:root`. All body text meets WCAG AA (4.5:1) and controls meet 3:1. Headings use Fraunces and body text uses Figtree. Animations respect `prefers-reduced-motion`.

## Deploying

Push to GitHub and import the repo in Vercel, then add the environment variables above. Per-page Open Graph images, `sitemap.xml` and `robots.txt` are generated automatically.

## Music and Donate

- **Albums** (`/music`) live in `content/albums.ts`. To add one, copy an entry and fill in the title, year, cover, link and track list. Covers can be a Bandcamp image URL or a file in `public/photos/albums/`.
- **Patreon** (`/donate`): set `patreonUrl` in `content/site.ts`. Until then the page shows "Patreon link coming soon".
