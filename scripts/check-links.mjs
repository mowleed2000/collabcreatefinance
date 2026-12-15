import fs from "fs";
import path from "path";

const root = path.resolve("out");

function normalizeBase(value) {
  const raw = (value ?? "").trim();
  if (!raw || raw === "/") return "";
  const withLeading = raw.startsWith("/") ? raw : `/${raw}`;
  return withLeading.replace(/\/+$/, "");
}

function detectBase(html) {
  const match = html.match(/(?:href|src)="(\/[^"]+?)\/_next\//);
  return match ? match[1] : "";
}

const indexHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");
const base = normalizeBase(process.env.NEXT_PUBLIC_BASE_PATH) || detectBase(indexHtml);

const htmlFiles = [];
const cssFiles = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".html")) htmlFiles.push(full);
    else if (entry.name.endsWith(".css")) cssFiles.push(full);
  }
}

walk(root);

const refs = [];

function addRef(from, raw) {
  if (!raw) return;
  refs.push({ from, raw });
}

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  for (const match of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) addRef(file, match[1]);
  for (const match of html.matchAll(/\ssrc[Ss]et="([^"]*)"/g)) {
    for (const part of match[1].split(",")) {
      const url = part.trim().split(/\s+/)[0];
      addRef(file, url);
    }
  }
}

for (const file of cssFiles) {
  const css = fs.readFileSync(file, "utf8");
  for (const match of css.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g)) {
    addRef(file, match[2]);
  }
}

function skip(url) {
  return (
    !url ||
    url.startsWith("mailto:") ||
    url.startsWith("http://") ||
    url.startsWith("https://") ||
    url.startsWith("tel:") ||
    url.startsWith("#") ||
    url.startsWith("data:") ||
    url.startsWith("blob:")
  );
}

function insideRoot(target) {
  const resolved = path.resolve(target);
  return resolved === root || resolved.startsWith(root + path.sep);
}

const missing = [];

for (const { from, raw } of refs) {
  if (skip(raw)) continue;
  const noHash = raw.split("#")[0];
  if (!noHash) continue;
  let pathname = noHash.split("?")[0];
  if (!pathname) continue;
  try {
    pathname = decodeURIComponent(pathname);
  } catch {
    // Keep the raw path when it is not valid percent-encoding.
  }

  let diskPath;
  if (pathname.startsWith("/")) {
    let local = pathname;
    if (base) {
      if (local === base) local = "/";
      else if (local.startsWith(`${base}/`)) local = local.slice(base.length) || "/";
      else {
        missing.push(`${path.relative(root, from)}: ${raw} (missing base path ${base})`);
        continue;
      }
    }
    const relative = local.replace(/^\/+/, "");
    diskPath = relative.endsWith("/") || relative === "" ? path.join(root, relative, "index.html") : path.join(root, relative);
    if (fs.existsSync(diskPath) && fs.statSync(diskPath).isDirectory()) {
      diskPath = path.join(diskPath, "index.html");
    }
  } else {
    diskPath = path.resolve(path.dirname(from), pathname);
  }

  if (!insideRoot(diskPath) || !fs.existsSync(diskPath) || fs.statSync(diskPath).isDirectory()) {
    missing.push(`${path.relative(root, from)}: ${raw}`);
  }
}

if (!fs.existsSync(path.join(root, ".nojekyll"))) {
  missing.push("out/.nojekyll is missing");
}

if (missing.length) {
  console.error(`Dead internal links or assets (base path: ${base || "(none)"}):`);
  for (const item of missing) console.error(`  ${item}`);
  process.exit(1);
}

console.log(
  `Checked ${htmlFiles.length} pages, ${refs.length} references. Base path: ${base || "(none)"}. No dead internal links or assets.`,
);
