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
| `STRIPE_SECRET_KEY` | Stripe Checkout for voluntary music support (`sk_test_…` while testing) |
| `NEXT_PUBLIC_PRINTIFY_STORE_URL` | Lucy’s published Printify Pop-Up Store URL. Until set, merch displays an opening-soon state. |
| `RESEND_API_KEY` | Newsletter, film "Get notified" and booking form delivery |
| `RESEND_AUDIENCE_ID` | Resend audience for the road-crew newsletter |
| `RESEND_FILM_AUDIENCE_ID` | Separate Resend audience for film notifications |
| `BOOKING_INBOX` | Where booking/contact form messages are sent |
| `EMAIL_FROM` | Sender for booking notifications, e.g. `Website <hello@lucymorningstar.com>` (the domain must be verified in Resend) |

## Editing content

Content lives in `content/`. You shouldn't need to touch components to make updates.

| What | File |
| --- | --- |
| Tagline, booking email, social links, Spotify/YouTube IDs | `content/site.ts` |
| Tour dates | `content/shows.json`: add the date, IANA `timeZone`, venue, city, and ticket or RSVP URL; set `published` to `true`. Past dates move to the archive automatically. |
| Merch | Create and publish a Printify Pop-Up Store, complete Printify’s Stripe verification, then set `NEXT_PUBLIC_PRINTIFY_STORE_URL`. |
| Gallery photos, band photo | `content/gallery.ts` (put images in `public/photos/`) |
| Hero background video | `heroMedia` in `content/gallery.ts` (files in `public/videos/`) |
| Film details, trailer, screenings | `content/film.ts` |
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
| `public/videos/sand-drift-*` | [Mixkit #1929 “Beach sand close-up”](https://mixkit.co/free-stock-video/beach-sand-close-up-1929/) | Same Mixkit free license; warm-graded and loop-crossfaded for the Listen handoff |

To swap the hero video, start from the original download (never re-encode an encoded file), loop it with a crossfade, and export a 1080p WebM and MP4 for desktop plus a 720p MP4 for phones. The poster is the loop's first frame.

## Reusable components

- `SectionHeader`: eyebrow, display heading, tie-dye underline and optional action (light or deep tone)
- `ProductCard`: product photo, price, accessible size picker and "Add to bag"
- `EventCard`: date block, venue, city and ticket/RSVP button (`upcoming` or `past` variant)
- `SocialLinks`: icon links to every platform, optionally with labels
- Also: `SignupForm` (newsletter and film), `ContactForm`, `GalleryGrid` (masonry and lightbox), `YouTubeEmbed`, `SpotifyEmbed`, `Reveal`

## Design system

Colors are perceptual OKLCH ramps (sand, teal, coral, gold) defined in `app/globals.css`. Components use semantic tokens only (`bg-deep`, `text-brand`, `bg-highlight` and so on), never raw hues. Measured contrast for every text/background pair is listed in a comment above `:root`. All body text meets WCAG AA (4.5:1) and controls meet 3:1. Headings use Shrikhand and body text uses Figtree. Animations respect `prefers-reduced-motion`.

## Deploying

Push to GitHub and import the repo in Vercel, then add the environment variables above. Per-page Open Graph images, `sitemap.xml` and `robots.txt` are generated automatically.
