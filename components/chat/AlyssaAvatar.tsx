// components/chat/AlyssaAvatar.tsx
type AlyssaAvatarProps = {
    size?: number
    className?: string
}

/**
 * Stylized geometric avatar for the Alyssa bot. Brand-orange face with white
 * features — intentionally simple, not photorealistic. Reusable at any size.
 */
export function AlyssaAvatar({
    size = 32,
    className,
}: AlyssaAvatarProps): React.JSX.Element {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 48 48"
            role="img"
            aria-label="Alyssa"
            className={className}
            xmlns="http://www.w3.org/2000/svg"
        >
            <circle cx="24" cy="24" r="24" className="fill-accent" />
            {/* hair / crown */}
            <path
                d="M12 22a12 12 0 0 1 24 0v2H12v-2Z"
                className="fill-white/15"
            />
            {/* eyes */}
            <circle cx="18.5" cy="22" r="2.4" className="fill-white" />
            <circle cx="29.5" cy="22" r="2.4" className="fill-white" />
            {/* smile */}
            <path
                d="M18 29c1.7 2.2 4 3.3 6 3.3s4.3-1.1 6-3.3"
                className="stroke-white"
                strokeWidth={2.2}
                strokeLinecap="round"
                fill="none"
            />
        </svg>
    )
}