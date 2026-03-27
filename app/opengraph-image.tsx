import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "JP Equity Screener — 多因子スクリーニング・ダッシュボード";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px",
        }}
      >
        {/* Title */}
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            color: "#ffffff",
            marginBottom: 16,
            display: "flex",
          }}
        >
          JP Equity Screener
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 28,
            color: "#a5b4fc",
            marginBottom: 48,
            display: "flex",
          }}
        >
          多因子スクリーニング・ダッシュボード
        </div>

        {/* Metrics row */}
        <div
          style={{
            display: "flex",
            gap: "40px",
          }}
        >
          {[
            { label: "FCF Yield", icon: "💰" },
            { label: "ROIC", icon: "📊" },
            { label: "Growth Quality", icon: "📈" },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                background: "rgba(255,255,255,0.08)",
                borderRadius: "16px",
                padding: "24px 40px",
              }}
            >
              <div style={{ fontSize: 40, marginBottom: 8, display: "flex" }}>
                {item.icon}
              </div>
              <div
                style={{
                  fontSize: 20,
                  color: "#e2e8f0",
                  display: "flex",
                }}
              >
                {item.label}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            fontSize: 18,
            color: "#64748b",
            display: "flex",
          }}
        >
          EDINET有報ベース × yfinance | @HR7_CMA
        </div>
      </div>
    ),
    { ...size }
  );
}
