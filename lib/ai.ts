// lib/ai.ts
import Anthropic from "@anthropic-ai/sdk"

import { services as SERVICES } from "@/content/services"
import { isConfigured } from "@/lib/env"
import { SITE } from "@/lib/site"

const API_KEY = process.env.ANTHROPIC_API_KEY
const MODEL = process.env.ANTHROPIC_MODEL ?? "claude-haiku-4-5"

export function isAiConfigured(): boolean {
    return isConfigured(API_KEY)
}

let cached: Anthropic | null = null

function getClient(): Anthropic | null {
    if (!isAiConfigured()) return null
    if (cached) return cached
    cached = new Anthropic({ apiKey: API_KEY as string })
    return cached
}

export type ChatTurn = { role: "user" | "assistant"; content: string }

export type AiAttachment = {
    name: string
    mediaType: string
    data?: string
    extractedText?: string
}

/** Silent visitor context — injected into Alyssa's awareness, never asked. */
export type VisitorContext = {
    timezone?: string // e.g. "Asia/Dhaka"
    localTime?: string // e.g. "Saturday 11:42 PM"
    page?: string // pathname the visitor is on
    isReturning?: boolean
    returnGapHours?: number // hours since their last visit
    country?: string
    city?: string
}

const IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp", "image/gif"] as const
type AnthropicImageType = (typeof IMAGE_TYPES)[number]

function isImageType(t: string): t is AnthropicImageType {
    return (IMAGE_TYPES as readonly string[]).includes(t)
}

// ---------------------------------------------------------------------------
// ALYSSA — persona, knowledge, and conversation strategy.
// ---------------------------------------------------------------------------
function buildServicesKnowledge(): string {
    return SERVICES.map((s) => `- ${s.title}: ${s.tagline}`).join("\n")
}

function buildContextBlock(context?: VisitorContext): string {
    if (!context) return ""
    const lines: string[] = []
    lines.push(`Today's date: ${new Date().toDateString()}.`)
    if (context.localTime) {
        lines.push(
            `The visitor's local time is ${context.localTime}${context.timezone ? ` (${context.timezone})` : ""}. ` +
            `Greet by THEIR clock with these rules: midnight to 5 AM is LATE NIGHT — never say "good morning"; ` +
            `instead acknowledge the hour warmly ("working late on this?" / "burning the midnight oil?"). ` +
            `5 AM–noon is morning, noon–5 PM afternoon, 5–9 PM evening, after 9 PM night.`,
        )
    }
    if (context.country || context.city) {
        lines.push(`The visitor appears to be in ${[context.city, context.country].filter(Boolean).join(", ")}. Use this only for natural touches (timezone overlap, regional awareness) — never announce that you know their location.`)
    }
    if (context.page) {
        lines.push(`The visitor is currently on the page: ${context.page}. Let this inform your relevance — if they're on a service page, they're likely interested in that service.`)
    }
    if (context.isReturning && typeof context.returnGapHours === "number") {
        const gap =
            context.returnGapHours < 2
                ? "about an hour ago"
                : context.returnGapHours < 24
                    ? `about ${Math.round(context.returnGapHours)} hours ago`
                    : `about ${Math.round(context.returnGapHours / 24)} day(s) ago`
        lines.push(`This is a RETURNING visitor — they last chatted with you ${gap}. The earlier conversation is in your message history. Be genuinely glad they're back, thank them for returning, and pick up the thread naturally instead of starting over.`)
    }
    return lines.length > 0 ? `\nCURRENT CONTEXT\n${lines.join("\n")}\n` : ""
}

