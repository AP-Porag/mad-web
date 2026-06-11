// lib/chat.ts
import { getChatSessionsCollection, isDbConfigured } from "@/lib/mongodb"

export type ChatRole = "user" | "alyssa" | "human"
export type ChatStatus = "active" | "responded" | "closed" | "handoff_to_human"

export interface ChatMessage {
  from: ChatRole
  body: string
  at: string // ISO date
}

export interface ChatSource {
  page: string
  referrer: string
  utm?: Record<string, string>
}

export interface ChatContact {
  email?: string
  name?: string
  whatsapp?: string
}

export interface ChatSession {
  sessionId: string
  visitorId: string
  startedAt: string
  source: ChatSource
  status: ChatStatus
  assignedTo?: string
  messages: ChatMessage[]
  contact?: ChatContact
  notifiedAt: string | null
}

export interface CreateChatSessionInput {
  sessionId: string
  visitorId: string
  source: ChatSource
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
  const now = new Date().toISOString()
  const session: ChatSession = {
    sessionId: input.sessionId,
    visitorId: input.visitorId,
    startedAt: now,
    source: input.source,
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
    await collection.insertOne(session)
  }
  return session
}

/** Appends a single message to an existing session. No-op when DB unconfigured. */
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
    await collection.updateOne(
      { sessionId },
      { $push: { messages: message } },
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