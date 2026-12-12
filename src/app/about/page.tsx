import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Photo } from "@/components/Photo";
import { placeholders, site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About",
  description:
    "Collab Create Financing is a UK credit broker. We introduce business owners to a panel of lenders and funding providers. We do not lend, and we do not publish a panel we have not agreed.",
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
          <h1>A broker’s job is the match, not the money.</h1>
          <p className="lede">
            {site.name} helps UK business owners access funding from a panel of lenders and funding providers. The provider lends. We introduce, explain, and stay with the file.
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
            A business owner should not have to learn the difference between a loan, a merchant cash advance, invoice finance and asset finance by applying for all of them. We take the requirement once: the amount, the purpose, and how the business trades. We say which shape fits, and which does not. With your agreement we introduce a provider on the panel who can consider it.
          </p>
          <p>
            You still decide. An introduction is not an obligation, and an offer — if one comes — is the provider’s document, not ours.
          </p>
          <h2>What we do not do</h2>
          <p>We are not a bank and we are not a lender. We do not set the price, the limit or the funding date. We do not ask you to pay money into an account in our name in order to receive a facility. If a provider agrees to fund, they pay. {placeholders.clientMoney}</p>
          <p>{placeholders.brokerFee} Where a lender pays us a commission, we will tell you. Finance is subject to status.</p>
          <h2>The panel</h2>
          <p>
            {placeholders.lenderPanel} Until that list is agreed and written down, this website will not invent lender names, volumes, awards or a total amount “funded”. Those claims are how finance sites start to mislead.
          </p>
          <h2>Who the site is for</h2>
          <p>
            The primary reader is a UK business owner who needs funding. Independent sales partners have a separate desk, described on the <Link href="/partners/">partners page</Link>, because that is a different relationship: commission-only, paid when a registered deal funds.
          </p>
          <h2>The firm, once the blanks are filled</h2>
          <p>
            {placeholders.companyNumber}. {placeholders.fca}. {placeholders.address}. {placeholders.phone}. {placeholders.team}
          </p>
          <p>
            {placeholders.financialPromotion} {placeholders.legalReview}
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
