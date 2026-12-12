import Link from "next/link";
import { BrokerNotice } from "@/components/BrokerNotice";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Photo } from "@/components/Photo";
import { products } from "@/content/products";
import { howItWorks, placeholders, sectors, whyBroker } from "@/content/site";
import { getPosts } from "@/lib/posts";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Business finance, matched to your business",
  absoluteTitle: "Collab Create Financing · Business finance, matched to your business",
  description:
    "Collab Create Financing helps UK business owners access funding from a panel of lenders. Loans, merchant cash advances, asset finance, invoice finance and commercial mortgages. We are a credit broker, not a lender.",
  path: "/",
  image: "/images/cafe.webp",
  imageAlt: "Staff and customers inside an independent café",
});

export default function HomePage() {
  const posts = getPosts().slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">UK commercial finance broker</p>
            <h1>Business finance, matched to your business.</h1>
            <p className="lede">
              Access funding from a panel of lenders and funding providers. Tell us what the money has to do, and we will match you with a provider that can consider it.
            </p>
            <ul className="hero-points">
              <li>We are a credit broker. The provider lends, or advances, on their own agreement.</li>
              <li>One conversation, then an introduction — not five versions of the same story.</li>
              <li>No obligation to take an offer. You decide after you have read it.</li>
            </ul>
          </div>
          <div className="docket" id="enquire">
            <p className="eyebrow">Enquiry</p>
            <h2 id="enquire-title">How much do you need?</h2>
            <p>A short note is enough. We reply from info@collabcreatefinancing.com. Nothing is agreed by sending this.</p>
            <EnquiryForm variant="quick" headingId="enquire-title" />
          </div>
        </div>
      </section>

      <figure className="photo-band">
        <Photo
          name="cafe"
          alt="Staff and customers inside an independent café, with a counter, plants and hanging lights"
          priority
        />
        <figcaption>
          Cafés, workshops, warehouses and sites — the businesses that ask a broker about funding. These photographs are not pictures of Collab Create Financing clients.
        </figcaption>
      </figure>

      <BrokerNotice />

      <section className="section" id="products">
        <div className="wrap">
          <div className="section-head">
            <p className="index">01</p>
            <h2>Finance you can ask a panel about</h2>
            <p className="lede">
              Each facility is provided by a lender or funder, not by Collab Create Financing. Figures you will see on the product pages are indicative and subject to that provider.
            </p>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.slug}>
                <Photo name={product.image} alt="" />
                <div className="product-card-body">
                  <h3>
                    <Link href={`/products/${product.slug}/`}>{product.title}</Link>
                  </h3>
                  <p>{product.card}</p>
                  <p className="meta">Indicative · subject to the provider</p>
                </div>
              </article>
            ))}
          </div>
          <p style={{ marginTop: "1.5rem" }}>
            <Link href="/products/">Compare all finance types</Link>
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} id="how-it-works">
        <div className="wrap">
          <div className="section-head">
            <p className="index">02</p>
            <h2>How an introduction works</h2>
            <p className="lede">Four steps. The provider makes the credit decision. We do not.</p>
          </div>
          <ol className="steps" style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {howItWorks.map((step, index) => (
              <li key={step.title}>
                <span className="num">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" style={{ background: "var(--white)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
        <div className="wrap why">
          <div>
            <p className="index">03</p>
            <h2>Why use a broker</h2>
            <p className="lede">One account of the business, then a provider who can actually consider that kind of facility.</p>
          </div>
          <div className="reasons">
            {whyBroker.map((reason) => (
              <div key={reason.title}>
                <h3>{reason.title}</h3>
                <p>{reason.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="index">04</p>
            <h2>Sectors we are asked about</h2>
            <p className="lede">The link on each is the facility we most often start with. It is a starting point, not a rule.</p>
          </div>
          <div className="sector-layout">
            <Photo name="construction" alt="Two construction workers among steel reinforcement on a building site" />
            <ul className="sector-list">
              {sectors.map((sector) => (
                <li key={sector.title}>
                  <Link href={sector.href}>
                    <strong>{sector.title}</strong>
                    <span>{sector.body}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <p className="index">05</p>
            <h2>What clients say</h2>
            <p className="lede">
              Named stories will be published here only with written consent. Nothing in these boxes is a review, a case study, or a promise of a similar outcome.
            </p>
          </div>
          <div className="quote-grid">
            {[1, 2, 3].map((slot) => (
              <blockquote className="quote" key={slot}>
                <p className="kicker">Placeholder — not a review</p>
                <p>{placeholders.testimonialQuote}</p>
                <footer>
                  {placeholders.testimonialWho}
                  <br />
                  {placeholders.testimonialFacility}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <p className="index">06</p>
            <h2>Read before you apply</h2>
            <p className="lede">Short guides on how these facilities actually work. No rate tables, because the provider sets the price.</p>
          </div>
          <div className="post-grid">
            {posts.map((post) => (
              <article className="post-card" key={post.slug}>
                <Photo name={post.image} alt="" />
                <div className="post-card-body">
                  <p className="kicker">{post.category}</p>
                  <h3>
                    <Link href={`/blog/${post.slug}/`}>{post.title}</Link>
                  </h3>
                  <p>{post.excerpt}</p>
                  <p className="meta">
                    {post.dateLabel} · {post.read} minute read
                  </p>
                </div>
              </article>
            ))}
          </div>
          <p style={{ marginTop: "1.5rem" }}>
            <Link href="/blog/">All insights</Link>
          </p>
        </div>
      </section>

      <section className="banner-split">
        <Link href="/partners/">
          <p className="eyebrow" style={{ color: "var(--paper)" }}>
            Partners
          </p>
          <h2>Introduce business finance. Be paid when it funds.</h2>
          <span className="more">How the partner desk works</span>
        </Link>
        <Link href="/careers/">
          <p className="eyebrow" style={{ color: "var(--paper)" }}>
            Careers
          </p>
          <h2>Work on the cases, not a script.</h2>
          <span className="more">See open roles</span>
        </Link>
      </section>
    </>
  );
}
