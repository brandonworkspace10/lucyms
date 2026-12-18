import "server-only";

import type { MerchColor, MerchProduct, MerchVariant } from "@/lib/merch";

/**
 * Pulls Lucy's products from the Printful API (PRINTFUL_API_TOKEN) and groups
 * products with the same name into one product whose colours are options.
 *
 * Works with both kinds of Printful store:
 * - Manual order / API stores:          /store/products
 * - Platform stores (Squarespace, etc.): /sync/products
 * and with account-level tokens (several stores, X-PF-Store-Id) as well as
 * store-level tokens.
 */
const API = "https://api.printful.com";
const REVALIDATE_SECONDS = 3600;
const SIZE_ORDER = [
  "XXS",
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "2XL",
  "XXL",
  "3XL",
  "XXXL",
  "4XL",
  "5XL",
  "6XL",
];

interface PrintfulResponse<T> {
  code: number;
  result: T;
  paging?: { total: number; offset: number; limit: number };
  error?: { message?: string };
}

class PrintfulError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function printful<T>(
  path: string,
  storeId?: number,
  revalidate = REVALIDATE_SECONDS
): Promise<PrintfulResponse<T>> {
  const token = process.env.PRINTFUL_API_TOKEN;
  if (!token) {
    throw new PrintfulError(0, "PRINTFUL_API_TOKEN is not set");
  }
  const res = await fetch(`${API}${path}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      ...(storeId ? { "X-PF-Store-Id": String(storeId) } : {}),
    },
    next: { revalidate, tags: ["printful"] },
  });
  const body = (await res
    .json()
    .catch(() => null)) as PrintfulResponse<T> | null;
  if (!(res.ok && body)) {
    throw new PrintfulError(
      res.status,
      body?.error?.message ??
        (body as { result?: string } | null)?.result?.toString() ??
        res.statusText
    );
  }
  return body;
}

interface StoreSummary {
  id: number;
  name: string;
  type: string;
}

interface ProductSummary {
  id: number;
  name: string;
  is_ignored?: boolean;
}

interface SyncVariant {
  id: number;
  name: string;
  retail_price: string | null;
  currency: string;
  is_ignored?: boolean;
  availability_status?: string;
  color?: string | null;
  size?: string | null;
  product?: {
    variant_id: number;
    product_id: number;
    image?: string;
    name?: string;
  };
  files?: {
    type: string;
    preview_url?: string | null;
    thumbnail_url?: string | null;
  }[];
}

interface SyncProductDetail {
  sync_product: {
    id: number;
    name: string;
    thumbnail_url?: string | null;
    is_ignored?: boolean;
  };
  sync_variants: SyncVariant[];
}

interface CatalogVariant {
  id: number;
  color: string | null;
  color_code: string | null;
  size: string | null;
}

/** Returns the stores this token can see, or [undefined] for a store-level token. */
async function getStores(): Promise<(StoreSummary | undefined)[]> {
  try {
    const { result } = await printful<StoreSummary[]>("/stores");
    return result.length > 0 ? result : [undefined];
  } catch {
    return [undefined];
  }
}

async function listAll(base: string, storeId?: number) {
  const items: ProductSummary[] = [];
  for (let offset = 0; ; offset += 100) {
    // Platform stores only list synced products unless asked for all.
    const status = base === "/sync/products" ? "&status=all" : "";
    const page = await printful<ProductSummary[]>(
      `${base}?limit=100&offset=${offset}${status}`,
      storeId
    );
    items.push(...page.result);
    if (!page.paging || offset + 100 >= page.paging.total) {
      return items;
    }
  }
}

/** Tries the API-store endpoint first, then the platform-store one. */
async function listProducts(storeId?: number) {
  for (const base of ["/store/products", "/sync/products"]) {
    try {
      return { base, items: await listAll(base, storeId) };
    } catch (error) {
      console.info(
        `[printful] ${base} unavailable for store ${storeId ?? "default"}:`,
        error instanceof Error ? error.message : error
      );
    }
  }
  return { base: null, items: [] };
}

const catalogCache = new Map<number, Promise<Map<number, CatalogVariant>>>();

/** Colour names, swatch codes and sizes from Printful's product catalog. */
function catalogVariants(productId: number) {
  let cached = catalogCache.get(productId);
  if (!cached) {
    cached = printful<{ variants: CatalogVariant[] }>(
      `/products/${productId}`,
      undefined,
      24 * 3600
    )
      .then(({ result }) => new Map(result.variants.map((v) => [v.id, v])))
      .catch(() => new Map());
    catalogCache.set(productId, cached);
  }
  return cached;
}

const LEADING_SEPARATOR = /^\s*[-/]\s*/;

/** Fallback when catalog data is missing: "Hoodie - Black / M" → Black, M. */
function parseVariantName(productName: string, variantName: string) {
  const rest = variantName.startsWith(productName)
    ? variantName.slice(productName.length)
    : variantName;
  const parts = rest
    .replace(LEADING_SEPARATOR, "")
    .split("/")
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length >= 2) {
    return { color: parts[0], size: parts.at(-1) ?? "" };
  }
  return { color: parts[0] ?? "", size: "" };
}

const toCents = (price: string | null) =>
  price ? Math.round(Number.parseFloat(price) * 100) : 0;

const groupKey = (name: string) =>
  name.normalize("NFKC").trim().replace(/\s+/g, " ").toLowerCase();

const slug = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function sizeRank(size: string) {
  const index = SIZE_ORDER.indexOf(size.toUpperCase());
  return index === -1 ? SIZE_ORDER.length : index;
}

async function loadDetail(base: string, id: number, storeId?: number) {
  const { result } = await printful<SyncProductDetail>(
    `${base}/${id}`,
    storeId
  );
  return result;
}

/** Runs tasks a few at a time to stay well under Printful's rate limit. */
async function mapLimited<T, R>(
  items: T[],
  limit: number,
  task: (item: T) => Promise<R>
) {
  const results: R[] = [];
  for (let i = 0; i < items.length; i += limit) {
    results.push(...(await Promise.all(items.slice(i, i + limit).map(task))));
  }
  return results;
}

async function loadAllDetails() {
  const details: SyncProductDetail[] = [];
  for (const store of await getStores()) {
    const { base, items } = await listProducts(store?.id);
    if (!base) {
      continue;
    }
    const visible = items.filter((item) => !item.is_ignored);
    details.push(
      ...(await mapLimited(visible, 5, (item) =>
        loadDetail(base, item.id, store?.id)
      ))
    );
    console.info(
      `[printful] store ${store ? `"${store.name}" (${store.type})` : "default"}: ${visible.length} products via ${base}`
    );
  }
  if (details.length === 0) {
    // Diagnostic: designs may be saved as product templates instead.
    try {
      const { result, paging } = await printful<{
        items?: {
          title: string;
          product_id: number;
          colors?: { color_name: string }[];
          sizes?: string[];
          available_variant_ids?: number[];
          mockup_file_url?: string | null;
        }[];
      }>("/product-templates?limit=100");
      const items = result.items ?? [];
      console.info(
        `[printful] no store products found; product templates in account: ${paging?.total ?? items.length}`
      );
      for (const t of items) {
        console.info(
          `[printful] template "${t.title}" (catalog ${t.product_id}): colors=[${(t.colors ?? []).map((c) => c.color_name).join(", ")}] sizes=[${(t.sizes ?? []).join(", ")}] variants=${t.available_variant_ids?.length ?? 0} mockup=${t.mockup_file_url ? "yes" : "no"}`
        );
      }
    } catch (error) {
      console.info(
        "[printful] product templates unavailable:",
        error instanceof Error ? error.message : error
      );
    }
  }
  return details;
}

function previewImage(
  product: SyncProductDetail["sync_product"],
  variant: SyncVariant
) {
  const preview = variant.files?.find((file) => file.type === "preview");
  return (
    preview?.preview_url ??
    preview?.thumbnail_url ??
    product.thumbnail_url ??
    variant.product?.image ??
    null
  );
}

async function describeVariant(productName: string, variant: SyncVariant) {
  const catalog = variant.product
    ? (await catalogVariants(variant.product.product_id)).get(
        variant.product.variant_id
      )
    : undefined;
  const parsed = parseVariantName(productName, variant.name);
  return {
    color: catalog?.color || variant.color || parsed.color || "Default",
    size: catalog?.size || variant.size || parsed.size || "One size",
    hex: catalog?.color_code ?? null,
  };
}

const isListed = (variant: SyncVariant) =>
  !variant.is_ignored && variant.availability_status !== "discontinued";

/** Adds one Printful product's variants to its same-named group. */
async function addToGroup(group: MerchProduct, detail: SyncProductDetail) {
  const { sync_product: product, sync_variants: variants } = detail;
  for (const variant of variants.filter(isListed)) {
    const {
      color: colorName,
      size,
      hex,
    } = await describeVariant(group.name, variant);
    const image = previewImage(product, variant);
    let color = group.colors.find(
      (c) => c.name.toLowerCase() === colorName.toLowerCase()
    );
    if (!color) {
      color = {
        name: colorName,
        hex,
        image,
        variants: [],
      } satisfies MerchColor;
      group.colors.push(color);
    }
    color.image ??= image;
    if (color.variants.some((v) => v.size === size)) {
      continue; // same colour + size listed twice: keep the first
    }
    group.currency = variant.currency || group.currency;
    color.variants.push({
      id: variant.id,
      size,
      price: toCents(variant.retail_price),
      available:
        !variant.availability_status ||
        variant.availability_status === "active",
    } satisfies MerchVariant);
  }
}

function finalize(product: MerchProduct): MerchProduct {
  const colors = product.colors.filter((color) => color.variants.length > 0);
  for (const color of colors) {
    color.variants.sort((a, b) => sizeRank(a.size) - sizeRank(b.size));
  }
  const prices = colors
    .flatMap((color) => color.variants.map((v) => v.price))
    .filter((price) => price > 0);
  return {
    ...product,
    colors,
    minPrice: prices.length ? Math.min(...prices) : 0,
    maxPrice: prices.length ? Math.max(...prices) : 0,
  };
}

export async function getMerch(): Promise<MerchProduct[]> {
  if (!process.env.PRINTFUL_API_TOKEN) {
    console.warn("[printful] PRINTFUL_API_TOKEN is not set; merch is empty.");
    return [];
  }
  try {
    const details = await loadAllDetails();
    const groups = new Map<string, MerchProduct>();
    for (const detail of details) {
      if (detail.sync_product.is_ignored) {
        continue;
      }
      const name = detail.sync_product.name.trim();
      const key = groupKey(name);
      let group = groups.get(key);
      if (!group) {
        group = {
          id: slug(name),
          name,
          currency: "USD",
          minPrice: 0,
          maxPrice: 0,
          colors: [],
        };
        groups.set(key, group);
      }
      await addToGroup(group, detail);
    }
    const products = [...groups.values()]
      .map(finalize)
      .filter((product) => product.colors.length > 0);
    console.info(
      `[printful] ${details.length} Printful products → ${products.length} on the site: ${products
        .map((p) => `${p.name} [${p.colors.map((c) => c.name).join(", ")}]`)
        .join("; ")}`
    );
    return products;
  } catch (error) {
    console.error(
      "[printful] Could not load products:",
      error instanceof PrintfulError
        ? `${error.status} ${error.message}`
        : error
    );
    return [];
  }
}
