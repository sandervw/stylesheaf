import { fileURLToPath } from "node:url";
import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  output: "export",
  reactStrictMode: true,
  experimental: { inlineCss: true },
  turbopack: {
    root: fileURLToPath(new URL("..", import.meta.url)),
    resolveAlias: { "@/lib/utils": "./lib/class-names.ts" },
  },
};

export default withMDX(config);
