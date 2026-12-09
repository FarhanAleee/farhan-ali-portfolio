import { ImageResponse } from "next/og";
export const runtime = "edge";
export const alt = "Farhan Ali, AI Engineer"; export const size = { width: 1200, height: 630 }; export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(<div style={{ background: "#05070f", color: "#e6ebf8", width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80 }}><div style={{ fontSize: 88, fontWeight: 700 }}>Farhan Ali</div><div style={{ fontSize: 40, color: "#38e1ff", marginTop: 16 }}>AI Engineer · LLMs · RAG</div></div>, size);
}
