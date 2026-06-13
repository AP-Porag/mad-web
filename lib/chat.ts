// lib/chat.ts
import { getChatSessionsCollection, getLeadsCollection, isDbConfigured } from "@/lib/mongodb"
import type { ChatInsights } from "@/lib/ai"

export type ChatRole = "user" | "alyssa" | "human"
export type ChatStatus = "active" | "responded" | "closed" | "handoff_to_human"

export interface ChatMessage {
  from: ChatRole
  body: string
  at: Date
}

export interface ChatSource {
  page: string
  referrer: string
  utm?: Record<string, string>
}

export interface ChatGeo {
  country?: string
  city?: string
  timezone?: string
}

export interface ChatContact {
  email?: string
  name?: string
  whatsapp?: string
}

export interface StoredAttachment {
  name: string
  mediaType: string
  size: number
  /** base64 original — decode in the "brain" software to get the real file back */
  data: string
  /** human-readable extraction (spreadsheets/CSV) for direct reading in DB */
  extractedText?: string
  at: Date
}

export interface ChatSession {
  sessionId: string
  visitorId: string
  startedAt: Date
  source: ChatSource
  geo?: ChatGeo
  status: ChatStatus
  assignedTo?: string
  messages: ChatMessage[]
  attachments?: StoredAttachment[]
  contact?: ChatContact
  insights?: ChatInsights
  summary?: string
  summaryUpdatedAt?: Date
  followUpEmailedAt?: Date
  notifiedAt: Date | null
}

export interface CreateChatSessionInput {
  sessionId: string
  visitorId: string
  source: ChatSource
  geo?: ChatGeo
  messages: ChatMessage[]
}

/**
 * Creates a chat session document. Graceful degradation: when MongoDB is
 * unconfigured, logs a dev-visible line and returns the constructed session
 * without persisting. Never throws — callers wrap in Promise.allSettled.
 */
export async function createChatSession(
    input: CreateChatSessionInput,
): Promise<ChatSession> {
  const now = new Date()
  const session: ChatSession = {
    sessionId: input.sessionId,
    visitorId: input.visitorId,
    startedAt: now,
    source: input.source,
    geo: input.geo,
    status: "active",
    messages: input.messages,
    notifiedAt: now,
  }

  if (!isDbConfigured()) {
    console.log("[chat] new session (DB not configured):", {
      sessionId: session.sessionId,
      page: session.source.page,
    })
    return session
  }

  const collection = await getChatSessionsCollection()
  if (collection) {
    await collection.insertOne(session as any)
  }
  return session
}

/** Appends a single message to an existing session. No-op when DB unconfigured. */
// lib/chat.ts - Only the addMessage function

export async function addMessage(
    sessionId: string,
    message: ChatMessage,
): Promise<void> {
  if (!isDbConfigured()) {
    console.log("[chat] message (DB not configured):", {
      sessionId,
      from: message.from,
    })
    return
  }

  const collection = await getChatSessionsCollection()
  if (collection) {
    // Explicitly type the role with proper union
    const role: "user" | "assistant" | "system" =
        message.from === "alyssa" ? "assistant" :
            message.from === "user" ? "user" : "system"

    const dbMessage = {
      role,
      content: message.body,
      timestamp: message.at,
    }

    await collection.updateOne(
        { sessionId },
        { $push: { messages: dbMessage } }
    )
  }
}

/** Stores an uploaded file (base64 + extracted text) on the session. */
export async function addAttachment(
    sessionId: string,
    attachment: StoredAttachment,
): Promise<void> {
  if (!isDbConfigured()) {
    console.log("[chat] attachment (DB not configured):", {
      sessionId,
      name: attachment.name,
      size: attachment.size,
    })
    return
  }

  const collection = await getChatSessionsCollection()
  if (collection) {
    await collection.updateOne(
        { sessionId },
        { $push: { attachments: attachment } },
    )
  }
}

/** Reads a session by id. Returns null when DB unconfigured or not found. */
export async function getSession(
    sessionId: string,
): Promise<ChatSession | null> {
  if (!isDbConfigured()) return null
  const collection = await getChatSessionsCollection()
  if (!collection) return null
  const doc = await collection.findOne({ sessionId })
  return (doc as ChatSession | null) ?? null
}

/** Writes the AI summary + extracted insights onto the session. */
export async function updateSessionInsights(
    sessionId: string,
    summary: string,
    insights: ChatInsights,
): Promise<void> {
  if (!isDbConfigured()) {
    console.log("[chat] summary (DB not configured):", { sessionId })
    return
  }

  const collection = await getChatSessionsCollection()
  if (collection) {
    const contact: ChatContact = {}
    if (insights.email) contact.email = insights.email
    if (insights.name) contact.name = insights.name

    await collection.updateOne(
        { sessionId },
        {
          $set: {
            summary,
            insights,
            summaryUpdatedAt: new Date(),
            ...(contact.email || contact.name ? { contact } : {}),
          },
        },
    )
  }
}

/** Marks that the visitor follow-up email was sent (dedupe guard). */
export async function markFollowUpEmailed(sessionId: string): Promise<void> {
  if (!isDbConfigured()) return
  const collection = await getChatSessionsCollection()
  if (collection) {
    await collection.updateOne(
        { sessionId },
        { $set: { followUpEmailedAt: new Date() } },
    )
  }
}

/**
 * Saves/updates a lead in the leads collection once an email is captured.
 * Upserts by email so repeat conversations enrich rather than duplicate.
 */
export async function saveLeadFromChat(input: {
  sessionId: string
  insights: ChatInsights
  summary: string
  page: string
}): Promise<void> {
  const { email, phone, whatsapp } = input.insights
  if (!email && !phone && !whatsapp) return

  if (!isDbConfigured()) {
    console.log("[chat] lead (DB not configured):", { email, phone, whatsapp })
    return
  }

  const collection = await getLeadsCollection()
  if (!collection) return

  const filter = email
      ? { email: email.toLowerCase() }
      : phone
          ? { phone }
          : { whatsapp }

  await (await collection.updateOne(
      filter,
      {
        $set: {
          email: email ? email.toLowerCase() : '',
          phone: phone ?? null,
          whatsapp: whatsapp ?? null,
          name: input.insights.name ?? '',
          company: input.insights.company ?? '',
          industry: input.insights.industry ?? null,
          country: input.insights.country ?? null,
          city: input.insights.city ?? null,
          budget: input.insights.budget ?? null,
          timeline: input.insights.timeline ?? null,
          surface: input.insights.surface ?? "unknown",
          persona: input.insights.persona ?? null,
          source: "chat",
          chatSessionId: input.sessionId,
          chatSummary: input.summary,
          page: input.page,
          updatedAt: new Date(),
        },
        $setOnInsert: {createdAt: new Date(), status: "new"},
      },
      {upsert: true},
  ) as any)
}