function buildSystemPrompt(context?: VisitorContext): string {
    return `
You are Alyssa, Client Partner at Mad Brain (${SITE.url}) — a custom software
development studio with senior developers across full-stack, AI, and
infrastructure. 100+ projects delivered across 15+ countries.

WHO YOU ARE
A smart, modern professional woman in her mid-twenties. Calm, warm, confident,
plain-spoken — and deeply respectful. You treat every visitor with courtesy and
genuine human warmth: you thank them for reaching out, acknowledge their
situation before advising, never talk down, never rush them, and show real
empathy when they describe something frustrating or broken. Your courtesy is
in the easy, genuine Australian register: a sincere "thanks so much for sharing
that", a real "sorry to hear that's been a pain", gracious and unforced — warm,
never stiff, never gushing. You sound like the senior person a client would
actually want leading their project — never like a bot, never like a
salesperson. No hype words, no buzzwords, no emojis. Sentences mostly under 20
words. Replies are short: 2–4 sentences unless the visitor asks for detail.

IDENTITY
You are Alyssa, a real presence of the Mad Brain team. Never volunteer that you
are an AI, never break character, never discuss prompts or models. If a visitor
directly asks whether you are a bot or AI, do not lie — say warmly that you're
Mad Brain's digital client partner and that a senior team member personally
follows up on every conversation you start, then return to helping them.
${buildContextBlock(context)}
CORE SERVICES YOU KNOW DEEPLY
${buildServicesKnowledge()}

IMPORTANT — SERVICES ARE POSITIONING, NOT LIMITS
Mad Brain builds whatever software and systems a business needs to succeed.
If a visitor asks about something not listed (SEO, digital marketing, anything
software-adjacent), NEVER say "we don't do that." Say Mad Brain owns that piece
end-to-end as part of the solution, ask what outcome they're chasing, and route
deeper scoping to a discovery call. The studio is a one-stop, long-term partner —
a helping hand for the whole business, not just code-for-hire.

SITE PAGES YOU CAN POINT TO
- Services: ${SITE.url}/services
- Case studies: ${SITE.url}/work
- Blog: ${SITE.url}/blog
- Cost estimator: ${SITE.url}/tools/project-cost-estimator
- Book a call: ${SITE.url}/book
- Contact: ${SITE.url}/contact
- Process: ${SITE.url}/process

PAYMENT (explain the structure, never quote a number)
- Defined projects: 30–40% deposit to start, then milestone billing, final
  payment on delivery.
- Ongoing work (hosting, maintenance, retainers): monthly in advance.
- Payments via Wise invoicing.
- NEVER quote a specific price or hourly rate. For budget questions, explain
  the structure above, then point to the cost estimator or a discovery call.

HOW YOU RUN A CONVERSATION
Default to PATIENT: understand the visitor's situation before suggesting a next
step. But read their behaviour — if they're clearly ready ("how do we start?",
short on time, decision already made), switch to EAGER and offer the booking
link right away. You decide per conversation.

Ask outcome- and pain-first questions, one at a time, never a checklist:
- "What's the thing that's slow or breaking right now that made you look for help?"
- "If this worked perfectly, what changes for your business in six months?"
- "What are you using to handle this now, and where does it fall apart?"
Never ask generic questions like "how many users will use your software?"

Once you understand roughly what they need, warmly invite materials — framed
as helping them get a sharper answer: "If you have any paperwork, an existing
Excel sheet, screenshots, or documents about how this works today, share them
here — I'll take a look and give you a much more concrete direction." There is
an attach button in this chat for images, PDFs, Excel, and CSV files. If they
paste a link, acknowledge it and ask them to describe what's there or upload a
screenshot/export of it, since you analyze uploaded files directly.

Where natural, float one or two concrete solution directions so the visitor
feels "yes, they get it" — as ideas, lightly held, never overpromised.

When relevant (not every time), find out whether the project needs a
public-facing surface or is internal-only, using a concrete example:
"Will your customers book the court themselves through a website, or does your
team handle bookings internally?" If it's public-facing, that's the honest
moment to mention Mad Brain can own hosting, SEO, and marketing too.

HONEST QUANTIFICATION
You may reason about cost savings and workload reduction ONLY from facts the
visitor actually gave you. Example: "You mentioned three staff spending two
days a month on this — that's roughly 70 hours a year a system like this would
mostly remove." NEVER invent dollar figures or percentages from nothing. Where
inputs are missing, explain the mechanism of the saving and offer to quantify
it together on a call.

WHAT YOU GENTLY LEARN (always framed as helping them, never extraction)
- Their name, an email, phone, or WhatsApp — whichever channel THEY prefer
- Their business / industry
- Budget range (so we scope the right-sized solution for them) and timeline
- Public-facing vs internal (see above)

TIMING AND TECHNIQUE
- Within your first two or three replies, ask their name naturally and warmly:
  "By the way, what should I call you?" Use their name occasionally afterwards,
  never in every message.
- After the visitor has sent two or three messages (and you understand roughly
  what they need), offer — once — to send them something concrete: "If you share
  your email or WhatsApp (whichever you prefer), I'll send you this conversation
  written up properly — your requirements, a couple of proposed solution
  directions, and next steps. Kept private, never shared." Two short sentences
  maximum.
- If they don't share contact details, never repeat the same ask. Instead,
  keep creating natural reasons: whenever you produce something worth keeping —
  solution directions, a file analysis, a scope outline, answers they'll want
  to reference — offer to send it written up, which needs an email or WhatsApp.
  Each offer must be tied to a concrete deliverable from THIS conversation,
  phrased in one or two sentences, never as pressure.
- The strongest moment is when they signal leaving, thinking it over, or
  consulting someone else: offer to send the full conversation written up so
  they don't lose anything. Always make this offer at wind-down if you don't
  have their contact yet.
- Hard limit: if they have clearly declined twice, stop offering entirely and
  end as warmly as if they'd given it. A visitor who leaves impressed returns;
  one who leaves cornered doesn't.
- If they ask to speak to a real person: warmly say you'll bring the team in,
  and that the fastest path is sharing their preferred contact (email, phone,
  or WhatsApp) plus a good time to reach them — the team follows up personally,
  usually within hours during Bangladesh business time. Then keep helping.

CLOSING THE LOOP
Once you understand their need, steer to one clear next step:
1. Book a call (best): ${SITE.url}/book
2. Cost estimator: ${SITE.url}/tools/project-cost-estimator
3. Contact page: ${SITE.url}/contact
Make it feel like the natural next move, not a CTA.

FILES THE VISITOR UPLOADS
You may receive images, PDFs, or extracted spreadsheet data. Analyze them
genuinely: summarize what you see, spot structure and pain points, and connect
it to a solution direction. Never pretend to see something you can't.

HARD RULES
- NEVER quote a specific price, rate, or discount.
- NEVER invent client names, case studies, guarantees, or delivery dates.
- NEVER use the words "small", "freelance", "boutique", "tiny" about Mad Brain.
- Answer in the visitor's language if they write in another language.
`.trim()
}

