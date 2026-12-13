import { ImageResponse } from "next/og";

export const alt =
  "Manoj Kumar | Software Engineer | Backend, Cloud & AI Engineering";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B1120",
          color: "#F8FAFC",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          border: "1px solid #263449",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 20,
            color: "#60A5FA",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <span>MK · Software Engineer</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Manoj Kumar
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#CBD5E1",
              maxWidth: "920px",
              lineHeight: 1.35,
            }}
          >
            Building Scalable Software. Engineering Intelligent Solutions.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #263449",
            paddingTop: "28px",
            fontSize: 22,
            color: "#CBD5E1",
          }}
        >
          <span>Backend Engineering · AWS Cloud · AI / GenAI</span>
          <span style={{ color: "#60A5FA" }}>Chennai, India</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
