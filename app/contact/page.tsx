import type { Metadata } from "next"
import ContactPageClient from "./contact-client"

export const metadata: Metadata = {
  title: "Contact Nexula - AI Security Demo & Support | India",
  description:
    "Contact Nexula AI for enterprise demos, government inquiries, and technical support. Based in Tamil Nadu, India. Schedule a compliance audit or security consultation. 24-48 hour response time.",
  keywords: [
    "contact Nexula",
    "AI security demo",
    "enterprise security consultation",
    "government AI security",
    "CERT-In compliance audit",
    "AI security support India",
    "ML security consultation",
  ],
  openGraph: {
    title: "Contact Nexula - AI Security Demo & Support",
    description:
      "Schedule a demo, compliance audit, or security consultation. 24-48 hour response.",
    url: "https://nexula.one/contact",
    type: "website",
  },
  alternates: {
    canonical: "https://nexula.one/contact",
  },
}

export default function ContactPage() {
  return <ContactPageClient />
}
