import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Photo } from "@/components/Photo";
import { pageMeta } from "@/lib/seo";

const onboarding = [
  {
    title: "You apply",
    body: "A short form. We read how you meet business owners today.",
  },
  {
    title: "We talk",
    body: "A conversation about the products, the standard of a lead, and the fit of the desk.",
  },
  {
    title: "The agreement",
    body: "You receive the introducer agreement and sign it before you register a lead.",
  },
  {
    title: "Induction",
    body: "Products, the wording of a first conversation, how a lead is registered, and how a complaint is handled.",
  },
  {
    title: "You register the lead",
    body: "The lead goes on the file in your name before any application is sent. A registered lead is yours.",
  },
  {
    title: "The case is worked",
    body: "We, or the provider, progress it. You are told where it stands. When it completes and funds, commission follows the agreement.",
  },
];

export const metadata = pageMeta({
  title: "Partners",
  description:
    "Join Collab Create Financing as a commission-only sales partner. Register your own leads and be paid when a deal completes and funds.",
  path: "/partners/",
  image: "/images/meeting.webp",
  imageAlt: "People taking notes around a wooden table in a working meeting",
});

export default function PartnersPage() {
  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "Partners" }]} />
          <p className="eyebrow">Sales partners</p>
          <h1>Introduce business finance. Be paid when it funds.</h1>
          <p className="lede">
            Collab Create Financing works with introducers on a commission-only basis. You bring the relationship, you register the lead in your name, and you are paid when a deal completes and the provider funds it.
          </p>
          <div className="actions">
            <a className="btn" href="#apply">
              Apply to the desk
            </a>
            <Link className="btn btn-secondary" href="/careers/#sales-partner">
              Read the role
            </Link>
          </div>
        </div>
      </header>
      <div className="frame">
        <Photo name="meeting" alt="People taking notes around a wooden table in a working meeting" priority />
      </div>
      <section className="section">
        <div className="wrap split-copy">
          <div>
            <h2>Who this is for</h2>
            <p>
              People who already speak to UK business owners — brokers building a commercial book, introducers leaving another desk, specialists in a trade — and who put an accurate file in front of a provider.
            </p>
            <p>You originate the lead. Commission is paid when a registered deal completes and the provider funds it.</p>
          </div>
          <div>
            <h2>What the desk asks of you</h2>
            <ul className="ticks">
              <li>You bring the relationships. The desk works the cases you register.</li>
              <li>You describe the facility in the firm’s words, and the firm signs off financial promotions.</li>
              <li>You register the lead before it is submitted, and you are paid on that registered lead when it funds.</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <h2>How you are paid</h2>
            <p className="lede">Commission-only, on closed and funded deals, for leads registered to you. The figures sit in the introducer agreement.</p>
          </div>
          <ul className="ticks">
            <li>You are paid when the facility completes and the provider funds it.</li>
            <li>The lead is registered to you before it is submitted.</li>
            <li>The agreement sets the rate, the timing, and any clawback.</li>
            <li>You describe Collab Create Financing in the firm’s words.</li>
          </ul>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>Onboarding</h2>
          <ol className="steps steps-3" style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {onboarding.map((step, index) => (
              <li key={step.title}>
                <span className="num">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap two">
          <div>
            <h2>What the desk gives you</h2>
            <ul className="ticks">
              <li>A panel of providers across loans, advances, invoice finance, asset finance and commercial mortgages.</li>
              <li>Induction on the products and on the first conversation.</li>
              <li>Lead registration, so the case is yours on the file.</li>
              <li>A person on the case, and updates as it moves.</li>
            </ul>
          </div>
          <div>
            <h2>What we expect on a lead</h2>
            <ul className="ticks">
              <li>The legal name, and the company number where the business has one.</li>
              <li>What the money is for, and the amount.</li>
              <li>How long they have traded, and monthly turnover where they will give it.</li>
              <li>Existing finance, including anything taking a daily split of card takings.</li>
              <li>The full picture, including the part that makes the case harder.</li>
            </ul>
            <p>We take leads a provider can read.</p>
          </div>
        </div>
      </section>
      <section className="section" id="apply" style={{ paddingTop: 0 }}>
        <div className="wrap two">
          <div>
            <p className="eyebrow">Application</p>
            <h2 id="partner-apply">Apply to introduce</h2>
            <p>We read every application. Where we proceed, the next step is a conversation and then the introducer agreement.</p>
            <p>
              Looking for a role on the team? See <Link href="/careers/">careers</Link>. The sales partner route stays on this page.
            </p>
          </div>
          <div className="docket">
            <EnquiryForm variant="partner" headingId="partner-apply" />
          </div>
        </div>
      </section>
    </>
  );
}
