export const site = {
  name: "Collab Create Financing",
  short: "Collab Create Financing",
  domain: "collabcreatefinancing.com",
  url: "https://collabcreatefinancing.com",
  email: "info@collabcreatefinancing.com",
  description:
    "Collab Create Financing is a UK credit broker. We help business owners access funding from a panel of lenders and funding providers.",
};

/** Strings the owner must replace before the site is used publicly. */
export const placeholders = {
  companyNumber: "[Company number]",
  fca: "[FCA firm reference number or statement of regulatory status — to be completed]",
  phone: "[Telephone number — to be completed]",
  address: "[Registered office address — to be completed]",
  hours: "[Monday to Friday, 09:00–17:30 — confirm before publication]",
  ico: "[ICO registration number — to be completed]",
  formEndpoint:
    "[FORM_ENDPOINT — to be completed if a hosted form replaces the email handover]",
  crm: "[CRM platform — to be named]",
  partnerSupport: "[Partner support contact — to be completed]",
  partnerHours: "[Partner desk hours — to be completed]",
  commissionTerms:
    "[Commission rates, payment timing and any clawback — to be set out in the introducer agreement]",
  trainingPack: "[Training pack — to be completed]",
  introducerAgreement:
    "[Introducer agreement — to be issued before any lead is registered]",
  financialPromotion:
    "[Financial promotion approval — to be completed before this website is published]",
  team: "[Team size and office locations — to be completed]",
  benefits:
    "[Holiday, pension and other benefits for employed roles — to be completed]",
  pay: "[Pay for employed roles — to be completed]",
  author: "[Author name — to be completed]",
  authorRole: "[Role — to be completed]",
  lenderPanel:
    "[Providers on the panel — to be listed only when those relationships are in place]",
  complaintsTimescale:
    "[Acknowledgement and final-response timescales — to be completed]",
  ombudsman:
    "[Financial Ombudsman Service signposting — add only if it applies to the firm’s regulatory status]",
  clientMoney:
    "[Client-money statement — confirm with compliance before publication]",
  brokerFee:
    "[Whether a fee is ever charged to the business, and when it would be agreed — to be completed]",
  privacyBasis: "[Lawful bases for using enquiry data — to be confirmed]",
  retention: "[How long enquiry records are kept — to be completed]",
  processors: "[Email host, CRM and other processors — to be listed]",
  duplicateLead:
    "[Rule when two partners register the same business — to be completed]",
  employmentStatus:
    "[Whether this role is employment or a contract — to be completed]",
  location: "[Location or hybrid pattern — to be completed]",
  targets: "[Activity expectations — to be completed]",
  materials: "[Partner marketing materials and the sign-off process — to be completed]",
  testimonialQuote: "[Consented client quote — to be added]",
  testimonialWho: "[Name, role, business and town — to be added]",
  testimonialFacility: "[Facility arranged, in outline — to be added]",
  legalReview: "[To be reviewed by the firm’s legal adviser before publication]",
} as const;

export const howItWorks = [
  {
    title: "Tell us the requirement",
    body: "How much, what for, and how the business trades. A short enquiry is enough to start. It does not commit you to a facility.",
  },
  {
    title: "We check the fit",
    body: "We look at which type of finance could suit, and which would not. We may ask for a little more before anyone else sees the enquiry.",
  },
  {
    title: "We introduce a provider",
    body: "With your agreement, we register the enquiry with a provider on the panel and stay with the application while it is prepared.",
  },
  {
    title: "The provider decides",
    body: "If they make an offer, they set the terms. Any funds come from the provider. You read the agreement and choose whether to proceed.",
  },
] as const;

export const whyBroker = [
  {
    title: "The shape of the money matters",
    body: "A lump sum with a fixed monthly repayment is a different commitment from an advance that moves with card takings, or a facility drawn against invoices. We start with the job the money has to do.",
  },
  {
    title: "One account of the business",
    body: "You should not have to retell the same story to several lenders. We take the facts once and approach a provider that can consider that kind of facility.",
  },
  {
    title: "A straight answer on cost",
    body: "The provider sets the price. Where we are paid a commission by a lender, we say so. If we cannot see a sensible route, we tell you.",
  },
  {
    title: "You still decide",
    body: "An introduction is not an obligation. Nothing is signed until you have read the provider’s agreement and chosen to go ahead.",
  },
] as const;

