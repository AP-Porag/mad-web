// components/about/WorldMap.tsx
"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/*
 * SETUP:
 * 1. Place the optimized map asset at /public/images/world.svg (delivered alongside this file).
 *    It contains all 250 countries as <path> elements, each with id="ISO2" and title="Country Name".
 * 2. The SVG uses a Mercator projection, viewBox "0 0 1009.6727 665.96301".
 *    The anchor coordinates below are pre-projected into that coordinate space.
 *
 * Colors (per request — defined once here):
 *   MAP_BG    #000000 — map canvas background
 *   MAP_BASE  #6B7280 — every country's resting fill (gray)
 *   MAP_HOVER #FF5517 — hover fill + connection-line highlight
 */

const MAP_BG = "#000000"
const MAP_BASE = "#6B7280"
const MAP_HOVER = "#FF5517"

const VIEW_W = 1009.6727
const VIEW_H = 665.96301

type ServedCountry = {
    id: string // ISO2 — matches the path id inside world.svg
    name: string
    projects: number
    x: number // pre-projected Mercator coords in SVG space
    y: number
    isHome?: boolean
}

const SERVED: ReadonlyArray<ServedCountry> = [
    { id: "BD", name: "Bangladesh", projects: 0, x: 728.7, y: 394.5, isHome: true },
    { id: "US", name: "United States", projects: 97, x: 199.7, y: 342.2 },
    { id: "GB", name: "United Kingdom", projects: 15, x: 470.6, y: 287.1 },
    { id: "IN", name: "India", projects: 5, x: 696.6, y: 398.1 },
    { id: "BE", name: "Belgium", projects: 4, x: 487.5, y: 298.0 },
    { id: "DK", name: "Denmark", projects: 4, x: 501.5, y: 272.6 },
    { id: "SE", name: "Sweden", projects: 3, x: 516.9, y: 245.8 },
    { id: "FR", name: "France", projects: 2, x: 481.0, y: 315.0 },
    { id: "TT", name: "Trinidad and Tobago", projects: 2, x: 302.7, y: 433.5 },
    { id: "PK", name: "Pakistan", projects: 2, x: 670.0, y: 376.3 },
    { id: "IL", name: "Israel", projects: 2, x: 573.1, y: 370.1 },
    { id: "MV", name: "Maldives", projects: 2, x: 680.4, y: 453.8 },
    { id: "CA", name: "Canada", projects: 7, x: 191.2, y: 267.6 },
    { id: "SA", name: "Saudi Arabia", projects: 1, x: 601.2, y: 393.5 },
    { id: "HU", name: "Hungary", projects: 1, x: 529.3, y: 312.9 },
    { id: "NO", name: "Norway", projects: 1, x: 498.7, y: 242.9 },
    { id: "TR", name: "Turkey", projects: 1, x: 573.1, y: 344.0 },
    { id: "AU", name: "Australia", projects: 1, x: 851.1, y: 535.2 },
]

const SERVED_MAP = new Map(SERVED.map((c) => [c.id, c]))
const HOME = SERVED.find((c) => c.isHome) as ServedCountry
const TOTAL_PROJECTS = SERVED.reduce((sum, c) => sum + c.projects, 0)
const TOTAL_COUNTRIES = SERVED.filter((c) => !c.isHome).length

// Served-country resting fill — opacity tier of the hover orange so reach is visible at a glance
function servedFill(projects: number): string {
    if (projects >= 10) return `${MAP_HOVER}E6` // ~90%
    if (projects >= 3) return `${MAP_HOVER}99` // ~60%
    return `${MAP_HOVER}59` // ~35%
}

type TooltipState = {
    countryId: string
    name: string
    // position as percentage of the container (works at any rendered size)
    leftPct: number
    topPct: number
}

