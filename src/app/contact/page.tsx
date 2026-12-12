import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FaqList } from "@/components/FaqList";
import { placeholders, site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

const faqs = [
  {
    q: "Are you a lender?",
    a: "No. Collab Create Financing is a credit broker. We introduce you to a lender or funding provider on our panel. They decide whether to offer, and any funds come from them.",
  },
  {
    q: "Will contacting you affect my credit file?",
    a: "Sending this enquiry does not create a credit agreement and is not, by itself, a credit search. If you later apply to a provider, they may search. We will tell you what they have told us about that search before it is made. We cannot promise a soft search for every provider.",
  },
  {
    q: "How soon will you reply?",
    a: `We aim to reply to enquiries during the hours below. ${placeholders.hours} If your email does not open from the form, write to ${site.email} with the same details.`,
  },
  {
    q: "Which businesses can enquire?",
    a: "UK businesses. Tell us how you trade and what the money is for. If we cannot see a provider who will consider it, we will say so.",
  },
];

export const metadata = pageMeta({
  title: "Contact",
  description:
    "Enquire about business finance with Collab Create Financing. Email info@collabcreatefinancing.com. We are a UK credit broker, not a lender.",
  path: "/contact/",
  image: "/images/office.webp",
  imageAlt: "A quiet office corridor with glass meeting rooms",
});

export default function ContactPage() {
  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "Contact" }]} />
          <p className="eyebrow">Enquiry</p>
          <h1>Tell us the requirement.</h1>
          <p className="lede">
            A business owner with a funding question should start here. Partners should use the <Link href="/partners/#apply">partner application</Link>.
          </p>
        </div>
      </header>
      <section className="section" style={{ paddingTop: 0 }} id="enquire">
        <div className="wrap contact-grid">
          <div>
            <h2>The desk</h2>
            <dl className="detail-list">
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </dd>
              </div>
              <div>
                <dt>Telephone</dt>
                <dd>{placeholders.phone}</dd>
              </div>
              <div>
                <dt>Office</dt>
                <dd>{placeholders.address}</dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>{placeholders.hours}</dd>
              </div>
            </dl>
            <p>
              {placeholders.companyNumber} / {placeholders.fca}
            </p>
          </div>
          <div className="docket">
            <h2 id="contact-enquire">Send an enquiry</h2>
            <EnquiryForm variant="contact" id="contact-form" headingId="contact-enquire" />
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: "48rem" }}>
          <h2>Before you write</h2>
          <FaqList items={faqs} idPrefix="contact" />
        </div>
      </section>
    </>
  );
}
