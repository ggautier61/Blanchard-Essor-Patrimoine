import type { NextConfig } from "next";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://ggautier61.github.io/Blanchard-Essor-Patrimoine"
).replace(/\/$/, "");

const basePath =
  process.env.PAGES_BASE_PATH || new URL(siteUrl).pathname.replace(/\/$/, "") || undefined;

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
