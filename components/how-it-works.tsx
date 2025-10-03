import { MessageSquare, Activity, CheckCircle2 } from "lucide-react"

export function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Type your DeFi intent",
      description: "Express what you want to do in plain English. No complex commands or technical jargon required.",
      icon: MessageSquare,
    },
    {
      number: "02",
      title: "Simulate outcomes",
      description:
        "Preview your strategy execution with real-time simulations. See exactly what will happen before committing.",
      icon: Activity,
    },
    {
      number: "03",
      title: "Execute securely",
      description:
        "Approve and execute your strategy with guided transaction signing. Full transparency at every step.",
      icon: CheckCircle2,
    },
  ]

  return (
    <section className="py-24 border-t border-border">
      <div className="container px-4 mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground">Three simple steps to execute complex DeFi strategies</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.number} className="relative group">
                <div className="bg-card border border-border rounded-xl p-8 h-full transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
                  <div className="flex items-start gap-4 mb-6">
                    <span className="text-5xl font-bold text-primary/20">{step.number}</span>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mt-2">
                      <step.icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
