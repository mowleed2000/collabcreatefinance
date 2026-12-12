import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FaqList } from "@/components/FaqList";
import { Photo } from "@/components/Photo";
import { getProduct, products } from "@/content/products";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return pageMeta({
    title: product.title,
    description: product.description,
    path: `/products/${product.slug}/`,
    image: `/images/${product.image}.webp`,
    imageAlt: product.imageAlt,
  });
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const related = product.related.map((item) => getProduct(item)).filter((item) => item !== undefined);

  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <Breadcrumb
            items={[
              { href: "/", label: "Home" },
              { href: "/products/", label: "Finance" },
              { label: product.title },
            ]}
          />
          <p className="eyebrow">{product.group}</p>
          <h1>{product.title}</h1>
          <p className="lede">{product.lede}</p>
          <div className="actions">
            <a className="btn" href="#enquire">
              Enquire about this
            </a>
            <Link className="btn btn-secondary" href="/products/">
              All finance types
            </Link>
          </div>
        </div>
      </header>
      <div className="frame">
        <Photo name={product.image} alt={product.imageAlt} priority />
      </div>
      <section className="section">
        <div className="wrap split-copy">
          <div>
            <h2>What it is</h2>
            {product.what.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
          <div>
            <h2>Who it suits</h2>
            <ul className="ticks">
              {product.suits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap two">
          <div>
            <h2>When to think twice</h2>
            {product.caution.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
          <div>
            <h2>Typical shape</h2>
            <p>Indicative of how this kind of finance is usually structured. Not a quote, not a representative example, and not an offer from Collab Create Financing. Every term is set by the provider and is subject to status.</p>
            <dl className="specs">
              {product.features.map((feature) => (
                <div key={feature.label}>
                  <dt>{feature.label}</dt>
                  <dd>{feature.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap two">
          <div>
            <h2>What you will need</h2>
            <ul className="ticks">
              {product.eligibility.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>How it works</h2>
            <ol className="ticks">
              {product.steps.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}.</strong> {step.body}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: "48rem" }}>
          <h2>Questions</h2>
          <FaqList items={product.faqs} idPrefix={product.slug} />
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>Related</h2>
          <div className="product-grid">
            {related.map((item) => (
              <article className="plain-card" key={item.slug}>
                <p className="kicker">{item.group}</p>
                <h3>
                  <Link href={`/products/${item.slug}/`}>{item.title}</Link>
                </h3>
                <p>{item.card}</p>
              </article>
            ))}
          </div>
          {product.reading.length ? (
            <p style={{ marginTop: "1.5rem" }}>
              Further reading:{" "}
              {product.reading.map((item, index) => (
                <span key={item.href}>
                  {index > 0 ? " · " : null}
                  <Link href={item.href}>{item.title}</Link>
                </span>
              ))}
            </p>
          ) : null}
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }} id="enquire">
        <div className="wrap two">
          <div>
            <p className="eyebrow">Enquiry</p>
            <h2 id="product-enquire">Ask about {product.title.toLowerCase()}</h2>
            <p>
              Tell us the outline. We will say whether this is the right shape, and which provider on the panel can consider it. Sending the form does not create an application.
            </p>
          </div>
          <div className="docket">
            <EnquiryForm variant="product" product={product.title} headingId="product-enquire" />
          </div>
        </div>
      </section>
    </>
  );
}
