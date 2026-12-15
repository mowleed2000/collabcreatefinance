import Link from "next/link";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Missing page",
  description: "This address is outside the Collab Create Financing website.",
  path: "/404/",
});

export default function NotFound() {
  return (
    <header className="page-hero" style={{ paddingBottom: "5rem" }}>
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1>We have moved that page.</h1>
        <p className="lede">Use the links below for the finance pages and the enquiry form.</p>
        <ul className="ticks" style={{ maxWidth: "28rem" }}>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/products/">Finance types</Link>
          </li>
          <li>
            <Link href="/contact/">Contact</Link>
          </li>
          <li>
            <Link href="/partners/">Partners</Link>
          </li>
          <li>
            <Link href="/blog/">Insights</Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
