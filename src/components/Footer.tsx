import Link from "next/link";
import { products } from "@/content/products";
import { site } from "@/content/site";
import { Mark } from "@/components/Mark";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="wordmark" aria-label="Collab Create Financing, home">
              <Mark />
              <span className="wordmark-name">Collab Create Financing</span>
            </Link>
            <p>A UK credit broker. We introduce business owners to a panel of lenders and funding providers.</p>
            <p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
          <div>
            <h2>Finance</h2>
            <ul>
              <li>
                <Link href="/products/">All finance types</Link>
              </li>
              {products.map((product) => (
                <li key={product.slug}>
                  <Link href={`/products/${product.slug}/`}>{product.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Company</h2>
            <ul>
              <li>
                <Link href="/about/">About</Link>
              </li>
              <li>
                <Link href="/blog/">Insights</Link>
              </li>
              <li>
                <Link href="/careers/">Careers</Link>
              </li>
              <li>
                <Link href="/contact/">Contact</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2>Partners and legal</h2>
            <ul>
              <li>
                <Link href="/partners/">Become a partner</Link>
              </li>
              <li>
                <Link href="/careers/#sales-partner">Sales partner role</Link>
              </li>
              <li>
                <Link href="/privacy/">Privacy</Link>
              </li>
              <li>
                <Link href="/complaints/">Complaints</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="legal-note">
          <p>
            <strong>Collab Create Financing is a credit broker, not a lender, and works with a panel of lenders.</strong> The lender provides the funds and sets the terms.
          </p>
        </div>
        <div className="footer-base">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>{site.domain}</p>
        </div>
      </div>
    </footer>
  );
}
