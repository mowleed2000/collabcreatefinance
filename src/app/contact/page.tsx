import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FaqList } from "@/components/FaqList";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

const faqs = [
  {
    q: "Who lends the money?",
    a: "A lender or funding provider on our panel. They decide whether to offer, and the funds come from them. Collab Create Financing makes the introduction.",
  },
  {
    q: "Will contacting you affect my credit file?",
    a: "Sending this enquiry opens a conversation with us. A credit search happens when you apply to a lender, on that lender’s process. We tell you what they have said about the search before it is made.",
  },
  {
    q: "How do I reach you?",
    a: `Email ${site.email}. If the form leaves your email application closed, write to that address with the same details.`,
  },
  {
    q: "Which businesses can enquire?",
    a: "UK businesses. Tell us how you trade and what the money is for. We name the provider on the panel who can consider it.",
  },
];

export const metadata = pageMeta({
  title: "Contact",
  description: "Enquire about business finance with Collab Create Financing. Email info@collabcreatefinancing.com.",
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
            A business owner with a funding question starts here. Partners use the <Link href="/partners/#apply">partner application</Link>.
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
            </dl>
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
