import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  env: {
    // PostHog's public project key is needed by the browser SDK.
    POSTHOG_API_KEY: process.env.POSTHOG_API_KEY ?? "",
  },
  skipTrailingSlashRedirect: true,
  images: {
    // AVIF where the browser takes it, WebP everywhere else.
    formats: ["image/avif", "image/webp"],
  },
  // Pages of the old site that search engines still know. The first match wins.
  async redirects() {
    return [
      {
        source: "/work/enkryptify",
        destination: "/blog/why-enkryptify-failed",
        permanent: true,
      },
      { source: "/work/:path*", destination: "/", permanent: true },
      { source: "/videos", destination: "/", permanent: true },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/sky-events/static/:path*",
        destination: "https://eu-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/sky-events/array/:path*",
        destination: "https://eu-assets.i.posthog.com/array/:path*",
      },
      {
        source: "/sky-events/:path*",
        destination: "https://eu.i.posthog.com/:path*",
      },
    ];
  },
};

export default nextConfig;
