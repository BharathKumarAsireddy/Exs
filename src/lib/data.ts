export const HERO = {
  headline: "Stop Doing the Books. Start Using Them.",
  subheadline:
    "Our bookkeeping service is more than just data entry. We provide the financial insights that turn your books into a tool for growth. Proudly serving businesses across South Florida.",
};

export const NAV_LINKS = [
  { label: "Home", href: "/#top" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Contact", href: "/#contact" },
];

export type Service = {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  icon: string;
  image?: string;
  features: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "bookkeeping",
    title: "Bookkeeping",
    description:
      "We handle all your business transactions, reconcile your accounts monthly, and clean up any past records that need to be caught up.",
    longDescription:
      "Accurate books are the foundation of every good business decision. We categorize every transaction, reconcile your bank and credit card accounts each month, and make sure your financial statements actually reflect what's happening in your business — not just a rough guess.",
    icon: "BookOpenCheck",
    image: "/images/services/bookkeeping.jpg",
    features: [
      "Monthly transaction categorization",
      "Bank & credit card reconciliation",
      "Clean up of past or behind books",
      "Accurate monthly financial statements",
    ],
  },
  {
    slug: "payroll-management",
    title: "Payroll Management",
    description:
      "We manage your entire payroll process, from calculating pay and deductions to handling direct deposits and all necessary tax filings.",
    longDescription:
      "Payroll mistakes cost trust and money. We run your entire payroll cycle — calculating wages and deductions, processing direct deposits, and filing the required payroll tax forms — so your team gets paid correctly and on time, every time.",
    icon: "Wallet",
    image: "/images/services/payroll-management.jpg",
    features: [
      "Pay & deduction calculations",
      "Direct deposit processing",
      "Payroll tax filings",
      "New hire & contractor setup",
    ],
  },
  {
    slug: "sales-tax-filing",
    title: "Sales Tax Filing",
    description:
      "Sales tax is a major headache for growing businesses. We take it off your plate, managing filings and payments to keep you compliant.",
    longDescription:
      "Sales tax rules vary by state and change often, and getting it wrong leads to penalties. We track what you owe, prepare and file your returns, and schedule payments so you stay compliant without having to become a tax expert yourself.",
    icon: "ReceiptText",
    image: "/images/services/sales-tax-filing.jpg",
    features: [
      "Multi-state filing support",
      "Return preparation & submission",
      "Payment scheduling",
      "Compliance monitoring",
    ],
  },
  {
    slug: "bill-pay",
    title: "Bill Pay",
    description:
      "Think of us as your accounts payable department. We manage invoices, queue them up for approval, and handle the payments.",
    longDescription:
      "Stop chasing invoices and due dates. We act as your accounts payable department — logging vendor bills, queuing them up for your approval, and scheduling payments so nothing is missed and nothing is paid twice.",
    icon: "CreditCard",
    image: "/images/services/bill-pay.jpg",
    features: [
      "Vendor invoice tracking",
      "Approval workflows",
      "Scheduled bill payments",
      "Vendor record management",
    ],
  },
  {
    slug: "invoicing",
    title: "Invoicing",
    description:
      "From creating the invoice to seeing the money in your bank account, we manage the entire accounts receivable process for you.",
    longDescription:
      "Getting paid on time shouldn't be a full-time job. We manage your entire accounts receivable process — creating and sending invoices, tracking what's outstanding, and following up on late payments — until the money is in your account.",
    icon: "FileText",
    image: "/images/services/invoicing.jpg",
    features: [
      "Invoice creation & delivery",
      "Accounts receivable tracking",
      "Late payment follow-up",
      "Payment reconciliation",
    ],
  },
  {
    slug: "fractional-cfo",
    title: "Fractional CFO",
    description:
      "We provide the high-level financial forecasting and analysis you need to guide your company's future.",
    longDescription:
      "Get the strategic financial guidance of a CFO without the full-time salary. We build forecasts, analyze margins and cash flow, and translate your numbers into clear recommendations so you can make confident decisions about growth.",
    icon: "TrendingUp",
    image: "/images/services/fractional-cfo.jpg",
    features: [
      "Financial forecasting & budgeting",
      "Cash flow & margin analysis",
      "Growth & investment guidance",
      "Monthly strategy review",
    ],
  },
];

