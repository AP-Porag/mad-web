// app/(internal)/hosting-packages/[clientToken]/opengraph-image.tsx
import { ImageResponse } from "next/og"

import { getClientByToken } from "@/lib/clients"

export const runtime = "nodejs"
export const alt = "Your managed hosting & server maintenance plan — Mad Brain"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

interface OgProps {
    params: Promise<{ clientToken: string }>
}

export default async function Image({ params }: OgProps): Promise<ImageResponse> {
    const { clientToken } = await params
    const client = await getClientByToken(clientToken)
    const firstName = client?.firstName ?? "there"
    const projectName = client?.projectName ?? "your project"

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    backgroundColor: "#FAFAF7",
                    padding: "72px",
                    fontFamily: "monospace",
                }}
            >
                {/* Brand mark + wordmark */}
                <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
                    <div
                        style={{
                            width: "64px",
                            height: "64px",
                            borderRadius: "14px",
                            backgroundColor: "#FF5500",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#FFFFFF",
                            fontSize: "40px",
                            fontWeight: 700,
                        }}
                    >
                        M
                    </div>
                    <div style={{ display: "flex", fontSize: "34px", fontWeight: 500 }}>
                        <span style={{ color: "#0A0E1A" }}>madbrain</span>
                        <span style={{ color: "#FF5500" }}>.dev</span>
                    </div>
                </div>

                {/* Main content */}
                <div style={{ display: "flex", flexDirection: "column" }}>
                    <div
                        style={{
                            fontSize: "22px",
                            fontWeight: 600,
                            letterSpacing: "2px",
                            textTransform: "uppercase",
                            color: "#FF5500",
                            marginBottom: "20px",
                        }}
                    >
                        Prepared for {firstName}
                    </div>
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            fontSize: "64px",
                            fontWeight: 600,
                            letterSpacing: "-2px",
                            lineHeight: 1.1,
                            color: "#0A0E1A",
                        }}
                    >
                        <span>Managed hosting &amp; server</span>
                        <span>
                            maintenance for {projectName}
                            <span style={{ color: "#FF5500" }}>.</span>
                        </span>
                    </div>
                </div>

                {/* Footer meta */}
                <div style={{ fontSize: "26px", color: "#6B7280" }}>
                    Hosted, secured, and maintained end to end.
                </div>
            </div>
        ),
        { ...size },
    )
}