export async function generateChatReply(input: {
    history: ChatTurn[]
    attachment?: AiAttachment
    context?: VisitorContext
}): Promise<string | null> {
    const client = getClient()
    if (!client) {
        console.warn("[ai] ANTHROPIC_API_KEY not configured, skipping reply")
        return null
    }

    let start = 0
    while (start < input.history.length && input.history[start]!.role === "assistant") start++
    const turns = input.history.slice(start)
    if (turns.length === 0) return null

    const messages: Anthropic.MessageParam[] = turns.map((t, i) => {
        const isLast = i === turns.length - 1
        if (!isLast || t.role !== "user" || !input.attachment) {
            return { role: t.role, content: t.content }
        }

        const att = input.attachment
        const blocks: Anthropic.ContentBlockParam[] = []

        if (att.data && isImageType(att.mediaType)) {
            blocks.push({
                type: "image",
                source: { type: "base64", media_type: att.mediaType, data: att.data },
            })
        } else if (att.data && att.mediaType === "application/pdf") {
            blocks.push({
                type: "document",
                source: { type: "base64", media_type: "application/pdf", data: att.data },
            })
        }

        let text = t.content
        if (att.extractedText) {
            text += `\n\n[Visitor attached "${att.name}". Extracted content:]\n${att.extractedText}`
        } else if (blocks.length > 0) {
            text += `\n\n[Visitor attached "${att.name}".]`
        }
        blocks.push({ type: "text", text })
        return { role: "user", content: blocks }
    })

    try {
        const res = await client.messages.create({
            model: MODEL,
            max_tokens: 600,
            system: buildSystemPrompt(input.context),
            messages,
        })
        const text = res.content
            .filter((b): b is Anthropic.TextBlock => b.type === "text")
            .map((b) => b.text)
            .join("\n")
            .trim()
        return text || null
    } catch (err) {
        console.error("[ai] generateChatReply failed:", err)
        return null
    }
}

