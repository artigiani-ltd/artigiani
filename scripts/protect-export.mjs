import { createHash } from "node:crypto";
import { readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// Static HTML cannot use per-request nonces. Trust only the inline scripts in this build.
export async function protectExport(directory) {
  for (const file of await readdir(directory, { recursive: true })) {
    if (!file.endsWith(".html")) continue;
    const path = join(directory, file);
    const html = await readFile(path, "utf8");
    const charset = /<head><meta charset="utf-8"\s*\/?>/i;
    if (!charset.test(html))
      throw new Error(`Unexpected document head in ${file}`);
    const hashes = new Set();
    for (const [, body] of html.matchAll(
      /<script\b[^>]*>([\s\S]*?)<\/script>/gi,
    )) {
      if (!body) continue;
      const digest = createHash("sha256")
        .update(body.replace(/\r\n?/g, "\n"))
        .digest("base64");
      hashes.add(`'sha256-${digest}'`);
    }
    const policy = [
      "default-src 'self'",
      "base-uri 'none'",
      "object-src 'none'",
      "form-action 'self'",
      "img-src 'self' data:",
      "connect-src 'self' https://cloudflareinsights.com",
      "style-src 'self' 'unsafe-inline'",
      "frame-src https://challenges.cloudflare.com",
      `script-src 'self' https://challenges.cloudflare.com https://static.cloudflareinsights.com ${[...hashes].join(" ")}`,
    ].join("; ");
    const meta = `<meta http-equiv="Content-Security-Policy" content="${policy}"/>`;
    await writeFile(
      path,
      html.replace(charset, (head) => head + meta),
    );
  }
}
