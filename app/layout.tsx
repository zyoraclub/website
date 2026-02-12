import type React from "react"
import type { Metadata, Viewport } from "next"
import { Space_Grotesk } from "next/font/google"
import { Geist_Mono } from "next/font/google"
import "./globals.css"
import { Analytics } from "@vercel/analytics/next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#4F46E5",
}

export const metadata: Metadata = {
  metadataBase: new URL("https://nexula.one"),
  title: {
    default: "Nexula - India's First AI Supply Chain Security Platform",
    template: "%s | Nexula AI Security",
  },
  description:
    "Nexula is India's first AI/ML supply chain security platform. 14 security scanners, AIBOM generation, CERT-In compliance, model poisoning detection, and real-time threat monitoring. Trusted by Indian enterprises and government organizations.",
  keywords: [
    "AI security",
    "ML security",
    "AI supply chain security",
    "AIBOM",
    "AI BOM",
    "SBOM",
    "software bill of materials",
    "CERT-In compliance",
    "vulnerability scanner",
    "AI vulnerability scanner",
    "ML vulnerability scanner",
    "model poisoning detection",
    "adversarial attack detection",
    "LLM security",
    "prompt injection",
    "TensorFlow security",
    "PyTorch security",
    "Hugging Face security",
    "AI model security",
    "machine learning security",
    "AI threat detection",
    "AI security platform India",
    "enterprise AI security",
    "government AI security",
    "AI compliance",
    "SOC 2 AI",
    "ISO 27001 AI",
    "AI risk assessment",
    "model fingerprinting",
    "AI DevSecOps",
    "container security",
    "secret scanning",
    "zero-day threat detection",
  ],
  authors: [{ name: "Nexula AI", url: "https://nexula.one" }],
  creator: "Nexula AI",
  publisher: "Nexula AI",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/nexula-fav.png", sizes: "32x32", type: "image/png" },
      { url: "/nexula-fav.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://nexula.one",
    siteName: "Nexula AI Security",
    title: "Nexula - India's First AI Supply Chain Security Platform",
    description:
      "Protect your AI/ML infrastructure with 14 security scanners, AIBOM generation, CERT-In compliance, and real-time threat monitoring. Trusted by Indian enterprises.",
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
      "14 security scanners, AIBOM generation, CERT-In compliance, model poisoning detection. Secure your AI/ML infrastructure.",
    images: ["/nexula-logo.png"],
    creator: "@nexaboratories",
    site: "@nexaboratories",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://nexula.one",
    languages: {
      "en-IN": "https://nexula.one",
      "en-US": "https://nexula.one",
    },
  },
  category: "technology",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${geistMono.variable} font-sans antialiased`}>
        <Navigation />
        <main className="pt-16">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