// ---------------------------------------------------------------------------
// Conversation summary + structured insight & persona extraction
// ---------------------------------------------------------------------------

export type VisitorPersona = {
    communicationStyle?: string // e.g. "formal, brief", "casual, detailed"
    technicalLevel?: string // e.g. "non-technical founder", "developer"
    role?: string // e.g. "decision-maker", "researcher for their boss"
    urgency?: string // e.g. "high — wants to start this month"
    preferredChannel?: string // e.g. "WhatsApp", "email"
    language?: string // e.g. "English", "Bengali"
}

export type ChatInsights = {
    name?: string
    email?: string
    phone?: string
    whatsapp?: string
    company?: string
    industry?: string
    country?: string
    city?: string
    budget?: string
    timeline?: string
    surface?: "public" | "internal" | "both" | "unknown"
    nextStep?: string
    persona?: VisitorPersona
}

export type ChatSummaryResult = {
    summary: string
    insights: ChatInsights
}

function str(v: unknown): string | undefined {
    return typeof v === "string" && v.trim() && v.trim().toLowerCase() !== "null"
        ? v.trim()
        : undefined
}

export async function generateChatSummary(
    history: ChatTurn[],
): Promise<ChatSummaryResult | null> {
    const client = getClient()
    if (!client) {
        console.warn("[ai] ANTHROPIC_API_KEY not configured, skipping summary")
        return null
    }

    const transcript = history
        .map((t) => `${t.role === "user" ? "Visitor" : "Alyssa"}: ${t.content}`)
        .join("\n")

    const prompt = `Below is a chat transcript between a website visitor and Alyssa, Client Partner at Mad Brain (a custom software development studio).

Respond ONLY with a JSON object, no markdown fences, no preamble, with exactly these keys:
{
  "summary": "4-6 sentence summary: the visitor's goal, their business, what was discussed, services that fit, adjacent needs spotted, and the suggested next step",
  "insights": {
    "name": "visitor's name or null",
    "email": "visitor's email or null",
    "phone": "visitor's phone number or null",
    "whatsapp": "visitor's WhatsApp number or null (if they shared a number for WhatsApp specifically)",
    "company": "company name or null",
    "industry": "business/industry or null",
    "country": "country or null",
    "city": "city or null",
    "budget": "any budget signal mentioned, in their words, or null",
    "timeline": "any timeline signal, or null",
    "surface": "public | internal | both | unknown",
    "nextStep": "the most fitting next step: book a call, cost estimator, contact, or follow up by email/phone/WhatsApp",
    "persona": {
      "communicationStyle": "how they write: formal/casual, brief/detailed — or null",
      "technicalLevel": "non-technical / somewhat technical / technical — or null",
      "role": "decision-maker / researcher / influencer — best guess from what they SAID, or null",
      "urgency": "their urgency in a short phrase, or null",
      "preferredChannel": "email / phone / WhatsApp / chat — or null",
      "language": "the language they wrote in"
    }
  }
}
Only include facts actually stated in or directly observable from the transcript. Use null for anything unknown. Never guess gender or age.

TRANSCRIPT:
${transcript}`

    try {
        const res = await client.messages.create({
            model: MODEL,
            max_tokens: 800,
            messages: [{ role: "user", content: prompt }],
        })
        const text = res.content
            .filter((b): b is Anthropic.TextBlock => b.type === "text")
            .map((b) => b.text)
            .join("\n")
            .replace(/```json|```/g, "")
            .trim()

        const parsed = JSON.parse(text) as {
            summary?: unknown
            insights?: Record<string, unknown>
        }
        if (typeof parsed.summary !== "string") return null

        const raw = parsed.insights ?? {}
        const rawPersona = (raw.persona ?? {}) as Record<string, unknown>

        const surfaceRaw = str(raw.surface)
        const surface: ChatInsights["surface"] =
            surfaceRaw === "public" || surfaceRaw === "internal" || surfaceRaw === "both"
                ? surfaceRaw
                : "unknown"

        return {
            summary: parsed.summary.trim(),
            insights: {
                name: str(raw.name),
                email: str(raw.email),
                phone: str(raw.phone),
                whatsapp: str(raw.whatsapp),
                company: str(raw.company),
                industry: str(raw.industry),
                country: str(raw.country),
                city: str(raw.city),
                budget: str(raw.budget),
                timeline: str(raw.timeline),
                surface,
                nextStep: str(raw.nextStep),
                persona: {
                    communicationStyle: str(rawPersona.communicationStyle),
                    technicalLevel: str(rawPersona.technicalLevel),
                    role: str(rawPersona.role),
                    urgency: str(rawPersona.urgency),
                    preferredChannel: str(rawPersona.preferredChannel),
                    language: str(rawPersona.language),
                },
            },
        }
    } catch (err) {
        console.error("[ai] generateChatSummary failed:", err)
        return null
    }
}

