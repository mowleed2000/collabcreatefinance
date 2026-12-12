import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { placeholders, site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy",
  description:
    "How Collab Create Financing handles personal information sent by email from this website. A draft notice, to be completed before publication.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <article className="page-hero" style={{ paddingBottom: "4rem" }}>
      <div className="wrap prose">
        <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "Privacy" }]} />
        <p className="eyebrow">Draft notice</p>
        <h1>Privacy</h1>
        <p className="note">{placeholders.legalReview} This page is a structure for the firm’s notice. It is not a finished policy.</p>
        <h2>Who we are</h2>
        <p>
          {site.name} ({placeholders.companyNumber}) is the controller for personal information sent to us about an enquiry, a partner application or a job application. {placeholders.address}. Email <a href={`mailto:${site.email}`}>{site.email}</a>. {placeholders.ico}
        </p>
        <h2>What this website does, and does not, collect</h2>
        <p>
          The pages themselves do not run analytics and do not set a cookie in order to remember you. The enquiry forms do not post your answers to a server. When you send a form, your own email application opens a message to {site.email}. If that message is sent, we receive whatever you chose to include, through ordinary email.
        </p>
        <p>
          If a hosted form is added later, this notice has to be rewritten before that form is switched on. {placeholders.formEndpoint}
        </p>
        <h2>Information you may send us</h2>
        <ul>
          <li>Your name, email address and telephone number.</li>
          <li>The business name, and details of the funding requirement or the role.</li>
          <li>Anything you add in the message, which may include information about directors, turnover or existing finance.</li>
        </ul>
        <h2>Why we use it</h2>
        <p>
          To reply, to decide whether we can introduce a provider, and — if you ask us to — to pass relevant details to a provider on the panel so they can consider funding. Partner and career applications are used to consider that application and to keep a record of it.
        </p>
        <p>{placeholders.privacyBasis}</p>
        <h2>Who else sees it</h2>
        <p>
          A provider, if you agree we should introduce you. The people who host our email. {placeholders.processors} We do not sell enquiry lists.
        </p>
        <h2>How long we keep it</h2>
        <p>{placeholders.retention}</p>
        <h2>Your rights</h2>
        <p>
          Depending on the circumstances, you can ask for a copy of your information, ask us to correct it, ask us to delete it, ask us to restrict it, and object to certain uses. Where a request is based on consent, you can withdraw that consent. These rights are not unlimited: we may need to keep a record of an enquiry that became a complaint, or of an introduction a provider has to retain.
        </p>
        <p>
          You can complain to the Information Commissioner’s Office (<a href="https://ico.org.uk">ico.org.uk</a>). We would like to hear from you first, at {site.email}.
        </p>
        <h2>This notice</h2>
        <p>
          It will be dated when it is approved. Until then, treat it as a draft. See also <Link href="/complaints/">complaints and regulatory information</Link>.
        </p>
      </div>
    </article>
  );
}
