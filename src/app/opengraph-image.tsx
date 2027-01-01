import { ImageResponse } from "next/og";

export const alt = "Zoha Ahmed — Software Engineer · Backend & AI";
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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FFF9FA",
          padding: "72px 84px",
          fontFamily: "sans-serif",
          borderBottom: "10px solid #BE3466",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 20px",
              borderRadius: "9999px",
              backgroundColor: "#FCE9F0",
              border: "1px solid #F2D8E1",
              color: "#9B2550",
              fontSize: "20px",
              fontWeight: 600,
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#BE3466",
              }}
            />
            <span>Software Engineer · Backend &amp; AI</span>
          </div>

          <span style={{ fontSize: "20px", color: "#69535D" }}>
            Mumbai, India
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              fontSize: "92px",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              color: "#1D1318",
              lineHeight: 1.02,
            }}
          >
            <span>Zoha Ahmed</span>
            <span style={{ color: "#BE3466", marginLeft: "6px" }}>.</span>
          </div>

          <div
            style={{
              fontSize: "28px",
              color: "#69535D",
              lineHeight: 1.45,
              maxWidth: "880px",
            }}
          >
            Building scalable Java &amp; Spring Boot backends, Python/FastAPI AI
            services, and full-stack applications.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #F2D8E1",
            paddingTop: "28px",
            fontSize: "20px",
            color: "#69535D",
          }}
        >
          <span>Java · Spring Boot · Python · FastAPI · TensorFlow · Flutter</span>
          <span style={{ color: "#9B2550", fontWeight: 600 }}>
            BSc-IT · 9.50 CGPA
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
