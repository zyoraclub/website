import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "LLM Security & RAG Protection - Prompt Injection, Jailbreak Detection",
  description:
    "Secure LLM applications against prompt injection, jailbreaks, data leakage, and RAG poisoning. Protect ChatGPT, Claude, Llama integrations. Detect PII exposure and API key leaks in AI applications.",
  keywords: [
    "LLM security",
    "prompt injection detection",
    "jailbreak detection",
    "RAG security",
    "ChatGPT security",
    "Claude security",
    "Llama security",
    "LangChain security",
    "data leakage prevention",
    "PII detection AI",
    "AI application security",
    "vector database security",
    "embedding security",
  ],
  openGraph: {
    title: "LLM Security & RAG Protection",
    description:
      "Protect against prompt injection, jailbreaks, data leakage. Secure ChatGPT, Claude, Llama integrations.",
    url: "https://nexula.one/llm-security",
    type: "website",
    images: [
      {
        url: "/nexula-logo.png",
        width: 1200,
        height: 630,
        alt: "Nexula LLM Security",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LLM Security & RAG Protection",
    description:
      "Prompt injection, jailbreak, data leakage detection for LLM applications.",
  },
  alternates: {
    canonical: "https://nexula.one/llm-security",
  },
}

export default function LLMSecurityPage() {
  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto space-y-20">
          {/* Hero */}
          <section className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
              <span className="text-sm font-medium text-primary">LLM & RAG Security</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-balance">
              Secure Your <span className="text-primary">LLM Applications</span>
            </h1>
            <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
              Protect against prompt injection, data leakage, and RAG-specific vulnerabilities
            </p>
          </section>

          {/* Attack Vectors */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">LLM Threat Landscape</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: "💉",
                  title: "Prompt Injection",
                  description: "Malicious instructions hidden in user prompts that override system behavior",
                },
                {
                  icon: "📤",
                  title: "Data Leakage",
                  description: "Extraction of training data or sensitive information through clever prompting",
                },
                {
                  icon: "🎭",
                  title: "Jailbreak Attempts",
                  description: "Techniques to bypass safety guardrails and content filters",
                },
                {
                  icon: "🔓",
                  title: "RAG Poisoning",
                  description: "Compromised knowledge bases feeding malicious context to LLMs",
                },
                {
                  icon: "🪝",
                  title: "Indirect Injection",
                  description: "Attacks embedded in external data sources or documents",
                },
                {
                  icon: "⚠️",
                  title: "Model Denial of Service",
                  description: "Resource exhaustion through expensive queries",
                },
              ].map((threat, index) => (
                <div
                  key={index}
                  className="group rounded-2xl border border-border/40 bg-card p-6 hover:border-primary/40 hover:shadow-xl transition-all"
                >
                  <div className="text-4xl mb-4">{threat.icon}</div>
                  <h3 className="text-lg font-semibold mb-2">{threat.title}</h3>
                  <p className="text-sm text-muted-foreground">{threat.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Protection Layers */}
          <section className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Multi-Layer Protection</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  layer: "Input Validation",
                  features: ["Prompt sanitization", "Intent classification", "Adversarial detection"],
                },
                {
                  layer: "Output Filtering",
                  features: ["PII redaction", "Toxicity filtering", "Hallucination detection"],
                },
                {
                  layer: "RAG Security",
                  features: ["Knowledge base verification", "Context poisoning prevention", "Source validation"],
                },
                {
                  layer: "Behavioral Monitoring",
                  features: ["Anomaly detection", "Usage patterns", "Cost tracking"],
                },
              ].map((protection, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-border/40 bg-card p-6 hover:border-primary/40 transition-all"
                >
                  <h3 className="text-xl font-semibold mb-4">{protection.layer}</h3>
                  <ul className="space-y-2">
                    {protection.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center space-y-6 py-12">
            <h2 className="text-3xl font-bold">Deploy LLMs with Confidence</h2>
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity">
              Secure Your LLM Stack
            </button>
          </section>
        </div>
      </div>
    </main>
  )
}
