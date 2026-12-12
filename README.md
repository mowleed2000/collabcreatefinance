# Collab Create Financing

Marketing site for Collab Create Financing, a UK commercial finance broker. The firm introduces business owners to a panel of lenders. It does not lend.

The site is a static Next.js export. UK English. Research for the structure and the visual system is in [RESEARCH.md](RESEARCH.md). Photograph sources are in [IMAGE_CREDITS.md](IMAGE_CREDITS.md).

## Build

```bash
npm install
npm run build
```

The static site is written to `out/`. Any static host can serve that folder. `npm run check:links` checks the export for broken internal links.

## Before this is published

Do not point collabcreatefinancing.com at this build until the blanks below are true. They are written in square brackets on the site. The complaints page and the footer say the same thing: this is a financial promotion and needs the right approval, and the regulatory status has to be the real one.

Search the repo for `[` to find every blank. The strings live in `src/content/site.ts`.

- [Company number]
- [FCA firm reference number or statement of regulatory status — to be completed]
- [Financial promotion approval — to be completed before this website is published]
- [Telephone number — to be completed]
- [Registered office address — to be completed]
- [Monday to Friday, 09:00–17:30 — confirm before publication]
- [ICO registration number — to be completed]
- [FORM_ENDPOINT — to be completed if a hosted form replaces the email handover]
- [Whether a fee is ever charged to the business, and when it would be agreed — to be completed]
- [Client-money statement — confirm with compliance before publication]
- [Providers on the panel — to be listed only when those relationships are in place]
- [CRM platform — to be named]
- [Partner support contact — to be completed]
- [Partner desk hours — to be completed]
- [Commission rates, payment timing and any clawback — to be set out in the introducer agreement]
- [Introducer agreement — to be issued before any lead is registered]
- [Training pack — to be completed]
- [Partner marketing materials and the sign-off process — to be completed]
- [Rule when two partners register the same business — to be completed]
- [Team size and office locations — to be completed]
- [Pay for employed roles — to be completed]
- [Holiday, pension and other benefits for employed roles — to be completed]
- [Location or hybrid pattern — to be completed]
- [Whether this role is employment or a contract — to be completed]
- [Activity expectations — to be completed]
- [Author name — to be completed]
- [Role — to be completed]
- [Acknowledgement and final-response timescales — to be completed]
- [Financial Ombudsman Service signposting — add only if it applies to the firm’s regulatory status]
- [Lawful bases for using enquiry data — to be confirmed]
- [How long enquiry records are kept — to be completed]
- [Email host, CRM and other processors — to be listed]
- [To be reviewed by the firm’s legal adviser before publication]
- [Consented client quote — to be added], with name, business and facility
- [Regulatory perimeter for property finance — to be confirmed with the firm’s compliance adviser]
- Social profiles: add links only when the accounts exist. None are linked today.

Enquiry, partner and career forms open an email to info@collabcreatefinancing.com. They do not store what was typed.
