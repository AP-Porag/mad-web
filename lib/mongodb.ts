// lib/mongodb.ts
import {MongoClient, type Collection, type Db, type Document, ObjectId} from "mongodb"

import { isConfigured } from "@/lib/env"
import { SITE_ID } from "@/lib/site"

const DB_NAME = "brain"

export type Lead = {
    _id?: string
    email: string
    name?: string
    company?: string
    source: string
    message?: string
    createdAt: Date
    status: "new" | "contacted" | "qualified" | "closed" | "lost"
}

export type Estimate = {
    _id?: string
    token: string
    email: string
    service: string
    source: string
    sessionId?: string | null
    ip: string
    answers: Record<string, unknown>
    estimate: {
        priceLow: number
        priceHigh: number
        timelineWeeksLow: number
        timelineWeeksHigh: number
    }
    status: "new" | "viewed" | "responded" | "booked" | "closed" | "interested" | "adjusting" | "not_now"
    intentClicks: Array<{ action: string; clickedAt: Date, ip: string, userAgent: string }>
    createdAt: Date
}

export type Booking = {
    _id?: string
    token?: string
    email: string
    name: string
    company?: string
    discussion: string
    slotStart: Date
    slotEnd: Date
    durationMinutes: number
    timezone: string
    notes?: string
    status: "pending" | "confirmed" | "completed" | "cancelled" | "no-show"
    createdAt: Date
}

export type NewsletterSub = {
    _id?: string
    email: string
    source: string
    consent: boolean
    subscribedAt: Date
    unsubscribedAt?: Date
}

export type IntentEvent = {
    _id?: string
    token: string
    action: string
    email?: string
    userAgent?: string
    referrer?: string
    createdAt: Date
}

export type ChatSession = {
    _id?: string
    sessionId: string
    email?: string
    name?: string
    startedAt: Date
    endedAt?: Date
    messages: Array<{
        role: "user" | "assistant" | "system"
        content: string
        timestamp: Date
    }>
    status: "active" | "ended" | "escalated"
}

export type ContactSubmission = {
    _id?: string
    name: string
    email: string
    company?: string
    budget?: string
    message: string
    source: string
    createdAt: Date
    status: "new" | "contacted" | "closed"
}

export type Testimonial = {
    _id?: string | ObjectId
    fullName: string
    firstName: string
    lastInitial: string
    email: string
    role?: string
    country?: string
    industry?: string
    projectType?: string
    company?: string
    logoUrl?: string
    rating: number
    content: string
    context?: string[]
    attribution: string
    consentToPublish: boolean
    publishedAt?: Date
    showName: boolean
    showCompany: boolean
    status: "pending" | "approved" | "rejected"
    reviewedBy?: string
    createdAt: Date
    updatedAt: Date
    approvedAt?: Date
}

export type Reaction = {
    _id?: string
    page: string
    emoji: string
    sessionId: string
    createdAt: Date
}

export type Notification = {
    _id?: string
    eventType: string
    payload: Record<string, unknown>
    channels: {
        email: { attempted: boolean; success: boolean; error?: string }
        telegram: { attempted: boolean; success: boolean; error?: string }
    }
    createdAt: Date
}

type NoOpResult<T> = T & {
    acknowledged: false
    insertedId: null
}

// type CollectionLike<T extends Document> = Pick
// Collection<T>,
// "insertOne" | "findOne" | "find" | "updateOne" | "deleteOne" | "countDocuments" | "createIndex"
// >

type CollectionLike<T extends Record<string, any> = Record<string, any>> = Pick<
    Collection<T>,
    "insertOne" | "findOne" | "find" | "updateOne" | "deleteOne" | "countDocuments" | "createIndex"
>;

const URI = process.env.MONGODB_URI

let cachedClient: MongoClient | null = null
let cachedDb: Db | null = null
let connecting: Promise<{ client: MongoClient; db: Db } | null> | null = null
let indexesEnsured = false

export function isDbConfigured(): boolean {
    return isConfigured(URI)
}

