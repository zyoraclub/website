import type { Metadata } from "next"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, Rocket, Sparkles, Users, Zap, ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "AI Security Pricing - Startup ₹6,000/month | Enterprise & Government Plans",
  description:
    "Transparent AI security pricing. Startup plan from ₹6,000/month with 14 scanners, AIBOM, compliance reports. Enterprise and Government plans with on-premise deployment, CERT-In compliance, 24/7 support. 14-day free trial.",
  keywords: [
    "AI security pricing",
    "ML security cost",
    "AIBOM pricing",
    "vulnerability scanner pricing",
    "enterprise AI security",
    "government AI security",
    "CERT-In compliance pricing",
    "AI security India",
    "affordable AI security",
    "AI security free trial",
    "startup security pricing",
  ],
  openGraph: {
    title: "AI Security Pricing - Plans Starting ₹6,000/month",
    description:
      "Startup, Enterprise, and Government plans. 14 scanners, AIBOM, compliance. 14-day free trial included.",
    url: "https://nexula.one/pricing",
    type: "website",
    images: [
      {
        url: "/nexula-logo.png",
        width: 1200,
        height: 630,
        alt: "Nexula AI Security Pricing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Security Pricing - From ₹6,000/month",
    description:
      "Startup, Enterprise, Government plans. 14 scanners, AIBOM, CERT-In compliance. 14-day free trial.",
  },
  alternates: {
    canonical: "https://nexula.one/pricing",
  },
}

export default function PricingPage() {
  const plans = [
    {
      name: "Startup",
      monthlyPrice: "6,000",
      yearlyPrice: "50,000",
      description: "Perfect for startups and small teams building AI applications",
      features: [
        "Up to 10 AI projects",
        "AI/ML vulnerability scanning",
        "SBOM generation & analysis",
        "Real-time monitoring",
        "Email support",
        "Basic compliance reports",
        "Community access",
        "Weekly security updates",
      ],
      cta: "Start Free Trial",
      popular: false,
      isCustom: false,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "Advanced security for growing organizations with multiple AI systems",
      features: [
        "Unlimited AI projects",
        "All Startup features",
        "Priority support (24/7)",
        "Advanced threat hunting",
        "Custom compliance reports",
        "API access",
        "SSO & RBAC",
        "Dedicated account manager",
        "Quarterly security reviews",
        "Custom integrations",
      ],
      cta: "Contact Sales",
      popular: true,
      isCustom: true,
    },
    {
      name: "Government",
      price: "Custom",
      period: "",
      description: "Enterprise-grade security for government and defense organizations",
      features: [
        "All Enterprise features",
        "On-premise deployment",
        "Air-gapped installation",
        "Dedicated support team",
        "CERT-In compliance suite",
        "Custom SLA agreements",
        "Security audits",
        "Training workshops",
        "Incident response support",
        "Data sovereignty guarantee",
        "MeghRaj compatibility",
      ],
      cta: "Contact Sales",
      popular: false,
      isCustom: true,
    },
  ]

  const additionalServices = [
    {
      title: "Implementation & Integration",
      description:
        "Professional setup and integration with your existing infrastructure. Our team handles complete deployment, configuration, and seamless integration with your CI/CD pipelines, ensuring minimal disruption to your operations.",
    },
    {
      title: "Security Training Workshops",
      description:
        "Comprehensive AI security training for your development and security teams. Learn best practices for secure AI development, vulnerability management, and incident response specific to AI/ML systems.",
    },
    {
      title: "Compliance Audit Services",
      description:
        "Full security audit and compliance assessment tailored to your industry requirements. We evaluate your AI supply chain against CERT-In standards, international frameworks, and provide detailed remediation roadmaps.",
    },
    {
      title: "Custom Model Fine-Tuning",
      description:
        "Fine-tune our detection models on your internal data and proprietary tech stack. Get specialized vulnerability detection for your unique infrastructure, frameworks, and security requirements for maximum accuracy.",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

        <div className="container relative mx-auto px-4 py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight lg:text-6xl text-balance">
              Simple, Transparent <span className="text-primary">Pricing</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed text-balance">
              Choose the plan that fits your needs. All plans include core security features with 14-day free trial.
            </p>
          </div>
        </div>
      </section>

      {/* Startup Pilot Program */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="relative max-w-5xl mx-auto">
            {/* Decorative elements */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl" />

            <Card className="relative overflow-hidden border-2 border-primary/30 bg-gradient-to-br from-primary/5 via-background to-purple-500/5">
              {/* Badge */}
              <div className="absolute top-0 right-0">
                <div className="bg-gradient-to-r from-primary to-purple-600 text-white text-xs font-bold px-4 py-2 rounded-bl-xl">
                  LIMITED SPOTS
                </div>
              </div>

              <div className="p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Left Content */}
                  <div className="space-y-6">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                      <Rocket className="h-4 w-4 text-primary" />
                      <span className="text-sm font-semibold text-primary">Startup Pilot Program</span>
                    </div>

                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
                        Build Secure AI from <span className="text-primary">Day One</span>
                      </h2>
                      <p className="text-muted-foreground leading-relaxed">
                        Early-stage startups get exclusive access to enterprise-grade AI security at founder-friendly pricing.
                        Join the next generation of security-first AI companies.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-4">
                      <div className="flex items-center gap-2 text-sm">
                        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-green-500/10">
                          <Sparkles className="h-4 w-4 text-green-500" />
                        </div>
                        <span>1 month completely free</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-500/10">
                          <Users className="h-4 w-4 text-blue-500" />
                        </div>
                        <span>Full platform access</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-purple-500/10">
                          <Zap className="h-4 w-4 text-purple-500" />
                        </div>
                        <span>No credit card required</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <Button asChild size="lg" className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 shadow-lg shadow-primary/25">
                        <a href="https://cloud.nexula.one/register" target="_blank" rel="noopener noreferrer">
                          Sign Up Free
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </a>
                      </Button>
                      <Button asChild variant="outline" size="lg" className="border-primary/30 hover:bg-primary/5">
                        <a href="/contact">Learn More</a>
                      </Button>
                    </div>
                  </div>

                  {/* Right Content - What's Included */}
                  <div className="bg-card/50 backdrop-blur-sm rounded-2xl border border-border/40 p-6 space-y-4">
                    <h3 className="font-semibold text-lg flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                      What&apos;s Included
                    </h3>
                    <div className="space-y-3">
                      {[
                        "All 14 AI/ML security scanners",
                        "Unlimited AIBOM generation",
                        "Real-time vulnerability monitoring",
                        "CERT-In compliance reports",
                        "Email & Slack alerts",
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="h-3 w-3 text-primary" />
                          </div>
                          <span className="text-sm text-muted-foreground">{item}</span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-4 border-t border-border/40">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-muted-foreground">First month</p>
                          <div className="flex items-baseline gap-1">
                            <span className="text-2xl font-bold text-green-500">FREE</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">Then only</p>
                          <span className="text-lg font-semibold">₹6,000/month</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Choose Your Plan</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              All plans include 14 security scanners, AIBOM generation, and 14-day free trial
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`relative p-8 border-border/40 ${
                  plan.popular ? "border-primary shadow-lg shadow-primary/10 scale-105" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-sm font-semibold rounded-full">
                    Most Popular
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                  <div className="flex items-baseline gap-2">
                    {plan.isCustom ? (
                      <span className="text-4xl font-bold">{plan.price}</span>
                    ) : (
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-4xl font-bold">₹{plan.monthlyPrice}</span>
                          <span className="text-muted-foreground">/ month</span>
                        </div>
                        <div className="text-sm text-muted-foreground mt-1">₹{plan.yearlyPrice} / year</div>
                      </div>
                    )}
                  </div>
                </div>

                <Button
                  asChild
                  className={`w-full mb-6 ${plan.popular ? "bg-primary hover:bg-primary/90" : ""}`}
                  variant={plan.popular ? "default" : "outline"}
                >
                  <a href="https://cloud.nexula.one" target="_blank" rel="noopener noreferrer">
                    {plan.cta}
                  </a>
                </Button>

                <div className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="border-t border-border/40 bg-card/30 py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Professional Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Enhance your security posture with our expert professional services
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            {additionalServices.map((service, index) => (
              <Card key={index} className="p-6 border-border/40">
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Do you offer a free trial?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Yes! All plans come with a 14-day free trial. No credit card required.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Can I upgrade or downgrade my plan?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Absolutely. You can change your plan at any time, and we&apos;ll prorate the difference.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">What payment methods do you accept?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We accept all major credit cards, bank transfers, and purchase orders for enterprise customers.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Where is my data stored?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  For organizations based in India, all data is stored in Indian data centers to comply with data localization and CERT-In requirements. For organizations in other regions, data is stored in their respective regional data centers to ensure compliance with local data residency regulations and optimal performance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border/40 bg-card/30 py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-lg text-muted-foreground mb-8 text-balance">
              Start protecting your AI infrastructure today with a 14-day free trial.
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <a href="https://cloud.nexula.one" target="_blank" rel="noopener noreferrer">
                Start Free Trial
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
