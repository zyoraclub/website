import type { Metadata } from "next"
import { Hero } from "@/components/home/hero"
import { FeaturesOverview } from "@/components/home/features-overview"
import { Stats } from "@/components/home/stats"
import { TrustBadges } from "@/components/home/trust-badges"
import { CTASection } from "@/components/home/cta-section"
import { UseCases } from "@/components/home/use-cases"
import { HowItWorks } from "@/components/home/how-it-works"
import { CompetitiveEdge } from "@/components/home/competitive-edge"
import { LanguageSupport } from "@/components/home/language-support"

export const metadata: Metadata = {
  title: "Nexula - India's First AI Supply Chain Security Platform",
  description:
    "Nexula is India's first AI/ML supply chain security platform with 14 security scanners, AIBOM generation, CERT-In compliance, model poisoning detection, and real-time threat monitoring. Protect TensorFlow, PyTorch, LLMs, and AI infrastructure.",
  keywords: [
    "AI security platform",
    "ML security",
    "AI supply chain security",
    "AIBOM generator",
    "SBOM for AI",
    "CERT-In compliance",
    "AI vulnerability scanner",
    "model poisoning detection",
    "LLM security",
    "TensorFlow security",
    "PyTorch security",
    "AI threat detection India",
    "enterprise AI security",
  ],
  openGraph: {
    title: "Nexula - India's First AI Supply Chain Security Platform",
    description:
      "Protect your AI/ML infrastructure with 14 security scanners, AIBOM generation, CERT-In compliance, and real-time threat monitoring.",
    url: "https://nexula.one",
    type: "website",
    images: [
      {
        url: "/nexula-logo.png",
        width: 1200,
        height: 630,
        alt: "Nexula AI Security Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexula - India's First AI Supply Chain Security Platform",
    description:
      "14 security scanners, AIBOM generation, CERT-In compliance. Secure your AI/ML infrastructure.",
  },
  alternates: {
    canonical: "https://nexula.one",
  },
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <TrustBadges />
      <Stats />
      <HowItWorks />
      <FeaturesOverview />
      <LanguageSupport />
      <UseCases />
      <CompetitiveEdge />
      <CTASection />
    </div>
  )
}
