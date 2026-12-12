import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Photo } from "@/components/Photo";
import { placeholders } from "@/content/site";
import { pageMeta } from "@/lib/seo";

const onboarding = [
  {
    title: "You apply",
    body: "A short form. We read how you meet business owners today. This is not an offer of a contract.",
  },
  {
    title: "We talk",
    body: "A conversation about the products, the standard of a lead, and whether the desk is a fit. We will say if it is not.",
  },
  {
    title: "The agreement",
    body: `${placeholders.introducerAgreement} You do not register a lead before it is signed.`,
  },
  {
    title: "Induction",
    body: `Products, what you may and may not say, how a lead is registered, and how a complaint is handled. ${placeholders.trainingPack}`,
  },
  {
    title: "You register the lead",
    body: `In ${placeholders.crm}, against your name, before any application is sent. If it is not registered, it is not yours.`,
  },
  {
    title: "The case is worked",
    body: "We, or the provider, progress it. You are told where it stands. If it completes and funds, commission follows the agreement.",
  },
];

export const metadata = pageMeta({
  title: "Partners",
  description:
    "Join Collab Create Financing as a commission-only sales partner. Register your own leads, and be paid when a deal completes and funds. Not employment, and not a promise of income.",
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
            Collab Create Financing works with independent introducers on a commission-only basis. You bring the relationship, you register the lead in your name, and you are paid when a deal completes and the provider funds it.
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
              People who already speak to UK business owners — brokers building a commercial book, introducers leaving another desk, specialists in a trade — and who will tell the truth about a file.
            </p>
            <p>You are not employed. There is no salary, no retainer and no volume we promise to send you. You originate the lead.</p>
          </div>
          <div>
            <h2>Who it is not for</h2>
            <ul className="ticks">
              <li>Anyone who needs a wage this month. This will not provide one.</li>
              <li>Anyone who wants us to supply the leads.</li>
              <li>Anyone who will promise an approval, a rate, or a date to win the conversation.</li>
              <li>Anyone who wants to publish their own adverts for finance. Financial promotions are signed off by the firm. {placeholders.materials}</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <h2>How you are paid</h2>
            <p className="lede">Commission-only, on closed and funded deals, for leads registered to you. The rest is in the agreement, not on this page.</p>
          </div>
          <ul className="ticks">
            <li>You are paid when the facility completes and the provider funds it. An enquiry is not a payment.</li>
            <li>The lead must be registered to you before it is submitted. A conversation you forgot to register is not a claim.</li>
            <li>{placeholders.duplicateLead}</li>
            <li>{placeholders.commissionTerms}</li>
            <li>If a provider claws commission back, the agreement will say whether that passes to you. Assume it might, until you have read the clause.</li>
            <li>You may not describe yourself as a lender, or as authorised by the FCA, unless that is separately true and we have agreed the wording.</li>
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
              <li>A panel of providers across loans, advances, invoice finance, asset finance and commercial mortgages. {placeholders.lenderPanel}</li>
              <li>Induction on the products and on what a first conversation may say. {placeholders.trainingPack}</li>
              <li>Lead registration, so the case is yours on the file. {placeholders.crm}</li>
              <li>
                A person to call when a case is stuck. {placeholders.partnerSupport}. {placeholders.partnerHours}
              </li>
              <li>Updates as a case moves. You should not have to chase a silence.</li>
            </ul>
          </div>
          <div>
            <h2>What we expect on a lead</h2>
            <ul className="ticks">
              <li>The legal name, and the company number if there is one.</li>
              <li>What the money is for, and a rough amount.</li>
              <li>How long they have traded, and a band for monthly turnover if they will give it.</li>
              <li>Existing finance, including anything taking a daily split of card takings.</li>
              <li>The truth, including the part that makes the case harder.</li>
            </ul>
            <p>A pretty pipeline of half-told stories is not a book. We would rather have fewer leads that a provider can read.</p>
          </div>
        </div>
      </section>
      <section className="section" id="apply" style={{ paddingTop: 0 }}>
        <div className="wrap two">
          <div>
            <p className="eyebrow">Application</p>
            <h2 id="partner-apply">Apply to introduce</h2>
            <p>
              We read every application. We do not accept every one. If we proceed, the next step is a conversation and then the introducer agreement — not a login.
            </p>
            <p>
              Looking for employed work instead? See <Link href="/careers/">careers</Link>. The sales partner route stays on this page.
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
