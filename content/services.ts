// content/services.ts
export type MegaMenuColumn = "build" | "automate" | "fix"

export type ServiceBuyerProfile = {
    readonly title: string
    readonly description: string
}

export type ServiceApproachStep = {
    readonly title: string
    readonly description: string
}

export type ServiceFaq = {
    readonly question: string
    readonly answer: string
}

export type Service = {
    readonly id: string
    readonly slug: string
    readonly title: string
    readonly longTitle: string
    readonly megaMenuColumn: MegaMenuColumn
    readonly tagline: string
    readonly iconName: string
    readonly description: string
    readonly metaDescription: string
    readonly stack: ReadonlyArray<string>
    readonly buyerProfiles: ReadonlyArray<ServiceBuyerProfile>
    readonly deliverables: ReadonlyArray<string>
    readonly approach: ReadonlyArray<ServiceApproachStep>
    readonly faqs: ReadonlyArray<ServiceFaq>
    readonly keywords: ReadonlyArray<string>
    readonly keyOutcomes: ReadonlyArray<string>
}

export const SERVICES: ReadonlyArray<Service> = [
    {
        id: "custom-databases",
        slug: "custom-databases",
        title: "Custom Database Systems",
        longTitle: "Custom database systems for growing businesses",
        megaMenuColumn: "build",
        tagline:
            "Replace spreadsheets and disconnected tools with one database your whole team can use.",
        iconName: "Database",
        description:
            "We design and build custom database systems that fit how your business actually works. From the schema to the admin interface, every piece is built around your real processes — not a generic template.",
        metaDescription:
            "Custom database systems for small and growing businesses. Replace messy spreadsheets with one shared, reliable system. Built by senior developers.",
        stack: ["PostgreSQL", "MySQL", "MongoDB", "Laravel", "Next.js", "Prisma"],
        buyerProfiles: [
            {
                title: "Operations managers drowning in spreadsheets",
                description:
                    "Your team copies data between five files daily. One person updates a number, three others miss it.",
            },
            {
                title: "Founders past the manual stage",
                description:
                    "The thing you built to track customers worked at ten. At a hundred, it's breaking.",
            },
            {
                title: "Teams whose tools don't talk",
                description:
                    "Sales lives in one app, fulfillment in another, finance in a third. You need one source of truth.",
            },
        ],
        deliverables: [
            "Custom schema designed around your actual data and workflows",
            "Web-based admin interface for your team",
            "Role-based permissions and audit logs",
            "Search, filter, and export tools built in",
            "Data migration from your current spreadsheets or systems",
            "Documentation and team training",
        ],
        approach: [
            {
                title: "Map your current process",
                description:
                    "We sit with the people who do the work and document what actually happens — not what the org chart says.",
            },
            {
                title: "Design the schema first",
                description:
                    "Most projects fail because the data model is wrong. We get this right before writing a single line of UI.",
            },
            {
                title: "Build the smallest useful version",
                description:
                    "You start using it after week two. We expand it based on what your team actually needs, not what we guessed.",
            },
            {
                title: "Migrate and hand off",
                description:
                    "Your old data moves over. Your team gets trained. You own the code.",
            },
        ],
        faqs: [
            {
                question: "How long does a custom database take to build?",
                answer:
                    "A focused system for a single team takes four to six weeks. A multi-department system takes eight to twelve. We give you a real estimate in the first call, not a range you have to read between the lines of.",
            },
            {
                question: "Can it connect to the tools we already use?",
                answer:
                    "Yes. We routinely connect to Stripe, QuickBooks, HubSpot, Mailchimp, Google Sheets, Slack, and most things with an API. If your tool has one, we can talk to it.",
            },
            {
                question: "What happens to our old spreadsheets?",
                answer:
                    "We import the data, clean it as we go, and keep your originals as a backup. Nothing is lost. Your team keeps working in spreadsheets during the build, then we switch over together.",
            },
            {
                question: "Will we be locked into your hosting?",
                answer:
                    "No. We can host it for you on a monthly retainer, or hand you the code and deploy it on your own servers. Your code is yours.",
            },
            {
                question: "What if our needs change in six months?",
                answer:
                    "They will. Custom systems are built to change. We design for that from day one and offer a monthly support retainer if you want a steady set of hands.",
            },
        ],
        keywords: [
            "custom database development",
            "database management system",
            "custom database for small business",
            "mysql database developer",
            "postgresql developer",
            "custom database software",
        ],
        keyOutcomes: [
            "One system instead of fifteen spreadsheets",
            "Real-time visibility into operations",
            "Hours saved per week per team member",
            "No more 'which file is the latest' confusion",
        ],
    },
    {
        id: "excel-to-web",
        slug: "excel-to-web",
        title: "Excel to Web Application",
        longTitle: "Convert your Excel workflow into a real web application",
        megaMenuColumn: "build",
        tagline:
            "Turn the spreadsheet your whole team depends on into proper software.",
        iconName: "FileSpreadsheet",
        description:
            "If your business runs on a spreadsheet that has grown into something nobody else can touch, we rebuild it as a web application. Same logic, real database, multiple users at once, no more broken formulas.",
        metaDescription:
            "Convert Excel spreadsheets to web applications. Multi-user, reliable, backed by a real database. Built by senior developers, not no-code patches.",
        stack: ["Next.js", "Laravel", "PostgreSQL", "MySQL", "React", "TypeScript"],
        buyerProfiles: [
            {
                title: "Owners of the 'master file'",
                description:
                    "One person built it. Now everyone depends on it. Nobody else knows how it works.",
            },
            {
                title: "Teams hitting Excel's limits",
                description:
                    "Files crash. Two people edit at once and lose work. VLOOKUPs take a minute to recalculate.",
            },
            {
                title: "Businesses outgrowing manual processes",
                description:
                    "You started in Excel because it was fast. Now it's slowing you down.",
            },
        ],
        deliverables: [
            "Web app that mirrors your current spreadsheet logic",
            "Multi-user editing with conflict handling",
            "Same formulas and calculations, faster",
            "Role-based access so people only see what they should",
            "Export to Excel and CSV for clients who still want files",
            "Import from your current spreadsheet, with the history intact",
        ],
        approach: [
            {
                title: "Audit the spreadsheet",
                description:
                    "We read every sheet, every formula, every macro. We document what it does before we touch it.",
            },
            {
                title: "Rebuild the logic in code",
                description:
                    "Formulas become functions. Sheets become tables. Macros become endpoints. Everything tested.",
            },
            {
                title: "Match the interface",
                description:
                    "Your team learns the new tool in an hour because it looks and feels familiar — just faster and shared.",
            },
            {
                title: "Run both in parallel",
                description:
                    "For two weeks, you use both. We fix anything that doesn't match. Then we switch off the spreadsheet for good.",
            },
        ],
        faqs: [
            {
                question: "How do you handle complex Excel formulas and macros?",
                answer:
                    "Every formula gets rewritten in code with tests. Macros become server-side functions. Pivot tables become real reports. The output is the same; the engine is real software.",
            },
            {
                question: "What if our spreadsheet has thirty tabs and ten years of history?",
                answer:
                    "That's normal. We audit the whole file, document what each tab does, then rebuild only what's actively used. The historical tabs become a read-only archive.",
            },
            {
                question: "Can multiple people use it at once?",
                answer:
                    "Yes. That's usually the whole point. Five people can edit different records simultaneously without locking each other out or losing work.",
            },
            {
                question: "Will it still export to Excel for our clients?",
                answer:
                    "Yes. We add Excel and CSV exports as a standard feature. Your clients keep their familiar files; your team gets out of the spreadsheet trap.",
            },
            {
                question: "How long does this take?",
                answer:
                    "Three to six weeks for most projects. A single-purpose spreadsheet ships in three. A multi-tab business system takes longer.",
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
            "No more file lock errors",
            "Real-time updates across the whole team",
            "Backed up automatically",
            "Works on any device with a browser",
        ],
    },
    {
        id: "admin-panels",
        slug: "admin-panels",
        title: "Admin Panels & Dashboards",
        longTitle: "Internal admin panels and business dashboards",
        megaMenuColumn: "build",
        tagline:
            "Internal tools that match the way your team actually works.",
        iconName: "LayoutDashboard",
        description:
            "We build admin panels and dashboards for the work happening inside your business — managing orders, tracking projects, viewing metrics, running operations. Designed for the people who use them every day.",
        metaDescription:
            "Custom admin panels and internal dashboards built around your real workflows. Senior developers. Clean code. Ownable.",
        stack: ["React", "Next.js", "Laravel", "Inertia.js", "Tailwind CSS", "shadcn/ui"],
        buyerProfiles: [
            {
                title: "Operations teams using off-the-shelf tools that don't quite fit",
                description:
                    "You're paying for features you don't use and missing the three you need most.",
            },
            {
                title: "Founders past the 'check it in the database' stage",
                description:
                    "Your dev keeps running SQL queries. Your ops lead keeps asking for them.",
            },
            {
                title: "Teams with their own internal logic",
                description:
                    "Your workflow is specific. Generic tools can't model it. Custom can.",
            },
        ],
        deliverables: [
            "Clean, fast admin interface built around your workflows",
            "Role-based access and team management",
            "Custom reports and metrics",
            "Bulk actions, filtering, and search",
            "Activity logs and audit trail",
            "Integration with the systems you already use",
        ],
        approach: [
            {
                title: "Shadow your team",
                description:
                    "We spend a day watching how people actually work. The right interface starts here, not in a design tool.",
            },
            {
                title: "Build the most-used screens first",
                description:
                    "We focus on the three screens your team will live in. Everything else can wait.",
            },
            {
                title: "Ship in two-week chunks",
                description:
                    "You start using it after sprint one. Feedback drives sprint two. No surprises at launch.",
            },
            {
                title: "Polish based on usage",
                description:
                    "We watch how your team uses it, then sharpen the rough edges. Real software gets better in the second month.",
            },
        ],
        faqs: [
            {
                question: "Why not use Retool or a no-code tool?",
                answer:
                    "If your needs are simple, those work fine. Custom makes sense when your logic is specific, your data model is messy, or you want to own the code without a per-seat fee that climbs as you grow.",
            },
            {
                question: "Can it connect to our existing database?",
                answer:
                    "Yes. The most common pattern is connecting an admin panel to a database your team is already using. No migration, no double-entry.",
            },
            {
                question: "How long does an admin panel take?",
                answer:
                    "Four to eight weeks. A focused single-team panel takes four. A multi-role system with reporting takes eight or more.",
            },
            {
                question: "Will it work on mobile?",
                answer:
                    "Yes. Every admin panel we build is responsive by default. Most teams use them on a laptop, but tablet and phone work properly.",
            },
            {
                question: "Who maintains it after launch?",
                answer:
                    "You can. Your team can. We can. The code is clean and documented. Many clients take a monthly support retainer for steady updates without hiring in-house.",
            },
        ],
        keywords: [
            "admin panel development",
            "custom admin dashboard",
            "internal tool development",
            "business dashboard developer",
            "custom admin panel",
        ],
        keyOutcomes: [
            "Faster decisions with real data on hand",
            "Less time in spreadsheets, more time on work",
            "Fewer mistakes from manual processes",
            "Tools that fit your team, not the other way around",
        ],
    },
    {
        id: "saas-mvp",
        slug: "saas-mvp",
        title: "SaaS MVP for Founders",
        longTitle: "SaaS MVP development for non-technical founders",
        megaMenuColumn: "build",
        tagline:
            "Turn your idea into a working product real users can try.",
        iconName: "Rocket",
        description:
            "We build minimum viable products for founders who need to test their idea with real customers. Production-quality code from day one — no rebuilds when you find traction.",
        metaDescription:
            "SaaS MVP development for founders. Production-ready code, not a prototype. Built by senior developers in six to ten weeks.",
        stack: ["Next.js", "Laravel", "React", "TypeScript", "PostgreSQL", "Stripe"],
        buyerProfiles: [
            {
                title: "Non-technical founders with a validated idea",
                description:
                    "You've sold it to ten people on paper. Now you need a product they can actually use.",
            },
            {
                title: "Founders burned by previous developers",
                description:
                    "You've paid for an MVP before that didn't ship, didn't work, or had to be rewritten.",
            },
            {
                title: "Teams ready to leave the prototype stage",
                description:
                    "You built something in Bubble or Webflow. It got you here. It won't get you further.",
            },
        ],
        deliverables: [
            "Working SaaS product with user accounts and billing",
            "Admin dashboard for you to manage users and data",
            "Stripe or Paddle integration for subscriptions",
            "Email notifications and onboarding flows",
            "Analytics so you can see what's happening",
            "Deployed and live, ready for your first paying customers",
        ],
        approach: [
            {
                title: "Cut the scope honestly",
                description:
                    "Most MVP failures are scope failures. We help you decide what's truly needed for launch and what waits for version two.",
            },
            {
                title: "Build the core flow first",
                description:
                    "The one thing your product must do — onboard, complete, retain — gets built first. Everything else supports it.",
            },
            {
                title: "Test with real users early",
                description:
                    "After week four, you have something real to put in front of customers. Feedback shapes the rest.",
            },
            {
                title: "Launch and hand over",
                description:
                    "You go live with a system you understand. You own the code, the database, and the hosting.",
            },
        ],
        faqs: [
            {
                question: "How long does an MVP take?",
                answer:
                    "Six to ten weeks for a focused SaaS product. Anything faster is usually a prototype, not a product. Anything slower is usually scope creep.",
            },
            {
                question: "What if I'm not sure exactly what to build?",
                answer:
                    "We help you scope it. The first conversation is about what your customers actually need, not what sounds impressive. We push back when scope gets bloated.",
            },
            {
                question: "Will the code need rewriting later?",
                answer:
                    "No. We use the same stack we'd use for a million-user product, just simpler. You'll add features, not start over.",
            },
            {
                question: "Do you take equity?",
                answer:
                    "No. We're a software studio, not an investor. You pay for the work, you keep the company.",
            },
            {
                question: "What happens after launch?",
                answer:
                    "Most founders take a monthly retainer for ongoing development as the product grows. Some take the code and hire in-house. Both work.",
            },
        ],
        keywords: [
            "saas mvp development",
            "mvp developer for startups",
            "build my saas idea",
            "mvp development agency",
            "saas mvp builder",
        ],
        keyOutcomes: [
            "A real product, not a slide deck",
            "Code you can grow on, not throw away",
            "First paying customers within ten weeks",
            "Clear roadmap for what comes next",
        ],
    },
    {
        id: "api-integration",
        slug: "api-integration",
        title: "API Integration & Workflows",
        longTitle: "API integration and automated workflows",
        megaMenuColumn: "automate",
        tagline:
            "Connect the tools you use into one workflow that runs itself.",
        iconName: "Plug",
        description:
            "Most software problems aren't 'we need new software' — they're 'our software doesn't talk to itself.' We build the connections, automations, and workflows that make your existing tools work as one system.",
        metaDescription:
            "API integration and workflow automation. Connect Stripe, HubSpot, QuickBooks, Slack, and your custom systems. Built by senior developers.",
        stack: ["Node.js", "Laravel", "Webhooks", "Zapier API", "REST", "GraphQL"],
        buyerProfiles: [
            {
                title: "Teams copying data between five tools",
                description:
                    "Sales adds it to the CRM. Someone retypes it in the ops system. Finance retypes it again in QuickBooks.",
            },
            {
                title: "Businesses with hand-off bottlenecks",
                description:
                    "A new customer means twenty-six steps across six people. Half of them get skipped on a busy day.",
            },
            {
                title: "Teams paying for Zapier that's outgrown it",
                description:
                    "Your automation runs in Zapier. It costs more than a developer would. It breaks weekly.",
            },
        ],
        deliverables: [
            "Direct API integrations between your tools",
            "Webhook handling and event-driven workflows",
            "Error handling and retry logic that doesn't lose data",
            "A dashboard to see what's running and what failed",
            "Documentation so your team understands the flow",
            "Logging and monitoring so you can prove it worked",
        ],
        approach: [
            {
                title: "Map the actual workflow",
                description:
                    "We trace what happens from event to outcome. Most surprises live in the steps nobody documented.",
            },
            {
                title: "Build the connection layer",
                description:
                    "One service handles the integration. If a tool changes its API, one place changes — not your whole system.",
            },
            {
                title: "Add proper error handling",
                description:
                    "APIs fail. Networks drop. We handle retries, queues, and alerts so failed work doesn't disappear.",
            },
            {
                title: "Hand over with documentation",
                description:
                    "Your team gets a runbook. When something breaks at 3 AM, the on-call engineer knows what to do.",
            },
        ],
        faqs: [
            {
                question: "Which APIs do you work with?",
                answer:
                    "Stripe, QuickBooks, HubSpot, Salesforce, Mailchimp, Shopify, WooCommerce, Slack, Twilio, OpenAI, Google Workspace, Microsoft 365 — and most things with documentation. If a tool has an API, we can integrate it.",
            },
            {
                question: "Is this cheaper than Zapier?",
                answer:
                    "Long-term, yes. Zapier is great for ten zaps. Past that, a custom integration costs less to run and is far more reliable. We give you a real cost comparison in the first call.",
            },
            {
                question: "What happens when an API changes?",
                answer:
                    "We design for it. Integration logic lives in one layer, separated from your business logic. API changes get handled in days, not weeks.",
            },
            {
                question: "Can you connect a tool that doesn't have an API?",
                answer:
                    "Sometimes — through email parsing, web scraping, or browser automation. We'll tell you honestly if it's worth doing.",
            },
            {
                question: "How long do these projects take?",
                answer:
                    "Two to four weeks for a focused integration. Six to ten for a multi-system workflow that replaces an entire manual process.",
            },
        ],
        keywords: [
            "api integration services",
            "third-party api integration",
            "data integration developer",
            "workflow automation",
            "custom api development",
        ],
        keyOutcomes: [
            "Hours saved every week from manual data entry",
            "Fewer mistakes from typing things twice",
            "Faster customer onboarding",
            "Real visibility into what's running",
        ],
    },
    {
        id: "web-scraping",
        slug: "web-scraping",
        title: "Web Scraping & Data Pipelines",
        longTitle: "Web scraping and automated data pipelines",
        megaMenuColumn: "automate",
        tagline:
            "Pull data from the web reliably, into your systems, on schedule.",
        iconName: "Workflow",
        description:
            "We build the scrapers and data pipelines that bring outside data into your business — competitor pricing, lead lists, market signals, public records. Built to handle real-world web pages, not lab examples.",
        metaDescription:
            "Custom web scraping and data pipelines for business. Reliable, scheduled, monitored. Built by senior developers — not a Fiverr gig.",
        stack: ["Python", "Node.js", "Playwright", "Puppeteer", "PostgreSQL", "Airflow"],
        buyerProfiles: [
            {
                title: "Sales and marketing teams needing fresh data",
                description:
                    "You scrape leads manually. It takes hours. The data is stale by the time you use it.",
            },
            {
                title: "Pricing and operations teams tracking competitors",
                description:
                    "You check ten competitors weekly. You miss things. Patterns hide in the noise.",
            },
            {
                title: "Analysts working with public data",
                description:
                    "The data exists on the web. Getting it into a usable shape is a full-time job.",
            },
        ],
        deliverables: [
            "Reliable scrapers that handle pagination, login, and anti-bot measures",
            "Scheduled runs with monitoring and alerts",
            "Clean, deduplicated data in your database",
            "Dashboard to view results and trigger runs",
            "Proxy and rotation handling where needed",
            "Documentation on legal and ethical use",
        ],
        approach: [
            {
                title: "Inspect the target sites carefully",
                description:
                    "We check their terms of service, robots.txt, and rate limits. Legal and ethical scraping is the only kind we do.",
            },
            {
                title: "Build the scraper to handle real pages",
                description:
                    "Sites change. Layouts break. We build with that in mind — selectors that survive, error handling that recovers.",
            },
            {
                title: "Set up the pipeline",
                description:
                    "Schedule, store, clean, deduplicate. The data shows up in your database, not in a CSV nobody opens.",
            },
            {
                title: "Monitor and maintain",
                description:
                    "When a site changes its layout, we fix the scraper. Monthly retainers cover this so your data keeps flowing.",
            },
        ],
        faqs: [
            {
                question: "Is web scraping legal?",
                answer:
                    "Often yes, sometimes no. Public data is generally fair game. Logged-in or paywalled data usually isn't. We check each target carefully and tell you honestly what's safe.",
            },
            {
                question: "How do you handle sites that block scrapers?",
                answer:
                    "With proper rate limiting, residential proxies, browser automation, and respect for what each site allows. We don't hammer servers or get you blacklisted.",
            },
            {
                question: "What if the target site changes its layout?",
                answer:
                    "Scrapers break. We build with monitoring so you know within hours, and we fix it as part of a monthly retainer. Most clients spend less per month than they would on a single staff hire.",
            },
            {
                question: "Can you scrape data behind a login?",
                answer:
                    "Only if it's your own login or you have explicit permission. Otherwise no — that crosses a legal line we don't cross.",
            },
            {
                question: "How fresh can the data be?",
                answer:
                    "From real-time webhooks to hourly, daily, or weekly schedules. The right frequency depends on what you're tracking and the source's rate limits.",
            },
        ],
        keywords: [
            "web scraping services",
            "data extraction developer",
            "automated data pipeline",
            "custom web scraper",
            "web scraping company",
        ],
        keyOutcomes: [
            "Fresh data without manual collection",
            "Patterns you couldn't see at smaller scale",
            "Faster reactions to market changes",
            "Hours back from copy-paste work",
        ],
    },
    {
        id: "ai-integration",
        slug: "ai-integration",
        title: "AI Integration & Chatbots",
        longTitle: "AI integration and chatbots for business apps",
        megaMenuColumn: "automate",
        tagline:
            "Add AI to the systems you already have, in ways that actually help.",
        iconName: "Sparkles",
        description:
            "We add AI features to existing business systems — search, summarization, drafting, classification, customer chat. Practical AI work, no hype. We tell you when it's the right tool and when it isn't.",
        metaDescription:
            "Practical AI integration for business apps. Custom chatbots, AI search, document automation. Built by senior developers — not an AI hype shop.",
        stack: [
            "OpenAI",
            "Anthropic Claude",
            "Google Gemini",
            "LangChain",
            "Pinecone",
            "MCP",
        ],
        buyerProfiles: [
            {
                title: "Businesses overwhelmed by their own data",
                description:
                    "Five years of documents. Nobody can find anything. The right AI search makes it usable.",
            },
            {
                title: "Customer support teams hitting capacity",
                description:
                    "Most tickets are repeats of the same five questions. The right chatbot handles them.",
            },
            {
                title: "Teams drowning in repetitive writing",
                description:
                    "Drafting reports, summaries, responses. AI does the first 80% so your team does the last 20%.",
            },
        ],
        deliverables: [
            "Custom chatbots trained on your own content and data",
            "AI search and Q&A over your documents",
            "Document summarization and classification",
            "Workflow automation with AI in the loop",
            "Cost monitoring and rate limiting",
            "Human-in-the-loop oversight where it matters",
        ],
        approach: [
            {
                title: "Find the real use case",
                description:
                    "Most 'AI projects' would be better as a simple script. We tell you honestly when AI is the right tool.",
            },
            {
                title: "Pick the right model",
                description:
                    "OpenAI, Claude, Gemini, open-source — each is best at different things. We test what works for your use case.",
            },
            {
                title: "Build with guardrails",
                description:
                    "AI fails strangely. We add validation, fallbacks, and human review where the stakes are high.",
            },
            {
                title: "Measure and refine",
                description:
                    "Quality is invisible without measurement. We instrument the system so you can see what's working.",
            },
        ],
        faqs: [
            {
                question: "Should we use GPT, Claude, Gemini, or open-source?",
                answer:
                    "It depends on the task, the data, the cost, and your privacy needs. We test the candidates and tell you which performs best for your specific case.",
            },
            {
                question: "Can AI access our private data safely?",
                answer:
                    "Yes, with the right architecture. Retrieval-augmented generation keeps your data in your own database. We never send sensitive data to a public API without explicit setup.",
            },
            {
                question: "How much does AI cost to run?",
                answer:
                    "Anywhere from cents per day to thousands per month, depending on volume and model. We instrument cost tracking from day one and design the system to keep it predictable.",
            },
            {
                question: "Will it hallucinate?",
                answer:
                    "Less than it used to, but yes. The fix is grounding — making the AI cite its sources and refuse when it doesn't know. We build that in.",
            },
            {
                question: "What about MCP servers?",
                answer:
                    "Yes, we build MCP servers for businesses connecting AI tools to their own data and workflows. This is a growing area and we're current on it.",
            },
        ],
        keywords: [
            "ai integration services",
            "custom chatbot development",
            "ai integration developer",
            "openai integration",
            "claude api integration",
            "mcp server developer",
        ],
        keyOutcomes: [
            "Faster customer responses",
            "Fewer hours spent on repetitive writing",
            "Better search across your own data",
            "Practical AI features without the hype",
        ],
    },
    {
        id: "mobile-apps",
        slug: "mobile-apps",
        title: "Mobile Apps (iOS & Android)",
        longTitle: "Mobile app development for iOS and Android",
        megaMenuColumn: "automate",
        tagline:
            "Native-feeling mobile apps from a single codebase.",
        iconName: "Smartphone",
        description:
            "We build cross-platform mobile apps that ship to iOS and Android from one codebase. Best when paired with a web admin panel — most projects need both, and we build them together.",
        metaDescription:
            "Mobile app development for iOS and Android. React Native and Flutter. Built by senior developers, paired with web admin where needed.",
        stack: [
            "React Native",
            "Expo",
            "Flutter",
            "TypeScript",
            "Firebase",
            "Supabase",
        ],
        buyerProfiles: [
            {
                title: "Field teams needing offline-friendly tools",
                description:
                    "Drivers, technicians, inspectors. They work where wifi doesn't reach.",
            },
            {
                title: "SaaS founders who need a mobile companion",
                description:
                    "Your web app works. Your customers want notifications, camera access, and a real app icon.",
            },
            {
                title: "Businesses with consumer-facing services",
                description:
                    "Booking, ordering, tracking. People expect to do it on their phone.",
            },
        ],
        deliverables: [
            "Single codebase deploying to iOS and Android",
            "App Store and Play Store submission",
            "Push notifications",
            "Offline mode where appropriate",
            "Backend API and web admin panel",
            "Beta testing setup via TestFlight and Play Console",
        ],
        approach: [
            {
                title: "Decide which platforms first",
                description:
                    "iOS first, Android first, or both at once. The right answer depends on your customers, not your preference.",
            },
            {
                title: "Build the backend with web in mind",
                description:
                    "Most mobile apps need a web admin too. We build them together so the data layer works for both.",
            },
            {
                title: "Ship to beta testers fast",
                description:
                    "By week four, your beta users have it on their phones. Their feedback drives the rest of the build.",
            },
            {
                title: "Get through app store review",
                description:
                    "Rejections happen. We've shipped enough apps to know what triggers them and how to fix fast.",
            },
        ],
        faqs: [
            {
                question: "React Native or Flutter?",
                answer:
                    "React Native if you also need a web version sharing logic. Flutter if pixel-perfect UI is the priority. We use both depending on the project.",
            },
            {
                question: "How long does a mobile app take?",
                answer:
                    "Eight to fourteen weeks for a focused app. Less if it's a thin wrapper around an existing web app. More if it needs offline sync, complex animations, or deep platform features.",
            },
            {
                question: "Do you handle App Store submission?",
                answer:
                    "Yes. We handle the technical submission. You handle the developer accounts and store listings, with our guidance.",
            },
            {
                question: "Can it work offline?",
                answer:
                    "Yes. We design offline-first when your users need it — field teams, delivery drivers, technicians. Sync handles the conflict resolution.",
            },
            {
                question: "What about app updates and maintenance?",
                answer:
                    "Mobile apps need ongoing OS support, store policy updates, and dependency upgrades. Most clients take a quarterly maintenance retainer.",
            },
        ],
        keywords: [
            "mobile app development",
            "react native developer",
            "flutter developer",
            "ios android app developer",
            "cross-platform mobile app",
        ],
        keyOutcomes: [
            "One codebase, two platforms",
            "Faster shipping than native-only teams",
            "Push notifications and offline work where needed",
            "App store presence backed by real software",
        ],
    },
    {
        id: "legacy-modernization",
        slug: "legacy-modernization",
        title: "Legacy System Modernization",
        longTitle: "Legacy system modernization without rewriting from scratch",
        megaMenuColumn: "fix",
        tagline:
            "Bring old systems into the present without throwing them out.",
        iconName: "RefreshCw",
        description:
            "We modernize old PHP, jQuery, and legacy systems into current frameworks without losing what works. Most projects don't need a rewrite — they need targeted modernization and a clear migration path.",
        metaDescription:
            "Legacy system modernization. PHP, jQuery, and old codebases brought up to current standards. Senior developers who do this work willingly.",
        stack: ["Laravel", "Next.js", "React", "TypeScript", "Docker", "MySQL"],
        buyerProfiles: [
            {
                title: "Businesses with a working but ancient system",
                description:
                    "It runs the company. It was built ten years ago. Every change is a risk.",
            },
            {
                title: "Teams whose original developer is long gone",
                description:
                    "Nobody understands the code. Adding a feature takes weeks. Bug fixes break two other things.",
            },
            {
                title: "Owners worried about security",
                description:
                    "It's on an old PHP version. The libraries haven't been updated since 2018. You know it's a risk.",
            },
        ],
        deliverables: [
            "Audit of the existing codebase with honest findings",
            "Migration plan with phases and risk assessment",
            "Modernized code with tests",
            "Database migration with no data loss",
            "Documentation your future developers can read",
            "Deployment pipeline and proper hosting",
        ],
        approach: [
            {
                title: "Audit honestly",
                description:
                    "We read the code. We test the running system. We tell you what works, what's risky, and what should change first.",
            },
            {
                title: "Modernize in phases",
                description:
                    "Big-bang rewrites fail. We migrate one module at a time, keeping the old system running until each piece is ready.",
            },
            {
                title: "Preserve what works",
                description:
                    "Your business logic took years to refine. We preserve it carefully and re-implement only what genuinely needs to change.",
            },
            {
                title: "Hand over with docs",
                description:
                    "Your team gets a system they can actually read and maintain. Including the next developer who joins.",
            },
        ],
        faqs: [
            {
                question: "Should we rewrite from scratch or modernize in place?",
                answer:
                    "Almost always modernize in place. Full rewrites fail 60% of the time and take twice as long as anyone estimates. We migrate piece by piece while the business keeps running.",
            },
            {
                question: "How long does modernization take?",
                answer:
                    "It varies. A six-month project is normal for a system that's been running for ten years. A focused module migration can ship in six weeks.",
            },
            {
                question: "Will we have downtime?",
                answer:
                    "Usually no. We migrate alongside the running system, then switch over in a planned window — often a weekend night with rollback ready.",
            },
            {
                question: "What about our data?",
                answer:
                    "Migration includes data. We design the new schema to accept your existing data, run a full test migration first, then do the real one with backups in place.",
            },
            {
                question: "Why is this hard to find help with?",
                answer:
                    "Most agencies refuse legacy work. It's slower, less glamorous, and requires reading old code carefully. We do it willingly because it solves real business pain.",
            },
        ],
        keywords: [
            "legacy system modernization",
            "php modernization",
            "legacy code refactoring",
            "rewrite legacy application",
            "modernize old web app",
        ],
        keyOutcomes: [
            "Security patched and current",
            "Easier to hire developers who can work on it",
            "Faster feature delivery going forward",
            "No more 'we can't touch that' systems",
        ],
    },
    {
        id: "database-tuning",
        slug: "database-tuning",
        title: "Database Migration & Tuning",
        longTitle: "Database migration and performance tuning",
        megaMenuColumn: "fix",
        tagline:
            "Fix the slow queries, painful migrations, and grown-pains in your database.",
        iconName: "Server",
        description:
            "We fix slow databases, migrate between engines, and tune queries that have grown into bottlenecks. Whether you need a MySQL-to-PostgreSQL move or just queries that don't time out, we handle it.",
        metaDescription:
            "Database performance tuning and migration. MySQL, PostgreSQL, MongoDB. Speed up slow queries, migrate cleanly, scale properly.",
        stack: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "AWS RDS", "EXPLAIN ANALYZE"],
        buyerProfiles: [
            {
                title: "SaaS teams whose database has outgrown its design",
                description:
                    "Queries that ran in milliseconds now take seconds. The product feels slow. Customers notice.",
            },
            {
                title: "Businesses migrating engines",
                description:
                    "MySQL to PostgreSQL. Self-hosted to managed. The data needs to move without losing anything.",
            },
            {
                title: "Teams hitting connection or storage limits",
                description:
                    "You've scaled up the instance twice. The next jump is expensive. The actual fix is in the queries.",
            },
        ],
        deliverables: [
            "Performance audit with the actual bottleneck identified",
            "Index strategy and query rewrites",
            "Migration plan with rollback steps",
            "Schema improvements where they pay off",
            "Connection pooling and caching where needed",
            "Documentation of what changed and why",
        ],
        approach: [
            {
                title: "Measure first",
                description:
                    "Performance work without measurement is guessing. We profile real queries against real data before changing anything.",
            },
            {
                title: "Find the actual bottleneck",
                description:
                    "It's usually not where teams think. We identify the 10% of queries causing 90% of the pain.",
            },
            {
                title: "Fix the highest-impact issues",
                description:
                    "Indexes, query rewrites, schema changes. We change the smallest thing that moves the needle.",
            },
            {
                title: "Verify and document",
                description:
                    "We re-measure after each change. You see the before and after, and your team knows what was changed.",
            },
        ],
        faqs: [
            {
                question: "Will tuning queries solve our scaling problem?",
                answer:
                    "Often yes. Most 'we need to scale' problems are actually 'we have one bad query' problems. Real scaling comes after the database is tuned, not before.",
            },
            {
                question: "Can you migrate from MySQL to PostgreSQL safely?",
                answer:
                    "Yes. We've done this migration a number of times. The risk is in the type differences and the queries that depend on them. We test the migration against real data before flipping the switch.",
            },
            {
                question: "How long does this take?",
                answer:
                    "A focused tuning project takes two to four weeks. A full migration with cutover planning is six to twelve, depending on the size of the system and downtime tolerance.",
            },
            {
                question: "Will you need access to our production data?",
                answer:
                    "Usually we work against a copy or staging environment. Production access only when necessary and only under your security rules.",
            },
            {
                question: "What if we're on a managed service like RDS or Cloud SQL?",
                answer:
                    "That's fine. We work with managed databases routinely. The tuning principles are the same; the migration tooling differs slightly.",
            },
        ],
        keywords: [
            "database performance tuning",
            "mysql to postgresql migration",
            "database optimization services",
            "slow query optimization",
            "database migration developer",
        ],
        keyOutcomes: [
            "Queries that finish in milliseconds, not seconds",
            "Lower infrastructure costs",
            "Migrations that don't lose data",
            "A database your team can actually work with",
        ],
    },
    {
        id: "crms-tools",
        slug: "crms-tools",
        title: "CRMs & Business Tools",
        longTitle: "Custom CRMs and business tools for specific industries",
        megaMenuColumn: "fix",
        tagline:
            "When the off-the-shelf CRM doesn't fit, we build the one that does.",
        iconName: "Briefcase",
        description:
            "We build custom CRMs, inventory systems, booking platforms, and industry-specific business tools. For teams whose workflow is too specific for HubSpot, Salesforce, or another generic option.",
        metaDescription:
            "Custom CRM and business tool development. Booking systems, inventory tools, industry-specific platforms. Senior developers, ownable code.",
        stack: ["Laravel", "Next.js", "React", "PostgreSQL", "Stripe", "Twilio"],
        buyerProfiles: [
            {
                title: "Industry-specific teams forcing generic CRMs to fit",
                description:
                    "Real estate, healthcare, legal, logistics — your process doesn't match what HubSpot was built for.",
            },
            {
                title: "Businesses with a unique workflow",
                description:
                    "You've customized your CRM to the breaking point. Custom code costs less than another year of workarounds.",
            },
            {
                title: "Teams paying per-seat fees that don't scale",
                description:
                    "$50 per user per month sounded fine at five users. At fifty, you'd pay for a developer.",
            },
        ],
        deliverables: [
            "Custom CRM or business tool fit to your industry",
            "Contact, deal, and pipeline management built around your workflow",
            "Email and SMS integration",
            "Reporting and dashboards specific to your business",
            "Team management with proper roles",
            "Migration from your current CRM or spreadsheet",
        ],
        approach: [
            {
                title: "Watch your sales process in action",
                description:
                    "We follow a deal from first contact to signed contract. Most surprises live in the steps that aren't written down.",
            },
            {
                title: "Build only what you need",
                description:
                    "Off-the-shelf CRMs have 500 features. You use 20. We build the 20, well.",
            },
            {
                title: "Make it fast to use",
                description:
                    "If your team hates the CRM, they won't update it. We design for the people who'll use it daily.",
            },
            {
                title: "Hand over with training",
                description:
                    "Your team gets onboarded. Your data migrates. You own the tool from day one.",
            },
        ],
        faqs: [
            {
                question: "Why build a CRM instead of using HubSpot or Salesforce?",
                answer:
                    "If a standard CRM fits, use it. Custom makes sense when your industry has specific workflows, your data model is different, or you've grown to where per-seat fees cost more than custom development.",
            },
            {
                question: "Can it do everything HubSpot does?",
                answer:
                    "It can do what your team actually uses. Most CRM features go unused. We build a tool focused on the work that matters, not the demo.",
            },
            {
                question: "What about email and calendar integration?",
                answer:
                    "Yes. Gmail, Outlook, Google Calendar, and major email-send services integrate cleanly. We handle the auth and sync.",
            },
            {
                question: "How long does a custom CRM take?",
                answer:
                    "Eight to fourteen weeks for a focused industry-specific tool. Less for a single-purpose internal tool. Longer for a multi-team platform.",
            },
            {
                question: "Can we migrate our existing CRM data?",
                answer:
                    "Yes. Most CRMs export to CSV or have APIs we can read. The first phase of the project is usually mapping and cleaning the data before import.",
            },
        ],
        keywords: [
            "custom crm development",
            "industry-specific crm",
            "booking system development",
            "inventory management software",
            "custom business tools",
        ],
        keyOutcomes: [
            "A CRM that fits your industry exactly",
            "No more per-seat fees that scale with headcount",
            "Faster sales cycles from a tool your team uses",
            "Data and reporting you can't get elsewhere",
        ],
    },
    {
        id: "hosting",
        slug: "hosting",
        title: "Hosting & Maintenance",
        longTitle: "Hosting and ongoing maintenance for your software",
        megaMenuColumn: "fix",
        tagline:
            "Monthly retainers for the people who don't want to think about servers.",
        iconName: "Cloud",
        description:
            "We host, monitor, update, and maintain custom software so you don't have to. Monthly retainers covering uptime, security patches, backups, and small improvements without per-task billing.",
        metaDescription:
            "Hosting and maintenance retainers for custom software. Uptime monitoring, security patches, backups, ongoing improvements.",
        stack: ["AWS", "DigitalOcean", "Hostinger", "Cloudflare", "Docker", "PM2"],
        buyerProfiles: [
            {
                title: "Businesses that bought custom software once",
                description:
                    "It works. Nobody updates it. It will break, you just don't know when.",
            },
            {
                title: "Teams without an in-house DevOps engineer",
                description:
                    "You don't need a full-time hire. You need someone responsible when something breaks.",
            },
            {
                title: "Owners who want predictable monthly costs",
                description:
                    "Per-task billing is unpredictable. A retainer covers the small stuff so the big stuff stays small.",
            },
        ],
        deliverables: [
            "Hosting on AWS, DigitalOcean, or your preferred provider",
            "SSL, DNS, and domain setup",
            "Daily backups with tested restores",
            "Monitoring and alerts when something goes wrong",
            "Monthly security patches and dependency updates",
            "Small improvements included each month — no per-task fees",
        ],
        approach: [
            {
                title: "Audit your current setup",
                description:
                    "We look at hosting, backups, monitoring, and security. We tell you what's at risk before we take it over.",
            },
            {
                title: "Stabilize first",
                description:
                    "Backups working. Monitoring on. SSL valid. The basics, done right, before anything else.",
            },
            {
                title: "Take over operations",
                description:
                    "We become responsible. When something breaks at 2 AM, we get the alert, not you.",
            },
            {
                title: "Improve steadily",
                description:
                    "Monthly retainer includes small improvements. Over a year, your system gets meaningfully better without big invoices.",
            },
        ],
        faqs: [
            {
                question: "How is this different from just hiring a freelancer?",
                answer:
                    "Retainers cover the small recurring work that freelancers skip. Backups, patches, monitoring, dependency updates — the work that prevents the big problems.",
            },
            {
                question: "Do you host the software yourself?",
                answer:
                    "Yes, on AWS, DigitalOcean, or Hostinger — your choice. Or we manage your existing hosting. We don't lock you into our infrastructure.",
            },
            {
                question: "What's included in a monthly retainer?",
                answer:
                    "Hosting, monitoring, backups, security patches, dependency updates, SSL renewals, and a few hours of development work each month for small improvements.",
            },
            {
                question: "What if something major breaks?",
                answer:
                    "Retainers include emergency response. Major work that goes beyond the monthly hours gets quoted separately, but we don't surprise you with bills.",
            },
            {
                question: "Can we leave at any time?",
                answer:
                    "Yes. Monthly retainers are month-to-month. You own the code and the hosting account. We make leaving easy because most clients don't want to.",
            },
        ],
        keywords: [
            "hosting and maintenance",
            "managed hosting for custom software",
            "website maintenance retainer",
            "application hosting services",
            "devops retainer",
        ],
        keyOutcomes: [
            "Predictable monthly cost instead of surprise bills",
            "Backups that actually work when you need them",
            "Security patches applied on time",
            "One number to call when something breaks",
        ],
    },
]

export function getServiceBySlug(slug: string): Service | undefined {
    return SERVICES.find((service) => service.slug === slug)
}

export function getServicesByColumn(
    column: MegaMenuColumn,
): ReadonlyArray<Service> {
    return SERVICES.filter((service) => service.megaMenuColumn === column)
}

export const HOMEPAGE_SERVICE_SLUGS: ReadonlyArray<string> = [
    "custom-databases",
    "excel-to-web",
    "admin-panels",
    "saas-mvp",
    "api-integration",
    "web-scraping",
]
