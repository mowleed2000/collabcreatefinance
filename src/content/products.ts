export type Faq = { q: string; a: string };
export type Feature = { label: string; value: string };

export type Product = {
  slug: string;
  title: string;
  group: "Working capital" | "Assets and property";
  card: string;
  lede: string;
  image: string;
  imageAlt: string;
  what: string[];
  suits: string[];
  caution: string[];
  features: Feature[];
  eligibility: string[];
  steps: { title: string; body: string }[];
  faqs: Faq[];
  related: string[];
  reading: { href: string; title: string }[];
  description: string;
  repay: string;
  usedFor: string;
};

const introduced =
  "A lender on our panel provides the funds and sets the terms. Collab Create Financing introduces you and stays with the application.";

const credit =
  "An enquiry with us opens a conversation. A credit search happens when you apply to a lender, on that lender’s process. We tell you what the lender has said about the search before it is made.";

const cost =
  "The lender sets the price. Ask for the amount you receive, the total you repay, any fees, and the cost of repaying early. Add up a weekly or daily figure across the full term.";

const speed =
  "Once the lender has the statements, some facilities move quickly and others wait on accounts, a valuation or a second review. We tell you which process you are in.";

export const products: Product[] = [
  {
    slug: "business-loans",
    title: "Business loans",
    group: "Working capital",
    card: "A lump sum for a defined purpose, repaid over an agreed term. The lender provides the funds. We introduce you.",
    lede: "When the business needs a set amount and can support a regular repayment, a loan is the clearest shape of finance. Collab Create Financing introduces you to business loans from a panel of lenders.",
    image: "maker",
    imageAlt: "An electrician in a hard hat working at a wall-mounted consumer unit",
    what: [
      "A business loan is a lump sum from a lender, repaid on an agreed schedule, usually monthly. It can be unsecured, or secured against property or another asset the lender accepts. Many unsecured facilities also ask for a personal guarantee from a director.",
      "Owners use loans for goods, a tax bill, a fit-out, a hire, or a plan they can describe in a sentence. The lender wants that sentence, and statements that support it. " + introduced,
    ],
    suits: [
      "You know the amount you need, and what it will be spent on.",
      "The business can support a fixed repayment in a quiet month as well as a busy one.",
      "You can show how you trade: statements, and accounts where they exist.",
      "You will read a personal guarantee or security document before you sign it.",
    ],
    caution: [
      "A fixed repayment needs to be affordable in a slow week. Where takings swing, compare a facility that moves with revenue and look at the total cost of each.",
      "Borrowing works when it funds a plan the business can carry. We look at the purpose with you before an application goes in.",
      "An existing facility that already takes a daily split of card takings sits alongside any new loan. Tell us. It is on the statements.",
    ],
    features: [
      {
        label: "Purpose",
        value: "A defined business use: working capital, goods, a tax or VAT bill, a project, or growth costs a lender will accept.",
      },
      {
        label: "You repay by",
        value: "An agreed schedule, usually a monthly direct debit, over a fixed term. Ask the lender how early repayment is treated.",
      },
      {
        label: "Amount",
        value: "The lender sets the amount against the business, the purpose and their criteria.",
      },
      {
        label: "Term",
        value: "The lender sets the term for the facility.",
      },
      {
        label: "Security",
        value: "Unsecured facilities commonly rely on a personal guarantee. Larger facilities are often secured. Read the guarantee before you sign.",
      },
      {
        label: "Cost",
        value: cost,
      },
    ],
    eligibility: [
      "A UK business, and a person with authority to enquire.",
      "A use of funds you can explain.",
      "Recent bank statements and, where they exist, accounts. Each lender sets its own trading history.",
      "Identification for the directors or owners the lender asks about.",
      "A full account of existing borrowing, tax arrears and county court judgments. The lender will look.",
      "A decision on any guarantee or security before you sign.",
    ],
    steps: [
      {
        title: "You tell us the amount and the purpose",
        body: "A short enquiry is enough. We come back with questions.",
      },
      {
        title: "We say whether a loan is the right shape",
        body: "If an advance on takings or invoice finance fits the cash cycle better, we say so.",
      },
      {
        title: "We introduce a lender on the panel",
        body: "With your agreement. You know who they are before an application is made.",
      },
      {
        title: "The lender assesses the application and you decide on any offer",
        body: "Funds come from the lender. You choose whether to proceed.",
      },
    ],
    faqs: [
      {
        q: "Who provides the money?",
        a: introduced,
      },
      {
        q: "Will an enquiry affect my credit file?",
        a: credit,
      },
      {
        q: "What does a business loan cost?",
        a: cost,
      },
      {
        q: "How quickly can funds arrive?",
        a: speed,
      },
      {
        q: "Do I give a personal guarantee?",
        a: "Many unsecured business loans include a personal guarantee. It can make a director responsible for the company’s payments. Read it, and take advice if you want it, before you sign.",
      },
      {
        q: "Can a new company apply?",
        a: "Some lenders look at a short trading history and others look for a longer one. Tell us how long you have traded and we will say which route on the panel fits.",
      },
    ],
    related: ["merchant-cash-advance", "asset-finance", "revenue-based-finance"],
    reading: [
      {
        href: "/blog/business-loan-vs-merchant-cash-advance/",
        title: "Business loan or merchant cash advance?",
      },
      {
        href: "/blog/what-lenders-look-for/",
        title: "What lenders look for in an application",
      },
    ],
    description:
      "Collab Create Financing introduces UK businesses to lenders for business loans. The lender sets the amount, the term and the price.",
    repay: "Fixed schedule, usually monthly",
    usedFor: "A defined cost: goods, tax, a project, working capital",
  },
  {
    slug: "merchant-cash-advance",
    title: "Merchant cash advance",
    group: "Working capital",
    card: "An advance against future card takings, repaid as a share of what goes through the machine.",
    lede: "A merchant cash advance is built for businesses that take card payments. You receive a lump sum and repay it as a percentage of future takings, until an agreed total is met. Collab Create Financing introduces you to providers on the panel.",
    image: "counter",
    imageAlt: "A shopkeeper taking a card payment at a counter",
    what: [
      "The provider advances a sum against future card sales. You repay by a split of daily or weekly takings, or a fixed collection tied to the card account, until you have repaid the agreed total. That total is often quoted as a factor: you repay a multiple of what you received.",
      "Some agreements are a purchase of receivables, and others are a loan. The provider’s document sets the structure and the protections that come with it. We explain that structure before you sign. " + introduced,
    ],
    suits: [
      "A meaningful share of sales goes through cards: hospitality, retail, salons, clinics and similar.",
      "The split is affordable in a slow week as well as on a Saturday.",
      "You want the repayment to ease when takings drop, and you have looked at the agreed total, the expected term, and any minimum payment.",
      "Existing advances leave enough of each day’s takings for wages and suppliers.",
    ],
    caution: [
      "Ask what you pay if takings halve. Some agreements include a minimum.",
      "Ask for the total repayable, and how long that total takes at your real takings.",
      "On a thin margin, a percentage of takings is a large percentage of profit. Run the sum on your own numbers.",
    ],
    features: [
      {
        label: "Purpose",
        value: "Working capital where card takings are the natural way to repay: goods, a shortfall, a refurbishment, a tax bill.",
      },
      {
        label: "You repay by",
        value: "A share of future card takings, until an agreed total is collected. The split is set in the agreement.",
      },
      {
        label: "Amount",
        value: "The provider sizes the advance against card turnover they can see.",
      },
      {
        label: "Term",
        value: "The term follows takings. Ask for the expected term, any long-stop, and any minimum payment.",
      },
      {
        label: "Security",
        value: "The card stream sits at the centre of the agreement. Some providers also ask for a personal guarantee. Read that page alongside the factor.",
      },
      {
        label: "Cost",
        value: "Usually a fixed total, expressed as a factor. " + cost,
      },
    ],
    eligibility: [
      "A UK business taking card payments, with a processing history a provider can read.",
      "Recent card statements, or access to them, and business bank statements.",
      "A director or owner who can explain what the advance is for.",
      "A clear picture of any existing splits, loans or arrears.",
      "Identification, as the provider requires.",
      "Margin enough to carry the split.",
    ],
    steps: [
      {
        title: "You tell us the card takings and the need",
        body: "Rough monthly card turnover is enough for a first look. We ask for statements before a provider offers.",
      },
      {
        title: "We compare the shape with a loan",
        body: "Sometimes a fixed repayment is the calmer commitment. Sometimes the split is the point. We say which fits.",
      },
      {
        title: "We introduce a provider",
        body: "You see who they are, and how the agreement is structured, before you are asked to sign.",
      },
      {
        title: "You decide on the offer",
        body: "The advance comes from the provider. Repayment is collected as the agreement says.",
      },
    ],
    faqs: [
      {
        q: "Is a merchant cash advance a loan?",
        a: "The provider documents it either as a loan or as a purchase of future receivables. We tell you which structure they use, because the terms follow that document.",
      },
      {
        q: "Who provides the advance?",
        a: introduced,
      },
      {
        q: "Will this affect my credit file?",
        a: credit,
      },
      {
        q: "What does it cost?",
        a: "Ask for the amount you receive, the total you repay, and what a poor month does to the payment. " + cost,
      },
      {
        q: "What if trade drops?",
        a: "A split that follows card takings falls when takings fall, and the facility then takes longer to repay. A minimum payment or a review when takings drop is a different term. Get that sentence in writing.",
      },
    ],
    related: ["revenue-based-finance", "business-loans", "invoice-finance"],
    reading: [
      {
        href: "/blog/business-loan-vs-merchant-cash-advance/",
        title: "Business loan or merchant cash advance?",
      },
    ],
    description:
      "Collab Create Financing introduces card-taking UK businesses to providers of merchant cash advances. The provider sets the split, the factor and the total repayable.",
    repay: "A share of future card takings",
    usedFor: "Working capital where sales run through the card machine",
  },
  {
    slug: "revenue-based-finance",
    title: "Revenue-based finance",
    group: "Working capital",
    card: "Funding repaid from revenue, so the payment flexes when sales do. The provider sets the fee.",
    lede: "Revenue-based finance is for businesses with takings a provider can see: card sales, online sales, or another reliable revenue feed. You receive a sum and repay a fee from future revenue. Collab Create Financing matches you with a provider.",
    image: "shop",
    imageAlt: "Customers browsing clothes in an independent shop",
    what: [
      "It sits in the same family as a merchant cash advance. A merchant cash advance is usually tied to card takings. Revenue-based facilities look at a wider picture of sales, including online turnover, and are often priced as a fixed fee.",
      "The useful questions are what you pay in a strong month, what you pay in a quiet month, and the total. " + introduced,
    ],
    suits: [
      "Sales are trackable: ecommerce, subscriptions, marketplaces, or a steady card stream.",
      "You want the repayment to move with revenue.",
      "On your own numbers, the fee still leaves enough to run the business.",
      "You want a single advance for a plan.",
    ],
    caution: [
      "A fixed fee on a short collection period is a real cost. Compare the total with a loan before you decide.",
      "Where the agreement has a minimum payment, a quiet month still carries that minimum.",
      "Revenue that depends on one marketplace, one contract or one season needs a provider who has read that pattern. We say so when the file is concentrated.",
    ],
    features: [
      {
        label: "Purpose",
        value: "Working capital and growth costs where future revenue is the source of repayment.",
      },
      {
        label: "You repay by",
        value: "A share of revenue, or a fixed fee collected from sales, until the agreed amount is paid. Stronger sales usually clear it sooner.",
      },
      {
        label: "Amount",
        value: "The provider sizes the advance against revenue they can verify.",
      },
      {
        label: "Term",
        value: "The expected term follows sales. Ask for the expected period and for any long-stop or minimum.",
      },
      {
        label: "Security",
        value: "Often the revenue stream itself. Some providers also want a guarantee. Treat that as its own decision.",
      },
      {
        label: "Cost",
        value: "Commonly a fixed fee agreed up front. " + cost,
      },
    ],
    eligibility: [
      "A UK business with revenue a provider can evidence.",
      "Statements, platform reports or processing history, as they ask.",
      "A use of funds, and a view of existing finance.",
      "Owners who can be identified and who understand the total repayable.",
      "Margin enough to carry the fee through an ordinary month, including a quiet one.",
    ],
    steps: [
      {
        title: "You share how revenue arrives",
        body: "Cards, a shop, a website, a marketplace. The channel changes which provider can read the file.",
      },
      {
        title: "We separate this from a loan and from a card advance",
        body: "You should be able to explain the difference before you proceed.",
      },
      {
        title: "We introduce a provider",
        body: "They want to see the revenue, alongside any forecast.",
      },
      {
        title: "You decide on the offer",
        body: "The provider funds and collects as the agreement says.",
      },
    ],
    faqs: [
      {
        q: "How is this different from a merchant cash advance?",
        a: "A merchant cash advance is usually repaid from card takings. Revenue-based finance looks at a broader set of sales and is often priced as a fixed fee. We describe the collection method in the agreement.",
      },
      {
        q: "Who funds this?",
        a: introduced,
      },
      {
        q: "Is the fee the same as an interest rate?",
        a: "A fee is a fixed amount. Ask how quickly the provider expects to collect it, and what a slow quarter does to that timetable. The same fee over a few months and over a year is a different cost of money.",
      },
      {
        q: "Will you run a credit search?",
        a: credit,
      },
      {
        q: "Can a seasonal business use it?",
        a: "Yes, when the agreement flexes with the season and the busy period clears the fee while the quiet period still runs. Show us the seasonal pattern at the start.",
      },
    ],
    related: ["merchant-cash-advance", "business-loans", "invoice-finance"],
    reading: [
      {
        href: "/blog/business-loan-vs-merchant-cash-advance/",
        title: "Business loan or merchant cash advance?",
      },
    ],
    description:
      "Collab Create Financing introduces UK businesses to providers of revenue-based finance. The provider sets the fee and the way it is collected.",
    repay: "From future revenue, often as a fee",
    usedFor: "Working capital where sales can be tracked",
  },
  {
    slug: "invoice-finance",
    title: "Invoice finance",
    group: "Working capital",
    card: "Release cash from invoices you have already raised, rather than waiting for the customer to pay.",
    lede: "Invoice finance lets a business draw against money other businesses already owe it. Collab Create Financing introduces you to providers of factoring, invoice discounting and selective facilities. The provider sets the advance and the charges.",
    image: "warehouse",
    imageAlt: "Pallet racking and storage bins inside a warehouse",
    what: [
      "You raise an invoice to a business customer. A provider advances a percentage of the approved invoice and releases the rest, less charges, when your customer pays. The facility revolves: new invoices can be drawn as old ones are paid.",
      "Factoring often means the provider also runs the sales ledger and contacts your customers. Invoice discounting leaves the ledger with you, and confidential discounting is designed so customers pay you as usual. Selective facilities fund chosen invoices. The offer names which one you are being given. " + introduced,
    ],
    suits: [
      "You invoice other businesses on trade terms.",
      "Customers are creditworthy enough that a provider will approve them.",
      "You want a facility that grows with the book.",
      "You can run the administration: board forms, ageing reports, and audits.",
    ],
    caution: [
      "Invoices to connected companies, invoices in dispute, and stage payments with conditions are often outside the facility. Build the cash-flow plan on invoices the provider will fund.",
      "A facility is reviewed if debtors slow down or one customer becomes too large a share of the book. Read the limits at the start.",
      "Read the termination fee and the notice period before you sign.",
    ],
    features: [
      {
        label: "Purpose",
        value: "Cash flow tied up in unpaid business-to-business invoices, including wages, suppliers or VAT while you wait.",
      },
      {
        label: "You repay by",
        value: "Your customer pays the invoice. The provider reconciles that payment against the advance. You pay the service and funding charges.",
      },
      {
        label: "Amount",
        value: "The provider advances a percentage of eligible invoices and holds a reserve. They set the percentage.",
      },
      {
        label: "Term",
        value: "A revolving facility, often with an initial term and a notice period. Funding on each invoice lasts while that invoice is outstanding, within the provider’s limits.",
      },
      {
        label: "Security",
        value: "The debts, and often a debenture or an assignment. Personal guarantees are common. Ask whose name is on the collection account.",
      },
      {
        label: "Cost",
        value: "A service charge linked to turnover invoiced, a discount or interest charge on the amount drawn, and the extras in the offer: arrangement, audit, and termination. " + cost,
      },
    ],
    eligibility: [
      "A UK business raising invoices to commercial customers.",
      "A debtor list, an ageing, and sample invoices or contracts.",
      "Bank statements and accounts, as the provider asks.",
      "A book made up of customers who are separate from you.",
      "A ledger you will run in the way the facility requires, including telling the provider about disputes.",
      "Directors who have read any guarantee the provider asks for.",
    ],
    steps: [
      {
        title: "You describe the ledger",
        body: "Who you invoice, typical terms, and whether any one customer dominates.",
      },
      {
        title: "We name the style that fits",
        body: "Disclosed factoring, confidential discounting, or a selective facility. Each one is a different facility.",
      },
      {
        title: "A provider reviews the book",
        body: "They approve debtors, set concentration limits, and propose a prepayment percentage and charges.",
      },
      {
        title: "You decide whether to sign",
        body: "The provider operates the facility and funds the approved invoices.",
      },
    ],
    faqs: [
      {
        q: "Will my customers know?",
        a: "On a disclosed facility, customers are told to pay the provider. Confidential discounting is built so they keep paying you. Say at the start if customers staying with you matters. The provider confirms which facilities your book qualifies for.",
      },
      {
        q: "Who funds the invoices?",
        a: introduced,
      },
      {
        q: "Which invoices does a provider leave out?",
        a: "Providers commonly leave out debts that are disputed, overdue beyond their limit, owed by associated companies, payable by consumers, or open to set-off. A contractual right for your customer to withhold payment can also leave an invoice outside the facility. The provider’s offer is the list that applies.",
      },
      {
        q: "How does the cost compare with a loan?",
        a: "You pay for funding and, often, for ledger administration. A small, clean book can cost more this way than a modest loan. We compare the total with you.",
      },
      {
        q: "How long does it take to set up?",
        a: speed + " The ledger is reviewed as part of the decision.",
      },
    ],
    related: ["business-loans", "asset-finance", "revenue-based-finance"],
    reading: [{ href: "/blog/invoice-finance-explained/", title: "Invoice finance explained" }],
    description:
      "Collab Create Financing introduces UK businesses to providers of invoice finance, including factoring and discounting. The provider sets the prepayment percentage and the fees.",
    repay: "When your customer pays the invoice",
    usedFor: "Cash tied up in unpaid business-to-business invoices",
  },
  {
    slug: "asset-finance",
    title: "Asset finance",
    group: "Assets and property",
    card: "Spread the cost of vehicles, machinery and equipment. The asset is usually the security.",
    lede: "Asset finance funds a specific thing the business needs: a van, a machine, a fit-out, technology. You use it while you pay for it. Ownership at the end follows the agreement. Collab Create Financing introduces you to asset finance providers.",
    image: "welding",
    imageAlt: "A person welding metal in a workshop, with sparks",
    what: [
      "Hire purchase means you pay instalments and become the owner after the final payment, which can include a fee. A finance lease leaves ownership with the funder, sometimes with a balloon or a secondary rental. Contract hire and operating leases are a rental: you use the asset, maintenance can be included, and you hand it back.",
      "Refinance, where a provider offers it, raises money against an asset the business already owns. You charge an asset that was previously free of finance. VAT and tax treatment differ by structure. Ask your accountant, then we introduce a provider who offers that structure. " + introduced,
    ],
    suits: [
      "You need a specific asset to trade, and paying cash for it would drain the business.",
      "The asset has a resale value a funder recognises.",
      "The work that asset does supports the payment.",
      "You accept that the funder has rights over the asset for the life of the agreement.",
    ],
    caution: [
      "Know the balloon before you compare the monthly figure. It is part of the price.",
      "On vehicles, read the mileage, condition and maintenance terms in a contract hire agreement.",
      "Assets with a thin resale market, such as custom software or a fit-out that stays in the building, are a closer fit for a loan. We say so when that is the cleaner route.",
    ],
    features: [
      {
        label: "Purpose",
        value: "Vehicles, plant, machinery, equipment, technology and some fit-outs. The asset is identifiable.",
      },
      {
        label: "You repay by",
        value: "Instalments over the term. Ownership at the end depends on hire purchase, lease or contract hire. A balloon or a final fee is part of the agreement where the provider includes one.",
      },
      {
        label: "Amount",
        value: "Funding tracks the cost and the resale value of the asset. Deposits, VAT and balloons change what you pay on day one.",
      },
      {
        label: "Term",
        value: "The lender sets a term that matches the life of the asset in the business.",
      },
      {
        label: "Security",
        value: "The asset itself is the primary security. A guarantee is often requested as well. The funder asks for the asset to be insured in their interest.",
      },
      {
        label: "Cost",
        value: cost,
      },
    ],
    eligibility: [
      "A UK business, and an asset you can describe: new or used, supplier, cost.",
      "Authority to enter the agreement.",
      "A view of how the payments will be met.",
      "Statements and identification, as the provider asks.",
      "For used assets, the year, hours and condition. A funder checks them.",
      "For refinance, proof you own the asset and that it is free of an existing charge.",
    ],
    steps: [
      {
        title: "You tell us the asset and the supplier",
        body: "A quote is ideal. A clear description is enough to start.",
      },
      {
        title: "We talk through ownership at the end",
        body: "Hire purchase, lease or contract hire. You know which you are asking for, and why.",
      },
      {
        title: "A provider on the panel considers it",
        body: "They set any deposit, guarantee or term.",
      },
      {
        title: "The provider pays the supplier or refinances the asset",
        body: "You sign their agreement.",
      },
    ],
    faqs: [
      {
        q: "Will I own the van or the machine at the end?",
        a: "Hire purchase is built so that you become the owner after the last payment. A lease or a contract hire means you hand the asset back. Get that sentence in writing before you compare monthly prices.",
      },
      {
        q: "Who supplies the asset?",
        a: "You choose the asset and the supplier. Where a provider’s scheme names the supplier, that is in the offer you agree. " + introduced,
      },
      {
        q: "Can you finance a used asset?",
        a: "Yes, inside the age and condition limits the provider sets. Tell us the year and the hours at the outset.",
      },
      {
        q: "What about VAT?",
        a: "VAT follows the structure and your own VAT position. Ask your accountant which structure you want, and we introduce a provider who offers it.",
      },
      {
        q: "How fast is it?",
        a: speed + " A straightforward vehicle is quicker than a specialist machine that needs inspecting.",
      },
    ],
    related: ["business-loans", "commercial-mortgages", "invoice-finance"],
    reading: [
      {
        href: "/blog/asset-finance-for-growing-smes/",
        title: "Asset finance for growing SMEs",
      },
    ],
    description:
      "Collab Create Financing introduces UK businesses to asset finance providers for vehicles, machinery and equipment. The provider sets the structure, the term and the price.",
    repay: "Instalments linked to the asset",
    usedFor: "Vehicles, machinery, equipment and similar assets",
  },
  {
    slug: "commercial-mortgages",
    title: "Commercial mortgages",
    group: "Assets and property",
    card: "Longer-term finance for business premises, secured on the property. The lender provides the mortgage.",
    lede: "A commercial mortgage buys, refinances or raises money against business premises. A valuer and solicitors are part of the process, and the loan is secured on the property. Collab Create Financing introduces you to lenders who consider this.",
    image: "premises",
    imageAlt: "A dark brick commercial building with large windows, seen from street level",
    what: [
      "Owner-occupier mortgages fund premises the business trades from. Investment mortgages fund property let to tenants. The lender’s questions, the deposit and the affordability test differ in each case. Tell us about mixed property, including a shop with a flat, before we introduce a lender.",
      "Tell us who occupies the property, and whether the borrower is a company, a partnership or an individual, before we make an introduction. " + introduced,
    ],
    suits: [
      "You are buying or refinancing commercial premises, or raising capital against them.",
      "There is a deposit or equity in the property.",
      "The timetable allows for a valuation and legal work.",
      "You have told us how the property is occupied.",
    ],
    caution: [
      "Ask for the early repayment schedule. A mortgage is a long commitment secured on a building.",
      "The loan follows the valuation. A valuation below the agreed price changes the amount.",
      "Bridging and development finance are different products. If you need short-term funding before a refinance, say that at the start.",
    ],
    features: [
      {
        label: "Purpose",
        value: "Purchase, refinance, or capital raised against commercial property. The lender’s criteria follow how the property is used.",
      },
      {
        label: "You repay by",
        value: "Monthly payments over a term of years, on capital-and-interest or, where the lender offers it, interest-only. Interest-only needs a clear way to repay the capital.",
      },
      {
        label: "Amount",
        value: "The lender sets the loan against the valuation and against affordability.",
      },
      {
        label: "Term",
        value: "The lender sets a term measured in years.",
      },
      {
        label: "Security",
        value: "A first charge over the property is the usual starting point. Lenders also ask for guarantees and debentures. Title has to satisfy the lender’s solicitors.",
      },
      {
        label: "Cost",
        value: "Interest and fees set by the lender, plus valuation and legal costs. " + cost,
      },
    ],
    eligibility: [
      "A UK borrower the lender can consider: a limited company, a partnership or an individual. Tell us which.",
      "A property, or a property you have agreed to buy, and a clear description of who occupies it.",
      "A deposit or existing equity.",
      "Evidence the payments are affordable from the business or from rent.",
      "Identification and the company documents the lender asks for.",
      "A timetable that allows for valuation and legal work.",
    ],
    steps: [
      {
        title: "You tell us the property and the purpose",
        body: "Purchase, refinance, or capital raise. Owner-occupied or let. Who occupies it.",
      },
      {
        title: "We introduce a lender whose criteria match the property",
        body: "If the case sits outside the panel, we say so before a valuation is instructed.",
      },
      {
        title: "A lender considers it",
        body: "Expect a valuation, solicitors, and questions about the lease if there is one.",
      },
      {
        title: "You decide at the offer",
        body: "The mortgage is with the lender. Their solicitors handle the charge.",
      },
    ],
    faqs: [
      {
        q: "Who provides the mortgage?",
        a: introduced,
      },
      {
        q: "Can I raise money against a property I already own?",
        a: "Yes. That is a refinance or a capital raise. Lenders consider it where the equity and the affordability are there, after a valuation, and they ask what the money is for.",
      },
      {
        q: "What if there is a flat above the shop?",
        a: "Tell us. Mixed-use property, and any property someone lives in, is introduced to a lender whose criteria cover that occupation.",
      },
      {
        q: "How long does it take?",
        a: "Longer than an unsecured loan. Valuation, legal work and the lender’s credit process all sit on the timetable. " + speed,
      },
      {
        q: "Will an enquiry show on my credit file?",
        a: credit,
      },
    ],
    related: ["asset-finance", "business-loans", "invoice-finance"],
    reading: [
      {
        href: "/blog/what-lenders-look-for/",
        title: "What lenders look for in an application",
      },
    ],
    description:
      "Collab Create Financing introduces UK businesses to lenders for commercial mortgages on business premises. The lender sets the amount, the rate and the term after valuation.",
    repay: "Over a term of years, secured on the property",
    usedFor: "Buying, refinancing or raising funds against premises",
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export const productGroups = ["Working capital", "Assets and property"] as const;
