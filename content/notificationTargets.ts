// content/notificationTargets.ts
export type NotificationEvent =
    | "booking"
    | "newEstimate"
    | "chatStarted"
    | "contactForm"
    | "testimonial"
    | "intentClick"
    | "newsletter"

export type NotificationRoute = {
    readonly emails: "all" | ReadonlyArray<string>
    readonly telegram: "group" | "none"
}

export type NotificationTargets = {
    readonly emails: ReadonlyArray<string>
    readonly telegramGroupChatId: string | undefined
    readonly routes: Readonly<Record<NotificationEvent, NotificationRoute>>
}

export const NOTIFICATION_TARGETS: NotificationTargets = {
    emails: ["asrafporag@gmail.com"],
    telegramGroupChatId: process.env.TELEGRAM_GROUP_CHAT_ID,
    routes: {
        booking: { emails: "all", telegram: "group" },
        newEstimate: { emails: "all", telegram: "group" },
        chatStarted: { emails: "all", telegram: "group" },
        contactForm: { emails: "all", telegram: "group" },
        testimonial: { emails: "all", telegram: "group" },
        intentClick: { emails: "all", telegram: "group" },
        newsletter: { emails: "all", telegram: "group" },
    },
}

export function resolveEmailRecipients(
    event: NotificationEvent,
): ReadonlyArray<string> {
    const route = NOTIFICATION_TARGETS.routes[event]
    if (route.emails === "all") {
        return NOTIFICATION_TARGETS.emails
    }
    return route.emails
}

export function shouldSendTelegram(event: NotificationEvent): boolean {
    return NOTIFICATION_TARGETS.routes[event].telegram === "group"
}
