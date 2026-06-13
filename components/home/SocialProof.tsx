// components/home/SocialProof.tsx
import Image from "next/image"

type Pillar = {
    value: string
    label: string
}

type Partner = {
    name: string
    filename: string
    width: number
    height: number
}

const PILLARS: Pillar[] = [
    { value: "150+", label: "Projects Delivered" },
    { value: "17+", label: "Countries Served" },
    { value: "9/10", label: "Client Satisfaction" },
    { value: "<24h", label: "Response Time" },


]

// NOTE: Source these monochrome SVG logos to /public/images/partners/ before launch.
// Each should be a single-color SVG (currentColor preferred) so grayscale/hover works cleanly.
const PARTNERS: Partner[] = [
    { name: "Laravel", filename: "laravel.svg", width: 110, height: 28 },
    { name: "React", filename: "react.svg", width: 110, height: 28 },
    { name: "Next.js", filename: "nextjs.svg", width: 110, height: 28 },
    { name: "TypeScript", filename: "typescript.svg", width: 110, height: 28 },
    { name: "Python", filename: "python.svg", width: 110, height: 28 },
    { name: "TailwindCSS", filename: "tailwindcss.svg", width: 110, height: 28 },
    { name: "Node.js", filename: "nodejs.svg", width: 110, height: 28 },
    { name: "AWS", filename: "aws.svg", width: 80, height: 28 },
    { name: "PostgreSQL", filename: "postgresql.svg", width: 130, height: 28 },
    { name: "MongoDB", filename: "mongodb.svg", width: 130, height: 28 },
    { name: "MySQL", filename: "mysql.svg", width: 130, height: 28 },
    { name: "Redis", filename: "redis.svg", width: 130, height: 28 },
    { name: "OpenAI", filename: "openai.svg", width: 130, height: 28 },
    { name: "Claude", filename: "claude.svg", width: 130, height: 28 },
    { name: "Gemini", filename: "gemini.svg", width: 130, height: 28 },
    { name: "Langchain", filename: "langchain.svg", width: 130, height: 28 },
    { name: "Expo", filename: "expo.svg", width: 130, height: 28 },
    { name: "Flutter", filename: "flutter.svg", width: 130, height: 28 },
    { name: "Firebase", filename: "firebase.svg", width: 130, height: 28 },
    { name: "Docker", filename: "docker.svg", width: 130, height: 28 },
    { name: "DigitalOcean", filename: "digitalocean.svg", width: 130, height: 28 },
    { name: "Hetzner", filename: "hetzner.svg", width: 130, height: 28 },
    { name: "CloudFlare", filename: "cloudflare.svg", width: 130, height: 28 },
]

export function SocialProof(): React.JSX.Element {
    return (
        <section
            aria-label="Social proof"
            className="border-b border-border bg-muted/30"
        >
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
                <ul className="grid grid-cols-1 gap-6 sm:grid-cols-4 sm:gap-8">
                    {PILLARS.map((pillar) => (
                        <li
                            key={pillar.label}
                            className="flex flex-col items-center text-center"
                        >
                            <p className="font-mono text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                                {pillar.value}
                            </p>
                            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                                {pillar.label}
                            </p>
                        </li>
                    ))}
                </ul>

                <div className="mt-12 border-t border-border pt-10 sm:mt-14">
                    <p className="text-center text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                        Stack we ship on
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-6 sm:gap-x-10 lg:gap-x-14">
                        {PARTNERS.map((partner) => (
                            <div
                                key={partner.name}
                                className="grayscale opacity-60 transition-[filter,opacity] duration-200 hover:opacity-100 hover:grayscale-[40%]"
                            >

                                <div className="flex items-center gap-2">
                                    <Image
                                        src={`/images/partners/${partner.filename}`}
                                        alt={partner.name}
                                        width={partner.width}
                                        height={partner.height}
                                        className="h-6 w-auto sm:h-7"
                                        loading="lazy"
                                    />
                                    <p className="text-sm font-medium">{partner.name}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}