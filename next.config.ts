import type { NextConfig } from "next";

const isStaticExport = process.env.STATIC_EXPORT === "true";

const nextConfig: NextConfig = {
  ...(isStaticExport && { output: "export" }),
  experimental: {
    agentUpgrade: "security",
    turbopackFileSystemCacheForDev: false,
  },
  poweredByHeader: false,
  images: {
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 512],
    ...(isStaticExport && {
      loader: "custom",
      loaderFile: "./scripts/static-image-loader.ts",
    }),
  },
  ...(!isStaticExport && {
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
          ],
        },
      ];
    },
  }),
  cacheComponents: !isStaticExport,
  partialPrefetching: !isStaticExport,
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
