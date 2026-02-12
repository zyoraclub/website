import type { Metadata } from "next"
import { CareersClient } from "./careersClient"

export const metadata: Metadata = {
  title: "Careers at Nexula AI - Remote Internships & Jobs in AI Security",
  description:
    "Join Nexula AI and help build India's first multilingual AI security platform. Remote internship opportunities in frontend, backend, ML engineering, and cybersecurity.",
  keywords: [
    "Nexula careers",
    "AI security jobs",
    "ML security internship",
    "remote cybersecurity jobs India",
    "AI startup jobs",
    "frontend developer jobs",
    "backend developer internship",
    "cybersecurity careers India",
    "machine learning jobs",
    "startup internship India",
  ],
  openGraph: {
    title: "Careers at Nexula AI - Remote Internships & Jobs",
    description:
      "Join India's first AI security platform. Remote opportunities in engineering and security.",
    url: "https://nexula.one/careers",
    type: "website",
    images: [
      {
        url: "/nexula-logo.png",
        width: 1200,
        height: 630,
        alt: "Nexula AI Careers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers at Nexula AI - Remote Internships",
    description:
      "Join India's first AI security platform. Remote opportunities available.",
  },
  alternates: {
    canonical: "https://nexula.one/careers",
  },
}

export default function CareersPage() {
  return <CareersClient />
}
