import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Complaints",
  description: "How to complain to Collab Create Financing about an introduction or the way your enquiry was handled.",
  path: "/complaints/",
});

export default function ComplaintsPage() {
  return (
    <article className="page-hero" style={{ paddingBottom: "4rem" }}>
      <div className="wrap prose">
        <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "Complaints" }]} />
        <p className="eyebrow">The firm</p>
        <h1>Complaints</h1>
        <h2>How to complain about our service</h2>
        <p>
          Write to <a href={`mailto:${site.email}`}>{site.email}</a> with the word “Complaint” in the subject, your name, the business name, and what you want us to do.
        </p>
        <p>
          We look at how an introduction was handled, what you were told, and how your information was used. A decision on price or funding sits with the lender on the case, and we give you their contact details.
        </p>
        <h2>Partners</h2>
        <p>
          Introducers follow the firm’s process for financial promotions and for registering leads. Partners use the firm’s description of Collab Create Financing. The commercial terms sit in the introducer agreement, described on the <Link href="/partners/">partners page</Link>.
        </p>
        <p>
          See also the <Link href="/privacy/">privacy notice</Link>.
        </p>
      </div>
    </article>
  );
}
