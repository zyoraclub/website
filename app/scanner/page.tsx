import type { Metadata } from "next"
import ScannerClientPage from "./scanner-client"

export const metadata: Metadata = {
  title: "14 AI/ML Security Scanners - Vulnerability Detection for TensorFlow, PyTorch, LLMs",
  description:
    "Nexula's 14 security scanners detect CVEs, model poisoning, prompt injection, secret leaks, and zero-day threats across TensorFlow, PyTorch, Hugging Face, LangChain, and AI infrastructure. 324,749+ vulnerabilities tracked. 98% detection accuracy.",
  keywords: [
    "AI vulnerability scanner",
    "ML security scanner",
    "TensorFlow vulnerability scanner",
    "PyTorch security scanner",
    "LLM security scanner",
    "model poisoning detection",
    "prompt injection scanner",
    "secret scanner",
    "CVE scanner for AI",
    "Hugging Face security",
    "LangChain security",
    "adversarial attack detection",
    "AI model scanner",
    "container security scanner",
    "SAST scanner",
  ],
  openGraph: {
    title: "14 AI/ML Security Scanners - Comprehensive Vulnerability Detection",
    description:
      "Detect CVEs, model poisoning, prompt injection, and zero-day threats across your AI/ML stack. 324,749+ vulnerabilities tracked.",
    url: "https://nexula.one/scanner",
    type: "website",
    images: [
      {
        url: "/nexula-logo.png",
        width: 1200,
        height: 630,
        alt: "Nexula AI Security Scanners",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "14 AI/ML Security Scanners - Vulnerability Detection",
    description:
      "Scan TensorFlow, PyTorch, LLMs for CVEs, model poisoning, prompt injection. 324,749+ vulnerabilities tracked.",
  },
  alternates: {
    canonical: "https://nexula.one/scanner",
  },
}

export default function ScannerPage() {
  return <ScannerClientPage />
}
