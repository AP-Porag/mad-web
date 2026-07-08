// app/(internal)/hosting-packages/[clientToken]/og/route.tsx
import { ImageResponse } from "next/og"

import { CLIENTS } from "@/content/clients"

interface RouteContext {
    params: Promise<{ clientToken: string }>
}

export async function GET(_request: Request, { params }: RouteContext): Promise<ImageResponse> {
    const { clientToken } = await params
    const client = CLIENTS.find((c) => c.token === clientToken)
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
                    backgroundImage:
                        "radial-gradient(circle at 85% 15%, rgba(255, 85, 0, 0.18) 0%, rgba(255, 85, 0, 0.08) 30%, rgba(250, 250, 247, 0) 60%)",
                    padding: "72px",
                    fontFamily: "monospace",
                }}
            >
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

                <div style={{ display: "flex", flexDirection: "column" }}>
                    <div
                        style={{
                            display: "flex",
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
                        <span style={{ display: "flex" }}>Managed hosting &amp; server</span>
                        <span style={{ display: "flex", flexWrap: "wrap" }}>
                            maintenance for {projectName}
                            <span style={{ color: "#FF5500" }}>.</span>
                        </span>
                    </div>
                </div>

                <div style={{ display: "flex", fontSize: "26px", color: "#6B7280" }}>
                    Hosted, secured, and maintained end to end.
                </div>
            </div>
        ),
        { width: 1200, height: 630 },
    )
}
