import { spawnSync } from "node:child_process";
import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const projectDirectory = path.resolve(import.meta.dirname, "..");
const result = spawnSync(
  process.execPath,
  [path.join(projectDirectory, "node_modules/next/dist/bin/next"), "build"],
  {
    cwd: projectDirectory,
    env: { ...process.env, STATIC_EXPORT: "true" },
    stdio: "inherit",
  },
);
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);

const mediaDirectory = path.join(projectDirectory, "out/_next/static/media");
const sources = (await readdir(mediaDirectory)).filter((filename) =>
  /\.(png|jpe?g|webp|avif)$/i.test(filename),
);
// Match Next.js deviceSizes and the imageSizes in next.config.ts.
const widths = [
  32, 48, 64, 96, 128, 256, 384, 512, 640, 750, 828, 1080, 1200, 1920, 2048,
  3840,
];
sharp.concurrency(1);
for (const filename of sources) {
  const source = path.join(mediaDirectory, filename);
  for (const width of widths) {
    await sharp(source)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 85 })
      .toFile(`${source}.w${width}.webp`);
  }
}
const exportDirectory = path.join(projectDirectory, "out");
for (const filename of await readdir(exportDirectory, { recursive: true })) {
  if (!filename.endsWith(".html")) continue;
  const html = await readFile(path.join(exportDirectory, filename), "utf8");
  for (const [url] of html.matchAll(
    /\/_next\/static\/media\/[^\s"'<>]+?\.w\d+\.webp/g,
  )) {
    await access(path.join(exportDirectory, decodeURIComponent(url)));
  }
}
console.log(
  `Generated ${sources.length * widths.length} responsive WebP images.`,
);
