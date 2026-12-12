import Link from "next/link";
import { notFound } from "next/navigation";
import { Blocks } from "@/components/RichText";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Photo } from "@/components/Photo";
import { author } from "@/content/article-meta";
import { site } from "@/content/site";
import { getPost, getPosts } from "@/lib/posts";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMeta({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}/`,
    image: `/images/${post.image}.webp`,
    imageAlt: post.imageAlt,
  });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = post.related.map((item) => getPost(item)).filter((item) => item !== undefined);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    datePublished: post.date,
    dateModified: post.date,
    description: post.description,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/blog/${post.slug}/`,
    image: `${site.url}/images/${post.image}.webp`,
  };

  return (
    <>
      <header className="page-hero">
        <div className="wrap" style={{ maxWidth: "46rem" }}>
          <Breadcrumb
            items={[
              { href: "/", label: "Home" },
              { href: "/blog/", label: "Insights" },
              { label: post.title },
            ]}
          />
          <p className="eyebrow">{post.category}</p>
          <h1>{post.title}</h1>
          <p className="lede">{post.excerpt}</p>
          <p className="byline">
            <span>{author.name}</span>
            <span>{author.role}</span>
            <time dateTime={post.date}>{post.dateLabel}</time>
            <span>{post.read} minute read</span>
          </p>
          <p className="form-note">Author profile to be completed before publication.</p>
        </div>
      </header>
      <div className="frame">
        <Photo name={post.image} alt={post.imageAlt} priority />
      </div>
      <article className="section">
        <div className="wrap">
          <Blocks blocks={post.blocks} />
          <p className="note" style={{ marginTop: "2rem", maxWidth: "40rem" }}>
            General information for UK businesses. Not a quote, not advice to take a particular facility, and not an offer of finance. Collab Create Financing is a credit broker, not a lender.
          </p>
        </div>
      </article>
      {related.length ? (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <h2>Related</h2>
            <div className="post-grid">
              {related.map((item) => (
                <article className="plain-card" key={item.slug}>
                  <p className="kicker">{item.category}</p>
                  <h3>
                    <Link href={`/blog/${item.slug}/`}>{item.title}</Link>
                  </h3>
                  <p>{item.excerpt}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
