import { ImageResponse } from "next/og";
import { site } from "@/content/site";

const ogSize = { width: 1200, height: 630 };
const FONT_URL_RE = /src: url\((.+?)\) format\('(?:opentype|truetype)'\)/;

// Satori can't read CSS variables; these mirror the sRGB values of the tokens in globals.css.
const colors = {
  deep: "#4F888E",
  text: "#fbf6ee",
  gold: "#edc885",
  coral: "#eb6d4b",
  teal: "#71a2a7",
};

async function loadDisplayFont(text: string) {
  try {
    const css = await (
      await fetch(
        `https://fonts.googleapis.com/css2?family=Fraunces:wght@600&text=${encodeURIComponent(text)}`
      )
    ).text();
    const url = css.match(FONT_URL_RE)?.[1];
    if (!url) {
      return null;
    }
    return await (await fetch(url)).arrayBuffer();
  } catch {
    return null;
  }
}

export async function renderOgImage({
  title,
  eyebrow,
}: {
  title: string;
  eyebrow?: string;
}) {
  const text = ["LM", site.name, title, eyebrow ?? ""].join(" ");
  const font = await loadDisplayFont(text + text.toUpperCase());
  const display = font ? "Fraunces" : "serif";

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        backgroundColor: colors.deep,
        backgroundImage: `radial-gradient(circle at 85% 15%, ${colors.coral} 0%, transparent 35%), radial-gradient(circle at 95% 95%, ${colors.gold} 0%, transparent 30%), radial-gradient(circle at 60% 110%, ${colors.teal} 0%, transparent 35%)`,
        color: colors.text,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <div
          style={{
            display: "flex",
            width: 96,
            height: 96,
            padding: 6,
            borderRadius: 999,
            backgroundImage: `linear-gradient(135deg, ${colors.coral}, ${colors.gold}, ${colors.teal})`,
          }}
        >
          <div
            style={{
              display: "flex",
              flex: 1,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 999,
              backgroundColor: colors.deep,
              fontSize: 36,
              fontFamily: display,
            }}
          >
            LM
          </div>
        </div>
        <div style={{ fontSize: 36, fontFamily: display }}>{site.name}</div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 16,
          maxWidth: 900,
        }}
      >
        {eyebrow ? (
          <div
            style={{
              fontSize: 26,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: colors.gold,
              fontFamily: display,
            }}
          >
            {eyebrow}
          </div>
        ) : null}
        <div
          style={{
            fontSize: 84,
            lineHeight: 1.05,
            fontFamily: display,
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 12,
            height: 10,
            width: 180,
            borderRadius: 999,
            backgroundImage: `linear-gradient(90deg, ${colors.teal}, ${colors.gold}, ${colors.coral})`,
          }}
        />
      </div>
    </div>,
    {
      ...ogSize,
      fonts: font
        ? [{ name: "Fraunces", data: font, style: "normal", weight: 600 }]
        : [],
    }
  );
}
