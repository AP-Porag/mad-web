// app/api/newsletter/route.ts

import { NextResponse } from "next/server"
import { z } from "zod"

import {
  getNewsletterCollection,
  isDbConfigured,
} from "@/lib/mongodb"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const NewsletterPayloadSchema = z.object({
  email: z.string().trim().email(),
  source: z.string().trim().min(1).max(64).optional().default("footer"),
  consent: z.boolean().optional().default(true),
})

type NewsletterDocument = {
  email: string
  createdAt: Date
  source: string
  consent: boolean
  subscribedAt: Date
  unsubscribedAt?: Date
}

export async function POST(request: Request): Promise<NextResponse> {
  let parsedBody: unknown
  try {
    parsedBody = await request.json()
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid_json" },
      { status: 400 }
    )
  }

  const parsed = NewsletterPayloadSchema.safeParse(parsedBody)
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "invalid_payload" },
      { status: 422 }
    )
  }

  const document: NewsletterDocument = {
    email: parsed.data.email.toLowerCase(),
    createdAt: new Date(),
    source: parsed.data.source,
    consent: parsed.data.consent,
    subscribedAt: new Date(),
  }

  const partialFailures: string[] = []

  try {
    const collection = await getNewsletterCollection()
    await collection.insertOne(document)
  } catch (error) {
    partialFailures.push("mongodb")
    console.warn(
      "[newsletter] mongodb write failed:",
      error instanceof Error ? error.message : error
    )
  }

  if (!isDbConfigured()) {
    console.warn("[newsletter] MONGODB_URI not configured, submission accepted without persistence")
  }

  return NextResponse.json(
    {
      ok: true,
      partialFailures: partialFailures.length > 0 ? partialFailures : undefined,
    },
    { status: 200 }
  )
}
