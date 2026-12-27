import { spawnSync } from "node:child_process";
import { copyFile, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { parseEnv } from "node:util";
import { generateImages } from "./generate-pages-images.mjs";
import { protectExport } from "./protect-export.mjs";

async function flattenSegments(directory, destination, prefix) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    const exportedName = `${prefix}.${entry.name}`;
    if (entry.isDirectory()) {
      await flattenSegments(filename, destination, exportedName);
    } else {
      await copyFile(filename, path.join(destination, exportedName));
    }
  }
}

async function normalizeSegmentPaths(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const filename = path.join(directory, entry.name);
    if (entry.name.startsWith("__next.")) {
      // Next 16.4's Windows export leaves backslashes in segment-prefetch filenames.
      await flattenSegments(filename, directory, entry.name);
    } else {
      await normalizeSegmentPaths(filename);
    }
  }
}

if (!process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) {
  try {
    // Share only the public key with Next.js; runtime secrets stay in Wrangler's .dev.vars.
    const localEnv = parseEnv(await readFile(".dev.vars", "utf8"));
    if (localEnv.NEXT_PUBLIC_TURNSTILE_SITE_KEY) {
      process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY =
        localEnv.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
    }
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}

if (
  (process.env.CF_PAGES === "1" || process.env.SITE_INDEXABLE === "true") &&
  !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim()
) {
  throw new Error(
    "Set NEXT_PUBLIC_TURNSTILE_SITE_KEY before publishing the inquiry form.",
  );
}

const result = spawnSync(
  process.execPath,
  ["node_modules/next/dist/bin/next", "build"],
  {
    stdio: "inherit",
    env: { ...process.env, BUILD_TARGET: "cloudflare-pages" },
  },
);
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);
if (process.platform === "win32") await normalizeSegmentPaths("out");
await protectExport("out");
await generateImages();
