import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Real-Time AI Security Monitoring - 24/7 Vulnerability Detection & Alerts",
  description:
    "Continuous AI security monitoring with instant Slack, email, SMS alerts. Track new CVEs, container vulnerabilities, model integrity changes, and anomalous behavior in real-time.",
  keywords: [
    "AI security monitoring",
    "real-time vulnerability detection",
    "continuous security scanning",
    "CVE monitoring",
    "security alerts Slack",
    "AI threat detection",
    "ML security dashboard",
    "container monitoring",
    "model drift detection",
    "security posture monitoring",
    "automated vulnerability alerts",
    "AI incident response",
  ],
  openGraph: {
    title: "Real-Time AI Security Monitoring - 24/7 Vulnerability Detection",
    description:
      "Continuous AI security monitoring with instant alerts for CVEs and threats.",
    url: "https://nexula.one/monitoring",
    type: "website",
    images: [
      {
        url: "/nexula-logo.png",
        width: 1200,
        height: 630,
        alt: "Nexula Real-Time Monitoring",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Real-Time AI Security Monitoring - 24/7 Detection",
    description:
      "Continuous AI security monitoring with instant Slack, email, SMS alerts.",
  },
  alternates: {
    canonical: "https://nexula.one/monitoring",
  },
}

export default function MonitoringPage() {
  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto space-y-20">
          {/* Hero */}
          <section className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
              <span className="text-sm font-medium text-primary">Real-Time Monitoring</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-balance">
              <span className="text-primary">24/7 Security</span> Monitoring
            </h1>
            <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
              Continuous vulnerability detection with instant alerts and automated response
            </p>
          </section>

          {/* Features Grid */}
          <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: "👁️", title: "Continuous Scanning", desc: "Non-stop vulnerability detection" },
              { icon: "⚡", title: "Instant Alerts", desc: "Real-time notifications on Slack, email, SMS" },
              { icon: "📊", title: "Live Dashboard", desc: "Visual security posture monitoring" },
              { icon: "🔄", title: "Auto-Updates", desc: "Vulnerability database refreshes hourly" },
              { icon: "📈", title: "Trend Analysis", desc: "Historical data and risk trends" },
              { icon: "🎯", title: "Smart Prioritization", desc: "Focus on critical threats first" },
            ].map((feature, index) => (
              <div
                key={index}
                className="rounded-2xl border border-border/40 bg-card p-6 hover:border-primary/40 hover:shadow-xl transition-all"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </section>

          {/* Alert Channels */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Multi-Channel Alerts</h2>
            <div className="grid md:grid-cols-4 gap-4">
              {["Slack", "Email", "SMS", "Webhook"].map((channel, index) => (
                <div
                  key={index}
                  className="text-center rounded-xl border border-border/40 bg-card p-4 hover:border-primary/40 transition-all"
                >
                  <p className="font-semibold">{channel}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Monitoring Coverage */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">What We Monitor</h2>
            <div className="space-y-4">
              {[
                "New CVEs in your dependencies",
                "Container image vulnerabilities",
                "Model integrity changes",
                "License compliance violations",
                "Configuration drift",
                "Anomalous API behavior",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 rounded-xl border border-border/40 hover:border-primary/40 transition-all"
                >
                  <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                  <p className="font-medium">{item}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center space-y-6 py-12 rounded-2xl bg-gradient-to-r from-primary/10 to-blue-500/10 border border-primary/20">
            <h2 className="text-3xl font-bold">Never Miss a Threat</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get notified instantly when new vulnerabilities affect your AI systems
            </p>
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity">
              Enable Monitoring
            </button>
          </section>
        </div>
      </div>
    </main>
  )
}
