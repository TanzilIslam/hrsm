import { ImageResponse } from "next/og"

import { site } from "@/lib/site"

export const alt = `${site.fullName}: ${site.tagline}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

// Default social sharing card: brand colors with the company name and tagline.
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#142b45",
        color: "white",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <svg width="84" height="84" viewBox="0 0 100 100">
          <path
            d="M42.13 15.9 L43.35 5.49 L56.65 5.49 L57.87 15.9 A35 35 0 0 1 68.55 20.32 L76.77 13.83 L86.17 23.23 L79.68 31.45 A35 35 0 0 1 84.1 42.13 L94.51 43.35 L94.51 56.65 L84.1 57.87 A35 35 0 0 1 79.68 68.55 L86.17 76.77 L76.77 86.17 L68.55 79.68 A35 35 0 0 1 57.87 84.1 L56.65 94.51 L43.35 94.51 L42.13 84.1 A35 35 0 0 1 31.45 79.68 L23.23 86.17 L13.83 76.77 L20.32 68.55 A35 35 0 0 1 15.9 57.87 L5.49 56.65 L5.49 43.35 L15.9 42.13 A35 35 0 0 1 20.32 31.45 L13.83 23.23 L23.23 13.83 L31.45 20.32 A35 35 0 0 1 42.13 15.9Z M29 50 a21 21 0 1 0 42 0 a21 21 0 1 0 -42 0Z"
            fill="#f28c28"
            fillRule="evenodd"
          />
          <path
            d="M59.96 41.64 A13 13 0 1 0 59.96 58.36"
            fill="none"
            stroke="#ffffff"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </svg>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            fontSize: 44,
            fontWeight: 800,
            letterSpacing: 2,
          }}
        >
          {site.name}
          <span
            style={{
              fontSize: 22,
              letterSpacing: 4,
              marginLeft: 14,
              color: "#ffffffb3",
            }}
          >
            ENGINEERING LTD.
          </span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05 }}>
          {site.tagline}
        </div>
        <div style={{ fontSize: 30, color: "#f28c28" }}>
          Construction and engineering in Bangladesh
        </div>
      </div>
    </div>,
    size
  )
}