export const sectors = [
  {
    title: "Hospitality and food",
    body: "Cafés, restaurants and kitchens, where a large share of takings often runs through the card machine.",
    href: "/products/merchant-cash-advance/",
  },
  {
    title: "Retail and ecommerce",
    body: "Shops and online sellers that need stock in before the sales come through.",
    href: "/products/revenue-based-finance/",
  },
  {
    title: "Trades and construction",
    body: "Firms buying tools, vehicles or materials, or bridging the gap between a job and the invoice.",
    href: "/products/asset-finance/",
  },
  {
    title: "Haulage and fleet",
    body: "Businesses putting vans, plant or other assets to work without paying the whole cost on day one.",
    href: "/products/asset-finance/",
  },
  {
    title: "Wholesale and workshops",
    body: "Companies that invoice other businesses and wait 30, 60 or 90 days to be paid.",
    href: "/products/invoice-finance/",
  },
  {
    title: "Professional services",
    body: "Practices and agencies with a clear use of funds and a trading record a provider can read.",
    href: "/products/business-loans/",
  },
] as const;

export type Role = {
  id: string;
  title: string;
  summary: string;
  type: string;
  paragraphs: string[];
  youWill: string[];
  youWillNot: string[];
  applyHref: string;
  applyLabel: string;
};

export const roles: Role[] = [
  {
    id: "sales-partner",
    title: "Business Finance Sales Partner",
    summary:
      "A commission-only introducer. You register leads in your name and you are paid when a deal completes and funds.",
    type: "Commission-only. Not employment.",
    paragraphs: [
      "This is the independent partner route, not a salaried job. You find business owners who have a genuine funding requirement, you register the lead to yourself, and you support a clean fact-find. Collab Create Financing introduces the business to a provider on the panel.",
      "Commission is paid on closed, funded deals, on the terms of an introducer agreement you will be sent before you register anything. There is no salary, no retainer and no promise of a lead supply from us.",
    ],
    youWill: [
      "Hold a straight first conversation and register the lead before an application goes anywhere.",
      "Collect the facts a provider will actually ask for, without embellishing them.",
      "Stay available while the case is in progress and keep the business informed of what you know.",
    ],
    youWillNot: [
      "Promise an approval, a rate, or a funding date.",
      "Describe Collab Create Financing as a lender, or describe yourself as authorised, unless that is separately true and agreed.",
      "Issue your own financial promotions. Anything that invites a business to seek finance has to follow the firm’s sign-off.",
    ],
    applyHref: "/partners/#apply",
    applyLabel: "Apply on the partners page",
  },
  {
    id: "appointment-setter",
    title: "Appointment Setter",
    summary:
      "Book qualified conversations for the people who handle the enquiry. The brief is accuracy, not pressure.",
    type: `${placeholders.employmentStatus} ${placeholders.pay}`,
    paragraphs: [
      "You speak to business owners who may need funding, check that the conversation is worth an account manager’s time, and book it. You do not price a facility and you do not tell anyone they are approved.",
      "The script, the hours and the pay are not fixed on this page. They will be in the conversation before you are asked to decide.",
    ],
    youWill: [
      "Follow the firm’s wording when you describe what Collab Create Financing does.",
      "Record what the person actually said, including when the answer is no.",
      "Hand over a complete note: who they are, what they need, and when they can talk.",
    ],
    youWillNot: [
      "Invent a rate, a limit or a timescale to keep someone on the phone.",
      "Keep calling someone who has asked you to stop.",
    ],
    applyHref: "/careers/?role=appointment-setter#apply",
    applyLabel: "Apply for this role",
  },
  {
    id: "account-manager",
    title: "Account Manager",
    summary:
      "Own the enquiry from the first proper conversation through to an introduction, and say so when a product does not fit.",
    type: `${placeholders.employmentStatus} ${placeholders.pay} ${placeholders.location}`,
    paragraphs: [
      "You are the person a business owner can actually talk to. You take the requirement, explain the differences between a loan, an advance on takings, invoice finance and asset finance in plain English, and prepare an introduction only where a provider on the panel can consider it.",
      "The work is judgement and a clean file. It is not a race to submit everything.",
    ],
    youWill: [
      "Explain, before a search or an application, what the provider has told us they will do.",
      "Keep the file consistent with the bank statements and the story the client told you.",
      "Tell a client when you cannot see a route, and why.",
    ],
    youWillNot: [
      "Choose a provider because it pays us more, without telling the client how we are paid.",
      "Pressure someone to sign a personal guarantee they have not read.",
    ],
    applyHref: "/careers/?role=account-manager#apply",
    applyLabel: "Apply for this role",
  },
];

export const values = [
  {
    title: "Plain English",
    body: "If a facility is expensive in a quiet month, or a guarantee puts a director’s house in the conversation, we say that in ordinary words.",
  },
  {
    title: "The business is not a score",
    body: "A file is someone’s payroll and stock. We treat the facts carefully, and we do not dress them up to force an offer.",
  },
  {
    title: "No is a complete answer",
    body: "Not every enquiry should become an application. Declining to proceed is part of the job.",
  },
  {
    title: "The file has to match reality",
    body: "What we send a provider should be what the statements show. Surprises at underwriting waste everyone’s time.",
  },
] as const;