export const INDUSTRIES = [
  { title: "Solo & Small Businesses", icon: "User" },
  { title: "Growing Businesses", icon: "Rocket" },
  { title: "Home Services", icon: "Hammer" },
  { title: "Restaurants", icon: "UtensilsCrossed" },
  { title: "Franchises", icon: "Store" },
  { title: "HOAs", icon: "Building2" },
  { title: "Manufacturing", icon: "Factory" },
  { title: "Professional Services", icon: "Briefcase" },
];

export const PROCESS_STEPS = [
  {
    title: "Discovery Call",
    description:
      "We start with a conversation to understand your business, your goals, and your challenges. This helps us create the right service plan for you.",
  },
  {
    title: "Onboarding",
    description:
      "Once we agree on a plan, getting started is simple. We'll send a straightforward agreement and securely connect to your financial accounts and software.",
  },
  {
    title: "Initial Clean Up",
    description:
      "If your books are behind, our first step is to get them caught up. We organize and reconcile your past transactions to build a clean, accurate foundation for your finances.",
  },
  {
    title: "Ongoing Work",
    description:
      "With a clean foundation, we move into a simple monthly rhythm. We handle your ongoing bookkeeping, send you easy-to-read reports, and are here to help as your business grows.",
  },
];

export const PRICING_TIERS = [
  {
    name: "Essentials",
    description: "For solo and small businesses that need clean, reliable bookkeeping.",
    features: [
      "Monthly bookkeeping & reconciliation",
      "Historical clean up (as needed)",
      "Financial statements each month",
      "Email & phone support",
    ],
    highlighted: false,
  },
  {
    name: "Growth",
    description: "For growing businesses that need payroll, bill pay, and tax filing handled.",
    features: [
      "Everything in Essentials",
      "Payroll management",
      "Sales tax filing",
      "Bill pay & invoicing",
      "Priority support",
    ],
    highlighted: true,
  },
  {
    name: "Custom",
    description: "For franchises, HOAs, and multi-entity businesses with complex needs.",
    features: [
      "Everything in Growth",
      "Fractional CFO support",
      "Financial forecasting & analysis",
      "Dedicated account manager",
      "Bilingual support (English & Spanish)",
    ],
    highlighted: false,
  },
];

export type Testimonial = {
  name: string;
  meta: string;
  quote: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Tish Jeanneret",
    meta: "7 reviews on Google",
    quote:
      "Working with Elbert and EXS Finance Solutions has been one of the best decisions I have made for my business. He has helped me with my business plan and accounting services in order to be successful from the beginning. From keeping my …",
  },
  {
    name: "Victor Perez",
    meta: "Google review",
    quote:
      "Elbert provides truly outstanding bookkeeping, accounting, and financial planning services. His attention to detail, professionalism, and dedication to his clients' financial success are unmatched. Elbert not only keeps everything organized …",
  },
  {
    name: "Terri Lusk",
    meta: "3 reviews on Google",
    quote:
      "Elbert has been our condominium accountant for over 20 years. He has been providing our financials, preparing our annual budgets and advising on investing funds. He has also been the point person for several loans that we have had to pursue …",
  },
];

const ADDRESS = "7038 Veneto Dr, Boynton Beach, FL 33437";

export const CONTACT = {
  phone: "(561) 413-4850",
  phoneHref: "tel:+15614134850",
  email: "esilva@exsfinancesolutions.com",
  address: ADDRESS,
  mapsHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    ADDRESS
  )}`,
  mapsEmbedSrc: `https://www.google.com/maps?q=${encodeURIComponent(
    ADDRESS
  )}&output=embed`,
};
