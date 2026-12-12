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

const broker =
  "Collab Create Financing is a credit broker, not a lender. We introduce you to a provider on our panel. The provider decides whether to offer, and on what terms. Any funds come from the provider.";

const credit =
  "Asking us to look at a requirement does not itself create a credit agreement. If you choose to apply, the provider may search a credit file. Whether that search is recorded, and who else can see it, depends on that provider. We will tell you what they have told us before a search is made. We cannot promise that every provider on a panel will use a soft search.";

const cost =
  "The provider sets the price. Ask for the amount you would receive, the total you would repay, any fees, and what happens if you repay early. A weekly or daily figure can look modest and still be expensive once you add it up. Nothing on this page is a quote or a representative example.";

const speed =
  "Some providers move quickly once they have bank statements. Others need accounts, a valuation or a second look. We will tell you which kind of process you are in. We do not promise a funding date.";

export const products: Product[] = [
  {
    slug: "business-loans",
    title: "Business loans",
    group: "Working capital",
    card: "A lump sum for a defined purpose, repaid over an agreed term. The provider lends. We introduce you.",
    lede: "When the business needs a set amount and can support a regular repayment, a loan is often the clearest shape of finance. Collab Create Financing helps you access business loans from a panel of lenders. We do not lend the money ourselves.",
    image: "maker",
    imageAlt: "An electrician in a hard hat working at a wall-mounted consumer unit",
    what: [
      "A business loan is a lump sum from a lender, repaid on an agreed schedule, usually monthly. It can be unsecured, or secured against property or another asset the lender will accept. Many unsecured facilities also ask for a personal guarantee from a director.",
      "Owners use loans for stock, a tax bill, a fit-out, a hire, or a plan they can describe in a sentence. The lender will want that sentence, and they will want the statements to support it. " + broker,
    ],
    suits: [
      "You know roughly how much you need, and what it will be spent on.",
      "The business can support a fixed repayment in a quiet month, not only in a good one.",
      "You can show how you trade: statements, and accounts where they exist.",
      "You are prepared to discuss a personal guarantee or security if the lender asks, and to read it before you sign.",
    ],
    caution: [
      "A loan is a poor fit if takings swing so hard that a fixed repayment would hurt in a slow week. A facility that moves with revenue may be worth comparing. It may also cost more. We will show you the difference rather than assume.",
      "Borrowing to plug a loss that is not expected to stop is not a plan. A lender may still offer. That does not make it sensible.",
      "If you already have a facility taking a daily split of card takings, a new loan has to sit on top of that commitment. Tell us. It will be on the statements anyway.",
    ],
    features: [
      {
        label: "Purpose",
        value:
          "A defined business use: working capital, stock, a tax or VAT bill, a project, or growth costs a lender will accept. Not a personal expense.",
      },
      {
        label: "You repay by",
        value:
          "An agreed schedule, usually a monthly direct debit, over a fixed term. Early repayment may or may not be allowed without a cost. Ask.",
      },
      {
        label: "Amount",
        value:
          "Indicative only, and subject to the provider. Facilities in this market are often discussed from around £10,000. Many unsecured facilities sit under a few hundred thousand pounds. Secured facilities can be higher. This is not a limit Collab Create Financing offers.",
      },
      {
        label: "Term",
        value:
          "Indicative. Often somewhere between about six months and about six years, depending on the provider, the amount and whether the facility is secured.",
      },
      {
        label: "Security",
        value:
          "Unsecured facilities commonly rely on a personal guarantee. Larger facilities may be secured. A guarantee is a serious document. Do not sign one you have not read.",
      },
      {
        label: "Cost",
        value: cost,
      },
    ],
    eligibility: [
      "A UK business, and a person with authority to enquire.",
      "A use of funds you can explain.",
      "A way to show how the business trades. Many providers ask for recent bank statements and, where they exist, accounts. Minimum trading history varies by provider. We will not invent a minimum and call it a rule.",
      "Identification for the directors or owners the provider asks about.",
      "A frank account of existing borrowing, tax arrears and county court judgments if there are any. Hiding them does not help. The provider will look.",
      "Willingness to discuss a guarantee or security if that is the route. Willingness is not the same as signing.",
    ],
    steps: [
      {
        title: "You tell us the amount and the purpose",
        body: "A short enquiry is enough. We come back with questions, not a contract.",
      },
      {
        title: "We say whether a loan is the right shape",
        body: "If an advance on takings or invoice finance fits the cash cycle better, we say so.",
      },
      {
        title: "We introduce a lender on the panel",
        body: "With your agreement. You will know who they are before an application is made.",
      },
      {
        title: "The lender assesses and, if they offer, you decide",
        body: "Funds, if any, come from the lender. You can walk away.",
      },
    ],
    faqs: [
      {
        q: "Does Collab Create Financing lend the money?",
        a: broker,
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
        q: "Do I have to give a personal guarantee?",
        a: "Not every facility asks for one, and we will not pretend otherwise. Many unsecured business loans do. A personal guarantee can make a director responsible if the company does not pay. Take advice if you are unsure, and do not sign it in a rush because a rate is about to expire.",
      },
      {
        q: "Can a new company apply?",
        a: "Some providers will look at a short trading history. Others will not. Start-up cases are harder, and anyone who promises an approval before they have seen how you trade is not being straight. Tell us how long you have traded and we will say whether we can see a route.",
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
      "Collab Create Financing introduces UK businesses to lenders for business loans. We are a credit broker, not a lender. Amounts, terms and price are set by the provider and are subject to status.",
    repay: "Fixed schedule, usually monthly",
    usedFor: "A defined cost: stock, tax, a project, working capital",
  },
  {
    slug: "merchant-cash-advance",
    title: "Merchant cash advance",
    group: "Working capital",
    card: "An advance against future card takings, repaid as a share of what goes through the machine.",
    lede: "A merchant cash advance is built for businesses that take card payments. You receive a lump sum and repay it as a percentage of future takings, until an agreed total is met. Collab Create Financing helps you access this from providers on the panel. We do not advance the money ourselves.",
    image: "counter",
    imageAlt: "A shopkeeper taking a card payment at a counter",
    what: [
      "The provider advances a sum against future card sales. You repay by a split of daily or weekly takings, or a fixed collection that is still tied to the card account, until you have repaid the agreed total. That total is often quoted as a factor — you repay a multiple of what you received — rather than as an interest rate.",
      "Some of these agreements are structured as a purchase of receivables, not as a loan. The legal form is the provider’s, and it changes what protections you have. Ask us to explain the structure of the particular agreement before you sign. " + broker,
    ],
    suits: [
      "A meaningful share of sales goes through cards: hospitality, retail, salons, clinics and similar.",
      "You can afford the split in a slow week, not only on a Saturday.",
      "You want the repayment to ease when takings drop, and you accept that it may also take longer, and cost a fixed total, rather than behave like a loan.",
      "You are not already giving so much of each day’s takings to existing advances that another split would leave the business short of cash for wages and suppliers.",
    ],
    caution: [
      "A quiet month does not always mean a tiny payment. Some agreements have a minimum. Ask what you pay if takings halve.",
      "The headline factor is not a full description of the cost. Ask for the total repayable, and how long that total takes at your real takings.",
      "If margins are thin, a percentage of takings can be a large percentage of profit. Do the sum on your own numbers.",
    ],
    features: [
      {
        label: "Purpose",
        value:
          "Working capital where card takings are the natural way to repay: stock, a shortfall, a refurbishment, a tax bill.",
      },
      {
        label: "You repay by",
        value:
          "A share of future card takings, until an agreed total is collected. The split is set in the agreement. It is not a monthly loan instalment.",
      },
      {
        label: "Amount",
        value:
          "Indicative only, and subject to the provider. Advances are often discussed from around £5,000, sized against card turnover. Stronger card streams can support larger advances. This is not a figure Collab Create Financing advances.",
      },
      {
        label: "Term",
        value:
          "It depends on takings. There is usually an expected term, and sometimes a longer stop-date or a minimum payment. Ask for both.",
      },
      {
        label: "Security",
        value:
          "The card stream is the heart of the agreement. Some providers also ask for a personal guarantee or another commitment. Read that page, not just the factor.",
      },
      {
        label: "Cost",
        value:
          "Usually a fixed total, expressed as a factor, rather than an interest rate that falls as you repay. " + cost,
      },
    ],
    eligibility: [
      "A UK business taking card payments, with a processing history a provider can read.",
      "Recent card statements, or access to them, and business bank statements.",
      "A director or owner who can explain what the advance is for.",
      "A clear picture of any existing splits, loans or arrears.",
      "Identification, as the provider requires.",
      "Enough margin that the split is affordable. We would rather say no than ignore that.",
    ],
    steps: [
      {
        title: "You tell us the card takings and the need",
        body: "Rough monthly card turnover is enough for a first look. We will ask for statements before anyone offers.",
      },
      {
        title: "We compare the shape with a loan",
        body: "Sometimes a fixed repayment is cheaper and calmer. Sometimes the split is the point. We will say which we think fits.",
      },
      {
        title: "We introduce a provider",
        body: "You will see who they are, and how the agreement is structured, before you are asked to sign.",
      },
      {
        title: "If they offer, you decide",
        body: "The advance, if you accept it, comes from the provider. Repayment is collected as the agreement says.",
      },
    ],
    faqs: [
      {
        q: "Is a merchant cash advance a loan?",
        a: "Sometimes it is documented as a loan. Often it is documented as a purchase of future receivables. The difference matters for the terms and for whether a complaint or a regulation applies in the way you might expect. We will tell you which structure the provider uses. We will not call it a loan if it is not one.",
      },
      {
        q: "Does Collab Create Financing provide the advance?",
        a: broker,
      },
      {
        q: "Will this affect my credit file?",
        a: credit,
      },
      {
        q: "What does it cost?",
        a: "Ask for three numbers: the amount you receive, the total you repay, and what a poor month does to the payment. Ignore a factor until you have those. " + cost,
      },
      {
        q: "What if trade drops?",
        a: "A true split should fall when card takings fall, and the facility then takes longer to repay. If the agreement has a minimum payment or a review when takings drop, that is a different product. Get that sentence in writing.",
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
      "Collab Create Financing introduces card-taking UK businesses to providers of merchant cash advances. We are a credit broker, not a lender. The split, the factor and the total repayable are set by the provider.",
    repay: "A share of future card takings",
    usedFor: "Working capital where sales run through the card machine",
  },
  {
    slug: "revenue-based-finance",
    title: "Revenue-based finance",
    group: "Working capital",
    card: "Funding repaid from revenue, so the payment flexes when sales do. The provider sets the fee.",
    lede: "Revenue-based finance is for businesses with takings a provider can see — card sales, online sales, or another reliable revenue feed. You receive a sum and repay a fee from future revenue, often faster when sales are strong and slower when they are not. Collab Create Financing matches you with a provider. We do not fund it ourselves.",
    image: "shop",
    imageAlt: "Customers browsing clothes in an independent shop",
    what: [
      "It sits in the same family as a merchant cash advance, and the two are easy to confuse. A merchant cash advance is usually tied tightly to card takings. Revenue-based facilities may look at a wider picture of sales, including online turnover, and are often priced as a fixed fee rather than an interest rate.",
      "The useful question is not the label. It is what you pay in a good month, what you pay in a bad month, and the total. " + broker,
    ],
    suits: [
      "Sales are trackable: ecommerce, subscriptions, marketplaces, or a steady card stream.",
      "You would rather the repayment moved with revenue than commit to a fixed monthly loan.",
      "You can see, on your own numbers, that the fee still leaves enough to run the business.",
      "You want a single advance for a plan, not a permanent daily deduction you forget is there.",
    ],
    caution: [
      "Flexible does not mean free. A fixed fee on a short collection period can be a high cost. Compare the total with a loan before you decide.",
      "If there is a minimum payment, a bad month is not as flexible as the headline suggests.",
      "Revenue that depends on one marketplace, one contract or one season needs a provider who has actually read that. We will say if we think the file is too concentrated.",
    ],
    features: [
      {
        label: "Purpose",
        value:
          "Working capital and growth costs where future revenue is the sensible source of repayment.",
      },
      {
        label: "You repay by",
        value:
          "A share of revenue, or a fixed fee collected from sales, until the agreed amount is paid. Stronger sales usually clear it sooner.",
      },
      {
        label: "Amount",
        value:
          "Indicative only, and subject to the provider. The advance is sized against revenue the provider can verify. We will not publish a ceiling we do not set.",
      },
      {
        label: "Term",
        value:
          "Expected term depends on sales. Ask for the expected period and for any long-stop or minimum.",
      },
      {
        label: "Security",
        value:
          "Often the revenue stream itself. Some providers also want a guarantee. Treat that as a separate decision.",
      },
      {
        label: "Cost",
        value:
          "Commonly a fixed fee agreed up front, not a falling interest balance. " + cost,
      },
    ],
    eligibility: [
      "A UK business with revenue a provider can evidence.",
      "Statements, platform reports or processing history, as they ask.",
      "A use of funds, and a view of existing finance.",
      "Owners who can be identified and who understand the total repayable.",
      "Margin enough to carry the fee. If the fee only works when every month is a record, it does not work.",
    ],
    steps: [
      {
        title: "You share how revenue arrives",
        body: "Cards, a shop, a website, a marketplace. The channel changes which provider can read the file.",
      },
      {
        title: "We separate this from a loan and from a pure card advance",
        body: "You should be able to explain the difference back to us before you proceed.",
      },
      {
        title: "We introduce a provider",
        body: "They will want to see the revenue, not a forecast on its own.",
      },
      {
        title: "You accept or you do not",
        body: "If you accept, the provider funds and collects as the agreement says.",
      },
    ],
    faqs: [
      {
        q: "How is this different from a merchant cash advance?",
        a: "A merchant cash advance is usually repaid from card takings. Revenue-based finance may look at a broader set of sales and is often priced as a fixed fee. Some providers use the names loosely. We will describe the actual collection method, not the brochure title.",
      },
      {
        q: "Does Collab Create Financing fund this?",
        a: broker,
      },
      {
        q: "Is the fee the same as an interest rate?",
        a: "No. A fee of a few thousand pounds on money you repay over a few months is a different sum from the same fee spread over a year. Ask how quickly the provider expects to collect, and what a slow quarter does to that.",
      },
      {
        q: "Will you run a credit search?",
        a: credit,
      },
      {
        q: "Can a seasonal business use it?",
        a: "Only if the agreement really does flex, and the busy season can clear the fee without starving the quiet one. Show us the seasonal pattern. A provider who has not seen it should not be offering.",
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
      "Collab Create Financing introduces UK businesses to providers of revenue-based finance. We are a credit broker, not a lender. The fee and the way it is collected are set by the provider and are subject to status.",
    repay: "From future revenue, often as a fee",
    usedFor: "Working capital where sales can be tracked",
  },
  {
    slug: "invoice-finance",
    title: "Invoice finance",
    group: "Working capital",
    card: "Release cash from invoices you have already raised, rather than waiting for the customer to pay.",
    lede: "Invoice finance lets a business draw against money it is already owed by other businesses. Collab Create Financing introduces you to providers of factoring, invoice discounting and selective facilities. The provider sets the advance and the charges. We do not buy your invoices.",
    image: "warehouse",
    imageAlt: "Pallet racking and storage bins inside a warehouse",
    what: [
      "You raise an invoice to a business customer. Instead of waiting out the 30, 60 or 90 days, a provider advances a percentage of the approved invoice and releases the rest, less charges, when your customer pays. The facility usually revolves: new invoices can be drawn as old ones are paid.",
      "Factoring often means the provider also runs the sales ledger and may contact your customers. Invoice discounting usually leaves the ledger with you, and can be confidential. Selective facilities fund some invoices rather than the whole book. Which of those you are being offered is the first thing to get straight. " + broker,
    ],
    suits: [
      "You invoice other businesses, not consumers, on trade terms.",
      "Customers are creditworthy enough that a provider will approve them.",
      "You want a facility that grows as the book grows, rather than a one-off lump sum that ignores the ledger.",
      "You can tolerate the administration: board forms, ageing reports, and audits from time to time.",
    ],
    caution: [
      "Invoices to connected companies, invoices in dispute, and invoices that are really deposits or stage payments with conditions, are often not fundable. Do not build a cash-flow plan on them.",
      "A facility can be withdrawn or reduced if debtors slow down or a concentration gets too high. It is not the same as cash in the bank.",
      "Termination fees and notice periods are where these agreements surprise people. Read them at the start.",
    ],
    features: [
      {
        label: "Purpose",
        value:
          "Cash flow tied up in unpaid business-to-business invoices. Sometimes combined with a need to cover wages, suppliers or VAT while you wait.",
      },
      {
        label: "You repay by",
        value:
          "Your customer pays the invoice. The provider reconciles that payment against the advance. You pay charges for the service and for the funding.",
      },
      {
        label: "Amount",
        value:
          "Indicative only. The provider advances a percentage of eligible invoices and holds the rest back as a reserve. The percentage is theirs to set. A very small or very concentrated ledger may not be economic to run. We will say so.",
      },
      {
        label: "Term",
        value:
          "A revolving facility, often with an initial term of a year and a notice period after that. The funding on each invoice lasts as long as that invoice is outstanding, within the provider’s limits.",
      },
      {
        label: "Security",
        value:
          "The debts, and often a debenture or an assignment. Personal guarantees are common. Whose name is on the collection account matters. Ask.",
      },
      {
        label: "Cost",
        value:
          "Usually a service charge linked to turnover invoiced, plus a discount or interest charge on the amount drawn, plus extras you should list: arrangement, audit, and termination. " + cost,
      },
    ],
    eligibility: [
      "A UK business raising invoices to commercial customers.",
      "A debtor list, an ageing, and sample invoices or contracts.",
      "Bank statements and accounts, as the provider asks.",
      "Customers who are not, in the main, connected to you.",
      "Willingness to operate the ledger in the way the facility requires, including telling the provider about disputes.",
      "Directors who understand they may be asked to guarantee the facility.",
    ],
    steps: [
      {
        title: "You describe the ledger",
        body: "Who you invoice, typical terms, and whether any one customer dominates.",
      },
      {
        title: "We say which style might fit",
        body: "Disclosed factoring, confidential discounting, or a selective facility. They are not interchangeable.",
      },
      {
        title: "A provider reviews the book",
        body: "They may decline debtors, set concentration limits, and propose a prepayment percentage and charges.",
      },
      {
        title: "You decide whether to sign",
        body: "If you do, the provider operates the facility. We are not the party buying the invoices.",
      },
    ],
    faqs: [
      {
        q: "Will my customers know?",
        a: "If the facility is disclosed, they are usually told to pay the provider. Confidential discounting is designed so they are not told, though confidentiality is never absolute if something goes wrong. If it matters that customers are not contacted, say so at the start. Not every book qualifies for a confidential facility.",
      },
      {
        q: "Do you buy the invoices?",
        a: "No. " + broker,
      },
      {
        q: "What invoices will a provider refuse?",
        a: "Common refusals include debts that are disputed, overdue beyond their limit, owed by associated companies, payable by consumers, or subject to set-off. A contractual right for your customer to withhold payment can also make an invoice ineligible. The provider’s offer, not this page, is the list that counts.",
      },
      {
        q: "Is this cheaper than a loan?",
        a: "Not automatically. You are paying for funding and, often, for ledger administration. A small, clean book can be more expensive to finance this way than a modest loan. We will help you compare the total, not the service fee in isolation.",
      },
      {
        q: "How long does it take to set up?",
        a: speed + " Invoice finance also needs the ledger to be reviewed, so it is rarely a same-day decision.",
      },
    ],
    related: ["business-loans", "asset-finance", "revenue-based-finance"],
    reading: [
      { href: "/blog/invoice-finance-explained/", title: "Invoice finance explained" },
    ],
    description:
      "Collab Create Financing introduces UK businesses to providers of invoice finance, including factoring and discounting. We are a credit broker, not a lender. Prepayment percentages and fees are set by the provider.",
    repay: "When your customer pays the invoice",
    usedFor: "Cash tied up in unpaid B2B invoices",
  },
  {
    slug: "asset-finance",
    title: "Asset finance",
    group: "Assets and property",
    card: "Spread the cost of vehicles, machinery and equipment. The asset is usually the security.",
    lede: "Asset finance funds a specific thing the business needs: a van, a machine, a fit-out, technology. You use it while you pay for it. At the end you may own it, or you may hand it back, depending on the agreement. Collab Create Financing introduces you to asset finance providers. We do not buy the asset for you.",
    image: "welding",
    imageAlt: "A person welding metal in a workshop, with sparks",
    what: [
      "Hire purchase usually means you pay instalments and become the owner after the final payment, which may include a fee. A finance lease leaves ownership with the funder; there may be a balloon payment or a secondary rental. Contract hire and operating leases are closer to a rental: you use the asset, maintenance may be included, and you hand it back.",
      "Refinance, where a provider offers it, raises money against an asset the business already owns. It is not free money. You are giving up an unencumbered asset. The VAT and tax treatment of all of these differs. That is a question for your accountant, not a reason to pick a structure from a website. " + broker,
    ],
    suits: [
      "You need a specific asset to trade, and paying cash for it would drain the business.",
      "The asset has a resale value a funder can recognise.",
      "You can support the payment from the work that asset does.",
      "You are content that the funder has rights over the asset if you do not pay.",
    ],
    caution: [
      "A balloon payment feels cheap monthly and large at the end. Know which you are signing.",
      "Mileage, condition and maintenance on vehicles are where contract hire goes wrong. Read the return conditions.",
      "Soft assets — custom software, a fit-out that cannot be removed, a vehicle with no market — are harder to fund, and sometimes should not be forced into this shape. A loan may be the honest alternative.",
    ],
    features: [
      {
        label: "Purpose",
        value:
          "Vehicles, plant, machinery, equipment, technology and some fit-outs. The asset should be identifiable.",
      },
      {
        label: "You repay by",
        value:
          "Instalments over the term. Ownership at the end depends on hire purchase, lease or contract hire. A balloon or a final fee may apply.",
      },
      {
        label: "Amount",
        value:
          "Indicative only, and subject to the provider. Funding often tracks the cost and the resale value of the asset. Deposits, VAT treatment and balloons change how much you actually put in on day one.",
      },
      {
        label: "Term",
        value:
          "Indicative. Often around one to five years, sometimes longer where the asset has a long life. The term should make sense against how long you will use it.",
      },
      {
        label: "Security",
        value:
          "The asset itself is normally the primary security. A guarantee is still often requested. The funder may want the asset insured in their interest.",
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
      "For used assets, honesty about age, hours and condition. A funder will check.",
      "For refinance, proof you own the asset and that it is not already charged.",
    ],
    steps: [
      {
        title: "You tell us the asset and the supplier",
        body: "A quote is ideal. A clear description is enough to start.",
      },
      {
        title: "We talk through ownership at the end",
        body: "Hire purchase, lease or contract hire. You should know which you are asking for, and why.",
      },
      {
        title: "A provider on the panel considers it",
        body: "They may want a deposit, a guarantee, or a different term from the one on the brochure.",
      },
      {
        title: "If they offer, the provider pays the supplier or refinances the asset",
        body: "You sign their agreement. We do not take title to the asset.",
      },
    ],
    faqs: [
      {
        q: "Will I own the van or the machine at the end?",
        a: "Only if the agreement says so. Hire purchase is built so that you can become the owner after the last payment. A lease or a contract hire usually means you do not. Get the end-of-term sentence in writing before you compare monthly prices. A cheaper monthly payment that never transfers ownership is not the same product.",
      },
      {
        q: "Do you supply the asset?",
        a: "No. You choose the asset and the supplier, unless a provider’s scheme says otherwise and you agree to that. " + broker,
      },
      {
        q: "Can you finance a used asset?",
        a: "Often, within age and condition limits the provider sets. Very old, heavily modified or hard-to-sell assets are the ones that stall. Tell us the year and the hours at the outset.",
      },
      {
        q: "What about VAT?",
        a: "The VAT treatment depends on the structure and on your own VAT position. We will not tell you which is more efficient. Ask your accountant, and then we can introduce a provider who offers that structure.",
      },
      {
        q: "How fast is it?",
        a: speed + " A simple vehicle can be quicker than a specialist machine that needs inspecting.",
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
      "Collab Create Financing introduces UK businesses to asset finance providers for vehicles, machinery and equipment. We are a credit broker, not a lender. Structure, term and price are set by the provider.",
    repay: "Instalments linked to the asset",
    usedFor: "Vehicles, machinery, equipment and similar assets",
  },
  {
    slug: "commercial-mortgages",
    title: "Commercial mortgages",
    group: "Assets and property",
    card: "Longer-term finance for business premises, from a lender, secured on the property.",
    lede: "A commercial mortgage is for buying, refinancing or raising money against business premises. It is slower than an unsecured loan because a valuer and solicitors are involved, and it is secured on the property. Collab Create Financing introduces you to lenders who consider this. We are not a mortgage lender.",
    image: "premises",
    imageAlt: "A dark brick commercial building with large windows, seen from street level",
    what: [
      "Owner-occupier mortgages fund premises the business trades from. Investment mortgages fund property let to tenants. The lender’s questions, the deposit and the affordability test are different in each case. Mixed property — a shop with a flat above, a house used partly as a home — can fall under different rules.",
      "If anyone will live in the property, or the borrower is an individual rather than a company, say so before we introduce anyone. The regulatory position is not the same as a limited company buying a workshop, and we will not guess it. " +
        "[Regulatory perimeter for property finance — to be confirmed with the firm’s compliance adviser.] " +
        broker,
    ],
    suits: [
      "You are buying or refinancing commercial premises, or raising capital against them.",
      "There is a deposit or equity. Lenders do not routinely fund the entire purchase.",
      "You can wait for a valuation and legal work. This is not a facility for a bill due on Friday.",
      "The property is genuinely commercial, or you have told us plainly how it is occupied.",
    ],
    caution: [
      "A mortgage is a long commitment secured on a building. Early repayment charges can be substantial. Ask for the schedule.",
      "A valuation can come in below the price you have agreed. The loan is against the valuation, not against your optimism.",
      "Bridging and development finance are different products, with different risks. If you need short-term funding to buy before you refinance, say that. Do not force it into a mortgage application.",
    ],
    features: [
      {
        label: "Purpose",
        value:
          "Purchase, refinance, or capital raised against commercial property, subject to the lender’s criteria and to how the property is used.",
      },
      {
        label: "You repay by",
        value:
          "Monthly payments over a term of years, on a capital-and-interest or interest-only basis if the lender offers it. Interest-only needs a credible way to repay the capital.",
      },
      {
        label: "Amount",
        value:
          "Indicative only. The lender sets a loan against the value and against affordability, after a valuation. We do not publish a loan-to-value as if it were ours.",
      },
      {
        label: "Term",
        value:
          "Indicative. Often measured in years rather than months, and shorter than a typical residential mortgage. The lender decides.",
      },
      {
        label: "Security",
        value:
          "A first charge over the property is the usual starting point. Guarantees and debentures may also be asked for. Legal title has to be acceptable to the lender’s solicitors.",
      },
      {
        label: "Cost",
        value:
          "Interest and fees set by the lender, plus valuation and legal costs which are often yours to pay whether or not you complete. " +
          cost,
      },
    ],
    eligibility: [
      "A UK borrower the lender can consider: often a limited company, sometimes a partnership or an individual. Tell us which.",
      "A property, or a property you have agreed to buy, with a clear description of who occupies it.",
      "A deposit or existing equity.",
      "Evidence the payments are affordable from the business or from rent, as appropriate.",
      "Identification and the usual company documents.",
      "Time. If completion is days away, say so. A mortgage may not be the tool.",
    ],
    steps: [
      {
        title: "You tell us the property and the purpose",
        body: "Purchase, refinance, or capital raise. Owner-occupied or let. Who lives there, if anyone.",
      },
      {
        title: "We check we are introducing the right kind of lender",
        body: "If the case is outside what our panel considers, we will say so rather than start a valuation you will pay for.",
      },
      {
        title: "A lender considers it",
        body: "Expect a valuation, solicitors, and questions about the lease if there is one.",
      },
      {
        title: "You decide at the offer",
        body: "The mortgage, if you proceed, is with the lender. Their solicitors will handle the charge.",
      },
    ],
    faqs: [
      {
        q: "Are you a mortgage lender?",
        a: "No. " + broker,
      },
      {
        q: "Can I raise money against a property I already own?",
        a: "That is a refinance or a capital raise, and lenders do consider it where the equity and the affordability are there. It is still their decision, after a valuation. It is not a way to avoid telling them what the money is for.",
      },
      {
        q: "What if there is a flat above the shop?",
        a: "Tell us. Mixed-use property, and any property someone lives in, can be treated differently from an empty commercial unit held by a company. We would rather pause than introduce the wrong kind of lender.",
      },
      {
        q: "How long does it take?",
        a: "Longer than an unsecured loan. Valuation, legal due diligence and the lender’s credit process all sit on the critical path. " + speed,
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
      "Collab Create Financing introduces UK businesses to lenders for commercial mortgages on business premises. We are a credit broker, not a lender. Loan amount, rate and term are set by the lender after valuation.",
    repay: "Over a term of years, secured on the property",
    usedFor: "Buying, refinancing or raising funds against premises",
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export const productGroups = ["Working capital", "Assets and property"] as const;
