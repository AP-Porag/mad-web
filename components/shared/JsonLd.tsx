// components/shared/JsonLd.tsx
import type { JsonLdData } from "@/lib/seo"

type JsonLdProps = {
    readonly data: JsonLdData | ReadonlyArray<JsonLdData>
    readonly id?: string
}

export function JsonLd({ data, id }: JsonLdProps): React.ReactElement {
    return (
        <script
            type="application/ld+json"
            id={id}
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(data).replace(/</g, "\\u003c"),
            }}
        />
    )
}
