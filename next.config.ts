import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
  images: {
    // Remote media currently lives on the existing NewAgeSys sites and Unsplash.
    // Move files into /public when the new site goes live and drop these.
    remotePatterns: [
      { protocol: "https", hostname: "newagesyssolutions.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "newagesysindia.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
  },
};

export default nextConfig;
