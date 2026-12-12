import Link from "next/link";
import { products } from "@/content/products";
import { placeholders, site } from "@/content/site";
import { Mark } from "@/components/Mark";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="wordmark" aria-label="Calabrate Financing, home">
              <Mark />
              <span>
                <span className="wordmark-name">Calabrate</span>
                <span className="wordmark-sub">Financing</span>
              </span>
            </Link>
            <p>
              A UK credit broker. We help business owners access funding from a panel of lenders and funding providers. We do not lend.
            </p>
            <p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <br />
              {placeholders.phone}
              <br />
              {placeholders.address}
              <br />
              {placeholders.hours}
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
                <Link href="/complaints/">Complaints and regulatory</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="draft-note">
          <p>
            <strong>Calabrate Financing is a credit broker, not a lender.</strong> Finance is subject to status. We may receive a commission from lenders. {placeholders.companyNumber} / {placeholders.fca}. {placeholders.financialPromotion}
          </p>
          <p>
            {placeholders.clientMoney} {placeholders.ico}. This draft website stores nothing you type into a form. Sending an enquiry opens an email to {site.email}. {placeholders.formEndpoint}
          </p>
        </div>
        <div className="footer-base">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>{site.domain}</p>
        </div>
      </div>
    </footer>
  );
}
