// content/tools.ts
export type ToolFaq = {
    readonly question: string
    readonly answer: string
}

export type Tool = {
    readonly id: string
    readonly slug: string
    readonly title: string
    readonly longTitle: string
    readonly tagline: string
    readonly iconName: string
    readonly description: string
    readonly metaDescription: string
    readonly supportingContent: ReadonlyArray<{
        readonly heading: string
        readonly body: string
    }>
    readonly faqs: ReadonlyArray<ToolFaq>
    readonly relatedServiceSlug: string
    readonly relatedBlogSlug: string
    readonly keywords: ReadonlyArray<string>
    readonly status: "live" | "coming-soon"
}

export const TOOLS: ReadonlyArray<Tool> = [
    {
        id: "project-cost-estimator",
        slug: "project-cost-estimator",
        title: "Project Cost Estimator",
        longTitle: "Project cost estimator for custom software",
        tagline:
            "Get a realistic estimate in 90 seconds. Free, no signup until the end.",
        iconName: "Calculator",
        description:
            "Answer six short questions about your project. Get a realistic price range and timeline based on real-world data from custom software builds. No sales call required to see the number.",
        metaDescription:
            "Free project cost estimator for custom software. Get a realistic price and timeline in 90 seconds. Based on real projects, not generic ranges.",
        supportingContent: [
            {
                heading: "How custom software pricing actually works",
                body: "Custom software prices come from three things: scope, complexity, and timeline. Scope is the size of what you want built. Complexity is the technical difficulty of the work. Timeline pressure affects both — rushed projects cost more and carry more risk. Honest estimates account for all three. Estimates that quote a flat hourly rate without understanding the work usually end in scope disputes. This estimator weighs the same factors a senior developer would weigh in a scoping call, then shows you a range that reflects real-world variance.",
            },
            {
                heading: "What affects custom software costs the most",
                body: "Three categories drive most of the price. First: the data layer. A fresh project starts cheaper than one migrating from an existing system, because migration adds discovery, cleanup, and validation work. Second: integrations. Each external system you connect to adds setup, error handling, and ongoing maintenance. Third: user-facing features. Authentication, payments, admin dashboards, and AI features each carry real engineering cost. A focused MVP with two of these costs far less than a feature-complete system with all of them.",
            },
            {
                heading: "Hidden costs people forget to budget for",
                body: "Most project budgets forget four things. Hosting and infrastructure — usually $20 to $200 per month depending on scale. Third-party services like Stripe, Twilio, SendGrid, or OpenAI — these add up. Domain and SSL — cheap, but easy to forget. Most importantly: ongoing maintenance after launch. Custom software is not a one-time purchase. Plan 10 to 20 percent of the build cost per year for maintenance, security patches, and small improvements. Estimates that ignore these costs read low but cost more in year two.",
            },
            {
                heading: "Typical timelines for common project types",
                body: "Focused projects with one main workflow ship in three to six weeks. Medium projects with multiple features and an admin panel run six to ten weeks. Large multi-system projects with integrations and custom logic take ten weeks or more. Mobile apps add three to six weeks on top of any web work. These timelines assume the client is responsive during the build — most overruns come from waiting on content, decisions, or third-party access, not from coding being slow.",
            },
            {
                heading: "What the estimate does and doesn't promise",
                body: "This estimator gives you a realistic range based on the inputs you provide. It is not a binding quote. A real quote comes after a 15-minute scoping call where we ask the questions a form can't ask — what your team looks like, what's actually painful today, what success looks like. If your estimate looks too high or too low, that's useful signal: book a call and we'll figure out where the variance lives.",
            },
        ],
        faqs: [
            {
                question: "How accurate is this estimate?",
                answer:
                    "It's within 20 to 30 percent of what a real project quote would be, for typical software work in our sweet spot. The variance comes from things a six-question form can't see — your team, your existing systems, your specific industry requirements. A 15-minute scoping call tightens the range significantly.",
            },
            {
                question: "Do I have to give my email to see the result?",
                answer:
                    "Yes — the result is gated behind a work email at the end. We use the email to send you the estimate as a PDF you can share with stakeholders, and to follow up if you want a real scoping conversation. We do not sell or share your address.",
            },
            {
                question: "What if my project doesn't fit any of the service categories?",
                answer:
                    "Pick the closest match. Most custom software falls into the categories listed. If yours is genuinely outside them — niche industry tools, hardware integration, very large enterprise work — the estimate will be less accurate. Book a call instead and we'll talk through it directly.",
            },
            {
                question: "Why is the price a range instead of a single number?",
                answer:
                    "Because real projects have variance. The low end assumes everything goes smoothly, the data is clean, and scope holds. The high end accounts for revision cycles, third-party surprises, and the small additions every project picks up along the way. The truth lives somewhere in the middle for most projects.",
            },
            {
                question: "Can I get a binding quote without a call?",
                answer:
                    "No, and we'd be lying if we offered one. A binding quote requires understanding what we're actually building, who's using it, and what 'done' means. That conversation takes 15 minutes and saves both sides a lot of time later.",
            },
            {
                question: "What happens after I submit my email?",
                answer:
                    "You see your estimate immediately on screen and get an emailed copy with the same details. You can book a free 15-minute scoping call from there, or just sit with the number and decide later. There's no automated drip sequence and no sales pressure.",
            },
            {
                question: "Is this estimator free to use?",
                answer:
                    "Yes, completely free. Use it as many times as you want. Share it with anyone planning custom software. We built it to save real prospects time and to filter out the requests that aren't a real fit for our work.",
            },
        ],
        relatedServiceSlug: "saas-mvp",
        relatedBlogSlug: "building-saas-mvp-six-weeks",
        keywords: [
            "software cost estimator",
            "custom software cost calculator",
            "saas mvp cost calculator",
            "app development cost estimator",
            "custom software price",
        ],
        status: "live",
    },
]

export function getToolBySlug(slug: string): Tool | undefined {
    return TOOLS.find((tool) => tool.slug === slug)
}

export function getLiveTools(): ReadonlyArray<Tool> {
    return TOOLS.filter((tool) => tool.status === "live")
}
