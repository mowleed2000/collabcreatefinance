import { Breadcrumb } from "@/components/Breadcrumb";
import { BlogIndex } from "@/components/BlogIndex";
import { getPosts } from "@/lib/posts";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Insights",
  description:
    "Plain-English guides to business loans, merchant cash advances, invoice finance and asset finance for UK SMEs. Written by Collab Create Financing, a credit broker.",
  path: "/blog/",
  image: "/images/desk.webp",
  imageAlt: "A hand writing a checklist in a notebook",
});

export default function BlogPage() {
  const posts = getPosts().map(({ blocks: _blocks, ...post }) => post);

  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "Insights" }]} />
          <p className="eyebrow">Notes</p>
          <h1>Read the facility before you compare the price.</h1>
          <p className="lede">
            These guides explain how the main types of business finance actually work. They are not quotes, and they do not name a rate, because the provider sets the price.
          </p>
        </div>
      </header>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <BlogIndex posts={posts} />
        </div>
      </section>
    </>
  );
}
