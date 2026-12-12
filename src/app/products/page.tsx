import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Photo } from "@/components/Photo";
import { products } from "@/content/products";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Finance for UK businesses",
  description:
    "Business loans, merchant cash advances, revenue-based finance, invoice finance, asset finance and commercial mortgages — introduced by Collab Create Financing, provided by a panel of lenders.",
  path: "/products/",
  image: "/images/warehouse.webp",
  imageAlt: "Pallet racking and storage bins inside a warehouse",
});

export default function ProductsPage() {
  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "Finance" }]} />
          <p className="eyebrow">The panel</p>
          <h1>Six ways a business can be funded. None of them are us lending.</h1>
          <p className="lede">
            Collab Create Financing matches the requirement to a type of finance, then introduces a provider who can consider it. The rows below are the shape of each product, not a quote.
          </p>
        </div>
      </header>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.slug}>
                <Photo name={product.image} alt="" />
                <div className="product-card-body">
                  <p className="kicker">{product.group}</p>
                  <h3>
                    <Link href={`/products/${product.slug}/`}>{product.title}</Link>
                  </h3>
                  <p>{product.card}</p>
                  <p className="meta">Indicative · subject to the provider</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <h2>How they differ</h2>
            <p className="lede">Use this to see the shape. Open the product page before you enquire.</p>
          </div>
          <div className="table-scroll" tabIndex={0} role="region" aria-label="How the facilities differ">
            <table className="compare">
              <thead>
                <tr>
                  <th scope="col">Facility</th>
                  <th scope="col">Often used for</th>
                  <th scope="col">You repay by</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.slug}>
                    <th scope="row">
                      <Link href={`/products/${product.slug}/`}>{product.title}</Link>
                    </th>
                    <td>{product.usedFor}</td>
                    <td>{product.repay}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: "1.5rem" }}>
            <Link className="btn" href="/contact/#enquire">
              Tell us the requirement
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
