/** Deployment prefix, for example `/collabcreatefinance` on GitHub Pages. Empty for a local build or a custom domain at the site root. */
export function basePathFromEnv(value: string | undefined = process.env.NEXT_PUBLIC_BASE_PATH): string {
  const raw = value?.trim() ?? "";
  if (!raw || raw === "/") return "";
  const withLeading = raw.startsWith("/") ? raw : `/${raw}`;
  return withLeading.replace(/\/+$/, "");
}

/** Prefix a root-relative URL. Leaves hashes, mail, and absolute URLs alone. */
export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${basePathFromEnv()}${path}`;
}
