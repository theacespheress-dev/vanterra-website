/**
 * Hosting-dependent paths.
 *
 * On GitHub Pages the site lives in a sub-folder (/vanterra-website), set by
 * NEXT_PUBLIC_BASE_PATH in the Pages workflow. Next.js adds that prefix to
 * <Link> and to imported images automatically, but not to plain string paths
 * such as files in /public, so wrap those with `asset()`.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** True for the static GitHub Pages build, where there is no server. */
export const isStaticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

/** Prefix a path to a file in /public with the base path. */
export const asset = (path: string) => `${basePath}${path}`;
