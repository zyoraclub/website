import type { Metadata } from "next"
import AIEngineClientPage from "./ai-engine-client"

export const metadata: Metadata = {
  title: "Nexula AI Engine | Llama 3.1-8B Powered Vulnerability Intelligence on NVIDIA L4 GPUs",
  description:
    "Nexula's GPU-accelerated AI engine powered by Llama 3.1-8B on NVIDIA A100 GPUs. Enterprise-grade vulnerability detection, intelligent remediation suggestions, and CERT-In compliance intelligence.",
  keywords: [
    "Meta Llama 3.1-8B",
    "NVIDIA A100 GPU",
    "AI vulnerability detection",
    "GPU-accelerated security",
    "LLM security engine",
    "intelligent remediation",
    "CERT-In compliance AI",
    "automated vulnerability analysis",
    "AI-powered security",
    "machine learning security",
    "natural language security",
    "enterprise AI engine",
  ],
  openGraph: {
    title: "AI Engine - Llama 3.1-8B Powered Vulnerability Intelligence",
    description:
      "GPU-accelerated AI engine for enterprise vulnerability detection on NVIDIA A100 GPUs.",
    url: "https://nexula.one/ai-engine",
    type: "website",
    images: [
      {
        url: "/nexula-logo.png",
        width: 1200,
        height: 630,
        alt: "Nexula AI Engine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Engine - Meta LLama 3.1-8B on NVIDIA A100 GPUs",
    description:
      "GPU-accelerated AI engine for enterprise vulnerability detection and compliance.",
  },
  alternates: {
    canonical: "https://nexula.one/ai-engine",
  },
}

export default function AIEnginePage() {
  return <AIEngineClientPage />
}