async function connect(): Promise<{ client: MongoClient; db: Db } | null> {
    if (!isDbConfigured()) {
        return null
    }
    if (cachedClient && cachedDb) {
        return { client: cachedClient, db: cachedDb }
    }
    if (connecting) {
        return connecting
    }

    connecting = (async () => {
        try {
            const client = new MongoClient(URI as string, {
                maxPoolSize: 10,
                serverSelectionTimeoutMS: 8000,
            })
            await client.connect()
            const db = client.db(DB_NAME)
            cachedClient = client
            cachedDb = db
            if (!indexesEnsured) {
                await ensureIndexes(db).catch((err) => {
                    console.warn("[mongodb] index creation failed (non-fatal):", err)
                })
                indexesEnsured = true
            }
            return { client, db }
        } catch (error) {
            console.warn(
                "[mongodb] connection failed, falling back to no-op shim:",
                error,
            )
            connecting = null
            return null
        }
    })()

    return connecting
}

export async function getDb(): Promise<Db | null> {
    if (!isDbConfigured()) {
        console.warn("[mongodb] not configured, skipping")
        return null
    }
    const connection = await connect()
    return connection?.db ?? null
}

async function ensureIndexes(db: Db): Promise<void> {
    await Promise.all([
        db.collection("leads").createIndex({ email: 1 }),
        db.collection("leads").createIndex({ createdAt: -1 }),
        db.collection("leads").createIndex({ status: 1 }),
        db.collection("estimates").createIndex({ token: 1 }, { unique: true }),
        db.collection("estimates").createIndex({ email: 1 }),
        db.collection("estimates").createIndex({ createdAt: -1 }),
        db.collection("bookings").createIndex({ token: 1 }),
        db.collection("bookings").createIndex({ scheduledAt: 1 }),
        db.collection("bookings").createIndex({ email: 1 }),
        db.collection("newsletter").createIndex({ email: 1 }, { unique: true }),
        db.collection("intent_events").createIndex({ token: 1 }),
        db.collection("intent_events").createIndex({ createdAt: -1 }),
        db.collection("chat_sessions").createIndex({ sessionId: 1 }, { unique: true }),
        db.collection("chat_sessions").createIndex({ startedAt: -1 }),
        db.collection("contact_submissions").createIndex({ createdAt: -1 }),
        db.collection("contact_submissions").createIndex({ email: 1 }),
        db.collection("testimonials").createIndex({ status: 1 }),
        db.collection("testimonials").createIndex({ createdAt: -1 }),
        db.collection("reactions").createIndex({ page: 1, createdAt: -1 }),
        db.collection("notifications").createIndex({ createdAt: -1 }),
        db.collection("notifications").createIndex({ eventType: 1 }),
    ])
}

function createNoOpCollection<T extends Document>(
    collectionName: string,
): CollectionLike<T> {
    const warn = (op: string): void => {
        console.warn(
            `[mongodb] not configured, skipping ${op} on ${collectionName}`,
        )
    }

    const noOpFind = {
        toArray: async () => [],
        sort: () => noOpFind,
        limit: () => noOpFind,
        skip: () => noOpFind,
        project: () => noOpFind,
    }

    return {
        insertOne: async () => {
            warn("insertOne")
            return {
                acknowledged: false,
                insertedId: null,
            } as unknown as NoOpResult<{ acknowledged: false; insertedId: null }> as never
        },
        findOne: async () => {
            warn("findOne")
            return null as never
        },
        find: () => noOpFind as never,
        updateOne: async () => {
            warn("updateOne")
            return {
                acknowledged: false,
                modifiedCount: 0,
                matchedCount: 0,
                upsertedCount: 0,
                upsertedId: null,
            } as never
        },
        deleteOne: async () => {
            warn("deleteOne")
            return { acknowledged: false, deletedCount: 0 } as never
        },
        countDocuments: async () => {
            warn("countDocuments")
            return 0
        },
        createIndex: async () => {
            warn("createIndex")
            return "" as never
        },
    } as CollectionLike<T>
}

