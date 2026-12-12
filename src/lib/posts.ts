import fs from "fs";
import path from "path";
import { parseBlocks, type Block } from "@/components/RichText";
import { articleMeta, formatDate, type PostSummary } from "@/content/article-meta";

export type Post = PostSummary & { blocks: Block[] };

function wordCount(blocks: Block[]) {
  const text = blocks
    .map((block) => (block.type === "ul" ? block.items.join(" ") : block.text))
    .join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}

let cache: Post[] | null = null;

export function getPosts(): Post[] {
  if (cache) return cache;
  const directory = path.join(process.cwd(), "src/content/articles");
  cache = articleMeta
    .map((article) => {
      const raw = fs.readFileSync(path.join(directory, `${article.slug}.md`), "utf8");
      const blocks = parseBlocks(raw);
      const read = Math.max(4, Math.round(wordCount(blocks) / 220));
      return { ...article, blocks, dateLabel: formatDate(article.date), read };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  return cache;
}

export function getPost(slug: string) {
  return getPosts().find((post) => post.slug === slug);
}
