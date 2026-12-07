export interface Rgb {
  r: number;
  g: number;
  b: number;
  a: number;
}

export interface WaveTint {
  hex: string;
  glow: string;
  blend: "mix-blend-screen" | "mix-blend-multiply" | "mix-blend-soft-light";
  opacity: number;
}

/** Neutral fallback from the page shell — never a yellow/gold cast. */
export const DEFAULT_WAVE_TINT: WaveTint = {
  hex: "#d6cfc4",
  glow: "rgba(214, 207, 196, 0.16)",
  blend: "mix-blend-soft-light",
  opacity: 0.45,
};

function parseCssColor(value: string): Rgb | null {
  const comma = value.match(
    /rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/i
  );
  if (comma) {
    return {
      r: Number.parseFloat(comma[1]),
      g: Number.parseFloat(comma[2]),
      b: Number.parseFloat(comma[3]),
      a: comma[4] === undefined ? 1 : Number.parseFloat(comma[4]),
    };
  }

  const slash = value.match(
    /rgba?\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+%?))?\s*\)/i
  );
  if (!slash) {
    return null;
  }
  const alphaRaw = slash[4];
  const a = alphaRaw
    ? alphaRaw.endsWith("%")
      ? Number.parseFloat(alphaRaw) / 100
      : Number.parseFloat(alphaRaw)
    : 1;
  return {
    r: Number.parseFloat(slash[1]),
    g: Number.parseFloat(slash[2]),
    b: Number.parseFloat(slash[3]),
    a: Number.isFinite(a) ? a : 1,
  };
}

/** Resolve any CSS color (oklch, etc.) through the browser to sRGB. */
function resolveCssColor(value: string): Rgb | null {
  const direct = parseCssColor(value);
  if (direct) {
    return direct;
  }
  if (!value || value === "transparent" || value === "rgba(0, 0, 0, 0)") {
    return null;
  }
  if (typeof document === "undefined") {
    return null;
  }
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return null;
  }
  ctx.fillStyle = "#000000";
  ctx.fillStyle = value;
  return parseCssColor(ctx.fillStyle);
}

function toHex({ r, g, b }: Rgb) {
  const clamp = (n: number) =>
    Math.max(0, Math.min(255, Math.round(n)))
      .toString(16)
      .padStart(2, "0");
  return `#${clamp(r)}${clamp(g)}${clamp(b)}`;
}

/** Lighten/darken without shifting hue (no yellow cast). */
function scaleLightness(color: Rgb, factor: number): Rgb {
  return {
    r: Math.max(0, Math.min(255, color.r * factor)),
    g: Math.max(0, Math.min(255, color.g * factor)),
    b: Math.max(0, Math.min(255, color.b * factor)),
    a: 1,
  };
}

function luminance({ r, g, b }: Rgb) {
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

function isChrome(node: HTMLElement) {
  return Boolean(
    node.closest(
      'header, [data-slot="sheet-overlay"], [data-slot="sheet-content"], [data-slot="sheet-portal"]'
    )
  );
}

function sampleColorAt(x: number, y: number): Rgb | null {
  const stack = document.elementsFromPoint(x, y);
  for (const node of stack) {
    if (!(node instanceof HTMLElement) || isChrome(node)) {
      continue;
    }
    const style = getComputedStyle(node);
    const parsed = resolveCssColor(style.backgroundColor);
    if (parsed && parsed.a >= 0.12) {
      return { ...parsed, a: 1 };
    }
  }
  return null;
}

function sampleBackdropColor(): Rgb | null {
  const { innerWidth: w, innerHeight: h } = window;
  // Left strip where the waves show (menu sits on the right).
  const points: Array<[number, number]> = [
    [w * 0.1, h * 0.22],
    [w * 0.16, h * 0.38],
    [w * 0.12, h * 0.52],
    [w * 0.2, h * 0.66],
    [w * 0.08, h * 0.8],
  ];

  const samples: Rgb[] = [];
  for (const [x, y] of points) {
    const color = sampleColorAt(x, y);
    if (color) {
      samples.push(color);
    }
  }
  if (samples.length === 0) {
    // Fall back to main / body so every tab still gets a real page color.
    const main = document.querySelector("main");
    const fromMain = main
      ? resolveCssColor(getComputedStyle(main).backgroundColor)
      : null;
    if (fromMain && fromMain.a >= 0.12) {
      return { ...fromMain, a: 1 };
    }
    const fromBody = resolveCssColor(
      getComputedStyle(document.body).backgroundColor
    );
    if (fromBody && fromBody.a >= 0.12) {
      return { ...fromBody, a: 1 };
    }
    const fromRoot = resolveCssColor(
      getComputedStyle(document.documentElement).backgroundColor
    );
    if (fromRoot && fromRoot.a >= 0.12) {
      return { ...fromRoot, a: 1 };
    }
    return null;
  }

  const avg = samples.reduce(
    (acc, color) => ({
      r: acc.r + color.r,
      g: acc.g + color.g,
      b: acc.b + color.b,
      a: 1,
    }),
    { r: 0, g: 0, b: 0, a: 1 }
  );
  return {
    r: avg.r / samples.length,
    g: avg.g / samples.length,
    b: avg.b / samples.length,
    a: 1,
  };
}

function tintFromSample(sample: Rgb): WaveTint {
  const lum = luminance(sample);
  // Keep the sampled hue — only nudge brightness so waves stay readable.
  const wave = lum < 0.42 ? scaleLightness(sample, 1.45) : scaleLightness(sample, 0.82);

  return {
    hex: toHex(wave),
    glow: `rgba(${Math.round(sample.r)}, ${Math.round(sample.g)}, ${Math.round(sample.b)}, 0.2)`,
    blend: lum < 0.42 ? "mix-blend-screen" : "mix-blend-multiply",
    opacity: lum < 0.42 ? 0.62 : 0.48,
  };
}

/** Sample the page behind the menu *before* the overlay mounts. Works on every route. */
export function getMenuWaveTint(): WaveTint {
  const sample = sampleBackdropColor();
  return sample ? tintFromSample(sample) : DEFAULT_WAVE_TINT;
}
