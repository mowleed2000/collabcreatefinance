"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { placeholders, site } from "@/content/site";

const amounts = [
  "Under £25,000",
  "£25,000 to £100,000",
  "£100,000 to £250,000",
  "£250,000 to £1 million",
  "Over £1 million",
  "Not sure yet",
];

const purposes = [
  "Day-to-day cash flow",
  "A business loan for a specific plan",
  "Card or revenue-based funding",
  "Equipment, vehicles or machinery",
  "Unpaid invoices",
  "Commercial premises",
  "Something else",
];

const structures = ["Limited company", "LLP", "Sole trader", "Partnership", "Not sure yet"];

const roles = [
  { id: "appointment-setter", label: "Appointment Setter" },
  { id: "account-manager", label: "Account Manager" },
  { id: "sales-partner", label: "Business Finance Sales Partner (commission-only)" },
  { id: "other", label: "Another enquiry about working here" },
];

type Variant = "quick" | "contact" | "product" | "partner" | "career";

export function EnquiryForm({
  variant,
  product,
  id = "enquiry-form",
  headingId,
}: {
  variant: Variant;
  product?: string;
  id?: string;
  headingId?: string;
}) {
  const [sent, setSent] = useState(false);
  const [role, setRole] = useState("Appointment Setter");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("role");
    const match = roles.find((item) => item.id === requested);
    if (match) setRole(match.label);
  }, []);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    if (String(data.get("company_website") || "").trim()) {
      setSent(true);
      return;
    }

    const labels: [string, string][] = [
      ["amount", "Amount"],
      ["purpose", "Purpose"],
      ["structure", "Business structure"],
      ["company", "Business name"],
      ["name", "Name"],
      ["email", "Email"],
      ["phone", "Telephone"],
      ["town", "Based in"],
      ["introducing_as", "Introducing as"],
      ["volume", "Typical monthly introductions"],
      ["role", "Role"],
      ["message", "Message"],
      ["finance_type", "Finance type"],
      ["consent", "Consent"],
    ];

    const lines = labels
      .map(([key, label]) => {
        const value = String(data.get(key) || "").trim();
        return value ? `${label}: ${value}` : "";
      })
      .filter(Boolean);

    const subject =
      variant === "partner"
        ? "Partner application from the Collab Create Financing website"
        : variant === "career"
          ? `Application from the Collab Create Financing website: ${String(data.get("role") || "role")}`
          : "Enquiry from the Collab Create Financing website";

    const body = [
      ...lines,
      "",
      "Sent from collabcreatefinancing.com. Please reply to the email address above.",
    ].join("\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const consent =
    variant === "partner"
      ? "I understand this is a commission-only introducer application, not a job offer or an employment contract. Commission is paid only on deals that complete and fund, and only on the terms of an agreement I have not yet been sent."
      : variant === "career"
        ? "I agree to Collab Create Financing contacting me about this application. I understand the pay, the status of the role and the location are not fixed on this page."
        : "I understand Collab Create Financing is a credit broker, not a lender, and that my details may be passed to a provider on the panel so they can consider funding. I have read the privacy notice.";

  return (
    <form id={id} aria-labelledby={headingId} onSubmit={onSubmit} noValidate={false}>
      <div className="hp" aria-hidden="true">
        <label>
          Company website
          <input name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {product ? <input type="hidden" name="finance_type" value={product} /> : null}
      {product ? (
        <p className="meta">
          About: <strong>{product}</strong>
        </p>
      ) : null}

      {variant === "quick" || variant === "contact" || variant === "product" ? (
        <>
          <div className="field">
            <label htmlFor={`${id}-amount`}>How much do you need?</label>
            <select id={`${id}-amount`} name="amount" required defaultValue="">
              <option value="" disabled>
                Select a range
              </option>
              {amounts.map((amount) => (
                <option key={amount}>{amount}</option>
              ))}
            </select>
          </div>
          {variant !== "product" ? (
            <div className="field">
              <label htmlFor={`${id}-purpose`}>What is it for?</label>
              <select id={`${id}-purpose`} name="purpose" required defaultValue="">
                <option value="" disabled>
                  Select a purpose
                </option>
                {purposes.map((purpose) => (
                  <option key={purpose}>{purpose}</option>
                ))}
              </select>
            </div>
          ) : null}
        </>
      ) : null}

      {variant === "contact" ? (
        <div className="field">
          <label htmlFor={`${id}-structure`}>Business structure</label>
          <select id={`${id}-structure`} name="structure" required defaultValue="">
            <option value="" disabled>
              Select one
            </option>
            {structures.map((structure) => (
              <option key={structure}>{structure}</option>
            ))}
          </select>
        </div>
      ) : null}

      {variant === "partner" ? (
        <div className="field">
          <label htmlFor={`${id}-as`}>Are you introducing as yourself or a company?</label>
          <input id={`${id}-as`} name="introducing_as" required autoComplete="organization" />
        </div>
      ) : null}

      {variant === "career" ? (
        <div className="field">
          <label htmlFor={`${id}-role`}>Role</label>
          <select id={`${id}-role`} name="role" value={role} onChange={(event) => setRole(event.target.value)}>
            {roles.map((item) => (
              <option key={item.id}>{item.label}</option>
            ))}
          </select>
        </div>
      ) : null}

      <div className="field">
        <label htmlFor={`${id}-name`}>Your name</label>
        <input id={`${id}-name`} name="name" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor={`${id}-email`}>Email</label>
        <input id={`${id}-email`} name="email" type="email" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor={`${id}-phone`}>Telephone</label>
        <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" inputMode="tel" required minLength={8} />
      </div>

      {variant === "contact" || variant === "product" ? (
        <div className="field">
          <label htmlFor={`${id}-company`}>Business name</label>
          <input id={`${id}-company`} name="company" autoComplete="organization" required />
        </div>
      ) : null}

      {variant === "partner" ? (
        <>
          <div className="field">
            <label htmlFor={`${id}-town`}>Where are you based?</label>
            <input id={`${id}-town`} name="town" required />
          </div>
          <div className="field">
            <label htmlFor={`${id}-volume`}>
              Roughly how many introductions might you register in a typical month?
            </label>
            <input id={`${id}-volume`} name="volume" />
            <p className="form-note">An estimate helps us plan induction. It is not a target, and it is not a promise of earnings.</p>
          </div>
        </>
      ) : null}

      {variant !== "quick" ? (
        <div className="field">
          <label htmlFor={`${id}-message`}>
            {variant === "partner"
              ? "How do you meet business owners today?"
              : variant === "career"
                ? "A short note"
                : "Anything we should know"}
          </label>
          <textarea id={`${id}-message`} name="message" required={variant === "partner"} />
        </div>
      ) : null}

      <label className="consent">
        <input type="checkbox" name="consent" value="Yes" required />
        <span>{consent}</span>
      </label>
      <button className="btn" type="submit">
        {variant === "partner" ? "Send application" : variant === "career" ? "Send application" : "Send enquiry"}
      </button>
      {sent ? (
        <p className="form-status" role="status">
          Your email application should open with this message addressed to {site.email}. If nothing opens, send the same details directly to that address.
        </p>
      ) : null}
      <p className="form-note">
        This opens an email to {site.email}. The website does not store what you type. Read the <Link href="/privacy/">privacy notice</Link> before you send it. {placeholders.formEndpoint}
      </p>
    </form>
  );
}
