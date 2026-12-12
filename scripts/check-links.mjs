import fs from "fs";
import path from "path";

const root = path.resolve("out");
const htmlFiles = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".html")) htmlFiles.push(full);
  }
}

walk(root);

const hrefs = new Set();
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  for (const match of html.matchAll(/href="([^"]+)"/g)) hrefs.add(match[1]);
}

const missing = [];
for (const href of hrefs) {
  if (
    href.startsWith("mailto:") ||
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("tel:") ||
    href.startsWith("#")
  ) {
    continue;
  }
  const [pathname] = href.split("#");
  const clean = pathname.split("?")[0];
  if (!clean || clean.startsWith("data:")) continue;
  const relative = clean.endsWith("/") ? `${clean}index.html` : clean;
  const target = path.join(root, relative);
  if (!fs.existsSync(target)) missing.push(`${href} -> ${relative}`);
}

if (missing.length) {
  console.error("Dead internal links:");
  for (const item of missing) console.error(`  ${item}`);
  process.exit(1);
}

console.log(`Checked ${htmlFiles.length} pages and ${hrefs.size} hrefs. No dead internal links.`);
