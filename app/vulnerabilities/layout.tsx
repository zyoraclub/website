import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Vulnerability Database - 324,000+ CVEs, NVD, CERT-In & AI/ML Advisories",
  description:
    "Real-time vulnerability intelligence from NVD (324,620+ CVEs), CERT-In advisories, and AI/ML-specific threats for TensorFlow, PyTorch, OpenAI. Daily synced threat database.",
  keywords: [
    "vulnerability database",
    "CVE database",
    "NVD vulnerabilities",
    "CERT-In advisories",
    "AI vulnerability database",
    "ML security threats",
    "TensorFlow vulnerabilities",
    "PyTorch security",
    "zero-day threats",
    "vulnerability intelligence",
    "CVSS scores",
    "dependency vulnerabilities",
  ],
  openGraph: {
    title: "Vulnerability Database - 324,000+ CVEs & AI/ML Advisories",
    description:
      "Real-time vulnerability intelligence from NVD, CERT-In, and AI/ML-specific threats.",
    url: "https://nexula.one/vulnerabilities",
    type: "website",
    images: [
      {
        url: "/nexula-logo.png",
        width: 1200,
        height: 630,
        alt: "Nexula Vulnerability Database",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vulnerability Database - 324,000+ CVEs",
    description:
      "Real-time vulnerability intelligence from NVD, CERT-In, and AI/ML threats.",
  },
  alternates: {
    canonical: "https://nexula.one/vulnerabilities",
  },
}

export default function VulnerabilitiesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
