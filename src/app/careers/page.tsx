import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Photo } from "@/components/Photo";
import { placeholders, roles, values } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Careers",
  description:
    "Roles at Collab Create Financing: commission-only sales partner, appointment setter and account manager. Pay and employment status are confirmed before you decide.",
  path: "/careers/",
  image: "/images/office.webp",
  imageAlt: "A quiet office corridor with glass meeting rooms",
});

export default function CareersPage() {
  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "Careers" }]} />
          <p className="eyebrow">The team</p>
          <h1>Work on the cases, not a script.</h1>
          <p className="lede">
            Collab Create Financing is a commercial finance broker. The work is explaining facilities in plain English and keeping a file that matches the statements. {placeholders.team}
          </p>
        </div>
      </header>
      <div className="frame">
        <Photo name="office" alt="A quiet office corridor with glass meeting rooms and a kitchen" priority />
      </div>
      <section className="section">
        <div className="wrap">
          <h2>How we work</h2>
          <div className="reasons">
            {values.map((value) => (
              <div key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap two">
          <div>
            <h2>What we will tell you before you decide</h2>
            <p>Pay, hours, location and whether a role is employment or a contract are not fixed on this page. They will be in the conversation, in writing, before you are asked to join.</p>
            <p>{placeholders.pay}</p>
            <p>{placeholders.benefits}</p>
            <p>{placeholders.location}</p>
          </div>
          <div className="note">
            <p>
              <strong>The sales partner role is not a job.</strong> It is commission-only, paid when a deal funds, and the application lives on the <Link href="/partners/">partners page</Link>. Do not apply for it if you need a salary.
            </p>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>Open roles</h2>
          {roles.map((role) => (
            <article className="role" id={role.id} key={role.id}>
              <div className="role-head">
                <h3>{role.title}</h3>
                <p className="meta" style={{ margin: 0 }}>
                  {role.type}
                </p>
              </div>
              <p>{role.summary}</p>
              {role.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
              <div className="two">
                <div>
                  <h4 style={{ fontFamily: "inherit" }}>You will</h4>
                  <ul>
                    {role.youWill.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 style={{ fontFamily: "inherit" }}>You will not</h4>
                  <ul>
                    {role.youWillNot.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <p>
                <Link className="btn" href={role.applyHref}>
                  {role.applyLabel}
                </Link>
              </p>
            </article>
          ))}
        </div>
      </section>
      <section className="section" id="apply" style={{ paddingTop: 0 }}>
        <div className="wrap two">
          <div>
            <p className="eyebrow">Apply</p>
            <h2 id="career-apply">Apply for an employed or contracted role</h2>
            <p>
              Use this form for the appointment setter and account manager roles, or to ask about working here. For the commission-only sales partner route, use the <Link href="/partners/#apply">partner application</Link> so the right terms are in front of you.
            </p>
            <p>{placeholders.targets}</p>
          </div>
          <div className="docket">
            <EnquiryForm variant="career" headingId="career-apply" />
          </div>
        </div>
      </section>
    </>
  );
}