// async function getOrShim<T extends Document>(
//     collectionName: string,
// ): Promise<CollectionLike<T>> {
//     const db = await getDb()
//     if (!db) {
//         return createNoOpCollection<T>(collectionName)
//     }
//     return db.collection<T>(collectionName) as unknown as CollectionLike<T>
// }


function wrapCollectionWithSiteId<T extends Record<string, any>>(
    collection: Collection<T>
): CollectionLike<T> {
    return {
        // Automatically inject siteId on creation
        insertOne: async (doc: any, options?: any) => {
            const documentWithSite = {
                ...doc,
                siteId: SITE_ID,
                createdAt: doc.createdAt || new Date()
            };
            return collection.insertOne(documentWithSite, options);
        },

        // Automatically scope queries to this site
        findOne: async (filter: any, options?: any) => {
            const scopedFilter = { siteId: SITE_ID, ...filter };
            return collection.findOne(scopedFilter, options);
        },

        find: (filter: any, options?: any) => {
            const scopedFilter = { siteId: SITE_ID, ...filter };
            return collection.find(scopedFilter, options);
        },

        updateOne: async (filter: any, update: any, options?: any) => {
            const scopedFilter = { siteId: SITE_ID, ...filter };
            // If it's an upsert operation, ensure siteId is pushed to the document
            if (options?.upsert && update.$set) {
                update.$set = { ...update.$set, siteId: SITE_ID };
            }
            return collection.updateOne(scopedFilter, update, options);
        },

        deleteOne: async (filter: any, options?: any) => {
            const scopedFilter = { siteId: SITE_ID, ...filter };
            return collection.deleteOne(scopedFilter, options);
        },

        countDocuments: async (filter: any, options?: any) => {
            const scopedFilter = { siteId: SITE_ID, ...filter };
            return collection.countDocuments(scopedFilter, options);
        },

        createIndex: async (key: any, options?: any) => {
            return collection.createIndex(key, options);
        }
    } as unknown as CollectionLike<T>;
}

async function getOrShim<T extends Document>(
    collectionName: string,
): Promise<CollectionLike<T>> {
    const db = await getDb()
    if (!db) {
        return createNoOpCollection<T>(collectionName)
    }
    const nativeCollection = db.collection<T>(collectionName);
    // Wrap it right here so every query/mutation inherits the scope automatically
    return wrapCollectionWithSiteId(nativeCollection as any) as unknown as CollectionLike<T>;
}

export async function getLeadsCollection(): Promise<CollectionLike<Lead>> {
    return getOrShim<Lead>("leads")
}

export async function getEstimatesCollection(): Promise<CollectionLike<Estimate>> {
    return getOrShim<Estimate>("estimates")
}

export async function getBookingsCollection(): Promise<CollectionLike<Booking>> {
    return getOrShim<Booking>("bookings")
}

export async function getNewsletterCollection(): Promise<CollectionLike<NewsletterSub>> {
    return getOrShim<NewsletterSub>("newsletter")
}

export async function getIntentEventsCollection(): Promise<CollectionLike<IntentEvent>> {
    return getOrShim<IntentEvent>("intent_events")
}

export async function getChatSessionsCollection(): Promise<CollectionLike<ChatSession>> {
    return getOrShim<ChatSession>("chat_sessions")
}

export async function getContactSubmissionsCollection(): Promise<CollectionLike<ContactSubmission>> {
    return getOrShim<ContactSubmission>("contact_submissions")
}

export async function getTestimonialsCollection(): Promise<CollectionLike<Testimonial>> {
    return getOrShim<Testimonial>("testimonials")
}

export async function getReactionsCollection(): Promise<CollectionLike<Reaction>> {
    return getOrShim<Reaction>("reactions")
}

export async function getNotificationsCollection(): Promise<CollectionLike<Notification>> {
    return getOrShim<Notification>("notifications")
}
