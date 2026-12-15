export const site = {
  name: "Collab Create Financing",
  short: "Collab Create Financing",
  domain: "collabcreatefinancing.com",
  url: "https://collabcreatefinancing.com",
  email: "info@collabcreatefinancing.com",
  description:
    "Collab Create Financing is a UK credit broker. We introduce business owners to a panel of lenders and funding providers.",
};

export const howItWorks = [
  {
    title: "Tell us the requirement",
    body: "How much, what for, and how the business trades. A short enquiry starts the conversation.",
  },
  {
    title: "We check the fit",
    body: "We match the requirement to the type of finance that fits the way the business trades, and we gather what a lender will ask for.",
  },
  {
    title: "We introduce a provider",
    body: "With your agreement, we register the enquiry with a provider on the panel and stay with the application while it is prepared.",
  },
  {
    title: "The provider decides",
    body: "The provider sets the terms. The funds come from the provider. You read the agreement and choose whether to proceed.",
  },
] as const;

export const whyBroker = [
  {
    title: "The shape of the money matters",
    body: "A lump sum with a fixed monthly repayment is a different commitment from an advance that moves with card takings, or a facility drawn against invoices. We start with the job the money has to do.",
  },
  {
    title: "One account of the business",
    body: "We take the facts once and approach a provider on the panel who can consider that kind of facility.",
  },
  {
    title: "A straight answer on cost",
    body: "The provider sets the price. We set out the amount you receive, the total you repay, and the commission a lender pays us.",
  },
  {
    title: "You decide",
    body: "You read the provider’s agreement and choose whether to go ahead.",
  },
] as const;

export const sectors = [
  {
    title: "Hospitality and food",
    body: "Cafés, restaurants and kitchens, where a large share of takings runs through the card machine.",
    href: "/products/merchant-cash-advance/",
  },
  {
    title: "Retail and ecommerce",
    body: "Shops and online sellers that need goods in before the sales come through.",
    href: "/products/revenue-based-finance/",
  },
  {
    title: "Trades and construction",
    body: "Firms buying tools, vehicles or materials, or bridging the gap between a job and the invoice.",
    href: "/products/asset-finance/",
  },
  {
    title: "Haulage and fleet",
    body: "Businesses putting vans, plant and other assets to work while spreading the cost.",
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
  applyHref: string;
  applyLabel: string;
};

export const roles: Role[] = [
  {
    id: "sales-partner",
    title: "Business Finance Sales Partner",
    summary: "A commission-only introducer. You register leads in your name and you are paid when a deal completes and funds.",
    type: "Commission-only introducer",
    paragraphs: [
      "You find business owners with a genuine funding requirement, register the lead in your name, and support a clean fact-find. Collab Create Financing introduces the business to a provider on the panel.",
      "Commission is paid on closed, funded deals, on the terms of the introducer agreement. The agreement is in place before you register a lead.",
    ],
    youWill: [
      "Hold a straight first conversation and register the lead before an application goes anywhere.",
      "Collect the facts a provider asks for, as the business states them.",
      "Stay available while the case is in progress and keep the business informed.",
      "Use the firm’s wording for Collab Create Financing, and put every financial promotion through the firm’s sign-off.",
    ],
    applyHref: "/partners/#apply",
    applyLabel: "Apply on the partners page",
  },
  {
    id: "appointment-setter",
    title: "Appointment Setter",
    summary: "Book qualified conversations for the people who handle the enquiry. The brief is an accurate note.",
    type: "Appointment setter",
    paragraphs: [
      "You speak to business owners who need funding, check that the conversation is worth an account manager’s time, and book it. Pricing and the credit decision stay with the lender.",
      "The script, the hours and the pay are set out in the conversation, in writing, before you decide.",
    ],
    youWill: [
      "Use the firm’s wording when you describe what Collab Create Financing does.",
      "Record what the person said, including a clear no.",
      "Hand over a complete note: who they are, what they need, and when they can talk.",
      "Close the conversation when someone asks you to stop.",
    ],
    applyHref: "/careers/?role=appointment-setter#apply",
    applyLabel: "Apply for this role",
  },
  {
    id: "account-manager",
    title: "Account Manager",
    summary: "Own the enquiry from the first conversation through to an introduction, and name the product that fits.",
    type: "Account manager",
    paragraphs: [
      "You are the person a business owner talks to. You take the requirement, explain a loan, an advance on takings, invoice finance and asset finance in plain English, and prepare an introduction to a provider on the panel who can consider it.",
      "The work is judgement and a clean file.",
    ],
    youWill: [
      "Explain, before a search or an application, what the provider has told us they will do.",
      "Keep the file consistent with the bank statements and the story the client told you.",
      "Tell a client which route fits, and why.",
      "Tell the client how we are paid before you choose a provider.",
      "Give someone time to read a personal guarantee before they sign it.",
    ],
    applyHref: "/careers/?role=account-manager#apply",
    applyLabel: "Apply for this role",
  },
];

export const values = [
  {
    title: "Plain English",
    body: "We describe the repayment, a quiet month, and any guarantee in ordinary words.",
  },
  {
    title: "The business behind the file",
    body: "A file is someone’s payroll and goods. We send the provider the facts the statements show.",
  },
  {
    title: "A clear recommendation",
    body: "We introduce a provider when the facility fits the business, and we name a better-fitting product when it does.",
  },
  {
    title: "The file matches the statements",
    body: "What we send a provider is what the statements show.",
  },
] as const;
