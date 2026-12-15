import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy",
  description: "How Collab Create Financing uses personal information you send by email from this website.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <article className="page-hero" style={{ paddingBottom: "4rem" }}>
      <div className="wrap prose">
        <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "Privacy" }]} />
        <p className="eyebrow">Your information</p>
        <h1>Privacy</h1>
        <h2>Who we are</h2>
        <p>
          {site.name} is the controller for personal information you send us about an enquiry, a partner application or a job application. Email <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <h2>What you send</h2>
        <p>
          The enquiry forms open a message in your own email application, addressed to {site.email}. When you send that message, we receive what you included.
        </p>
        <ul>
          <li>Your name, email address and telephone number.</li>
          <li>The business name, and the funding requirement or the role.</li>
          <li>Anything you add in the message, including details of directors, turnover or existing finance.</li>
        </ul>
        <h2>Why we use it</h2>
        <p>
          We use it to reply, to decide which provider on the panel can consider the requirement, and to pass the relevant details to that provider when you agree to an introduction. Partner and career applications are used to consider the application and to keep a record of it.
        </p>
        <h2>Who else sees it</h2>
        <p>A provider on the panel, when you agree to an introduction. The service that hosts our email.</p>
        <h2>How long we keep it</h2>
        <p>We keep enquiry and application records for the life of the introduction and for any follow-up, including a complaint.</p>
        <h2>Your choices</h2>
        <p>
          Write to {site.email} to ask for a copy of your information, to correct it, or to ask us to delete it. You can also contact the Information Commissioner’s Office at <a href="https://ico.org.uk">ico.org.uk</a>.
        </p>
        <p>
          See also <Link href="/complaints/">complaints</Link>.
        </p>
      </div>
    </article>
  );
}
