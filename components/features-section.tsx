import { Card } from "@/components/ui/card"
import { Shield, Zap, Eye, RefreshCw } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast Execution",
      description:
        "Execute complex DeFi strategies in seconds with our optimized transaction routing and gas optimization.",
    },
    {
      icon: Shield,
      title: "Secure by Design",
      description:
        "All strategies are simulated before execution. Your funds never leave your wallet until you approve.",
    },
    {
      icon: Eye,
      title: "Full Transparency",
      description:
        "See every step of your strategy execution. Know exactly what's happening with your assets at all times.",
    },
    {
      icon: RefreshCw,
      title: "Auto-Retry Failed Transactions",
      description:
        "Failed strategies can be retried with suggested fixes. Never lose time debugging transaction failures.",
    },
  ]

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />

      <div className="container relative z-10 px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Built for <span className="text-primary glow-green-text">DeFi Power Users</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to execute sophisticated DeFi strategies with confidence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="p-6 bg-card border-border hover:border-primary/50 transition-all hover:glow-green group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
