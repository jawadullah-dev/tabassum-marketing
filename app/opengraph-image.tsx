import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";

export const alt = "TMBD® Tabassum Marketing & Business Developers — Sector H-13 Islamabad";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const logoPath = path.join(process.cwd(), "public", "images", "tmbd-logo.jpg");
  const logoBase64 = fs.readFileSync(logoPath).toString("base64");
  const logoSrc = `data:image/jpeg;base64,${logoBase64}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "64px 80px",
          backgroundColor: "#0B1F4B",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "28px" }}>
          <div
            style={{
              width: "120px",
              height: "120px",
              borderRadius: "999px",
              backgroundColor: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "8px",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSrc}
              alt="TMBD logo"
              width={104}
              height={104}
              style={{ borderRadius: "999px" }}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "24px", fontWeight: 700, color: "#C8A24A" }}>
              TMBD® · TABASSUM MARKETING & BUSINESS DEVELOPERS
            </span>
            <span style={{ fontSize: "58px", fontWeight: 800, marginTop: "8px" }}>
              THE NAME OF TRUST
            </span>
          </div>
        </div>
        <div style={{ marginTop: "36px", fontSize: "28px", color: "#E2E8F0" }}>
          Where Dreams Come True · Houses, Plots & Plazas in Sector H-13, Islamabad
        </div>
        <div style={{ marginTop: "20px", fontSize: "24px", fontWeight: 700, color: "#25D366" }}>
          Call / WhatsApp (24/7): 0343-7821354
        </div>
      </div>
    ),
    { ...size }
  );
}
