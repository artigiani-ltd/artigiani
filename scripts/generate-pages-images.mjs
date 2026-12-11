import {
  copyFile,
  mkdir,
  readFile,
  readdir,
  rename,
  stat,
  writeFile,
} from "node:fs/promises";
import { createHash, randomUUID } from "node:crypto";
import path from "node:path";
import sharp from "sharp";

const output = path.resolve("out");
const widths = [
  32, 48, 64, 96, 128, 256, 384, 512, 640, 750, 828, 1080, 1200, 1920, 2048,
  3840,
];

async function imageSources(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name === "_images") continue;
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await imageSources(filename)));
    else if (/\.(png|jpe?g|webp|avif)$/i.test(entry.name)) files.push(filename);
  }
  return files;
}

export async function generateImages() {
  const sources = await imageSources(output);
  let generated = 0;
  let cacheHits = 0;
  let encoded = 0;
  const pending = new Map();
  // Cache by content so imported images and their public originals are only encoded once.
  let nextSource = 0;
  async function encodeSources() {
    while (nextSource < sources.length) {
      const source = sources[nextSource++];
      const relative = path.relative(output, source);
      console.info(`Encoding ${relative}`);
      const destination = path.join(output, "_images", relative);
      await mkdir(destination, { recursive: true });
      const { width } = await sharp(source).metadata();
      if (!width) throw new Error(`Image dimensions missing: ${relative}`);
      const hash = createHash("sha256")
        .update(await readFile(source))
        .digest("hex");
      const cache = path.resolve(
        ".next/cache/pages-images/lossless-webp-v2",
        hash,
      );
      await mkdir(cache, { recursive: true });
      for (const requested of new Set([...widths, width])) {
        const actual = Math.min(requested, width);
        const cached = path.join(cache, `${actual}.webp`);
        if (!pending.has(cached)) {
          pending.set(
            cached,
            (async () => {
              try {
                await stat(cached);
                cacheHits++;
              } catch (error) {
                if (error.code !== "ENOENT") throw error;
                const temporary = `${cached}.${randomUUID()}.tmp`;
                await sharp(source)
                  .rotate()
                  .resize({ width: actual, withoutEnlargement: true })
                  .webp({ lossless: true, effort: 1 })
                  .toFile(temporary);
                await rename(temporary, cached);
                encoded++;
              }
            })(),
          );
        }
        await pending.get(cached);
        const filename = path.join(destination, `${requested}.webp`);
        await copyFile(cached, filename);
        if ((await stat(filename)).size > 25 * 1024 * 1024) {
          throw new Error(
            `Image exceeds Pages' 25 MiB asset limit: ${filename}`,
          );
        }
        generated++;
      }
    }
  }
  await Promise.all([encodeSources(), encodeSources()]);
  await writeFile(
    path.join(output, "_routes.json"),
    JSON.stringify({
      version: 1,
      include: ["/api/inquiry", "/api/inquiry/"],
      exclude: [],
    }),
  );
  await writeFile(
    path.join(output, "_headers"),
    "/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: DENY\n" +
      (process.env.SITE_INDEXABLE === "false"
        ? "  X-Robots-Tag: noindex\n"
        : "") +
      "/_next/static/*\n  Cache-Control: public, max-age=31536000, immutable\n/_images/images/*\n  Cache-Control: public, max-age=0, must-revalidate\n/_images/_next/static/media/*\n  Cache-Control: public, max-age=31536000, immutable\n",
  );
  console.info(
    `Generated ${generated} lossless responsive images from ${sources.length} sources; HD originals preserved.`,
  );
  console.info(`Image cache: ${cacheHits} reused, ${encoded} encoded.`);
}
