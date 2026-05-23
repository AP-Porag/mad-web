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
}

export const TEAM_MEMBERS: ReadonlyArray<TeamMember> = [
    {
        id: "founder",
        firstName: "[FOUNDER_FIRST]",
        lastInitial: "[LAST_INITIAL].",
        fullName: "[FOUNDER_FULL_NAME]",
        role: "Founder & Lead Engineer",
        location: "Dhaka, Bangladesh",
        bio: "12+ years building custom software for global clients. Specializes in databases, SaaS architecture, and AI integration.",
        imageUrl: "/images/team/founder.webp",
        socials: {
            linkedin: "https://www.linkedin.com/in/[USERNAME]",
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
    },
    {
        id: "senior-dev-1",
        firstName: "Rakib",
        lastInitial: "H.",
        role: "Senior Full-Stack Developer",
        bio: "Laravel and React specialist. Has shipped 30+ admin dashboards and internal tools.",
        visibility: {
            showImage: false,
            showFullName: false,
            showRole: true,
            showLocation: false,
            showBio: true,
            showSocials: false,
        },
        isFounder: false,
    },
]

export function getVisibleTeam(): ReadonlyArray<TeamMember> {
    return TEAM_MEMBERS
}

export function getFounder(): TeamMember | undefined {
    return TEAM_MEMBERS.find((member) => member.isFounder)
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