export function WorldMap(): React.JSX.Element {
    const containerRef = React.useRef<HTMLDivElement>(null)
    const [svgMarkup, setSvgMarkup] = React.useState<string | null>(null)
    const [tooltip, setTooltip] = React.useState<TooltipState | null>(null)

    const hoveredId = tooltip?.countryId ?? null
    const hoveredServed = hoveredId ? SERVED_MAP.get(hoveredId) ?? null : null

    // Load the map once, inline it so paths are styleable + hoverable
    React.useEffect(() => {
        let cancelled = false
        fetch("/images/world.svg")
            .then((res) => (res.ok ? res.text() : Promise.reject(new Error(String(res.status)))))
            .then((text) => {
                if (!cancelled) setSvgMarkup(text)
            })
            .catch((err) => console.warn("[worldmap] failed to load svg:", err))
        return () => {
            cancelled = true
        }
    }, [])

    // Event delegation — one listener pair handles all 250 country paths
    const handlePointerMove = React.useCallback((e: React.PointerEvent<HTMLDivElement>): void => {
        const target = e.target as Element
        const path = target.closest("path")
        const container = containerRef.current
        if (!path || !container || !path.id) {
            setTooltip(null)
            return
        }
        const name = path.getAttribute("title") ?? path.id
        const rect = container.getBoundingClientRect()
        setTooltip({
            countryId: path.id,
            name,
            leftPct: ((e.clientX - rect.left) / rect.width) * 100,
            topPct: ((e.clientY - rect.top) / rect.height) * 100,
        })
    }, [])

    const handlePointerLeave = React.useCallback((): void => setTooltip(null), [])

    // Chip hover — anchor the tooltip at the country's map position
    const showAtAnchor = React.useCallback((c: ServedCountry): void => {
        setTooltip({
            countryId: c.id,
            name: c.name,
            leftPct: (c.x / VIEW_W) * 100,
            topPct: (c.y / VIEW_H) * 100,
        })
    }, [])

    return (
        <div className="w-full">
            {/* Scoped map styles: base fill, hover fill, served-country tiers */}
            <style>{`
        .mb-worldmap svg { display: block; width: 100%; height: auto; }
        .mb-worldmap svg path {
          fill: ${MAP_BASE};
          stroke: ${MAP_BG};
          stroke-width: 0.35;
          transition: fill 180ms ease-out, opacity 180ms ease-out;
          cursor: pointer;
        }
        .mb-worldmap svg path:hover { fill: ${MAP_HOVER}; }
        ${hoveredId ? `.mb-worldmap svg path#${hoveredId} { fill: ${MAP_HOVER}; }` : ""}
      `}</style>

            {/* Map canvas */}
            <div
                ref={containerRef}
                className="relative w-full overflow-hidden rounded-lg"
                style={{ backgroundColor: MAP_BG }}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                role="img"
                aria-label={`Interactive world map showing Mad Brain's home base in Bangladesh and ${TOTAL_COUNTRIES} countries served with ${TOTAL_PROJECTS} delivered projects. Hover any country to see its name.`}
            >
                {/* Inlined world map */}
                {svgMarkup ? (
                    <div
                        className="mb-worldmap"
                        // Trusted static asset from /public — not user input
                        dangerouslySetInnerHTML={{ __html: svgMarkup }}
                    />
                ) : (
                    // Aspect-ratio placeholder while the asset loads — prevents layout shift
                    <div
                        aria-hidden="true"
                        className="w-full animate-pulse rounded-lg"
                        style={{ aspectRatio: `${VIEW_W} / ${VIEW_H}`, backgroundColor: MAP_BG }}
                    />
                )}

                {/* Overlay: connection lines + home pulse (pointer-events disabled so map hover passes through) */}
                {svgMarkup && (
                    <svg
                        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
                        xmlns="http://www.w3.org/2000/svg"
                        className="pointer-events-none absolute inset-0 h-full w-full"
                        aria-hidden="true"
                    >
                        <g fill="none">
                            {SERVED.filter((c) => !c.isHome).map((c) => {
                                const isActive = hoveredId === c.id
                                const midX = (HOME.x + c.x) / 2
                                const midY = Math.min(HOME.y, c.y) - 60
                                return (
                                    <path
                                        key={`line-${c.id}`}
                                        d={`M ${HOME.x} ${HOME.y} Q ${midX} ${midY} ${c.x} ${c.y}`}
                                        stroke={MAP_HOVER}
                                        strokeWidth={isActive ? 3.4 : 2.6}
                                        strokeDasharray={isActive ? "none" : "7 9"}
                                        strokeLinecap="round"
                                        opacity={hoveredServed && !isActive ? 0.15 : isActive ? 0.95 : 0.4}
                                        className="transition-all duration-200 ease-out"
                                    />
                                )
                            })}
                        </g>

                        {/* Map pins on served countries (pin tip sits exactly on the anchor point) */}
                        {SERVED.filter((c) => !c.isHome).map((c) => {
                            const isActive = hoveredId === c.id
                            const s = isActive ? 2.4 : 1.9 // pin scale
                            return (
                                <g
                                    key={`pin-${c.id}`}
                                    transform={`translate(${c.x} ${c.y}) scale(${s})`}
                                    className="transition-transform duration-200 ease-out"
                                >
                                    <path
                                        d="M0 0 C -5.2 -7.2 -5.2 -12.2 0 -14.6 C 5.2 -12.2 5.2 -7.2 0 0 Z"
                                        fill={MAP_HOVER}
                                        stroke="#FFFFFF"
                                        strokeWidth="0.9"
                                    />
                                    <circle cx="0" cy="-10" r="2" fill="#FFFFFF" />
                                </g>
                            )
                        })}

                        {/* Home base pin — Bangladesh (larger, with pulse ring at the tip) */}
                        <circle cx={HOME.x} cy={HOME.y} r="13" fill={MAP_HOVER} opacity="0.18" />
                        <circle
                            cx={HOME.x}
                            cy={HOME.y}
                            r="9"
                            fill="none"
                            stroke={MAP_HOVER}
                            strokeWidth="1.3"
                            opacity="0.5"
                        />
                        <g
                            transform={`translate(${HOME.x} ${HOME.y}) scale(${hoveredId === HOME.id ? 3 : 2.5})`}
                            className="transition-transform duration-200 ease-out"
                        >
                            <path
                                d="M0 0 C -5.2 -7.2 -5.2 -12.2 0 -14.6 C 5.2 -12.2 5.2 -7.2 0 0 Z"
                                fill={MAP_HOVER}
                                stroke="#FFFFFF"
                                strokeWidth="0.9"
                            />
                            <circle cx="0" cy="-10" r="2" fill="#FFFFFF" />
                        </g>
                    </svg>
                )}

                {/* Tooltip — shows for EVERY country; extra detail for served ones */}
                {tooltip && (
                    <div
                        role="tooltip"
                        className={cn(
                            "pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+14px)]",
                            "rounded-lg border border-border bg-popover px-3.5 py-2.5 shadow-lg",
                            "animate-in fade-in-0 zoom-in-95 duration-150",
                        )}
                        style={{ left: `${tooltip.leftPct}%`, top: `${tooltip.topPct}%` }}
                    >
                        <p className="whitespace-nowrap font-mono text-sm font-semibold text-foreground">
                            {tooltip.name}
                        </p>
                        {hoveredServed ? (
                            <p className="mt-0.5 whitespace-nowrap text-xs text-muted-foreground">
                                {hoveredServed.isHome
                                    ? "Home base · Dhaka, Bangladesh"
                                    : `${hoveredServed.projects} ${hoveredServed.projects === 1 ? "project" : "projects"} delivered`}
                            </p>
                        ) : (
                            <p className="mt-0.5 whitespace-nowrap text-xs text-muted-foreground">
                                Could be our next story. Yours?
                            </p>
                        )}
                        <span
                            aria-hidden="true"
                            className="absolute left-1/2 top-full h-2 w-2 -translate-x-1/2 -translate-y-1 rotate-45 border-b border-r border-border bg-popover"
                        />
                    </div>
                )}
            </div>

            {/* Country chips — hover to highlight on the map */}
            <div className="mt-6 flex flex-wrap gap-1.5">
                {SERVED.filter((c) => !c.isHome)
                    .slice()
                    .sort((a, b) => b.projects - a.projects)
                    .map((c) => (
                        <button
                            key={`chip-${c.id}`}
                            type="button"
                            onMouseEnter={() => showAtAnchor(c)}
                            onMouseLeave={() => setTooltip(null)}
                            onFocus={() => showAtAnchor(c)}
                            onBlur={() => setTooltip(null)}
                            className={cn(
                                "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors",
                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                                hoveredId === c.id
                                    ? "border-accent/50 bg-accent/10 text-foreground"
                                    : "border-border bg-background text-muted-foreground hover:text-foreground",
                            )}
                        >
                            <span
                                aria-hidden="true"
                                className="inline-block h-1.5 w-1.5 rounded-full"
                                style={{ backgroundColor: servedFill(c.projects) }}
                            />
                            {c.name}
                            <span className="font-mono text-[10px] text-muted-foreground">{c.projects}</span>
                        </button>
                    ))}
            </div>

            {/* Stats + legend row */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-border pt-5">
                <div className="flex items-center gap-6">
                    <div>
                        <p className="font-mono text-xl font-semibold text-foreground">{TOTAL_COUNTRIES}</p>
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            Countries served
                        </p>
                    </div>
                    <div>
                        <p className="font-mono text-xl font-semibold text-foreground">{TOTAL_PROJECTS}+</p>
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            Projects delivered
                        </p>
                    </div>
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    <span className="inline-flex items-center gap-2">
                        <span
                            className="inline-block h-3 w-3 rounded-full border-2 border-white shadow-sm"
                            style={{ backgroundColor: MAP_HOVER }}
                        />
                        Home base
                    </span>
                    <span className="inline-flex items-center gap-2">
                        <span
                            className="inline-block h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: servedFill(10) }}
                        />
                        10+ projects
                    </span>
                    <span className="inline-flex items-center gap-2">
                        <span
                            className="inline-block h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: servedFill(3) }}
                        />
                        3–9
                    </span>
                    <span className="inline-flex items-center gap-2">
                        <span
                            className="inline-block h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: servedFill(1) }}
                        />
                        1–2
                    </span>
                </div>
            </div>

            {/* Screen reader list */}
            <ul className="sr-only">
                <li>Bangladesh — Mad Brain home base</li>
                {SERVED.filter((c) => !c.isHome).map((c) => (
                    <li key={`sr-${c.id}`}>
                        {c.name}: {c.projects} {c.projects === 1 ? "project" : "projects"} delivered
                    </li>
                ))}
            </ul>
        </div>
    )
}