// content/tools.ts
import type { LucideIcon } from "lucide-react"

export type ToolStatus = "live" | "coming-soon"

export type ToolFaq = {
  question: string
  answer: string
}

export type ToolContentSection = {
  heading: string
  body: string
}

export type ToolHowToStep = {
  name: string
  text: string
}

export type ToolData = {
  id: string
  slug: string
  title: string
  longTitle: string
  tagline: string
  iconName: string
  description: string
  metaDescription: string
  ogImage: string
  status: ToolStatus
  supportingContent: ToolContentSection[]
  faqs: ToolFaq[]
  howToSteps: ToolHowToStep[]
  relatedServices: string[]
  relatedBlogs: string[]
  relatedCaseStudies: string[]
}

export const tools: ToolData[] = [
  {
    id: "project-cost-estimator",
    slug: "project-cost-estimator",
    title: "Project cost estimator",
    longTitle: "Project cost estimator",
    tagline: "Get a realistic price and timeline range in about 90 seconds.",
    iconName: "Calculator",
    description:
      "Answer six short questions about what you want to build. We show a realistic price and timeline range based on the same factors we use when we scope real projects.",
    metaDescription:
      "Get a realistic project estimate in 90 seconds. No signup until the end. Custom software, SaaS, databases, and dashboards.",
    ogImage: "/og/og-estimate.webp",
    status: "live",
    supportingContent: [
      {
        heading: "How custom software pricing actually works",
        body: "Custom software has no shelf price because no two projects are the same. The cost comes from the work involved, not a fixed product. A simple internal tool and a multi-user platform can both be called \"an app,\" yet one takes two weeks and the other takes three months.\n\nWe price the way most senior teams do. We look at scope, complexity, the number of moving parts, and how much of the work already exists versus what we build from scratch. Then we map that to a range, not a single number. A range is honest. It reflects the fact that some details only become clear once we start.\n\nThis estimator runs the same logic. It takes your answers and applies the factors that actually move price: the type of software, its size, the features you need, where your data comes from, and how fast you want it. The result is a starting range you can plan around. The final number gets locked during a short scoping call, once we understand the details a six-question form cannot capture.",
      },
      {
        heading: "What affects the cost of your project",
        body: "Five things drive most of the cost. First, the type of software. A database tool, a SaaS product, and a mobile app each carry different baseline effort. Second, the size. One focused flow is far cheaper than a system with many connected parts.\n\nThird, the features. User accounts, payments, admin dashboards, file uploads, and AI features each add real work. Pick only what you need. Every extra feature is more to build, test, and maintain. Fourth, your data. Starting fresh is the simplest path. Migrating from spreadsheets or connecting to software you already use adds work, because we have to handle messy real-world data carefully.\n\nFifth, speed. A normal timeline keeps costs steady. A rush job costs more, because we reorganize the schedule to deliver faster. None of these factors is hidden markup. Each one maps to hours of senior work. The estimator weighs all five at once, the same way we would on a real quote.",
      },
      {
        heading: "Typical timelines for projects like yours",
        body: "Most projects in our range ship in four to twelve weeks. A focused tool with a clear scope can be ready in two to four weeks. A multi-feature SaaS product with accounts, payments, and an admin panel usually takes eight to thirteen weeks.\n\nTimeline depends on the same factors as price, plus one more: how ready you are. Projects move fastest when the goal is clear, decisions get made quickly, and feedback comes back without long gaps. We build in short cycles so you see working software early and often, not one big reveal at the end.\n\nThe estimator gives a week range, not a single date. Treat the lower number as the best case and the higher number as the realistic case. We protect the higher end on purpose. A confident range you can trust beats an optimistic date that slips.",
      },
      {
        heading: "Hidden costs to budget for",
        body: "The build price is not the whole picture. A few costs catch people off guard, so plan for them early.\n\nThird-party services often charge monthly. Payment processors take a cut per transaction. Email, SMS, and AI providers bill by usage. Hosting has a running cost. These are small at first and grow as you grow, which is the good kind of problem.\n\nThen there is the work after launch. Software is never truly finished. You will want fixes, small improvements, and the occasional new feature. Budget for ongoing maintenance, even if it is light. We offer hosting and maintenance for the projects we build, so this stays simple.\n\nFinally, your own time. Custom software needs your input during the build and your attention after launch. The estimate covers our work. The smoothest projects are the ones where you set aside a little time each week to stay involved.",
      },
    ],
    faqs: [
      {
        question: "Is this estimate accurate?",
        answer:
          "It is a realistic starting range, not a fixed quote. It uses the same factors we weigh on real projects, so it lands close for most builds. The final number gets confirmed during a short scoping call, once we understand details a six-question form cannot capture.",
      },
      {
        question: "What if my project changes scope?",
        answer:
          "That is normal. Scope shifts as you learn what you actually need. We work in short cycles and re-confirm the plan before adding anything that changes the price. You always know what something costs before we build it.",
      },
      {
        question: "Why don't you just publish fixed prices?",
        answer:
          "Because custom software has no fixed price. The cost depends on what you are building and how complex it is. A published price would be either too high for simple work or too low for serious work. A range based on your answers is more honest.",
      },
      {
        question: "Do I have to give my email to see the result?",
        answer:
          "Yes, but only at the end. You answer all six questions first, then enter a work email to reveal your range. We send the same numbers to your inbox so you can come back to them later.",
      },
      {
        question: "What happens after I get my estimate?",
        answer:
          "Nothing automatic. You decide the next step. You can book a short call to lock the scope and price, ask us to adjust the estimate, or simply keep the numbers for planning. No pressure either way.",
      },
      {
        question: "Does the estimate include hosting and maintenance?",
        answer:
          "No. The range covers the build itself. Hosting and ongoing maintenance are separate and usually a small monthly cost. We handle both for the projects we build, so it stays simple after launch.",
      },
      {
        question: "Can you build something below or above this range?",
        answer:
          "We focus on projects between roughly 1,500 and 15,000 dollars. If your idea is smaller, the estimator will say so. If it is much larger, book a call and we will scope it properly rather than guess.",
      },
      {
        question: "How long does the estimator take?",
        answer:
          "About 90 seconds. Six short questions, most of them single taps. The only typing is one sentence describing your project at the end.",
      },
    ],
    howToSteps: [
      { name: "Pick what you're building", text: "Choose the type of software from the list of services." },
      { name: "Choose the size", text: "Tell us whether it's focused, medium, or large." },
      { name: "Select features", text: "Pick the features you actually need, like accounts or payments." },
      { name: "Set your data source", text: "Tell us whether you're starting fresh, migrating, or connecting." },
      { name: "Choose your timeline", text: "Let us know how fast you need it built." },
      { name: "Describe your project", text: "Write one sentence about what you're building, then reveal your estimate." },
    ],
    relatedServices: ["custom-databases", "saas-mvp", "admin-panels"],
    relatedBlogs: ["how-much-custom-software-costs", "excel-to-web-app-guide"],
    relatedCaseStudies: ["wellness-saas-mvp"],
  },
]

export function getTool(slug: string): ToolData | undefined {
  return tools.find((tool) => tool.slug === slug)
}

export function getLiveTools(): ToolData[] {
  return tools.filter((tool) => tool.status === "live")
}

export type { LucideIcon }