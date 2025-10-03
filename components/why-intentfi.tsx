import { Shield, Zap, Eye } from "lucide-react"

export function WhyIntentFi() {
  const features = [
    {
      title: "Natural Language → Strategy",
      description:
        "No need to understand complex DeFi protocols. Just tell us what you want to achieve, and we handle the rest.",
      icon: Zap,
    },
    {
      title: "Secure Simulation Preview",
      description: "See exactly what will happen before any transaction is executed. No surprises, no hidden fees.",
      icon: Eye,
    },
    {
      title: "Guided Transaction Signing",
      description: "Clear explanations for every transaction. You stay in control with full transparency at each step.",
      icon: Shield,
    },
  ]

  return (
    <section className="py-24 border-t border-border">
      <div className="container px-4 mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why IntentFi</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The most intuitive way to interact with DeFi protocols
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-card border border-border rounded-xl p-8 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-6 glow-green">
                  <feature.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
