// components/chat/AlyssaAvatar.tsx
type AlyssaAvatarProps = {
    size?: number
    className?: string
}

/**
 * Illustrated avatar for Alyssa — Client Partner at Mad Brain.
 * Stylized modern professional woman, flat premium style, brand orange +
 * neutrals only. Intentionally illustrated (not photorealistic) so the brand
 * stays honest. Reusable at any size via the size prop.
 */
export function AlyssaAvatar({
                                 size = 32,
                                 className,
                             }: AlyssaAvatarProps): React.JSX.Element {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 64 64"
            role="img"
            aria-label="Alyssa, Client Partner at Mad Brain"
            className={className}
            xmlns="http://www.w3.org/2000/svg"
        >
            {/* Background disc — brand orange */}
            <circle cx="32" cy="32" r="32" className="fill-accent" />

            {/* Shoulders / blazer */}
            <path
                d="M12 64c1.5-10.5 9.5-16 20-16s18.5 5.5 20 16H12Z"
                className="fill-zinc-900"
            />
            {/* Blazer lapel highlight */}
            <path
                d="M27 48.5 32 56l5-7.5c-1.6-.4-3.3-.6-5-.6s-3.4.2-5 .6Z"
                className="fill-zinc-100"
            />

            {/* Hair — back volume */}
            <path
                d="M15.5 30c0-11.5 7.2-19 16.5-19s16.5 7.5 16.5 19c0 7-2 12.5-4.5 16l-2.5-4.5h-19L20 46c-2.5-3.5-4.5-9-4.5-16Z"
                className="fill-zinc-900"
            />

            {/* Face */}
            <ellipse cx="32" cy="30" rx="11.5" ry="12.5" className="fill-zinc-100" />

            {/* Hair — front sweep covering the forehead */}
            <path
                d="M20.5 30c0-9 5-15 11.5-15s11.5 6 11.5 15c0-3-1.5-5.5-4-6.5-1.5 1.8-4.3 3-7.5 3-3.9 0-7.2-1.7-8.4-4-2 1.6-3.1 4.3-3.1 7.5Z"
                className="fill-zinc-900"
            />

            {/* Earrings — tiny brand accent */}
            <circle cx="20.6" cy="33.5" r="1.3" className="fill-zinc-100" />
            <circle cx="43.4" cy="33.5" r="1.3" className="fill-zinc-100" />

            {/* Eyes */}
            <circle cx="27.5" cy="31" r="1.7" className="fill-zinc-900" />
            <circle cx="36.5" cy="31" r="1.7" className="fill-zinc-900" />
            {/* Brows */}
            <path
                d="M25 27.2c1.4-1 3.4-1.1 5-.4"
                className="stroke-zinc-900"
                strokeWidth={1.4}
                strokeLinecap="round"
                fill="none"
            />
            <path
                d="M34 26.8c1.6-.7 3.6-.6 5 .4"
                className="stroke-zinc-900"
                strokeWidth={1.4}
                strokeLinecap="round"
                fill="none"
            />

            {/* Confident smile */}
            <path
                d="M28 37.5c1.2 1.4 2.6 2.1 4 2.1s2.8-.7 4-2.1)"
                className="stroke-zinc-900"
                strokeWidth={1.6}
                strokeLinecap="round"
                fill="none"
            />
        </svg>
    )
}
