import "server-only";

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { BlobPreconditionFailedError, get, put } from "@vercel/blob";
import type { Show } from "@/content/shows";

/**
 * Shows live in one private JSON file in Vercel Blob, so Lucy can edit them
 * from /admin without a redeploy. Locally (no BLOB_READ_WRITE_TOKEN) they're
 * kept in .data/shows.json instead.
 */
const BLOB_PATH = "calendar/shows.json";
const LOCAL_FILE = path.join(process.cwd(), ".data", "shows.json");

interface Snapshot {
  shows: Show[];
  /** Blob ETag, used so two saves can't silently overwrite each other. */
  etag: string | null;
}

const hasBlobToken = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

async function readSnapshot(): Promise<Snapshot> {
  if (!hasBlobToken()) {
    try {
      const raw = await readFile(LOCAL_FILE, "utf8");
      return { shows: JSON.parse(raw).shows ?? [], etag: null };
    } catch {
      return { shows: [], etag: null };
    }
  }
  const result = await get(BLOB_PATH, { access: "private", useCache: false });
  if (!result || result.statusCode !== 200) {
    return { shows: [], etag: null };
  }
  const data = await new Response(result.stream).json();
  return { shows: data.shows ?? [], etag: result.blob.etag };
}

export async function loadShows(): Promise<Show[]> {
  try {
    return (await readSnapshot()).shows;
  } catch (error) {
    console.error("[shows] Could not load shows.", error);
    return [];
  }
}

export class ShowsConflictError extends Error {}

/** Read the current list, apply `change`, and save it back. */
export async function updateShows(change: (shows: Show[]) => Show[]) {
  const { shows, etag } = await readSnapshot();
  const next = change(shows);
  const body = JSON.stringify({ shows: next }, null, 2);

  if (!hasBlobToken()) {
    await mkdir(path.dirname(LOCAL_FILE), { recursive: true });
    await writeFile(LOCAL_FILE, body);
    return next;
  }
  try {
    await put(BLOB_PATH, body, {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: false,
      cacheControlMaxAge: 60,
      ...(etag ? { ifMatch: etag } : { allowOverwrite: false }),
    });
  } catch (error) {
    if (error instanceof BlobPreconditionFailedError) {
      throw new ShowsConflictError(
        "The calendar changed while you were editing."
      );
    }
    throw error;
  }
  return next;
}

/** False on Vercel when no Blob store is connected — saving would fail. */
export function storageReady() {
  return hasBlobToken() || !process.env.VERCEL;
}
