import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/data";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Farhan Ali | AI Engineer",
  description: "AI Engineer building LLM applications, RAG pipelines and FastAPI backends. Based in Lahore, Pakistan.",
  openGraph: { title: "Farhan Ali | AI Engineer", description: "LLMs, RAG pipelines and data-driven AI systems.", type: "website", url: site.url },
  twitter: { card: "summary_large_image", title: "Farhan Ali | AI Engineer" },
  icons: { icon: "/icon.svg" },
};
export const viewport: Viewport = { themeColor: "#05070f" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
