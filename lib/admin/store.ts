/**
 * Reads and saves the editor's two files: lib/data/product-extras.json and lib/data/guides.json.
 *
 * On the live site, a save is a commit to the GitHub repository (GITHUB_TOKEN, a key limited to
 * this repository). Vercel then rebuilds the site, so the change is live about a minute later, and
 * every save stays in the repository's history.
 * On a developer's machine (no GITHUB_TOKEN, or ADMIN_LOCAL_SAVE=true) it writes the files on disk.
 * Server-only.
 */
import { promises as fs } from "node:fs";
import path from "node:path";
import bundledExtras from "@/lib/data/product-extras.json";
import bundledGuides from "@/lib/data/guides.json";
import type { ProductExtras } from "@/lib/extras";
import type { Guide } from "@/lib/content";

export const EXTRAS_FILE = "lib/data/product-extras.json";
export const GUIDES_FILE = "lib/data/guides.json";

type DataFile = typeof EXTRAS_FILE | typeof GUIDES_FILE;
export type ExtrasData = Record<string, ProductExtras>;

const token = () => process.env.GITHUB_TOKEN ?? "";
const repo = () => process.env.GITHUB_REPO ?? "abdurrehman7588/shahpara";
const branch = () => process.env.GITHUB_BRANCH ?? "main";
const localSave = () => !token() && (process.env.NODE_ENV !== "production" || process.env.ADMIN_LOCAL_SAVE === "true");

/** Whether saves can work here, and where they go. */
export function saveTarget(): "github" | "local" | "none" {
  if (token()) return "github";
  return localSave() ? "local" : "none";
}

export class SaveError extends Error {}

const bundled: Record<DataFile, unknown> = { [EXTRAS_FILE]: bundledExtras, [GUIDES_FILE]: bundledGuides };

async function github(url: string, init?: RequestInit) {
  return fetch(`https://api.github.com/repos/${repo()}/contents/${url}`, {
    ...init,
    cache: "no-store",
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token()}`,
      "X-GitHub-Api-Version": "2022-11-28",
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
    },
  });
}

/** How the file is laid out, so a save changes only the lines that were edited. */
type Layout = { indent: number; newline: string };
const layoutOf = (text: string): Layout => ({
  indent: text.match(/\n( +)\S/)?.[1].length ?? 2,
  newline: text.includes("\r\n") ? "\r\n" : "\n",
});

type Loaded<T> = { data: T; sha?: string; layout: Layout };

async function readFile<T>(file: DataFile): Promise<Loaded<T>> {
  const target = saveTarget();
  if (target === "github") {
    const res = await github(`${file}?ref=${encodeURIComponent(branch())}`);
    if (!res.ok) throw new SaveError(`Couldn't read ${file} from GitHub (${res.status}). Check GITHUB_TOKEN.`);
    const json = (await res.json()) as { content: string; sha: string };
    const text = Buffer.from(json.content, "base64").toString("utf8");
    return { data: JSON.parse(text) as T, sha: json.sha, layout: layoutOf(text) };
  }
  if (target === "local") {
    const text = await fs.readFile(path.join(process.cwd(), file), "utf8");
    return { data: JSON.parse(text) as T, layout: layoutOf(text) };
  }
  // Saving isn't set up: show what the site was built with.
  return { data: structuredClone(bundled[file]) as T, layout: { indent: 2, newline: "\n" } };
}

async function writeFile(file: DataFile, data: unknown, message: string, sha: string | undefined, layout: Layout) {
  const text = (JSON.stringify(data, null, layout.indent) + "\n").replace(/\n/g, layout.newline);
  const target = saveTarget();
  if (target === "local") return fs.writeFile(path.join(process.cwd(), file), text, "utf8");
  if (target === "none") throw new SaveError("Saving isn't set up yet: GITHUB_TOKEN is missing in Vercel.");
  const res = await github(file, {
    method: "PUT",
    body: JSON.stringify({ message, content: Buffer.from(text, "utf8").toString("base64"), sha, branch: branch() }),
  });
  if (res.status === 409 || res.status === 422) return "conflict" as const;
  if (!res.ok) throw new SaveError(`GitHub refused the save (${res.status}). Check GITHUB_TOKEN.`);
}

/** Reads the latest file, applies one change and saves it; tries again once if someone saved in between. */
async function update<T>(file: DataFile, change: (current: T) => T, message: string) {
  for (let attempt = 0; attempt < 2; attempt++) {
    const { data, sha, layout } = await readFile<T>(file);
    if ((await writeFile(file, change(data), message, sha, layout)) !== "conflict") return;
  }
  throw new SaveError("Someone else saved at the same moment. Please try again.");
}

export const readExtras = async () => (await readFile<ExtrasData>(EXTRAS_FILE)).data;
export const readGuides = async () => (await readFile<Guide[]>(GUIDES_FILE)).data;

/** Saves one product's extras; an all-empty entry is removed from the file. */
export function saveExtras(id: number, extras: ProductExtras, productName: string) {
  return update<ExtrasData>(
    EXTRAS_FILE,
    (all) => {
      const next = { ...all };
      if (Object.keys(extras).length) next[String(id)] = extras;
      else delete next[String(id)];
      return next;
    },
    `Editor: update extras for ${productName}`,
  );
}

/** Saves one guide: replaces the one with the same slug, or adds it at the end. */
export function saveGuide(guide: Guide, isNew: boolean) {
  return update<Guide[]>(
    GUIDES_FILE,
    (all) => {
      const i = all.findIndex((g) => g.slug === guide.slug);
      if (isNew && i >= 0) throw new SaveError("A guide with this web address already exists.");
      if (!isNew && i < 0) throw new SaveError("This guide no longer exists.");
      return i >= 0 ? all.map((g, j) => (j === i ? guide : g)) : [...all, guide];
    },
    `Editor: ${isNew ? "add" : "update"} guide "${guide.title}"`,
  );
}
