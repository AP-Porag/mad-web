// content/redirects.ts
export type Redirect = {
    readonly from: string
    readonly to: string
    readonly statusCode: 301 | 308
}

export const REDIRECTS: ReadonlyArray<Redirect> = []
