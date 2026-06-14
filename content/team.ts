// content/team.ts
export type TeamMember = {
    readonly id: string
    readonly firstName: string
    readonly lastInitial?: string
    readonly fullName?: string
    readonly role: string
    readonly location?: string
    readonly bio?: string
    readonly imageUrl?: string
    readonly socials?: {
        readonly linkedin?: string
        readonly github?: string
        readonly twitter?: string
        readonly website?: string
    }
    readonly visibility: {
        readonly showImage: boolean
        readonly showFullName: boolean
        readonly showRole: boolean
        readonly showLocation: boolean
        readonly showBio: boolean
        readonly showSocials: boolean
    }
    readonly isFounder: boolean
    readonly isCoFounder: boolean
}

export const TEAM_MEMBERS: ReadonlyArray<TeamMember> = [
    {
        id: "founder",
        firstName: "Asraf",
        lastInitial: "Porag",
        fullName: "Asraf Porag",
        role: "Founder & Lead Engineer",
        location: "Dhaka, Bangladesh",
        bio: "Twelve-plus years building software for clients across 15+ countries. 100+ shipped projects covering custom databases, admin dashboards, SaaS products, web scraping pipelines, and AI workflows.Started writing code for global clients in the early 2010s. Spent a decade learning what breaks in production, what holds up over years, and what clients actually need versus what they ask for. 12+ years building custom software for global clients. Specializes in databases, SaaS architecture, and AI integration.Built Mad Brain to focus on the work that compounds: long partnerships with serious teams, software that doesn't need to be rebuilt every eighteen months, and engineering decisions made by people who've seen the consequences before.On every Mad Brain project, Asraf is in the code — not just on the kickoff call.",
        imageUrl: "/images/team/founder.webp",
        socials: {
            linkedin: "https://www.linkedin.com/in/test",
        },
        visibility: {
            showImage: true,
            showFullName: true,
            showRole: true,
            showLocation: true,
            showBio: true,
            showSocials: true,
        },
        isFounder: true,
        isCoFounder:false
    },
    {
        id: "co-founder",
        firstName: "S.",
        lastInitial: "Brinta",
        role: "Co-Founder & CTO",
        bio: "A decade of hands-on development across the full stack. Started building web applications in 2014, shifted focus to Laravel and React by 2016, never looked back.\n\nLed engineering teams at three different agencies before co-founding Mad Brain. Has personally reviewed over 5,000 pull requests and debugged production incidents across time zones. Believes great software comes from small teams, tight feedback loops, and saying 'no' to the right features.\n\nSpecializes in turning vague requirements into shippable products. Laravel expert, React enthusiast, and database optimizer. Has built everything from real-time dashboards to batch processing systems handling millions of records.\n\nAt Mad Brain, Brinta owns technical delivery — code reviews, system architecture, and making sure every project leaves the nest in better shape than it arrived.",
        imageUrl: "/images/team/founder.webp",
        visibility: {
            showImage: true ,
            showFullName: false,
            showRole: true,
            showLocation: false,
            showBio: true,
            showSocials: false,
        },
         isFounder: false,
         isCoFounder:true
    },
    {
        id: "senior-dev-1",
        firstName: "Razaul",
        lastInitial: "Karim",
        role: "Senior Full-Stack Developer",
        bio: "Laravel and React specialist. Has shipped 30+ admin dashboards and internal tools.",
        imageUrl: "/images/team/founder.webp",
        visibility: {
            showImage: true ,
            showFullName: false,
            showRole: true,
            showLocation: false,
            showBio: true,
            showSocials: false,
        },
        isFounder: false,
        isCoFounder:false
    },
    {
        id: "senior-dev-1",
        firstName: "Razaul",
        lastInitial: "Karim",
        role: "Senior Full-Stack Developer",
        bio: "Laravel and React specialist. Has shipped 30+ admin dashboards and internal tools.",
        imageUrl: "/images/team/founder.webp",
        visibility: {
            showImage: true ,
            showFullName: false,
            showRole: true,
            showLocation: false,
            showBio: true,
            showSocials: false,
        },
        isFounder: false,
        isCoFounder:false
    },
    {
        id: "senior-dev-1",
        firstName: "Konika",
        lastInitial: "Akter",
        role: "Project Manager",
        bio: "Laravel and React specialist. Has shipped 30+ admin dashboards and internal tools.",
        imageUrl: "/images/team/founder.webp",
        visibility: {
            showImage: true ,
            showFullName: false,
            showRole: true,
            showLocation: false,
            showBio: true,
            showSocials: false,
        },
        isFounder: false,
        isCoFounder:false
    },
    {
        id: "senior-dev-1",
        firstName: "Tanjum",
        lastInitial: "Ruponti",
        role: "Client Relationship Executive",
        bio: "Laravel and React specialist. Has shipped 30+ admin dashboards and internal tools.",
        imageUrl: "/images/team/founder.webp",
        visibility: {
            showImage: true ,
            showFullName: false,
            showRole: true,
            showLocation: false,
            showBio: true,
            showSocials: false,
        },
        isFounder: false,
        isCoFounder:false
    },
    {
        id: "senior-dev-1",
        firstName: "Aonkon",
        lastInitial: "Ratul",
        role: "Front End Engineer",
        bio: "Laravel and React specialist. Has shipped 30+ admin dashboards and internal tools.",
        imageUrl: "/images/team/founder.webp",
        visibility: {
            showImage: true ,
            showFullName: false,
            showRole: true,
            showLocation: false,
            showBio: true,
            showSocials: false,
        },
        isFounder: false,
        isCoFounder:false
    },
    {
        id: "senior-dev-1",
        firstName: "JH",
        lastInitial: "Prottoy",
        role: "UX/UI Developer",
        bio: "Laravel and React specialist. Has shipped 30+ admin dashboards and internal tools.",
        imageUrl: "/images/team/founder.webp",
        visibility: {
            showImage: true ,
            showFullName: false,
            showRole: true,
            showLocation: false,
            showBio: true,
            showSocials: false,
        },
        isFounder: false,
        isCoFounder:false
    },
]

export function getVisibleTeam(): ReadonlyArray<TeamMember> {
    return TEAM_MEMBERS
}

export function getFounder(): TeamMember | undefined {
    return TEAM_MEMBERS.find((member) => member.isFounder)
}
export function getCoFounder(): TeamMember | null {
  return TEAM_MEMBERS.find((m) => m.isCoFounder) ?? null
}

export function getNonFounderTeam(): ReadonlyArray<TeamMember> {
    return TEAM_MEMBERS.filter((member) => !member.isFounder)
}

export function getDisplayName(member: TeamMember): string {
    if (member.visibility.showFullName && member.fullName) {
        return member.fullName
    }
    if (member.lastInitial) {
        return `${member.firstName} ${member.lastInitial}`
    }
    return member.firstName
}
