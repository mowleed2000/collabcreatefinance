import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { placeholders, site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Complaints and regulatory information",
  description:
    "How to complain to Collab Create Financing, and the regulatory details the firm must complete before this website is published. Collab Create Financing is a credit broker, not a lender.",
  path: "/complaints/",
});

export default function ComplaintsPage() {
  return (
    <article className="page-hero" style={{ paddingBottom: "4rem" }}>
      <div className="wrap prose">
        <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "Complaints and regulatory information" }]} />
        <p className="eyebrow">Draft</p>
        <h1>Complaints and regulatory information</h1>
        <p className="note">
          {placeholders.legalReview} Do not treat the blanks below as a statement that the firm is authorised, or that every complaint can go to the Ombudsman. Publish the accurate status, or do not publish the site.
        </p>
        <h2>What Collab Create Financing is</h2>
        <p>
          <strong>Collab Create Financing is a credit broker, not a lender.</strong> We introduce UK businesses to a panel of lenders and funding providers. Finance is subject to status. We may receive a commission from lenders. {placeholders.brokerFee}
        </p>
        <p>
          {placeholders.companyNumber}. {placeholders.address}. {placeholders.fca}
        </p>
        <p>
          Once a firm reference number exists, it can be checked on the <a href="https://register.fca.org.uk">Financial Services Register</a>. This website does not claim a number that has not been issued.
        </p>
        <p>{placeholders.financialPromotion}</p>
        <h2>How to complain about our service</h2>
        <p>
          Write to <a href={`mailto:${site.email}`}>{site.email}</a> with the word “Complaint” in the subject, your name, the business name, and what you want us to do. {placeholders.phone}
        </p>
        <p>{placeholders.complaintsTimescale}</p>
        <p>
          We deal with complaints about our own service: how an introduction was handled, what you were told, and how your information was used. A lender’s decision to decline, price or collect a facility is the lender’s complaint, and we will tell you how to reach them when we know which provider it is.
        </p>
        <h2>The Financial Ombudsman Service</h2>
        <p>
          {placeholders.ombudsman} Whether a complaint about Collab Create Financing can be considered by the Financial Ombudsman Service depends on the firm’s regulatory status, which is not yet stated on this website. Do not add the Ombudsman’s details as if they apply until a compliance adviser has confirmed that they do.
        </p>
        <p>
          The Ombudsman publishes its own contact details at <a href="https://www.financial-ombudsman.org.uk">financial-ombudsman.org.uk</a>. Check those details at the time of publication rather than relying on a number copied onto this page.
        </p>
        <h2>Partners</h2>
        <p>
          Introducers must follow the firm’s process for financial promotions and for registering leads. A partner must not invent a regulatory status for themselves or for Collab Create Financing. The commercial terms sit in the introducer agreement, described on the <Link href="/partners/">partners page</Link>.
        </p>
        <p>
          See also the <Link href="/privacy/">privacy notice</Link>.
        </p>
      </div>
    </article>
  );
}
