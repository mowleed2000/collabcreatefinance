import { placeholders } from "@/content/site";

export type PostSummary = {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  dateLabel: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  read: number;
  related: string[];
};

export const categories = ["Comparisons", "Applications", "Invoice finance", "Asset finance"];

export const author = {
  name: placeholders.author,
  role: placeholders.authorRole,
};

export const articleMeta: Omit<PostSummary, "dateLabel" | "read">[] = [
  {
    slug: "business-loan-vs-merchant-cash-advance",
    title: "Business loan or merchant cash advance?",
    description:
      "How a term loan and a merchant cash advance differ in repayment, total cost and the kind of business they suit.",
    category: "Comparisons",
    date: "2026-11-12",
    excerpt:
      "One is a fixed repayment. The other takes a share of card takings. The cheaper-looking weekly figure is not always the cheaper facility.",
    image: "counter",
    imageAlt: "A shopkeeper taking a card payment at a counter",
    related: ["what-lenders-look-for", "invoice-finance-explained"],
  },
  {
    slug: "what-lenders-look-for",
    title: "What lenders look for in a business finance application",
    description:
      "The documents, the patterns in a bank statement, and the questions a provider is actually trying to answer.",
    category: "Applications",
    date: "2026-11-20",
    excerpt:
      "Providers are trying to see whether the business can live with the repayment. The statements usually tell them before the pitch does.",
    image: "desk",
    imageAlt: "A hand writing a checklist in a notebook",
    related: ["business-loan-vs-merchant-cash-advance", "invoice-finance-explained"],
  },
  {
    slug: "invoice-finance-explained",
    title: "Invoice finance explained",
    description:
      "Factoring, confidential discounting and selective facilities — what they fund, what they refuse, and the fees to ask about.",
    category: "Invoice finance",
    date: "2026-11-28",
    excerpt:
      "Invoice finance releases cash from money your business customers already owe you. It is a facility, not a one-off loan, and the small print is in the termination clause.",
    image: "warehouse",
    imageAlt: "Pallet racking and storage bins inside a warehouse",
    related: ["what-lenders-look-for", "asset-finance-for-growing-smes"],
  },
  {
    slug: "asset-finance-for-growing-smes",
    title: "Asset finance for growing SMEs",
    description:
      "Hire purchase, leasing and contract hire, and how to compare them without staring only at the monthly payment.",
    category: "Asset finance",
    date: "2026-12-05",
    excerpt:
      "The useful question is not the monthly figure. It is whether you own the asset at the end, and what a balloon or a return condition really costs.",
    image: "welding",
    imageAlt: "A person welding metal in a workshop, with sparks",
    related: ["what-lenders-look-for", "business-loan-vs-merchant-cash-advance"],
  },
];

export function formatDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}
