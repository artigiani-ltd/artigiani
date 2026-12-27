import type { NextConfig } from "next";

const isPagesBuild = process.env.BUILD_TARGET === "cloudflare-pages";

const nextConfig: NextConfig = {
  ...(isPagesBuild && { output: "export", env: { PAGES_EXPORT: "true" } }),
  experimental: {
    agentUpgrade: "security",
    turbopackFileSystemCacheForDev: false,
  },
  poweredByHeader: false,
  images: {
    ...(isPagesBuild && {
      loader: "custom",
      loaderFile: "./src/app/image-loader.ts",
    }),
    imageSizes: [32, 48, 64, 96, 128, 256, 288, 384, 512],
    qualities: [75, 85],
  },
  ...(!isPagesBuild && {
    async headers() {
      return [
        {
          source: "/:path*",
          headers: [
            { key: "X-Content-Type-Options", value: "nosniff" },
            {
              key: "Referrer-Policy",
              value: "strict-origin-when-cross-origin",
            },
            { key: "X-Frame-Options", value: "DENY" },
            {
              key: "Content-Security-Policy",
              value:
                "frame-ancestors 'none'; base-uri 'none'; object-src 'none'; form-action 'self'",
            },
            {
              key: "Permissions-Policy",
              value: "camera=(), microphone=(), geolocation=()",
            },
          ],
        },
      ];
    },
  }),
  cacheComponents: !isPagesBuild,
  partialPrefetching: !isPagesBuild,
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
