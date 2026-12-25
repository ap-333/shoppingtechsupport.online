import type { NextConfig } from "next";

/** Exported as plain files to `out/` for GitHub Pages: no server at runtime. */
const nextConfig: NextConfig = {
  output: "export",
  // Writes /about/index.html, which GitHub Pages serves without ambiguity.
  trailingSlash: true,
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
