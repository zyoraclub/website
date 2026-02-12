import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Container Security - Docker, Kubernetes & Registry Vulnerability Scanning",
  description:
    "Comprehensive container security scanning for Docker, Kubernetes, ECR, GCR, ACR. Deep layer analysis, CVE detection, malware scanning, and misconfigurations. Secure your container infrastructure.",
  keywords: [
    "container security",
    "Docker vulnerability scanning",
    "Kubernetes security",
    "ECR security scanner",
    "GCR vulnerability scan",
    "Azure ACR security",
    "container image scanning",
    "Docker CVE detection",
    "container malware scanning",
    "registry security",
    "container layer analysis",
    "Kubernetes CVE scanner",
  ],
  openGraph: {
    title: "Container Security - Docker, Kubernetes & Registry Scanning",
    description:
      "Comprehensive container vulnerability scanning for Docker, Kubernetes, ECR, GCR, ACR.",
    url: "https://nexula.one/container-security",
    type: "website",
    images: [
      {
        url: "/nexula-logo.png",
        width: 1200,
        height: 630,
        alt: "Nexula Container Security",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Container Security - Docker & Kubernetes Scanning",
    description:
      "Comprehensive container vulnerability scanning for Docker, Kubernetes, and cloud registries.",
  },
  alternates: {
    canonical: "https://nexula.one/container-security",
  },
}

export default function ContainerSecurityPage() {
  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto space-y-20">
          {/* Hero Section */}
          <section className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
              <span className="text-sm font-medium text-primary">Container & Registry Security</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-balance">
              Secure Your <span className="text-primary">Container Infrastructure</span>
            </h1>
            <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
              Comprehensive vulnerability scanning across all major container registries, local images, and CI/CD
              pipelines
            </p>
          </section>

          {/* Registry Support Grid */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Multi-Registry Support</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: "Docker Hub", url: "docker.io", icon: "🐳", color: "bg-blue-500/10" },
                { name: "Amazon ECR", url: "*.dkr.ecr.*.amazonaws.com", icon: "☁️", color: "bg-orange-500/10" },
                { name: "Google Container Registry", url: "gcr.io", icon: "🔵", color: "bg-red-500/10" },
                { name: "Azure Container Registry", url: "*.azurecr.io", icon: "⚡", color: "bg-cyan-500/10" },
                { name: "Private Registries", url: "Custom endpoints", icon: "🔐", color: "bg-purple-500/10" },
                { name: "Local Images", url: "Built locally", icon: "💻", color: "bg-green-500/10" },
              ].map((registry, index) => (
                <div
                  key={index}
                  className="group rounded-2xl border border-border/40 bg-card p-6 hover:border-primary/40 hover:shadow-xl transition-all"
                >
                  <div className={`${registry.color} rounded-lg p-3 w-fit mb-4 text-2xl`}>{registry.icon}</div>
                  <h3 className="text-lg font-semibold mb-2">{registry.name}</h3>
                  <code className="text-sm text-muted-foreground">{registry.url}</code>
                </div>
              ))}
            </div>
          </section>

          {/* How It Works */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">How Container Scanning Works</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: "01",
                  title: "Connect Registries",
                  description: "Integrate with your container registries using secure API credentials",
                },
                {
                  step: "02",
                  title: "Deep Layer Analysis",
                  description: "Scan each container layer for vulnerabilities, malware, and misconfigurations",
                },
                {
                  step: "03",
                  title: "Continuous Monitoring",
                  description: "Real-time alerts when new vulnerabilities are discovered in your images",
                },
              ].map((item, index) => (
                <div key={index} className="space-y-4">
                  <div className="text-5xl font-bold text-primary/20">{item.step}</div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center space-y-6 py-12">
            <h2 className="text-3xl font-bold">Ready to secure your containers?</h2>
            <div className="flex gap-4 justify-center">
              <a
                href="https://cloud.nexula.one"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                Get Started
              </a>
              <a
                href="https://docs.nexula.one"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 border border-border rounded-lg font-semibold hover:bg-muted/50 transition-colors"
              >
                View Documentation
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
