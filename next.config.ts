import path from "node:path";
import type { NextConfig } from "next";

/**
 * Two ways to build:
 * - Default (`npm run build`): a normal Next.js app, for Vercel or any Node host.
 * - GitHub Pages (`GITHUB_PAGES=true`): a static export into ./out, served from
 *   the NEXT_PUBLIC_BASE_PATH sub-folder. Used by .github/workflows/pages.yml.
 */
const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = isGitHubPages
  ? {
      output: "export",
      basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
      trailingSlash: true,
      // No server on Pages, so images are served as they are, not resized on demand.
      images: { unoptimized: true },
      env: { NEXT_PUBLIC_STATIC_EXPORT: "true" },
      // A static export cannot contain server actions, so the contact form's
      // sending code is replaced with a plain stand-in for this build only.
      webpack(config, { webpack }) {
        config.plugins.push(
          new webpack.NormalModuleReplacementPlugin(/^\.\/actions$/, (resource: { request: string; context: string }) => {
            if (/[\\/]app[\\/]contact$/.test(resource.context)) {
              resource.request = path.resolve(process.cwd(), "src/app/contact/actions.static.ts");
            }
          }),
        );
        return config;
      },
    }
  : {};

export default nextConfig;