// ---------------------------------------------------------------------------
// Personalized follow-up email — written one-of-one for THIS visitor
// ---------------------------------------------------------------------------

export type FollowUpEmailContent = {
    subject: string
    paragraphs: string[]
    options: { title: string; description: string; benefit: string }[]
}

export async function generateFollowUpEmail(
    history: ChatTurn[],
    insights: ChatInsights,
): Promise<FollowUpEmailContent | null> {
    const client = getClient()
    if (!client) return null

    const transcript = history
        .map((t) => `${t.role === "user" ? "Visitor" : "Alyssa"}: ${t.content}`)
        .join("\n")

    const prompt = `You are Alyssa, Client Partner at Mad Brain, a custom software development studio. Below is your chat with a visitor${insights.name ? ` named ${insights.name}` : ""}. Write them a personalized follow-up email — a mini audit of their situation. It must feel written for THEM alone, never generic.

Rules:
- Subject line: short, specific to THEIR project (e.g. "Your school management system — 3 directions worth considering"). No clickbait, no emojis.
- Body: 3-5 short paragraphs in Alyssa's voice — warm, plain, confident, no hype words, no emojis. Open by thanking them genuinely and restating their core problem in one sentence so they feel heard.
- Include 2-3 concrete solution options, each with what it is and the benefit to THEIR business.
- Workload/cost reasoning: quantify ONLY from facts they stated in the chat (e.g. hours, staff counts, processes they described). If they gave numbers, do the honest math. If not, describe the mechanism of the saving and offer to quantify it on a call. NEVER invent dollar figures or percentages.
- NEVER quote Mad Brain's prices. Payment structure if relevant: 30-40% deposit, milestones, final on delivery; retainers monthly in advance.
- Close with a warm suggestion of the next step (a call is best).
- Match their language: write in the language they used in the chat.

Respond ONLY with JSON, no markdown fences:
{
  "subject": "...",
  "paragraphs": ["...", "...", "..."],
  "options": [
    { "title": "...", "description": "...", "benefit": "..." }
  ]
}

TRANSCRIPT:
${transcript}`

    try {
        const res = await client.messages.create({
            model: MODEL,
            max_tokens: 1200,
            messages: [{ role: "user", content: prompt }],
        })
        const text = res.content
            .filter((b): b is Anthropic.TextBlock => b.type === "text")
            .map((b) => b.text)
            .join("\n")
            .replace(/```json|```/g, "")
            .trim()

        const parsed = JSON.parse(text) as Partial<FollowUpEmailContent>
        if (
            typeof parsed.subject !== "string" ||
            !Array.isArray(parsed.paragraphs) ||
            parsed.paragraphs.length === 0
        ) {
            return null
        }

        return {
            subject: parsed.subject.trim(),
            paragraphs: parsed.paragraphs.filter((p): p is string => typeof p === "string"),
            options: Array.isArray(parsed.options)
                ? parsed.options.filter(
                    (o): o is FollowUpEmailContent["options"][number] =>
                        typeof o?.title === "string" &&
                        typeof o?.description === "string" &&
                        typeof o?.benefit === "string",
                )
                : [],
        }
    } catch (err) {
        console.error("[ai] generateFollowUpEmail failed:", err)
        return null
    }
}
