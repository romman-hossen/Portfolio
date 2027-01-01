/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // One 404 page for URLs that match no route (the root layout lives under [lang]).
    globalNotFound: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // English is the default language and lives at the root. Bangla lives at /bn.
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/en" },
        { source: "/projects/:slug", destination: "/en/projects/:slug" },
        // The English OG image is generated under /en, which redirects to /. Serve it from the root.
        { source: "/opengraph-image", destination: "/en/opengraph-image" },
      ],
    };
  },
};

export default nextConfig;
