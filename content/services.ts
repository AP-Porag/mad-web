// content/services.ts

import type { LucideIcon } from "lucide-react"
import {
  BarChart3,
  Bot,
  Boxes,
  Database,
  FileSpreadsheet,
  History,
  Layers,
  Rocket,
  Server,
  Smartphone,
  Webhook,
  Workflow,
} from "lucide-react"

export type ServiceColumn = "build" | "automate" | "fix"

export type BuyerProfile = {
  title: string
  description: string
}

export type ApproachStep = {
  title: string
  description: string
}

export type ServiceFaq = {
  question: string
  answer: string
}

export type Service = {
  id: string
  slug: string
  title: string
  longTitle: string
  megaMenuColumn: ServiceColumn
  tagline: string
  iconName: string
  icon: LucideIcon
  description: string
  metaDescription: string
  stack: string[]
  buyerProfiles: BuyerProfile[]
  deliverables: string[]
  approach: ApproachStep[]
  faqs: ServiceFaq[]
  keywords: string[]
  keyOutcomes: string[]
  isFlagship?: boolean
  showOnHomepage?: boolean
  homepageOrder?: number
}

export const services: Service[] = [
  {
    id: "01",
    slug: "custom-databases",
    title: "Custom Databases",
    longTitle: "Custom database systems for growing businesses.",
    megaMenuColumn: "build",
    tagline: "Replace spreadsheets and disconnected tools with one database your team can actually use.",
    iconName: "Database",
    icon: Database,
    description:
      "Most teams outgrow spreadsheets before they realise it. Shared docs lose history. Tabs multiply. Numbers stop matching. We rebuild that mess as a real database with permissions, validation, search, exports, and a clean web interface the whole team can use from day one.",
    metaDescription:
      "Custom database systems built for teams who outgrew spreadsheets. PostgreSQL, MySQL, MongoDB. Senior developers, real outcomes.",
    stack: ["PostgreSQL", "MySQL", "MongoDB", "Laravel", "Next.js", "React", "TypeScript"],
    buyerProfiles: [
      {
        title: "Operations teams in spreadsheet hell",
        description:
          "You have 8 to 20 spreadsheets that all reference each other. Updates break things. Nobody is sure which file is the source of truth.",
      },
      {
        title: "Growing companies past 10 employees",
        description:
          "Shared Google Sheets stopped scaling. You need user roles, audit history, and a real interface for non-technical staff.",
      },
      {
        title: "Specialist teams with custom workflows",
        description:
          "Logistics, recruiting, healthcare admin, legal — your work doesn't fit any off-the-shelf SaaS, so you've built it in Excel.",
      },
    ],
    deliverables: [
      "Schema designed from your actual workflow — not a generic CRM template",
      "Web app with role-based access for admins, staff, and read-only viewers",
      "Search, filter, sort, and CSV/Excel export on every list view",
      "Validation and history so bad data and accidental changes can be undone",
      "REST or GraphQL API in case you want to integrate other tools later",
      "Documentation and a 60-minute team training session before handoff",
    ],
    approach: [
      {
        title: "Discovery",
        description:
          "We map your current spreadsheets, the people who touch them, and the decisions made from them. One week.",
      },
      {
        title: "Schema design",
        description:
          "We turn that map into a database schema you approve before we write any application code.",
      },
      {
        title: "Build",
        description:
          "Weekly demos. You watch the app come together and steer it as we go, not at the end.",
      },
      {
        title: "Ship and train",
        description:
          "Deploy to production, migrate your existing data, train the team. We stay on hand for the first month.",
      },
    ],
    faqs: [
      {
        question: "How long does a custom database project take?",
        answer:
          "Most projects ship in 4 to 10 weeks. Smaller replacements of a single spreadsheet land closer to 4 weeks. A full operations system with 8 to 12 modules runs 8 to 10 weeks.",
      },
      {
        question: "What happens to the data we already have in spreadsheets?",
        answer:
          "We migrate it. Cleaning duplicates, normalising columns, and importing into the new schema is part of the project. You don't start from an empty database.",
      },
      {
        question: "Can the team use it on phones?",
        answer:
          "Yes. Every interface we build is responsive by default. Staff in the field on iPhones see the same data as managers on a laptop.",
      },
      {
        question: "What if our needs change in six months?",
        answer:
          "The schema and code are documented and built on standard tools — Laravel or Next.js with PostgreSQL or MySQL. Any senior developer can extend it. You can hire us for changes, hire someone else, or hire in-house.",
      },
      {
        question: "Do we own the code?",
        answer:
          "Yes. You get the full source code, the database, and ownership of everything we ship. We don't lock you into a proprietary platform.",
      },
    ],
    keywords: [
      "custom database development",
      "custom database for small business",
      "database management system development",
      "MySQL database developer",
      "PostgreSQL development services",
      "replace spreadsheets with database",
    ],
    keyOutcomes: [
      "Cut weekly admin time by 18 hours for a logistics client",
      "Consolidated 14 spreadsheets into one database for an inventory team",
      "Eliminated duplicate data entry across four departments",
    ],
    isFlagship: true,
    showOnHomepage: true,
    homepageOrder: 1,
  },
  {
    id: "02",
    slug: "excel-to-web",
    title: "Excel to Web App",
    longTitle: "Turn your Excel sheets into a web application.",
    megaMenuColumn: "build",
    tagline: "One complicated spreadsheet rebuilt as a multi-user web app with permissions and history.",
    iconName: "FileSpreadsheet",
    icon: FileSpreadsheet,
    description:
      "Many businesses run on a single Excel file that's grown for years. Formulas reference other tabs, version history lives in filename suffixes, and only one person fully understands it. We rebuild that file as a proper web app — same logic, same numbers, with proper users, validation, and a real audit trail.",
    metaDescription:
      "Convert Excel spreadsheets to web applications. Multi-user access, validation, history. Built by senior developers in 4–8 weeks.",
    stack: ["Next.js", "Laravel", "PostgreSQL", "React", "TypeScript", "Tailwind CSS"],
    buyerProfiles: [
      {
        title: "Operations managers with the master spreadsheet",
        description:
          "You're the only one who fully understands the file. Every leave day or sick day stalls the whole team.",
      },
      {
        title: "Service businesses managing clients in Excel",
        description:
          "Agencies, clinics, accountants, consultants — client data, invoicing, tasks, all in one growing file.",
      },
      {
        title: "Teams that hit Excel's real limits",
        description:
          "Calculations are slow. Multiple people overwrite each other's edits. The file size keeps growing and crashes happen.",
      },
    ],
    deliverables: [
      "All existing formulas and logic reproduced in code, with test cases that match Excel outputs",
      "Multi-user access with per-user permissions and edit history",
      "Forms that validate input on the way in, not after",
      "Search, filter, and export back to Excel or CSV for anyone who still wants it",
      "Imports for your existing data so you start with what you have",
      "Hosted on Vercel or your VPS with daily backups",
    ],
    approach: [
      {
        title: "Audit the workbook",
        description:
          "We walk through every tab with whoever knows the file. Calculations get documented in plain English.",
      },
      {
        title: "Replicate the logic",
        description:
          "We rebuild the same calculations in code with automated tests that compare results to the Excel outputs.",
      },
      {
        title: "Build the interface",
        description:
          "Forms, tables, dashboards. Designed to look familiar to people who know the spreadsheet.",
      },
      {
        title: "Migrate and switch",
        description:
          "Import historical data, run both systems in parallel for a week, then retire the spreadsheet.",
      },
    ],
    faqs: [
      {
        question: "Will the numbers match what Excel currently shows?",
        answer:
          "Yes. Every calculation is verified against the existing spreadsheet outputs before launch. Automated tests catch any drift.",
      },
      {
        question: "How long does it take to convert an Excel file?",
        answer:
          "Simple files with one or two sheets ship in 3 to 5 weeks. Larger workbooks with 10 plus tabs and heavy formulas run 6 to 10 weeks.",
      },
      {
        question: "Can we still export to Excel?",
        answer:
          "Yes. Every list and report exports to Excel or CSV with one click. Useful for anyone on the team who is still attached to Excel for ad-hoc analysis.",
      },
      {
        question: "What if our spreadsheet has 50,000 rows?",
        answer:
          "Better. Web apps backed by a real database handle hundreds of thousands of rows without slowing down. Excel starts crawling at around 20,000.",
      },
    ],
    keywords: [
      "convert excel to web app",
      "excel to web application",
      "spreadsheet to database",
      "excel replacement software",
      "spreadsheet to web app conversion",
    ],
    keyOutcomes: [
      "Replaced a 47-tab pricing workbook with a 4-person web app",
      "Cut quote-generation time from 25 minutes to 90 seconds",
      "Eliminated duplicate-entry errors in monthly reporting",
    ],
    showOnHomepage: true,
    homepageOrder: 2,
  },
  {
    id: "03",
    slug: "admin-panels",
    title: "Admin Panels & Dashboards",
    longTitle: "Internal admin panels and business dashboards.",
    megaMenuColumn: "build",
    tagline: "The internal tool your team actually wants to use — built around your real workflow.",
    iconName: "BarChart3",
    icon: BarChart3,
    description:
      "Every company past 10 people needs an internal tool. Most build it on Retool or Notion and outgrow it. We build admin panels and dashboards that match how your team actually works, with real-time data, custom workflows, and role-based access from day one.",
    metaDescription:
      "Internal admin panels and dashboards built for operations teams. Custom workflows, real-time data, role-based access.",
    stack: ["Next.js", "React", "shadcn/ui", "PostgreSQL", "Laravel", "Tailwind CSS"],
    buyerProfiles: [
      {
        title: "SaaS founders past product-market fit",
        description:
          "Customer success, billing, and ops need an internal view that the public app doesn't expose. Retool is fine, until it isn't.",
      },
      {
        title: "Operations leads at fast-growing companies",
        description:
          "You have data across Stripe, Shopify, your database, and three spreadsheets. You need one dashboard showing what matters.",
      },
      {
        title: "Teams running on no-code that hit limits",
        description:
          "Airtable, Glide, Bubble — fine until you need real performance, custom logic, or hundreds of thousands of records.",
      },
    ],
    deliverables: [
      "Custom UI built around the actual workflow, not a generic CRUD grid",
      "Role-based access — admins, agents, viewers, custom roles",
      "Real-time data with refresh on save and live updates where it matters",
      "Search, filter, bulk actions, and exports on every list view",
      "Audit log of who did what and when",
      "Single sign-on with Google or Microsoft if your team uses Workspace",
    ],
    approach: [
      {
        title: "Workflow mapping",
        description:
          "We sit with the people who'll use the tool every day. We map what they do, what slows them down, what they wish was one click.",
      },
      {
        title: "Wireframes first",
        description:
          "Low-fidelity wireframes show layout and flow before any pixel work. Easier to change a wireframe than rebuild a screen.",
      },
      {
        title: "Build to brand",
        description:
          "Final UI uses your brand and shadcn/ui components so the tool feels like part of your product, not a generic admin.",
      },
      {
        title: "Ship and iterate",
        description:
          "Launch in stages. Watch real users use it. Adjust the friction points in the second week.",
      },
    ],
    faqs: [
      {
        question: "How is this different from Retool or Internal.io?",
        answer:
          "Those are great for simple internal tools. We build for cases where you've outgrown them — custom UI, complex workflows, performance with millions of records, and a codebase you own.",
      },
      {
        question: "Can it connect to our existing database?",
        answer:
          "Yes. We connect to your existing PostgreSQL, MySQL, MongoDB, or read-only replicas. We don't force you to migrate.",
      },
      {
        question: "What about authentication and security?",
        answer:
          "Single sign-on with Google Workspace, Microsoft 365, or Okta. Two-factor authentication. Role-based permissions. Audit logging by default.",
      },
      {
        question: "How long does a dashboard project take?",
        answer:
          "A focused dashboard with 4 to 6 views ships in 3 to 5 weeks. A full admin panel for a SaaS product is usually 6 to 10 weeks.",
      },
    ],
    keywords: [
      "internal admin panel development",
      "custom admin dashboard",
      "internal tool development",
      "business dashboard developer",
      "custom internal tools",
    ],
    keyOutcomes: [
      "Replaced a Retool app handling 2M+ rows with a faster custom build",
      "Cut customer-support resolution time by 40% with a unified agent view",
      "Built a real-time ops dashboard tracking 8 data sources in one place",
    ],
    showOnHomepage: true,
    homepageOrder: 3,
  },
  {
    id: "04",
    slug: "saas-mvp",
    title: "SaaS MVP",
    longTitle: "SaaS MVP development for non-technical founders.",
    megaMenuColumn: "build",
    tagline: "A working product in 8–12 weeks. Auth, payments, and the feature that makes it real.",
    iconName: "Rocket",
    icon: Rocket,
    description:
      "Most MVP shops ship something demo-ready but not user-ready. We build SaaS MVPs that real customers can sign up for, pay for, and use without you holding their hand. Auth, billing, the core feature loop, and the analytics to know what's working — all in 8 to 12 weeks.",
    metaDescription:
      "SaaS MVP development for founders. Working product in 8–12 weeks. Auth, payments, core features, ready for real users.",
    stack: ["Next.js", "TypeScript", "Stripe", "Postgres", "Tailwind CSS", "Resend", "Vercel"],
    buyerProfiles: [
      {
        title: "Non-technical founders with traction",
        description:
          "You've validated demand with calls, a landing page, or a manual service. You need software to scale beyond what you can do by hand.",
      },
      {
        title: "Operators turning a manual process into a product",
        description:
          "You run a service business and your team has a repeatable process. You want to productise it and sell to others.",
      },
      {
        title: "Funded startups that need to ship before next round",
        description:
          "You raised on a deck. Investors and customers now expect a working product. You need senior engineers, not a junior bootcamp shop.",
      },
    ],
    deliverables: [
      "User authentication with email, Google, and Magic Link",
      "Stripe-powered subscriptions, trials, and billing portal",
      "The two or three core features that make the product useful — built well, not faked",
      "Admin panel for you to see signups, billing, and usage",
      "Transactional email setup (Resend) for verification, password reset, billing receipts",
      "Analytics wired in — Plausible or PostHog — so you can see what users do",
    ],
    approach: [
      {
        title: "Scope to MVP",
        description:
          "We help you cut the feature list to the core loop. Everything else gets a 'next phase' label and stays out of v1.",
      },
      {
        title: "Foundations first",
        description:
          "Auth, billing, deployment, and design system in week one. The boring stuff that every later feature depends on.",
      },
      {
        title: "Build the loop",
        description:
          "The one feature that makes the product valuable. Designed, built, and tested with real data, not lorem ipsum.",
      },
      {
        title: "Launch to real users",
        description:
          "We help you ship to a small group, watch them use it, and fix the rough edges before public launch.",
      },
    ],
    faqs: [
      {
        question: "What stack do you use?",
        answer:
          "Next.js with TypeScript, PostgreSQL, Stripe, and Tailwind. Boring, proven tools that other senior developers can pick up if you bring engineering in-house later.",
      },
      {
        question: "What does an MVP cost?",
        answer:
          "We don't list a price here because it depends on the feature scope. Use the cost estimator for a rough range, or book a 30-minute call for a number tied to your actual plan.",
      },
      {
        question: "Will the MVP scale if it works?",
        answer:
          "Yes. We build on the same stack we use for products serving real production traffic. You'll hit infrastructure limits at tens of thousands of users, not hundreds.",
      },
      {
        question: "Do you take equity instead of cash?",
        answer:
          "No. Cash projects only. Equity work creates conflicts of interest and we've learned the hard way to stay out of cap tables.",
      },
    ],
    keywords: [
      "saas mvp development",
      "mvp developer for startups",
      "build my saas idea",
      "saas development for founders",
      "mvp software development",
    ],
    keyOutcomes: [
      "Shipped a wellness SaaS MVP that hit $4K MRR within 60 days of launch",
      "Built a B2B scheduling product from idea to first paying customer in 10 weeks",
      "Took a manual agency service and productised it — same team now sells to 40+ customers",
    ],
    showOnHomepage: true,
    homepageOrder: 4,
  },
  {
    id: "05",
    slug: "api-integration",
    title: "API Integration",
    longTitle: "API integration and data workflows.",
    megaMenuColumn: "automate",
    tagline: "Connect the tools your business already uses. Stop exporting CSVs.",
    iconName: "Webhook",
    icon: Webhook,
    description:
      "Stripe knows about your payments. Shopify knows about your orders. HubSpot knows about your contacts. None of them know about each other. We connect them — directly, with webhooks and a small middle layer that handles retries, errors, and the edge cases nobody plans for.",
    metaDescription:
      "API integration services. Connect Stripe, Shopify, HubSpot, custom partner APIs. Stop exporting CSVs. Start automating.",
    stack: ["Node.js", "TypeScript", "Next.js", "PostgreSQL", "BullMQ", "Webhooks"],
    buyerProfiles: [
      {
        title: "Ecommerce teams stitching together SaaS",
        description:
          "Shopify, Klaviyo, ShipStation, accounting — each holds part of the truth. CSVs move between them every Monday.",
      },
      {
        title: "Sales operations tired of manual data work",
        description:
          "Your CRM should auto-update when deals close in another tool. It doesn't. Someone exports and re-imports every week.",
      },
      {
        title: "Companies with partner integrations on the roadmap",
        description:
          "Customers ask for a Zapier integration, a webhook, or a partner-API connection. You don't have engineering bandwidth.",
      },
    ],
    deliverables: [
      "Direct API connections between your existing tools — no Zapier middleman",
      "Webhook handlers with retries, dead-letter queues, and proper error logging",
      "A small admin view to see the sync status and re-run failed jobs",
      "Documented endpoints and clear ownership of which system is the source of truth",
      "Monitoring and alerts when an integration breaks",
      "Optional: Zapier or Make integration so non-technical users can extend it",
    ],
    approach: [
      {
        title: "Map the data flow",
        description:
          "We document which system owns which field, where data moves, and where conflicts happen today.",
      },
      {
        title: "Pick the source of truth",
        description:
          "Half of integration projects fail because nobody agreed which system wins. We force that decision before code.",
      },
      {
        title: "Build and harden",
        description:
          "Webhook handlers, queues, retries. We handle the failure cases first, the happy path second.",
      },
      {
        title: "Monitor and hand off",
        description:
          "Logs, alerts, a runbook. You'll know when something breaks and how to fix it without calling us.",
      },
    ],
    faqs: [
      {
        question: "Can't we just use Zapier?",
        answer:
          "For simple workflows, yes. We build custom integrations when you hit Zapier's limits — high volume, complex logic, sensitive data, or per-record cost making Zapier uneconomical.",
      },
      {
        question: "How do you handle API rate limits?",
        answer:
          "Queues with proper backoff, batching where allowed, and caching of stable data. We don't get your account throttled.",
      },
      {
        question: "What if the partner API changes?",
        answer:
          "Versioned integrations and version-pinned SDKs. We watch deprecation notices and update before the old version stops working.",
      },
      {
        question: "Where does the integration run?",
        answer:
          "Usually Vercel Functions or a small Node service on your VPS. We pick based on volume and how often it runs.",
      },
    ],
    keywords: [
      "api integration services",
      "third-party api integration",
      "data integration developer",
      "stripe integration developer",
      "shopify api integration",
      "hubspot integration",
    ],
    keyOutcomes: [
      "Connected Shopify, ShipStation, and Xero so orders flow automatically end-to-end",
      "Replaced a 6-step Zapier workflow with one webhook — 12x faster, half the cost",
      "Built a custom HubSpot ↔ in-house database sync handling 50K records daily",
    ],
    showOnHomepage: true,
    homepageOrder: 5,
  },
  {
    id: "06",
    slug: "web-scraping",
    title: "Web Scraping & Data Pipelines",
    longTitle: "Web scraping and automated data pipelines.",
    megaMenuColumn: "automate",
    tagline: "Pull pricing, listings, leads, or market data on a schedule. Clean, deduped, ready to use.",
    iconName: "Workflow",
    icon: Workflow,
    description:
      "Your competitors publish prices. Public registries publish company data. Job boards publish listings. We build scrapers that pull that data on a schedule, clean and deduplicate it, and pipe it into your database or dashboard — without you having to think about it.",
    metaDescription:
      "B2B web scraping and data pipelines. Automated extraction, cleaning, deduplication. Daily reports to your dashboard or inbox.",
    stack: ["Python", "Playwright", "Node.js", "PostgreSQL", "Redis", "BullMQ"],
    buyerProfiles: [
      {
        title: "Pricing and market-intel teams",
        description:
          "You need competitor prices, product availability, or market signals daily — and a junior intern with a browser isn't scaling.",
      },
      {
        title: "Sales and lead-generation teams",
        description:
          "You want clean contact lists from directories, registries, or events — without the cost of buying outdated data.",
      },
      {
        title: "Data teams enriching internal databases",
        description:
          "Your CRM has names and companies. You need everything else — funding rounds, sizes, tech stacks — pulled from public sources.",
      },
    ],
    deliverables: [
      "Scrapers built with Playwright or Scrapy, hardened against layout changes",
      "Scheduled jobs running daily, hourly, or on-demand via API",
      "Cleaning, deduplication, and validation built into the pipeline",
      "Output to your database, a Google Sheet, an email digest, or all three",
      "Proxy rotation and politeness rules so we don't get blocked",
      "Monitoring that alerts you when a scraper starts returning bad data",
    ],
    approach: [
      {
        title: "Source discovery",
        description:
          "We identify the sites or APIs that have the data you need, check their terms, and pick a legal path.",
      },
      {
        title: "Build the extractor",
        description:
          "Playwright for JavaScript-heavy sites, Scrapy for high-volume static sites, API where one is available.",
      },
      {
        title: "Clean and structure",
        description:
          "Deduplication, normalisation, validation. Bad data is filtered before it reaches your database.",
      },
      {
        title: "Schedule and monitor",
        description:
          "Runs on a schedule. Alerts if a scraper breaks. You get clean data, not a maintenance project.",
      },
    ],
    faqs: [
      {
        question: "Is web scraping legal?",
        answer:
          "Scraping public data is generally legal. We respect robots.txt, terms of service, and copyright. Projects that would clearly violate ToS or data-protection law, we decline.",
      },
      {
        question: "How do you handle anti-scraping protections?",
        answer:
          "Headless browsers with realistic fingerprints, rotating residential proxies for tough targets, and rate limiting that mimics a real user. We don't promise to bypass every site — some are intentionally hard, and we'll tell you upfront.",
      },
      {
        question: "What happens when the target site changes?",
        answer:
          "Selectors break. We design scrapers to fail loudly with monitoring, then fix them. A monthly maintenance retainer keeps things running smoothly.",
      },
      {
        question: "How fresh can the data be?",
        answer:
          "From real-time for small targets, to daily for thousands of pages, to weekly for very large jobs. We size the schedule to the volume.",
      },
    ],
    keywords: [
      "web scraping services",
      "data extraction developer",
      "automated data pipeline",
      "b2b web scraping",
      "competitor price monitoring",
      "lead scraping",
    ],
    keyOutcomes: [
      "Built a daily price-monitoring pipeline tracking 40K products across 12 competitor sites",
      "Replaced a manual sales-research process with a scraper feeding 2K leads per month",
      "Pulled and cleaned 180K company records from a public registry in 4 days",
    ],
    showOnHomepage: true,
    homepageOrder: 6,
  },
  {
    id: "07",
    slug: "ai-integration",
    title: "AI Integration & Chatbots",
    longTitle: "AI integration for the systems you already have.",
    megaMenuColumn: "automate",
    tagline: "Add AI where it earns its place. Chatbots, summarisation, smart search, MCP servers.",
    iconName: "Bot",
    icon: Bot,
    description:
      "We're not an AI agency. We're a software studio that ships AI integrations competently. Chatbots trained on your knowledge base, document summarisation that actually works, smart search across your data, MCP servers for agentic workflows — built into the products you already have.",
    metaDescription:
      "AI integration for business apps. Custom chatbots, document summarisation, smart search, MCP servers. No hype, real outcomes.",
    stack: ["OpenAI", "Anthropic Claude", "Google Gemini", "LangChain", "Vector DBs", "Next.js", "Node.js"],
    buyerProfiles: [
      {
        title: "Support teams swamped by repetitive questions",
        description:
          "60% of incoming tickets are 'where is my order?' or 'how do I reset my password?'. A trained chatbot deflects most of them.",
      },
      {
        title: "Companies sitting on document libraries",
        description:
          "PDFs, contracts, internal wikis. People can't find what they need. Semantic search finds it in one query.",
      },
      {
        title: "Product teams adding AI features carefully",
        description:
          "You want AI in your product without shipping the hallucinating demo every other startup released last year.",
      },
    ],
    deliverables: [
      "Chatbot trained on your knowledge base — docs, help centre, internal wiki",
      "Semantic search that actually finds the right document",
      "Document summarisation for contracts, reports, support tickets",
      "Custom MCP servers exposing your internal tools to AI agents",
      "Guardrails, fallback flows, and the ability to hand off to a human cleanly",
      "Cost monitoring and rate limiting so AI spend stays predictable",
    ],
    approach: [
      {
        title: "Honest scoping",
        description:
          "We tell you which of your problems AI actually solves and which it makes worse. Not every project should ship with AI.",
      },
      {
        title: "Pick the model and stack",
        description:
          "OpenAI, Claude, or Gemini — chosen by capability and price for your task, not brand loyalty.",
      },
      {
        title: "Build with guardrails",
        description:
          "Prompts versioned in code, output validated, fallback to human when confidence is low. No silent hallucinations.",
      },
      {
        title: "Measure and iterate",
        description:
          "Track deflection rate, satisfaction, and cost per interaction. We tune until the numbers actually justify the spend.",
      },
    ],
    faqs: [
      {
        question: "Will the chatbot make up answers?",
        answer:
          "Not if it's built right. We use retrieval-augmented generation, ground every response in your actual content, and route uncertain queries to a human. Hallucinations come from poorly built systems, not from AI being magic.",
      },
      {
        question: "Which AI model should we use?",
        answer:
          "Depends on the task. Claude is strong for reasoning and writing, GPT-4 for breadth, Gemini for cost-sensitive bulk tasks. We benchmark on your data before recommending.",
      },
      {
        question: "What's an MCP server and do we need one?",
        answer:
          "Model Context Protocol — a way to expose your internal tools to AI agents (Claude, Cursor, etc.) so they can read and act on your systems. Useful if your team uses AI tools for internal work.",
      },
      {
        question: "How much does running AI cost in production?",
        answer:
          "Highly variable. A support chatbot for a small business runs $50 to $300 a month in API costs. We monitor and cap so it doesn't surprise you.",
      },
    ],
    keywords: [
      "ai integration services",
      "custom chatbot development",
      "ai chatbot for business",
      "openai integration",
      "claude integration",
      "mcp server development",
      "rag chatbot",
    ],
    keyOutcomes: [
      "Built a support chatbot that deflected 47% of tickets for a B2B SaaS",
      "Added semantic search across 12K internal documents for a legal team",
      "Shipped a custom MCP server connecting Claude to a logistics company's internal database",
    ],
    showOnHomepage: false,
  },
  {
    id: "08",
    slug: "mobile-apps",
    title: "Mobile Apps",
    longTitle: "Mobile apps for iOS and Android.",
    megaMenuColumn: "automate",
    tagline: "React Native or Flutter, both stores, one codebase, real backend integration.",
    iconName: "Smartphone",
    icon: Smartphone,
    description:
      "Native-feeling apps shipped to both the App Store and Google Play from one codebase. We use React Native or Flutter depending on what your team can maintain, with a proper backend, push notifications, and the boring App Store submission work handled.",
    metaDescription:
      "Mobile app development for iOS and Android. React Native and Flutter. One codebase, both stores, real backend integration.",
    stack: ["React Native", "Expo", "Flutter", "TypeScript", "Node.js", "PostgreSQL", "Firebase"],
    buyerProfiles: [
      {
        title: "Web product teams adding a mobile companion",
        description:
          "Your SaaS lives on the web. Customers ask for an app to use it on the go. You want feature parity, not a worse mobile site.",
      },
      {
        title: "Service businesses with field teams",
        description:
          "Drivers, technicians, inspectors. Staff in the field need a phone app, not a desktop dashboard.",
      },
      {
        title: "Founders launching mobile-first products",
        description:
          "Your idea only makes sense on a phone. You need an MVP that ships to both stores in a single project.",
      },
    ],
    deliverables: [
      "App built once, shipped to both iOS and Android",
      "Native modules for the parts that need it — camera, push, location, in-app purchase",
      "Proper backend with auth, sync, and offline support where it makes sense",
      "App Store and Play Store submission handled — including the screenshots and copy",
      "Crash reporting and analytics wired in (Sentry, PostHog, Firebase)",
      "Over-the-air updates so you can ship fixes without app store review",
    ],
    approach: [
      {
        title: "Choose the stack honestly",
        description:
          "React Native if you have React developers. Flutter if you don't. Native if you genuinely need it — we'll say so.",
      },
      {
        title: "Design for thumb",
        description:
          "Mobile UIs aren't shrunken websites. Layouts, gestures, and navigation designed around how phones are actually held.",
      },
      {
        title: "Build the backend in parallel",
        description:
          "Real apps need a real backend. We build the API alongside the app so the launch isn't blocked by either side.",
      },
      {
        title: "Submit and survive review",
        description:
          "App Store and Play Store reviews reject for surprising reasons. We've shipped enough apps to handle the common ones.",
      },
    ],
    faqs: [
      {
        question: "React Native or Flutter?",
        answer:
          "If you already have React or web developers, React Native. If you don't, Flutter is often easier to maintain. Both produce apps that feel native when built well.",
      },
      {
        question: "Can we share code with our web app?",
        answer:
          "With React Native, yes — business logic, types, and API clients share cleanly. UI components don't, by design.",
      },
      {
        question: "How long does a mobile MVP take?",
        answer:
          "A focused app with auth, 3 or 4 screens, and a basic backend ships in 8 to 12 weeks. More complex apps with offline, payments, or social features run 12 to 20 weeks.",
      },
      {
        question: "What about App Store fees and developer accounts?",
        answer:
          "Apple charges $99/year, Google charges $25 once. You own the accounts. We help set them up but they stay in your name.",
      },
    ],
    keywords: [
      "mobile app development",
      "react native developer",
      "flutter developer",
      "ios android app development",
      "cross platform mobile app",
    ],
    keyOutcomes: [
      "Shipped a logistics app for drivers managing 200+ deliveries per day",
      "Built a wellness mobile app to companion an existing web SaaS — same backend, native feel",
      "Released a marketplace app to both stores in 11 weeks, no review rejections",
    ],
    showOnHomepage: false,
  },
  {
    id: "09",
    slug: "legacy-modernization",
    title: "Legacy Modernization",
    longTitle: "Legacy system modernization.",
    megaMenuColumn: "fix",
    tagline: "Old PHP, jQuery, or unmaintainable WordPress, rebuilt on a stack you can hire for.",
    iconName: "History",
    icon: History,
    description:
      "You inherited an app written in 2014. It works, mostly. Nobody wants to touch it. The original developer is unreachable. We rebuild legacy systems — old PHP, jQuery, unmaintainable WordPress, untouchable codebases — on modern stacks that any senior developer can maintain.",
    metaDescription:
      "Legacy system modernization. Old PHP, jQuery, WordPress rebuilt with Laravel + React. Stable, fast, hirable codebase.",
    stack: ["Laravel", "Next.js", "React", "TypeScript", "PostgreSQL", "Docker"],
    buyerProfiles: [
      {
        title: "Companies with a critical app nobody can maintain",
        description:
          "The system runs your business. The developer who built it left in 2018. Any change is scary and slow.",
      },
      {
        title: "Owners of WordPress sites that became apps",
        description:
          "What started as a marketing site is now a full business application held together with 47 plugins. It's painful and fragile.",
      },
      {
        title: "Companies hitting performance walls",
        description:
          "Pages load in 12 seconds. The database has 400 tables and 2 indexes. You've been told to 'just rewrite it' for years.",
      },
    ],
    deliverables: [
      "Migration plan with stages so the old system keeps running until the new one is ready",
      "Modern codebase on Laravel + React, Next.js, or whatever fits your team",
      "Data migration with verification — every row accounted for",
      "Feature parity by default; new features only when you ask",
      "Documentation written for the next developer, not for you",
      "Performance and security audit at the end of the project",
    ],
    approach: [
      {
        title: "Audit the existing system",
        description:
          "Code review, dependency audit, database analysis, performance profiling. We map what's there before we touch anything.",
      },
      {
        title: "Plan the migration in stages",
        description:
          "Big-bang rewrites fail. We move feature areas one at a time, with the old and new systems both running.",
      },
      {
        title: "Rebuild and migrate data",
        description:
          "Modern stack, modern patterns. Data migration is automated, repeatable, and verified before each cutover.",
      },
      {
        title: "Cutover and decommission",
        description:
          "Switch traffic to the new system. Old system stays as read-only backup for 90 days, then retired.",
      },
    ],
    faqs: [
      {
        question: "Won't a rewrite take longer than just fixing what we have?",
        answer:
          "Sometimes. We start with an audit and tell you honestly whether incremental fixes will get you there or whether a rewrite is justified. We've talked clients out of rewrites that didn't need to happen.",
      },
      {
        question: "What about the data?",
        answer:
          "Data migration is a serious part of the project, not an afterthought. Every row is accounted for, validated, and verified before cutover. We've never lost client data in a migration.",
      },
      {
        question: "Will users notice the change?",
        answer:
          "If we do it right, yes — in good ways. Faster, more reliable, often better UI. We can preserve the existing layout if change-aversion is a concern.",
      },
      {
        question: "Do you work on WordPress?",
        answer:
          "We don't build new WordPress projects. We do modernize WordPress sites that grew into full applications — usually by rebuilding them as Laravel or Next.js apps.",
      },
    ],
    keywords: [
      "legacy system modernization",
      "legacy software rewrite",
      "php to laravel migration",
      "wordpress to custom app",
      "application modernization services",
    ],
    keyOutcomes: [
      "Rewrote a 2012-era PHP CRM into Laravel + React — same features, 8x faster page loads",
      "Migrated a WordPress + WooCommerce site with 80 custom plugins to a clean Next.js stack",
      "Modernised a 14-year-old internal app the original developer never documented",
    ],
    showOnHomepage: false,
  },
  {
    id: "10",
    slug: "hosting",
    title: "Hosting & Maintenance",
    longTitle: "Hosting and maintenance for the apps we ship.",
    megaMenuColumn: "fix",
    tagline: "A monthly retainer that keeps your application secure, fast, and online.",
    iconName: "Server",
    icon: Server,
    description:
      "Custom software doesn't run itself. We host and maintain the apps we ship — uptime monitoring, security patches, dependency updates, daily backups, and on-call support when something breaks. Predictable monthly cost, no surprise bills.",
    metaDescription:
      "Hosting and maintenance retainers. Uptime monitoring, security patches, backups, on-call support. For custom apps we ship.",
    stack: ["AWS", "Vercel", "DigitalOcean", "Hetzner", "Cloudflare", "Sentry", "BetterStack"],
    buyerProfiles: [
      {
        title: "Clients who shipped with us and want it to stay shipped",
        description:
          "We built your app. You want someone responsible for keeping it up, patched, and backed up — without hiring a DevOps engineer.",
      },
      {
        title: "Companies with custom software but no engineering team",
        description:
          "Your app was built by another agency or a developer who's gone. You need someone to take over the lights-on work.",
      },
      {
        title: "Founders past launch, before first hire",
        description:
          "You shipped, you have customers, you don't yet have full-time engineers. You need a safe pair of hands until you do.",
      },
    ],
    deliverables: [
      "Uptime monitoring with alerts when the app is slow or down",
      "Daily encrypted backups with documented restore procedures (tested quarterly)",
      "Security patches and dependency updates applied within 72 hours of release",
      "SSL renewal, DNS, and CDN handled — you never see a 'cert expired' page",
      "On-call response for incidents within agreed SLA hours",
      "Monthly report — uptime, incidents, patches applied, what's coming up",
    ],
    approach: [
      {
        title: "Take over the keys",
        description:
          "We audit your hosting setup, document what's running, and become the team that handles renewals, alerts, and incidents.",
      },
      {
        title: "Stabilise",
        description:
          "Monitoring, backups, alerts, dependency hygiene. Quick wins in the first month so nothing slips.",
      },
      {
        title: "Maintain steadily",
        description:
          "Weekly check-ins, monthly patches, quarterly restore drills. Boring work done on schedule.",
      },
      {
        title: "Be on call when it matters",
        description:
          "When the app is down at 11pm, you reach a human. We respond within the SLA you signed up for.",
      },
    ],
    faqs: [
      {
        question: "How much does a retainer cost?",
        answer:
          "Depends on the app's complexity, traffic, and SLA you need. Smaller apps start around $200/month; production SaaS with on-call support runs higher. We quote per app, not per hour.",
      },
      {
        question: "Do we have to use specific hosting?",
        answer:
          "No. We work with whatever you have — AWS, Vercel, DigitalOcean, Hetzner, your own VPS. If you don't have a preference, we'll recommend based on cost and what fits your app.",
      },
      {
        question: "What about new features during the retainer?",
        answer:
          "Small fixes and changes (a few hours a month) are included. Feature work is scoped and quoted as a project — it doesn't quietly eat the maintenance budget.",
      },
      {
        question: "Can we cancel?",
        answer:
          "Monthly retainers, 30 days notice. We hand off documentation, accounts, and runbooks so the next team isn't starting from zero.",
      },
    ],
    keywords: [
      "application hosting and maintenance",
      "saas hosting and support",
      "managed application hosting",
      "devops retainer",
      "ongoing software maintenance",
    ],
    keyOutcomes: [
      "Maintained 99.97% uptime across 14 client applications for the past 12 months",
      "Caught and patched a critical Laravel security release across 9 client apps within 24 hours",
      "Restored a client database from backup within 47 minutes during a hardware failure",
    ],
    showOnHomepage: false,
  },
  {
    id: "11",
    slug: "crms-tools",
    title: "CRMs & Business Tools",
    longTitle: "Custom CRMs and internal business tools.",
    megaMenuColumn: "fix",
    tagline: "Off-the-shelf CRMs don't fit how your team works. We build the version that does.",
    iconName: "Boxes",
    icon: Boxes,
    description:
      "HubSpot is too much for some teams. Pipedrive is too little for others. Salesforce wants $200 per user. We build custom CRMs, inventory tools, booking systems, and the niche internal apps that don't have a perfect SaaS match — designed around how your team actually works.",
    metaDescription:
      "Custom CRMs, inventory systems, booking tools. Built around your team's workflow. Not another generic SaaS.",
    stack: ["Next.js", "Laravel", "PostgreSQL", "React", "shadcn/ui", "Stripe"],
    buyerProfiles: [
      {
        title: "Service businesses with a niche workflow",
        description:
          "Real estate brokerages, recruiting agencies, law firms, clinics. Generic CRMs miss half the fields you actually track.",
      },
      {
        title: "Companies paying too much for too much CRM",
        description:
          "You pay for 80 Salesforce features and use 6. A focused custom tool costs less over three years and fits better today.",
      },
      {
        title: "Operations teams running on spreadsheets and Notion",
        description:
          "Bookings, inventory, jobs — tracked in three places, none of them ideal. A single custom tool replaces all of it.",
      },
    ],
    deliverables: [
      "CRM, booking, inventory, or job-management tool tailored to your workflow",
      "Custom fields, custom statuses, custom pipelines — no 'pretend it fits' workarounds",
      "Role-based access for owners, staff, contractors, and clients (if needed)",
      "Email and SMS notifications via Resend and Twilio",
      "Reports and exports designed around your team's actual reporting needs",
      "Stripe billing if customers pay you through the system",
    ],
    approach: [
      {
        title: "Process mapping",
        description:
          "We sit with your team and map the actual workflow — not the idealised one. What gets done, who does it, where it stalls.",
      },
      {
        title: "Strip and prioritise",
        description:
          "We cut to the 20% of features that drive 80% of value. Everything else is a 'next phase' candidate.",
      },
      {
        title: "Build to fit",
        description:
          "Custom fields, custom flows, custom screens. The tool feels familiar to your team because it mirrors what they already do.",
      },
      {
        title: "Train and adopt",
        description:
          "Real training, not a video. We come in person (virtual or onsite) and walk the team through their actual cases.",
      },
    ],
    faqs: [
      {
        question: "Isn't custom always more expensive than SaaS?",
        answer:
          "Up front, yes. Over three years for a team of 15+ paying $100/user/month, custom usually wins on cost and almost always wins on fit.",
      },
      {
        question: "What about updates and new features?",
        answer:
          "We can add features on a per-project basis or via a retainer. Either way, you own the codebase and can hire anyone to extend it.",
      },
      {
        question: "Can we integrate with our accounting / email / phone system?",
        answer:
          "Yes. Most projects include integrations with Xero, QuickBooks, Mailchimp, Twilio, or whatever the team already uses.",
      },
      {
        question: "How long to ship a working CRM?",
        answer:
          "A focused custom CRM for a small team ships in 6 to 10 weeks. A full ops tool replacing 3 to 4 different systems takes 10 to 14 weeks.",
      },
    ],
    keywords: [
      "custom crm development",
      "custom inventory management software",
      "custom booking system",
      "internal business tools",
      "bespoke crm developer",
    ],
    keyOutcomes: [
      "Replaced HubSpot Enterprise with a custom CRM for a 22-person recruiting agency",
      "Built an inventory and booking system for a clinic chain across 4 locations",
      "Shipped a custom job-management tool that cut quote-to-invoice time by 60%",
    ],
    showOnHomepage: false,
  },
  {
    id: "12",
    slug: "database-tuning",
    title: "Database Migration & Tuning",
    longTitle: "Database migration and performance tuning.",
    megaMenuColumn: "fix",
    tagline: "Slow queries, growing database, or MySQL to PostgreSQL — we audit, optimise, migrate.",
    iconName: "Layers",
    icon: Layers,
    description:
      "Slow pages are usually slow queries. Growing databases hit limits faster than people expect. We audit, profile, and optimise databases — adding the right indexes, rewriting expensive queries, and migrating between engines (MySQL ↔ PostgreSQL ↔ MongoDB) without downtime.",
    metaDescription:
      "Database migration and tuning. PostgreSQL, MySQL, MongoDB. Performance audits, query optimization, zero-downtime migrations.",
    stack: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "pgBouncer", "AWS RDS", "Aurora"],
    buyerProfiles: [
      {
        title: "Engineering leads with a slow product",
        description:
          "Pages load in 8 seconds. Users notice. The team knows it's the database but doesn't have time to fix it properly.",
      },
      {
        title: "Companies migrating off a legacy engine",
        description:
          "Old MySQL or Oracle setup. You want to move to PostgreSQL or Aurora. The data is critical and the downtime budget is zero.",
      },
      {
        title: "Growing SaaS hitting database limits",
        description:
          "Single Postgres instance is creaking. You need read replicas, query optimisation, and a real plan for the next 10x.",
      },
    ],
    deliverables: [
      "Performance audit report with prioritised issues and expected impact",
      "Indexes added, queries rewritten, schema changes proposed and applied with care",
      "Migration plan for engine changes — MySQL to PostgreSQL, or to Aurora, with zero or minimal downtime",
      "Read-replica setup, connection pooling (pgBouncer), and caching where it earns its keep",
      "Monitoring dashboard so you can see query performance over time",
      "Runbook for future scaling steps tied to specific traffic thresholds",
    ],
    approach: [
      {
        title: "Profile and audit",
        description:
          "We run real query analysis on your production database (or a representative replica). Find the worst offenders first.",
      },
      {
        title: "Quick wins",
        description:
          "Indexes, query rewrites, and config tuning that don't need code changes. Most projects see 30 to 70% improvement here alone.",
      },
      {
        title: "Structural fixes",
        description:
          "Schema changes, partitioning, archiving cold data, read replicas. Bigger lifts that need planning and rollout discipline.",
      },
      {
        title: "Migrate (if needed)",
        description:
          "Engine migrations done in stages — replication, dual-writes, switchover, verification. We've done MySQL to PostgreSQL multiple times.",
      },
    ],
    faqs: [
      {
        question: "How do you do a zero-downtime migration?",
        answer:
          "Set up replication from old to new, dual-write during cutover, verify row counts and checksums, switch reads, then switch writes. The exact pattern depends on the engines and the application's tolerance.",
      },
      {
        question: "MySQL or PostgreSQL?",
        answer:
          "PostgreSQL for almost any new project — better JSON support, stronger SQL standard compliance, better extensions. MySQL is fine for legacy continuity. We won't migrate just for the sake of it.",
      },
      {
        question: "What about MongoDB?",
        answer:
          "MongoDB shines for specific workloads — event streams, document-heavy apps, flexible schemas. We've migrated both into and out of MongoDB, depending on what the data actually wants to be.",
      },
      {
        question: "How long does a tuning project take?",
        answer:
          "An audit and quick-wins pass runs 2 to 4 weeks. A full engine migration with structural changes can be 6 to 12 weeks depending on database size and downtime tolerance.",
      },
    ],
    keywords: [
      "database migration services",
      "postgresql performance tuning",
      "mysql to postgresql migration",
      "database optimization",
      "aurora migration",
      "database scaling consultant",
    ],
    keyOutcomes: [
      "Cut average query time from 4.2s to 320ms across a SaaS product's slowest endpoints",
      "Migrated a 1.8TB MySQL database to PostgreSQL Aurora with 4 minutes of total downtime",
      "Added read replicas and connection pooling, supporting 5x traffic growth on the same instance",
    ],
    showOnHomepage: false,
  },
]

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug)
}

export function getRelatedServices(slug: string, limit = 3): Service[] {
  const current = getServiceBySlug(slug)
  if (!current) return []
  return services
    .filter(
      (service) =>
        service.slug !== slug && service.megaMenuColumn === current.megaMenuColumn
    )
    .slice(0, limit)
}

export function getServicesByColumn(column: ServiceColumn): Service[] {
  return services.filter((service) => service.megaMenuColumn === column)
}

export function getHomepageServices(): Service[] {
  return services
    .filter((service) => service.showOnHomepage)
    .sort((a, b) => (a.homepageOrder ?? 99) - (b.homepageOrder ?? 99))
}