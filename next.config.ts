import type { NextConfig } from "next";

function getImageRemotePatterns(): NonNullable<
  NextConfig["images"]
>["remotePatterns"] {
  const seen = new Set<string>();
  const patterns: NonNullable<NextConfig["images"]>["remotePatterns"] = [];

  const addUrl = (raw: string | undefined) => {
    if (!raw) return;

    try {
      const url = new URL(raw);
      const key = `${url.protocol}//${url.host}`;
      if (seen.has(key)) return;
      seen.add(key);

      patterns.push({
        protocol: url.protocol.replace(":", "") as "http" | "https",
        hostname: url.hostname,
        ...(url.port ? { port: url.port } : {}),
        pathname: "/**",
      });
    } catch {
      // ignore invalid URLs
    }
  };

  addUrl(process.env.NEXT_PUBLIC_API_URL);
  addUrl(process.env.NEXT_PUBLIC_APP_URL);

  return patterns;
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: getImageRemotePatterns(),
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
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