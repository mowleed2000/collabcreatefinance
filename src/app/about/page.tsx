import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Photo } from "@/components/Photo";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About",
  description:
    "Collab Create Financing is a UK credit broker. We introduce business owners to a panel of lenders and funding providers.",
  path: "/about/",
  image: "/images/warehouse.webp",
  imageAlt: "Pallet racking and storage bins inside a warehouse",
});

export default function AboutPage() {
  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "About" }]} />
          <p className="eyebrow">The firm</p>
          <h1>A broker’s job is the match.</h1>
          <p className="lede">
            {site.name} introduces UK business owners to a panel of lenders and funding providers. The provider lends. We introduce, explain, and stay with the file.
          </p>
        </div>
      </header>
      <div className="frame">
        <Photo name="warehouse" alt="Pallet racking and storage bins inside a warehouse" priority />
      </div>
      <section className="section">
        <div className="wrap prose">
          <h2>What we do</h2>
          <p>
            We take the requirement once: the amount, the purpose, and how the business trades. We name the facility that fits. With your agreement we introduce a provider on the panel who can consider it.
          </p>
          <p>You decide. The offer, when the provider makes one, is the provider’s document.</p>
          <h2>How the introduction works</h2>
          <p>
            The lender sets the price, the limit and the funding date, and the lender pays the funds. When a lender pays us a commission, we tell you.
          </p>
          <h2>The panel</h2>
          <p>
            We introduce businesses to lenders and funding providers across business loans, merchant cash advances, revenue-based finance, invoice finance, asset finance and commercial mortgages.
          </p>
          <h2>Who the site is for</h2>
          <p>
            The reader is a UK business owner who needs funding. Independent sales partners have their own desk on the <Link href="/partners/">partners page</Link>: commission-only, paid when a registered deal funds.
          </p>
          <p>
            <Link className="btn" href="/contact/#enquire">
              Start an enquiry
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
