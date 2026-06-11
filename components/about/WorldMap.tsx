// components/about/WorldMap.tsx
import { cn } from "@/lib/utils"

type Location = {
    id: string
    label: string
    x: number // percent 0-100 within the SVG viewBox
    y: number // percent 0-100
    isHome?: boolean
}

const LOCATIONS: ReadonlyArray<Location> = [
    { id: "us-west", label: "US West Coast", x: 16, y: 42 },
    { id: "us-east", label: "US East Coast", x: 26, y: 40 },
    { id: "uk", label: "United Kingdom", x: 47, y: 32 },
    { id: "eu", label: "Continental Europe", x: 52, y: 36 },
    { id: "bd", label: "Bangladesh — home base", x: 71, y: 47, isHome: true },
    { id: "au", label: "Australia", x: 84, y: 75 },
]

/**
 * Minimalist, brand-only world map.
 * No literal geography — abstract continental clusters with dots for client regions.
 * Home base (Bangladesh) is highlighted with an orange ring.
 */
export function WorldMap(): React.JSX.Element {
    return (
        <div className="relative w-full" role="img" aria-label="Map showing Mad Brain headquarters in Bangladesh and active client regions across North America, Europe, and Australia.">
            <svg
                viewBox="0 0 200 100"
                xmlns="http://www.w3.org/2000/svg"
                className="h-auto w-full"
                aria-hidden="true"
            >
                {/* Subtle gridlines */}
                <g
                    stroke="currentColor"
                    strokeWidth="0.15"
                    className="text-border"
                    opacity="0.6"
                >
                    <line x1="0" y1="50" x2="200" y2="50" />
                    <line x1="100" y1="0" x2="100" y2="100" />
                </g>

                {/* Abstract continent blobs — stylized, not geographic */}
                <g
                    className="text-muted-foreground/30"
                    fill="currentColor"
                >
                    {/* North America */}
                    <path d="M 8 30 Q 18 22 32 28 Q 40 36 36 48 Q 28 56 18 54 Q 10 48 8 38 Z" />
                    {/* South America */}
                    <path d="M 28 60 Q 34 58 38 66 Q 38 78 32 86 Q 26 82 26 72 Z" />
                    {/* Europe */}
                    <path d="M 46 28 Q 56 24 62 30 Q 60 40 52 42 Q 46 38 46 32 Z" />
                    {/* Africa */}
                    <path d="M 50 46 Q 60 44 66 52 Q 66 68 58 78 Q 50 76 48 64 Q 46 54 50 46 Z" />
                    {/* Asia */}
                    <path d="M 64 24 Q 86 20 100 28 Q 96 42 82 46 Q 72 44 66 38 Q 62 32 64 24 Z" />
                    {/* Australia */}
                    <path d="M 78 68 Q 90 66 92 74 Q 88 80 80 78 Q 76 74 78 68 Z" />
                </g>

                {/* Connection lines from home base to client clusters */}
                <g
                    stroke="currentColor"
                    strokeWidth="0.2"
                    strokeDasharray="0.6 1.2"
                    fill="none"
                    className="text-accent/50"
                >
                    {LOCATIONS.filter((l) => !l.isHome).map((loc) => {
                        const home = LOCATIONS.find((l) => l.isHome)
                        if (!home) return null
                        return (
                            <line
                                key={`line-${loc.id}`}
                                x1={home.x}
                                y1={home.y}
                                x2={loc.x}
                                y2={loc.y}
                            />
                        )
                    })}
                </g>

                {/* Location dots */}
                {LOCATIONS.map((loc) => (
                    <g key={loc.id}>
                        {loc.isHome ? (
                            <>
                                {/* Pulsing outer ring on home */}
                                <circle
                                    cx={loc.x}
                                    cy={loc.y}
                                    r="2.4"
                                    className="text-accent"
                                    fill="currentColor"
                                    opacity="0.18"
                                />
                                <circle
                                    cx={loc.x}
                                    cy={loc.y}
                                    r="1.4"
                                    className="text-accent"
                                    fill="currentColor"
                                />
                                <circle
                                    cx={loc.x}
                                    cy={loc.y}
                                    r="1.4"
                                    fill="none"
                                    className="text-accent"
                                    stroke="currentColor"
                                    strokeWidth="0.3"
                                    opacity="0.4"
                                />
                            </>
                        ) : (
                            <circle
                                cx={loc.x}
                                cy={loc.y}
                                r="0.9"
                                className="text-foreground"
                                fill="currentColor"
                            />
                        )}
                    </g>
                ))}
            </svg>

            {/* Screen reader location list */}
            <ul className="sr-only">
                {LOCATIONS.map((loc) => (
                    <li key={`sr-${loc.id}`}>{loc.label}</li>
                ))}
            </ul>
        </div>
    )
}