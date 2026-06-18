// app/robots.ts
import type { MetadataRoute } from "next"

import { SITE } from "@/lib/site"

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: [
                    "/api/",
                    "/hosting-packages",
                    "/hosting-packages/",
                    "/tools/project-cost-estimator/sent",
                    "/tools/project-cost-estimator/adjust",
                    "/book/",
                    "/share-your-experience",
                    "/share-your-experience/received",
                ],
            },
        ],
        sitemap: `${SITE.url}/sitemap.xml`,
        // host: SITE.url,
    }
}
