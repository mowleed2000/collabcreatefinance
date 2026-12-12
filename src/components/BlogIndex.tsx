"use client";

import Link from "next/link";
import { useState } from "react";
import { Photo } from "@/components/Photo";
import { categories, type PostSummary } from "@/content/article-meta";

export function BlogIndex({ posts }: { posts: PostSummary[] }) {
  const [category, setCategory] = useState("All");
  const visible = category === "All" ? posts : posts.filter((post) => post.category === category);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter articles by category">
        {["All", ...categories].map((item) => (
          <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>
            {item}
          </button>
        ))}
      </div>
      {visible.length === 0 ? <p>No articles in this category yet.</p> : null}
      <div className="post-grid">
        {visible.map((post) => (
          <article className="post-card" key={post.slug}>
            <Photo name={post.image} alt="" />
            <div className="post-card-body">
              <p className="kicker">{post.category}</p>
              <h2>
                <Link href={`/blog/${post.slug}/`}>{post.title}</Link>
              </h2>
              <p>{post.excerpt}</p>
              <p className="meta">
                {post.dateLabel} · {post.read} minute read
              </p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
