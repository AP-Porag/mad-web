// components/shared/SocialShare.tsx
"use client"

import { Link2 } from "lucide-react"
import {
    Facebook,
    Linkedin,
    Mail,
    SendDiagonal,
    Telegram,
    Whatsapp,
    X as XIcon,
} from "iconoir-react"
import { toast } from "sonner"

import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip"
import { buildShareUrl, isMessengerAvailable, type SharePlatform } from "@/lib/share"
import { cn } from "@/lib/utils"

type SocialShareProps = {
    url: string
    title: string
    description?: string
    className?: string
}

type ShareButton = {
    platform: SharePlatform
    label: string
    Icon: typeof Facebook
}

const SHARE_BUTTONS: ShareButton[] = [
    { platform: "x", label: "Share on X", Icon: XIcon },
    { platform: "linkedin", label: "Share on LinkedIn", Icon: Linkedin },
    { platform: "facebook", label: "Share on Facebook", Icon: Facebook },
    { platform: "whatsapp", label: "Share on WhatsApp", Icon: Whatsapp },
    { platform: "telegram", label: "Share on Telegram", Icon: Telegram },
    { platform: "messenger", label: "Share on Messenger", Icon: SendDiagonal },
    { platform: "email", label: "Share by email", Icon: Mail },
]

export function SocialShare({ url, title, description, className }: SocialShareProps): React.JSX.Element {
    function handleShare(platform: SharePlatform): void {
        const shareUrl = buildShareUrl(platform, url, title, description)
        if (!shareUrl) return
        if (platform === "email") {
            window.location.href = shareUrl
            return
        }
        window.open(shareUrl, "_blank", "noopener,noreferrer,width=600,height=540")
    }

    async function handleCopy(): Promise<void> {
        try {
            await navigator.clipboard.writeText(url)
            toast.success("Link copied")
        } catch {
            toast.error("Couldn't copy the link. Try copying it from the address bar.")
        }
    }

    const buttons = SHARE_BUTTONS.filter(
        (button) => button.platform !== "messenger" || isMessengerAvailable(),
    )

    return (
        <div className={cn("flex flex-col gap-3", className)}>
            <span className="text-xs uppercase tracking-wider text-muted-foreground">Share this</span>
            <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Share options">
                {buttons.map(({ platform, label, Icon }) => (
                    <Tooltip key={platform}>
                        <TooltipTrigger asChild>
                            <button
                                type="button"
                                onClick={() => handleShare(platform)}
                                aria-label={label}
                                className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                            >
                                <Icon width={18} height={18} strokeWidth={1.5} aria-hidden />
                            </button>
                        </TooltipTrigger>
                        <TooltipContent>{label.replace("Share on ", "").replace("Share by ", "")}</TooltipContent>
                    </Tooltip>
                ))}
                <Tooltip>
                    <TooltipTrigger asChild>
                        <button
                            type="button"
                            onClick={() => void handleCopy()}
                            aria-label="Copy link"
                            className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                        >
                            <Link2 strokeWidth={1.5} className="size-[18px]" aria-hidden />
                        </button>
                    </TooltipTrigger>
                    <TooltipContent>Copy link</TooltipContent>
                </Tooltip>
            </div>
        </div>
    )
}